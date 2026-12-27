// Laden und Prüfen eines Profilpakets aus einer Dateisammlung (Pfad → Text).

import { liegtIn } from "../kern/bloecke";
import { einleitungsZiele } from "../kern/einleitung";
import { feldhilfenFehler } from "../kern/feldhilfen";
import { nummerPraefix } from "../kern/nummern";
import { fehlendeKennsaetze, KENNSATZ_ERSATZ, type PflichtKennsatz } from "../kern/kennsaetze";
import { bekannterAnbieter, unbekanntesModellText } from "../anbieter/verteiler";
import { schemaFehler, schemaHinweise } from "../kern/validierung";
import { aufloesen, unterSchema } from "../kern/schema";
import { teilePfad } from "../kern/pfad";
import { PRAEFIX_RE } from "../kern/kennung";
import type { Befund, Kontakte, Profil, ProfilManifest, Sop, UiKonfig } from "../kern/typen";
import { textVorErstemAnker, zerlegeSops } from "./sop";
import { bekanntePlatzhalter, platzhalterIn, type AnweisungsArt } from "./platzhalter";

export interface LadeErgebnis {
  profil: Profil | null;
  befunde: Befund[];
}

export async function sha256(text: string): Promise<string> {
  const daten = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", daten);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function profilHash(dateien: Record<string, string>): Promise<string> {
  const teile = Object.keys(dateien)
    .sort()
    .map((p) => `${p}\n${dateien[p]}`);
  return sha256(teile.join("\n\u0000\n"));
}

function jsonLesen(dateien: Record<string, string>, pfad: string, befunde: Befund[], pflicht: boolean): any {
  const text = dateien[pfad];
  if (text === undefined) {
    if (pflicht) befunde.push({ stufe: "fehler", text: `Pflichtdatei fehlt: ${pfad}` });
    return undefined;
  }
  try {
    return JSON.parse(text);
  } catch (e) {
    befunde.push({ stufe: "fehler", text: `${pfad} ist kein gültiges JSON: ${(e as Error).message}` });
    return undefined;
  }
}

/** Gemeinsames Wurzelverzeichnis entfernen (ZIP mit Oberordner). */
export function normalisiereDateien(dateien: Record<string, string>): Record<string, string> {
  const pfade = Object.keys(dateien).filter((p) => !/(^|\/)(\.|__MACOSX)/.test(p));
  const manifest = pfade.find((p) => p === "profil.json" || p.endsWith("/profil.json"));
  const praefix = manifest ? manifest.slice(0, manifest.length - "profil.json".length) : "";
  const out: Record<string, string> = {};
  for (const p of pfade) {
    if (!p.startsWith(praefix)) continue;
    out[p.slice(praefix.length)] = dateien[p] ?? "";
  }
  return out;
}

const istText = (v: unknown) => typeof v === "string";
const istObjekt = (v: unknown) => !!v && typeof v === "object" && !Array.isArray(v);
const textListe = (v: unknown) => Array.isArray(v) && v.every(istText);

/** Form der Bedingung „nur_wenn“ (seit Profilformat 1.40): {feld, gleich} oder {feld, nicht_gleich}, Werte einfach */
function nurWennForm(b: unknown): boolean {
  if (!istObjekt(b)) return false;
  const o = b as Record<string, unknown>;
  const einfach = (v: unknown) => Array.isArray(v) && v.length > 0 && v.every((x) => ["string", "number", "boolean"].includes(typeof x));
  const schluessel = Object.keys(o).sort().join(",");
  if (schluessel !== "feld,gleich" && schluessel !== "feld,nicht_gleich") return false;
  return istText(o.feld) && !!o.feld && !String(o.feld).includes("[") && einfach(o.gleich ?? o.nicht_gleich);
}

/** Unterfelder von `feld` (Pfad ab `ab`), die kein Block nennt, obwohl Blöcke andere Unterfelder davon nennen */
function ohneBlock(ab: any, schema: any, feld: string, inBloecken: string[]): string[] {
  if (inBloecken.some((b) => liegtIn(feld, b)) || !inBloecken.some((b) => liegtIn(b, feld))) return [];
  const knoten = teilePfad(feld).reduce((k: any, s) => aufloesen(k?.properties?.[s], schema), aufloesen(ab, schema));
  return Object.keys(knoten?.properties ?? {}).flatMap((k) => {
    const pfad = `${feld}.${k}`;
    return inBloecken.some((b) => liegtIn(b, pfad) || liegtIn(pfad, b)) ? ohneBlock(ab, schema, pfad, inBloecken) : [pfad];
  });
}

/** Form eines Blocks in einem Schritt (seit Profilformat 1.42) */
function blockForm(b: unknown): boolean {
  if (!istObjekt(b)) return false;
  const o = b as Record<string, unknown>;
  const pfade = (v: unknown) => textListe(v) && v.length > 0 && v.every((p) => !!p && !p.includes("["));
  return (
    istText(o.titel) &&
    !!o.titel &&
    pfade(o.felder) &&
    ["uebersicht", "abschnitt", "bedarf"].includes(o.art as string) &&
    (o.zweck === undefined || istText(o.zweck)) &&
    (o.anzeige === undefined || pfade(o.anzeige))
  );
}

/**
 * Strukturprüfung der Darstellungsdatei: Was die App zum Arbeiten braucht, muss vorhanden und richtig
 * typisiert sein. Fehler verhindern die Aktivierung des Profils, statt die Oberfläche später abstürzen zu lassen.
 */
export function pruefeUiStruktur(ui: any, befunde: Befund[]): boolean {
  const vorher = befunde.length;
  const fehler = (text: string) => befunde.push({ stufe: "fehler", text: `Darstellungsdatei: ${text}` });
  if (!istObjekt(ui)) {
    fehler("kein JSON-Objekt.");
    return false;
  }
  if (!Array.isArray(ui.schritte) || ui.schritte.length === 0) fehler("„schritte“ braucht mindestens einen Bearbeitungsschritt.");
  else
    ui.schritte.forEach((s: any, i: number) => {
      if (!istObjekt(s) || !istText(s.id) || !istText(s.titel) || !textListe(s.felder))
        fehler(`Schritt ${i + 1} braucht „id“, „titel“ (Text) und „felder“ (Liste von Feldnamen).`);
      else if (s.einleitung !== undefined && !istText(s.einleitung)) fehler(`Schritt „${s.titel}“: „einleitung“ muss Text sein.`);
      else if (s.bloecke !== undefined && !(Array.isArray(s.bloecke) && s.bloecke.every(blockForm)))
        fehler(
          `Schritt „${s.titel}“: „bloecke“ braucht je Block „titel“ (Text), „felder“ (Liste von Pfaden ohne Listenelemente) und „art“ („uebersicht“, „abschnitt“ oder „bedarf“); „zweck“ ist Text, „anzeige“ eine Liste von Pfaden.`,
        );
    });
  if (!istObjekt(ui.felder)) fehler("„felder“ fehlt oder ist kein Objekt.");
  else
    for (const [pfad, f] of Object.entries(ui.felder)) {
      if (!istObjekt(f)) fehler(`Feld „${pfad}“: Einstellungen müssen ein Objekt sein.`);
      else if ((f as any).label !== undefined && !istText((f as any).label)) fehler(`Feld „${pfad}“: „label“ muss Text sein.`);
      else if ((f as any).reihenfolge !== undefined && !textListe((f as any).reihenfolge))
        fehler(`Feld „${pfad}“: „reihenfolge“ muss eine Liste von Feldnamen sein.`);
      else if ((f as any).schreibhilfe !== undefined && !istText((f as any).schreibhilfe)) fehler(`Feld „${pfad}“: „schreibhilfe“ muss Text sein.`);
      else if ((f as any).bloecke !== undefined && !(Array.isArray((f as any).bloecke) && (f as any).bloecke.every(blockForm)))
        fehler(`Feld „${pfad}“: „bloecke“ hat nicht die Form wie in einem Schritt („titel“, „felder“, „art“; Pfade relativ zum Objekt).`);
      else if ((f as any).verweis !== undefined && !istText((f as any).verweis)) fehler(`Feld „${pfad}“: „verweis“ muss Text sein.`);
      else if ((f as any).nummern !== undefined && !["liste", "meldung"].includes((f as any).nummern))
        fehler(`Feld „${pfad}“: „nummern“ muss „liste“ oder „meldung“ sein.`);
      else if ((f as any).nur_wenn !== undefined && !nurWennForm((f as any).nur_wenn))
        fehler(
          `Feld „${pfad}“: „nur_wenn“ braucht „feld“ (Pfad auf Meldungsebene ohne Listen) und genau eine der Angaben „gleich“ oder „nicht_gleich“ (Liste von Werten).`,
        );
    }
  const r = ui.rollen;
  if (!istObjekt(r)) fehler("Abschnitt „rollen“ fehlt.");
  else {
    for (const k of ["schema_feld", "status_feld", "status_entwurf", "status_final", "sachverhalte"])
      if (!istText(r[k]) || !r[k]) fehler(`Rolle „${k}“ fehlt oder ist kein Text.`);
    for (const [k, v] of Object.entries(r)) {
      if (["sv_textfelder", "sv_analysefelder", "beurteilung_hoch"].includes(k)) {
        if (!textListe(v)) fehler(`Rolle „${k}“ muss eine Liste von Texten sein.`);
      } else if (k === "sv_aenderung" || k === "sv_abschluss") {
        // seit 0.9.4 (KL-2026-W46-01, Profilformat 1.34): ein Pfad oder eine Liste von Pfaden
        if (!istText(v) && !textListe(v)) fehler(`Rolle „${k}“ muss Text oder eine Liste von Texten sein.`);
      } else if (k === "herkunft_kategorie") {
        // seit 0.6.13 (Issue #114, A1): Herkunft → Quellenkategorie
        if (!istObjekt(v) || !Object.values(v as object).every(istText)) fehler(`Rolle „${k}“ muss ein Objekt mit Texten sein.`);
      } else if (!istText(v)) fehler(`Rolle „${k}“ muss Text sein.`);
    }
  }
  if (ui.radare !== undefined) {
    if (!istObjekt(ui.radare)) fehler("„radare“ muss ein Objekt sein.");
    else
      for (const [name, rd] of Object.entries<any>(ui.radare)) {
        if (!istObjekt(rd) || !Number.isInteger(rd.max) || rd.max < 1) fehler(`Radar „${name}“: „max“ muss eine ganze Zahl ab 1 sein.`);
        else if (!Array.isArray(rd.achsen) || !rd.achsen.length) fehler(`Radar „${name}“: „achsen“ fehlen.`);
        else
          rd.achsen.forEach((a: any, i: number) => {
            if (!istObjekt(a) || !istText(a.key) || !istText(a.label) || !textListe(a.stufen))
              fehler(`Radar „${name}“, Achse ${i + 1}: „key“, „label“ und „stufen“ erforderlich.`);
          });
      }
  }
  if (ui.kennsaetze !== undefined && (!istObjekt(ui.kennsaetze) || !Object.values(ui.kennsaetze).every(istText)))
    fehler("„kennsaetze“ muss ein Objekt mit Texten sein.");
  if (ui.lagebild !== undefined) {
    if (!istObjekt(ui.lagebild)) fehler("„lagebild“ muss ein Objekt sein.");
    else if (ui.lagebild.ausgabe_tage !== undefined && !(Number.isInteger(ui.lagebild.ausgabe_tage) && ui.lagebild.ausgabe_tage >= 0))
      fehler("„lagebild.ausgabe_tage“ muss eine ganze Zahl ab 0 sein.");
  }
  if (ui.quellen !== undefined) {
    const q = ui.quellen;
    if (!istObjekt(q)) fehler("„quellen“ muss ein Objekt sein.");
    else {
      const codes = istObjekt(q.kategorien) ? Object.keys(q.kategorien) : [];
      if (!istObjekt(q.kategorien) || !Object.values(q.kategorien).every(istText))
        fehler("„quellen.kategorien“ muss ein Objekt mit Erläuterungen (Text) sein.");
      else if (codes.some((c) => !/^[A-Z]$/.test(c)))
        fehler(`„quellen.kategorien“: Kennungen müssen einzelne Großbuchstaben sein (${codes.filter((c) => !/^[A-Z]$/.test(c)).join(", ")}).`);
      if (q.altkategorien !== undefined && (!istObjekt(q.altkategorien) || !Object.values(q.altkategorien).every(istText)))
        fehler("„quellen.altkategorien“ muss ein Objekt mit Texten sein.");
      for (const k of ["rangfolge_hinweis", "vorlage"]) if (q[k] !== undefined && !istText(q[k])) fehler(`„quellen.${k}“ muss Text sein.`);
      if (q.rangfolge !== undefined) {
        if (!textListe(q.rangfolge)) fehler("„quellen.rangfolge“ muss eine Liste von Kategorien sein.");
        else {
          const unbekannt = q.rangfolge.filter((c: string) => !codes.includes(c));
          const doppelt = q.rangfolge.filter((c: string, i: number) => q.rangfolge.indexOf(c) !== i);
          const fehlend = codes.filter((c) => !q.rangfolge.includes(c));
          if (unbekannt.length) fehler(`„quellen.rangfolge“ nennt unbekannte Kategorien: ${unbekannt.join(", ")}.`);
          if (doppelt.length) fehler(`„quellen.rangfolge“ nennt Kategorien mehrfach: ${[...new Set(doppelt)].join(", ")}.`);
          if (fehlend.length) fehler(`„quellen.rangfolge“ muss jede Kategorie genau einmal nennen; es fehlen: ${fehlend.join(", ")}.`);
        }
      }
    }
  }
  // Sachverhaltskennung und Zeitstrahl (seit 0.6.9, Profilformat 1.23)
  if (ui.kennung !== undefined) {
    const k = ui.kennung;
    if (!istObjekt(k)) fehler("„kennung“ muss ein Objekt sein.");
    else {
      if (k.praefixe !== undefined && (!istObjekt(k.praefixe) || !Object.values(k.praefixe).every(istText)))
        fehler("„kennung.praefixe“ muss ein Objekt mit Texten sein.");
      else
        for (const [herkunft, p] of Object.entries<string>(k.praefixe || {}))
          if (!PRAEFIX_RE.test(p)) fehler(`„kennung.praefixe“: Präfix „${p}“ für „${herkunft}“ ist ungültig (Großbuchstaben und Ziffern, z. B. „DE-TH“).`);
      if (k.standard !== undefined && (!istText(k.standard) || !PRAEFIX_RE.test(k.standard)))
        fehler("„kennung.standard“ muss ein Präfix aus Großbuchstaben und Ziffern sein (z. B. „DE“).");
    }
  }
  if (ui.zeitstrahl !== undefined) {
    const z = ui.zeitstrahl;
    if (!istObjekt(z)) fehler("„zeitstrahl“ muss ein Objekt sein.");
    else {
      if (z.typen !== undefined && (!textListe(z.typen) || !z.typen.length || z.typen.some((t: string) => !t.trim() || /[·|\[\]–]/.test(t))))
        fehler("„zeitstrahl.typen“ muss eine nicht leere Liste von Typen ohne „·“, „|“, „–“ und eckige Klammern sein.");
      for (const k of ["typ_bewertung", "typ_berichtigung"])
        if (z[k] !== undefined && (!istText(z[k]) || (textListe(z.typen) && !z.typen.includes(z[k])))) fehler(`„zeitstrahl.${k}“ muss einer der Typen sein.`);
      if (z.richtwert_je_sachverhalt !== undefined && !(Number.isInteger(z.richtwert_je_sachverhalt) && z.richtwert_je_sachverhalt > 0))
        fehler("„zeitstrahl.richtwert_je_sachverhalt“ muss eine ganze Zahl ab 1 sein.");
    }
  }
  for (const name of ["bewertung_gliederung", "analyse_gliederung"]) {
    const g = ui[name];
    if (g === undefined) continue;
    if (!istObjekt(g)) {
      fehler(`„${name}“ muss ein Objekt sein.`);
      continue;
    }
    for (const art of ["absatz", "zeile"]) {
      if (g[art] === undefined) continue;
      if (!textListe(g[art])) fehler(`„${name}.${art}“ muss eine Liste von Texten sein.`);
      else
        for (const q of g[art])
          try {
            new RegExp(q, "u");
          } catch {
            fehler(`„${name}.${art}“: „${q}“ ist kein gültiger regulärer Ausdruck.`);
          }
    }
    if (g.kurzlabel !== undefined && !(Number.isInteger(g.kurzlabel) && g.kurzlabel >= 0 && g.kurzlabel <= 8))
      fehler(`„${name}.kurzlabel“ muss eine ganze Zahl von 0 bis 8 sein.`);
  }
  return befunde.length === vorher;
}

/**
 * Prüft die Form des Manifests, bevor es weiter gelesen wird; liefert false bei Fehlern. Falsche Datentypen
 * (etwa ein Objekt als Name oder eine Zahl als SOP-Liste) würden sonst erst beim Anzeigen, Exportieren oder
 * im KI-Lauf scheitern, und ein gespeichertes Profil könnte die Profilverwaltung dauerhaft stören.
 */
function pruefeManifestStruktur(m: any, befunde: Befund[]): boolean {
  const vorher = befunde.filter((b) => b.stufe === "fehler").length;
  const fehler = (text: string) => befunde.push({ stufe: "fehler", text: `profil.json: ${text}` });
  const optionalerText = (wert: unknown, name: string) => {
    if (wert !== undefined && wert !== null && !istText(wert)) fehler(`„${name}“ muss ein Text sein.`);
  };
  for (const feld of ["id", "name", "version"] as const) {
    if (m[feld] === undefined || m[feld] === null || m[feld] === "") fehler(`Angabe „${feld}“ fehlt.`);
    else if (!istText(m[feld]) || !m[feld].trim()) fehler(`Angabe „${feld}“ muss ein nicht leerer Text sein.`);
  }
  for (const feld of ["format", "beschreibung", "herausgeber", "lizenz", "ebene", "referenzraum", "kodierleitfaden", "kontakte"]) optionalerText(m[feld], feld);
  if (m.meldung !== undefined) {
    if (!istObjekt(m.meldung)) fehler("„meldung“ muss ein Objekt sein.");
    else {
      for (const feld of ["schema", "ui"])
        if (m.meldung[feld] !== undefined && !(istText(m.meldung[feld]) && m.meldung[feld])) fehler(`„meldung.${feld}“ muss ein Dateipfad (Text) sein.`);
      optionalerText(m.meldung.schema_id, "meldung.schema_id");
      if (m.meldung.eingang_schema_ids !== undefined && !textListe(m.meldung.eingang_schema_ids))
        fehler("„meldung.eingang_schema_ids“ muss eine Liste von Texten sein.");
      if (
        m.meldung.eingang_schemata !== undefined &&
        !(
          istObjekt(m.meldung.eingang_schemata) &&
          Object.values(m.meldung.eingang_schemata).every(
            (e: any) => istObjekt(e) && istText(e.datei) && !!e.datei && (e.gebiet === undefined || (istText(e.gebiet) && !!e.gebiet)),
          )
        )
      )
        fehler("„meldung.eingang_schemata“ braucht je Schemakennung ein Objekt mit „datei“ (Pfad) und optional „gebiet“ (Feldname).");
    }
  }
  if (m.anweisungen !== undefined && (!istObjekt(m.anweisungen) || !Object.values(m.anweisungen).every(istText)))
    fehler("„anweisungen“ muss ein Objekt mit Dateipfaden (Texten) sein.");
  if (m.sop !== undefined) {
    if (!istObjekt(m.sop) || !textListe(m.sop.dateien)) fehler("„sop“ braucht „dateien“ als Liste von Dateipfaden.");
    else optionalerText(m.sop.teil_gemeinsam, "sop.teil_gemeinsam");
  }
  if (
    m.migrationen !== undefined &&
    !(
      Array.isArray(m.migrationen) &&
      m.migrationen.every(
        (g: any) =>
          istObjekt(g) &&
          istText(g.von) &&
          (g.setze === undefined || istObjekt(g.setze)) &&
          (g.ergaenze === undefined || istObjekt(g.ergaenze)) &&
          (g.hinweis === undefined || istText(g.hinweis)) &&
          (g.verfahren === undefined || g.verfahren === "lead-meldung-v2"),
      )
    )
  )
    fehler("„migrationen“ braucht je Eintrag „von“ (Text) und gegebenenfalls „setze“ und „ergaenze“ als Objekte oder „verfahren“ „lead-meldung-v2“.");
  if (m.variablen !== undefined && (!istObjekt(m.variablen) || !Object.values(m.variablen).every(istText)))
    fehler("„variablen“ muss ein Objekt mit Texten sein.");
  if (m.eigene_stellen !== undefined && !textListe(m.eigene_stellen)) fehler("„eigene_stellen“ muss eine Liste von Texten sein.");
  if (m.beispiele !== undefined && !(Array.isArray(m.beispiele) && m.beispiele.every((b: any) => istObjekt(b) && istText(b.titel) && istText(b.ordner))))
    fehler("„beispiele“ braucht je Eintrag „titel“ und „ordner“.");
  if (Array.isArray(m.beispiele) && m.beispiele.some((b: any) => b?.material !== undefined && !(Array.isArray(b.material) && b.material.every(istText))))
    fehler("„beispiele[].material“ ist eine Liste von Ordnern.");
  if (m.modelle !== undefined && (!istObjekt(m.modelle) || !Object.values(m.modelle).every(istText)))
    fehler("„modelle“ muss ein Objekt mit Modellkennungen sein.");
  return befunde.filter((b) => b.stufe === "fehler").length === vorher;
}

export function pruefeUiGegenSchema(ui: UiKonfig, schema: any, befunde: Befund[]) {
  for (const pfad of Object.keys(ui.felder || {})) {
    if (pfad.includes("*")) continue;
    const knoten = unterSchema(
      schema,
      teilePfad(pfad).map((s) => (s === -1 ? 0 : s)),
    );
    if (!knoten) befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Feld „${pfad}“ kommt im Schema nicht vor.` });
  }
  // Verweise (seit Profilformat 1.39): Ziel ist eine Liste, deren Einträge Nummern führen
  for (const [pfad, f] of Object.entries(ui.felder || {})) {
    if (!f.verweis) continue;
    const liste = aufloesen(
      unterSchema(
        schema,
        teilePfad(f.verweis).map((s) => (s === -1 ? 0 : s)),
      ),
      schema,
    );
    if (!liste?.items || !nummerPraefix(liste.items, schema))
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Feld „${pfad}“ verweist auf „${f.verweis}“, keine Liste mit Nummern.` });
  }
  // Bedingung „nur_wenn“ (seit Profilformat 1.40): Bedingungsfeld vorhanden und ein einzelner Wert
  for (const [pfad, f] of Object.entries(ui.felder || {})) {
    if (!f.nur_wenn) continue;
    const ziel = aufloesen(unterSchema(schema, teilePfad(f.nur_wenn.feld)), schema);
    if (!ziel)
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Feld „${pfad}“: Bedingung „nur_wenn“ nennt das unbekannte Feld „${f.nur_wenn.feld}“.` });
    else if (ziel.properties || ziel.items || (Array.isArray(ziel.type) ? ziel.type : [ziel.type]).some((t: unknown) => t === "object" || t === "array"))
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Feld „${pfad}“: Bedingung „nur_wenn“ nennt „${f.nur_wenn.feld}“, kein einzelner Wert.` });
  }
  // Reihenfolge der Unterfelder (seit Profilformat 1.38): unbekannte Namen werden übergangen
  for (const [pfad, f] of Object.entries(ui.felder || {})) {
    if (!f.reihenfolge || pfad.includes("*")) continue;
    const knoten = aufloesen(
      unterSchema(
        schema,
        teilePfad(pfad).map((s) => (s === -1 ? 0 : s)),
      ),
      schema,
    );
    const unbekannt = f.reihenfolge.filter((n) => !knoten?.properties?.[n]);
    if (unbekannt.length)
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Reihenfolge von „${pfad}“ nennt unbekannte Felder: ${unbekannt.join(", ")}.` });
  }
  // Blöcke eines Objekts (seit Profilformat 1.43): bekannte Unterfelder, und keines fällt durch die Einteilung
  for (const [pfad, f] of Object.entries(ui.felder || {})) {
    if (!f.bloecke || pfad.includes("*")) continue;
    const segs = teilePfad(pfad).map((s) => (s === -1 ? 0 : s));
    const objekt = aufloesen(unterSchema(schema, segs), schema);
    const inBloecken = f.bloecke.flatMap((b) => b.felder);
    for (const b of new Set([...inBloecken, ...f.bloecke.flatMap((x) => x.anzeige ?? [])]))
      if (!unterSchema(schema, [...segs, ...teilePfad(b)]))
        befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Feld „${pfad}“: Ein Block nennt „${b}“, kein Unterfeld.` });
    const fehlend = Object.keys(objekt?.properties ?? {}).flatMap((k) => ohneBlock(objekt, schema, k, inBloecken));
    if (fehlend.length)
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Feld „${pfad}“: In keinem Block und daher nicht in der Maske: ${fehlend.join(", ")}.` });
  }
  for (const s of ui.schritte || []) {
    for (const f of s.felder) {
      if (!unterSchema(schema, teilePfad(f)))
        befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Schritt „${s.titel}“ nennt das unbekannte Feld „${f}“.` });
    }
    // Blöcke (seit Profilformat 1.42): bekannte Felder dieses Schritts, und kein Unterfeld fällt durch die Einteilung
    const inBloecken = (s.bloecke ?? []).flatMap((b) => b.felder);
    for (const f of new Set([...inBloecken, ...(s.bloecke ?? []).flatMap((b) => b.anzeige ?? [])]))
      if (!unterSchema(schema, teilePfad(f)) || !s.felder.some((g) => liegtIn(f, g)))
        befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Schritt „${s.titel}“: Ein Block nennt „${f}“, kein Feld dieses Schritts.` });
    for (const f of s.felder) {
      const fehlend = ohneBlock(schema, schema, f, inBloecken);
      if (fehlend.length)
        befunde.push({
          stufe: "warnung",
          text: `Darstellungsdatei: Schritt „${s.titel}“: In keinem Block und daher nicht in der Maske: ${fehlend.join(", ")}.`,
        });
    }
  }
  const r = ui.rollen;
  if (!r) {
    befunde.push({ stufe: "fehler", text: "Darstellungsdatei: Abschnitt „rollen“ fehlt." });
    return;
  }
  const wurzel = aufloesen(schema, schema);
  for (const [rolle, pfad] of Object.entries(r)) {
    if (
      typeof pfad !== "string" ||
      !/^(schema_feld|status_feld|entstehung_feld|land|meldende_stelle|meldezeitpunkt|quellen|zeitstrahl|sachverhalte)$/.test(rolle)
    )
      continue;
    // seit 0.7.0 (UP-2026-W45-02) auch Pfade wie „absender.stelle“
    if (!(pfad.includes(".") ? unterSchema(schema, teilePfad(pfad)) : wurzel?.properties?.[pfad]))
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Rolle „${rolle}“ verweist auf das unbekannte Feld „${pfad}“.` });
  }
  // Rollen der Sachverhaltskennung und des Bezugs (seit 0.6.9): Felder im Element der Sachverhaltsliste
  for (const rolle of ["sv_kennung", "sv_bezug"] as const) {
    const pfad = r[rolle];
    if (pfad && !unterSchema(schema, [...teilePfad(r.sachverhalte), 0, ...teilePfad(pfad)]))
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Rolle „${rolle}“ verweist auf das unbekannte Feld „${pfad}“ im Sachverhalt.` });
  }
  // Felder für Änderung und Abschluss (seit 0.9.4, KL-2026-W46-01, Profilformat 1.34): jeder Pfad im Sachverhalt
  for (const rolle of ["sv_aenderung", "sv_abschluss"] as const) {
    const wert = r[rolle];
    for (const pfad of Array.isArray(wert) ? wert : wert ? [wert] : [])
      if (!unterSchema(schema, [...teilePfad(r.sachverhalte), 0, ...teilePfad(pfad)]))
        befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Rolle „${rolle}“ verweist auf das unbekannte Feld „${pfad}“ im Sachverhalt.` });
  }
  // Herkunftsrolle der meldenden Stelle (seit 0.6.13, Issue #114, A1): Pfad auf Meldungsebene, Kategorien des Profils
  if (r.herkunft && !unterSchema(schema, teilePfad(r.herkunft)))
    befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Rolle „herkunft“ verweist auf das unbekannte Feld „${r.herkunft}“.` });
  if (!r.herkunft && (r.herkunft_standard !== undefined || r.herkunft_kategorie !== undefined))
    befunde.push({
      stufe: "warnung",
      code: "HERKUNFT_OHNE_ROLLE",
      text: "Darstellungsdatei: „herkunft_standard“ oder „herkunft_kategorie“ ohne Rolle „herkunft“; die Angaben bleiben ohne Wirkung.",
    });
  if (r.herkunft_kategorie && typeof r.herkunft_kategorie === "object") {
    const kategorien = Object.keys(ui.quellen?.kategorien || {});
    const unbekannt = Object.entries(r.herkunft_kategorie).filter(([, k]) => !kategorien.includes(k));
    if (unbekannt.length)
      befunde.push({
        stufe: "warnung",
        code: "HERKUNFT_KATEGORIE_UNBEKANNT",
        text: `Darstellungsdatei: „herkunft_kategorie“ nennt Kategorien, die „quellen.kategorien“ nicht führt: ${unbekannt.map(([h, k]) => `${h} → ${k}`).join(", ")}.`,
      });
  }
  if (r.zeitstrahl && !r.sv_kennung)
    befunde.push({
      stufe: "warnung",
      code: "ZEITSTRAHL_OHNE_KENNUNG",
      text: "Darstellungsdatei: Rolle „zeitstrahl“ ohne „sv_kennung“; Zeilen des Zeitstrahls lassen sich dann keinem Sachverhalt zuordnen.",
    });
  // Maschinenlesbare KI-Kennzeichnung (KI-Verordnung Art. 50 Abs. 2, seit 0.5.4): Nur über das Entstehungsfeld trägt
  // eine Meldung als JSON die Angabe „KI-Entwurf“. Fehlt es, ist das kein Fehler des Profils, aber zu wissen.
  const ent = r.entstehung_feld ? wurzel?.properties?.[r.entstehung_feld] : undefined;
  const verfahren = ent ? aufloesen(ent, schema)?.properties?.verfahren : undefined;
  const verfahrenDef = verfahren ? aufloesen(verfahren, schema) : undefined;
  const kiMoeglich = !!verfahrenDef && (!Array.isArray(verfahrenDef.enum) || verfahrenDef.enum.includes("KI-Entwurf"));
  if (!kiMoeglich)
    befunde.push({
      stufe: "hinweis",
      code: "KI_KENNZEICHNUNG_OHNE_ENTSTEHUNGSFELD",
      text: "Darstellungsdatei und Schema: Ohne Entstehungsfeld mit „verfahren“ (Wert „KI-Entwurf“) sind KI-Entwürfe dieses Profils als JSON nicht maschinenlesbar gekennzeichnet; PDF-Metadaten nennen die Herkunft dann „unbekannt“. Siehe docs/KI-VERORDNUNG.md, Abschnitt 6.1.",
    });
  for (const [name, radar] of Object.entries(ui.radare || {})) {
    for (const a of radar.achsen) {
      if (a.stufen.length !== radar.max + 1)
        befunde.push({ stufe: "warnung", text: `Radar „${name}“, Achse ${a.key}: ${a.stufen.length} Stufentexte, erwartet ${radar.max + 1}.` });
    }
  }
}

/** Folge eines fehlenden Pflichtkennsatzes, für die Warnung beim Laden */
const KENNSATZ_FOLGE: Record<PflichtKennsatz, string> = {
  handlungsrelevant: "Fristen in Bewertungstexten erkennt die App dann nicht (Management Summary, Redaktionscheck).",
  aenderung: "Der Redaktionscheck prüft dann keine Änderungsvermerke von Fortschreibungen.",
  abweichung: `Abweichende Bewertungen erkennt der Redaktionscheck dann nicht; Textbaustein und Standardtext Verdichtung nehmen „${KENNSATZ_ERSATZ.abweichung}“.`,
};

/**
 * Pflichtkennsätze der Darstellungsdatei (seit 0.6.3, TP-2026-W44-27, Profilformat 1.20): Fehlt einer, lädt das Profil
 * mit einer Warnung je Kennsatz, statt still auf Ersatztexte der App zu laufen.
 */
function pruefePflichtKennsaetze(ui: UiKonfig, befunde: Befund[]) {
  for (const k of fehlendeKennsaetze(ui))
    befunde.push({
      stufe: "warnung",
      code: "KENNSATZ_FEHLT",
      text: `Darstellungsdatei: Pflichtkennsatz „${k}“ fehlt in „kennsaetze“ (Profilformat 1.20; Vorschlag „${KENNSATZ_ERSATZ[k]}“). ${KENNSATZ_FOLGE[k]}`,
    });
}

/** Vergleicht die Stufentexte der Darstellungsdatei mit Tabellen im Kodierleitfaden (nur Hinweis). */
function pruefeStufentexte(ui: UiKonfig, leitfaden: string | undefined, befunde: Befund[]) {
  if (!leitfaden) return;
  for (const radar of Object.values(ui.radare || {})) {
    for (const achse of radar.achsen) {
      const fehlend = achse.stufen.filter((s) => !leitfaden.includes(s));
      if (fehlend.length && /D\d/.test(achse.label))
        befunde.push({
          stufe: "hinweis",
          text: `Stufentexte ${achse.label.split(" ")[0]}: ${fehlend.length} Text(e) nicht wortgleich im Kodierleitfaden gefunden.`,
        });
    }
  }
}

/** Optionen des Ladens (seit 0.6.3, TP-2026-W44-24) */
export interface LadeOptionen {
  /**
   * Prüfung eines Farbschemas aus profil.json: Fehlertexte, leer = gültig. Die Darstellung liefert sie
   * (`profilFarbschemaFehler` in src/darstellung/thema.ts), die App gibt sie beim Laden mit; der Profilloader kennt die
   * Darstellung nicht. Ohne Prüfung wird ein Farbschema nicht weitergereicht (ungeprüfte Werte nie).
   */
  farbschemaFehler?: (farbschema: unknown) => string[];
}

export async function ladeProfil(rohDateien: Record<string, string>, optionen: LadeOptionen = {}): Promise<LadeErgebnis> {
  const dateien = normalisiereDateien(rohDateien);
  const befunde: Befund[] = [];
  const manifest = jsonLesen(dateien, "profil.json", befunde, true) as ProfilManifest | undefined;
  if (manifest === undefined) return { profil: null, befunde };
  if (!istObjekt(manifest)) {
    befunde.push({ stufe: "fehler", text: "profil.json muss ein JSON-Objekt enthalten." });
    return { profil: null, befunde };
  }
  if (manifest.format !== "lead-profil/1") befunde.push({ stufe: "warnung", text: `Unbekanntes Profilformat „${manifest.format}“ (erwartet lead-profil/1).` });
  const strukturOk = pruefeManifestStruktur(manifest, befunde);
  if (!manifest.meldung?.schema || !manifest.meldung?.ui) {
    befunde.push({ stufe: "fehler", text: "profil.json: Abschnitt „meldung“ mit „schema“ und „ui“ fehlt." });
    return { profil: null, befunde };
  }
  if (!strukturOk) return { profil: null, befunde };
  manifest.variablen = manifest.variablen || {};
  // Modellkennungen ohne Anbieter (seit 0.6.3, TP-2026-W44-26): bis 0.6.2 fielen sie still auf Anthropic
  for (const [rolle, modell] of Object.entries(manifest.modelle || {}))
    if (typeof modell === "string" && !bekannterAnbieter(modell))
      befunde.push({
        stufe: "warnung",
        code: "MODELL_UNBEKANNT",
        text: `profil.json: ${unbekanntesModellText(modell)} Für „${rolle}“ gilt die Vorgabe der App.`,
      });
  // Optionales Farbschema: Fehler sperren das fachliche Profil nicht, das Schema wird dann nicht verwendet
  if (manifest.farbschema !== undefined) {
    const f = optionen.farbschemaFehler?.(manifest.farbschema);
    if (!f) delete manifest.farbschema;
    else if (f.length) {
      befunde.push({ stufe: "warnung", text: `profil.json: Das Farbschema wird nicht verwendet – ${f.join(" ")}` });
      // Ungeprüfte Werte nicht weiterreichen (die Rohdatei und damit die Prüfsumme bleiben unverändert)
      delete manifest.farbschema;
    }
  }

  const schema = jsonLesen(dateien, manifest.meldung.schema, befunde, true);
  const ui = jsonLesen(dateien, manifest.meldung.ui, befunde, true) as UiKonfig | undefined;
  let schemaOk = false;
  if (schema) {
    const f = schemaFehler(schema);
    schemaOk = !f;
    if (f) befunde.push({ stufe: "fehler", text: `Das Meldungsschema ist nicht verwendbar: ${f}` });
    else for (const h of schemaHinweise(schema)) befunde.push({ stufe: "hinweis", text: `Meldungsschema: ${h}` });
    const kennung = schema?.properties?.[ui?.rollen?.schema_feld || "schema"]?.const;
    if (kennung && manifest.meldung.schema_id && kennung !== manifest.meldung.schema_id)
      befunde.push({ stufe: "warnung", text: `Schemakennung im Schema („${kennung}“) weicht von profil.json („${manifest.meldung.schema_id}“) ab.` });
    if (!manifest.meldung.schema_id && kennung) manifest.meldung.schema_id = kennung;
  }
  // Fremde Schemata für die Prüfung von Meldungen anderer Stellen (seit 0.6.19, TP-2026-W44-59); Fehler betreffen nur
  // diese Prüfung, das Profil bleibt nutzbar
  const eingangSchemata: Record<string, { schema: object; gebiet?: string }> = {};
  // Seit Profilformat 1.33 (App 0.8.3, UP-2026-W45-06) auch für die eigene Schemakennung: Das Lagebild prüft Meldungen
  // dieser Kennung dann gegen das Eingangsschema (etwa ohne Liste der Ebenen und Gebiete des Absenders), die Erfassung
  // bleibt beim Profilschema.
  for (const [kennung, e] of Object.entries(manifest.meldung.eingang_schemata || {})) {
    let s: unknown;
    try {
      if (dateien[e.datei] === undefined) throw new Error("Datei fehlt");
      s = JSON.parse(dateien[e.datei]!);
    } catch (x) {
      befunde.push({
        stufe: "warnung",
        text: `Eingangsschema „${kennung}“ (${e.datei}): ${(x as Error).message}. Meldungen dieses Schemas bleiben ungeprüft.`,
      });
      continue;
    }
    const f = schemaFehler(s);
    if (f) {
      befunde.push({
        stufe: "warnung",
        text: `Eingangsschema „${kennung}“ (${e.datei}) ist nicht verwendbar: ${f} Meldungen dieses Schemas bleiben ungeprüft.`,
      });
      continue;
    }
    const k = (s as any)?.properties?.[ui?.rollen?.schema_feld || "schema"]?.const;
    if (k && k !== kennung) befunde.push({ stufe: "warnung", text: `Eingangsschema ${e.datei}: Schemakennung „${k}“ weicht vom Eintrag „${kennung}“ ab.` });
    eingangSchemata[kennung] = { schema: s as object, ...(e.gebiet ? { gebiet: e.gebiet } : {}) };
  }
  const uiOk = ui ? pruefeUiStruktur(ui, befunde) : false;
  // Optionale LEAD-Eingabehilfen: Fehler deaktivieren nur die Hilfen, das Profil bleibt nutzbar
  if (ui && uiOk && ui.feldhilfen !== undefined) {
    const f = feldhilfenFehler(ui.feldhilfen, ui);
    if (f.length) {
      befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Die LEAD-Eingabehilfen werden nicht verwendet – ${f.join(" ")}` });
      delete ui.feldhilfen;
    }
  }
  if (schemaOk && ui && uiOk) pruefeUiGegenSchema(ui, schema, befunde);
  // Links in Einleitungen der Schritte (seit Profilformat 1.38): Ziel muss eine Datei des Pakets sein
  if (ui && uiOk)
    for (const s of ui.schritte)
      for (const ziel of s.einleitung ? einleitungsZiele(s.einleitung) : [])
        if (typeof dateien[ziel] !== "string")
          befunde.push({ stufe: "warnung", text: `Darstellungsdatei: Einleitung des Schritts „${s.titel}“ verlinkt „${ziel}“, das nicht im Paket liegt.` });
  // Bei LEAD-Meldung-v2 sind Kennsätze Felder; die Darstellungsdatei braucht keine (Profilformat 1.33, App 0.8.3)
  if (ui && uiOk && manifest.meldung.schema_id !== "LEAD-Meldung-v2") pruefePflichtKennsaetze(ui, befunde);

  for (const [art, pfad] of Object.entries(manifest.anweisungen || {})) {
    if (pfad && dateien[pfad] === undefined) befunde.push({ stufe: art === "erfassung" ? "fehler" : "warnung", text: `Arbeitsanweisung fehlt: ${pfad}` });
    else if (pfad) {
      // Seit 0.6.4 (TP-2026-W44-33) alle Bereiche gegen die bekannten Schlüssel der jeweiligen Anweisung, nicht nur profil.*
      const bekannt = bekanntePlatzhalter(art as AnweisungsArt, manifest, ui);
      const unbekannt = platzhalterIn(dateien[pfad] ?? "").filter((p) => !bekannt.has(p));
      const ohneVariable = unbekannt.filter((p) => p.startsWith("profil."));
      const sonst = unbekannt.filter((p) => !p.startsWith("profil."));
      if (ohneVariable.length) befunde.push({ stufe: "warnung", text: `${pfad}: Platzhalter ohne Profilvariable: ${ohneVariable.join(", ")}` });
      if (sonst.length)
        befunde.push({
          stufe: "warnung",
          code: "PLATZHALTER_UNBEKANNT",
          text: `${pfad}: Platzhalter, die die App in dieser Arbeitsanweisung nicht füllt: ${sonst.map((x) => `{{${x}}}`).join(", ")} (erscheinen im Prompt als „[nicht angegeben]“).`,
        });
    }
  }
  if (!manifest.anweisungen?.erfassung)
    befunde.push({ stufe: "fehler", text: "profil.json: Arbeitsanweisung für die Erfassung („anweisungen.erfassung“) fehlt." });
  if (manifest.kodierleitfaden && dateien[manifest.kodierleitfaden] === undefined)
    befunde.push({ stufe: "fehler", text: `Kodierleitfaden fehlt: ${manifest.kodierleitfaden}` });
  if (!manifest.kodierleitfaden) befunde.push({ stufe: "fehler", text: "profil.json: Kodierleitfaden fehlt." });

  const sops: Sop[] = [];
  for (const pfad of manifest.sop?.dateien || []) {
    const text = dateien[pfad];
    if (text === undefined) {
      befunde.push({ stufe: "warnung", text: `SOP-Datei fehlt: ${pfad}` });
      continue;
    }
    if (textVorErstemAnker(text))
      befunde.push({ stufe: "warnung", text: `SOP-Datei ${pfad}: Text vor dem ersten Anker wird nicht verwendet (geht keiner KI-Anfrage mit).` });
    sops.push(...zerlegeSops(text, pfad, manifest.sop?.teil_gemeinsam));
  }
  const ids = new Map<string, string>();
  for (const s of sops) {
    if (ids.has(s.id)) befunde.push({ stufe: "fehler", text: `SOP-Kennung „${s.id}“ kommt mehrfach vor (${ids.get(s.id)} und ${s.datei}).` });
    else ids.set(s.id, s.datei);
  }
  const nummern = new Map<string, string>();
  for (const s of sops.filter((x) => x.nummer)) {
    if (nummern.has(s.nummer!))
      befunde.push({ stufe: "warnung", text: `SOP-Nummer „${s.nummer}“ kommt mehrfach vor (${nummern.get(s.nummer!)} und ${s.id}).` });
    else nummern.set(s.nummer!, s.id);
  }
  for (const s of sops)
    for (const a of s.alias || [])
      if (ids.has(a)) befunde.push({ stufe: "warnung", text: `Frühere Kennung „${a}“ von ${s.id} verdeckt einen vorhandenen Abschnitt.` });
  if (manifest.sop?.teil_gemeinsam && !sops.some((s) => s.gemeinsam))
    befunde.push({ stufe: "warnung", text: `Gemeinsamer Teil „${manifest.sop.teil_gemeinsam}“ wurde in den SOP-Dateien nicht gefunden.` });
  if (!manifest.sop)
    befunde.push({ stufe: "hinweis", text: "Das Profil enthält keine SOP. Die KI arbeitet dann nur nach Arbeitsanweisung und Kodierleitfaden." });

  for (const b of manifest.beispiele || []) {
    const praefix = b.ordner.replace(/^\.?\/*/, "").replace(/\/?$/, "/");
    if (!Object.keys(dateien).some((p) => p.startsWith(praefix) && p.toLowerCase().endsWith(".json")))
      befunde.push({ stufe: "warnung", text: `Beispiel „${b.titel}“: Im Ordner ${b.ordner} liegen keine JSON-Dateien.` });
    for (const o of b.material || []) {
      const mp = o.replace(/^\.?\/*/, "").replace(/\/?$/, "/");
      if (!Object.keys(dateien).some((p) => p.startsWith(mp) && p.toLowerCase().endsWith(".json")))
        befunde.push({ stufe: "warnung", text: `Beispiel „${b.titel}“: Im Materialordner ${o} liegen keine JSON-Dateien.` });
    }
  }
  let kontakte: Kontakte | undefined;
  if (manifest.kontakte) {
    const lokal = manifest.kontakte.replace(/\.json$/, ".lokal.json");
    kontakte = jsonLesen(dateien, dateien[lokal] !== undefined ? lokal : manifest.kontakte, befunde, false);
    const ok =
      istObjekt(kontakte) &&
      Array.isArray(kontakte!.stellen) &&
      kontakte!.stellen.every((s: any) => istObjekt(s) && istText(s.name) && istText(s.feld) && (s.email === undefined || istText(s.email)));
    if (kontakte !== undefined && !ok) {
      befunde.push({ stufe: "warnung", text: "Kontakte: „stellen“ braucht je Eintrag „name“ und „feld“ (Text); der Meldestatus entfällt." });
      kontakte = undefined;
    }
  }
  if (ui && uiOk && manifest.kodierleitfaden) pruefeStufentexte(ui, dateien[manifest.kodierleitfaden], befunde);

  if (befunde.some((b) => b.stufe === "fehler") || !schema || !ui) return { profil: null, befunde };
  const hash = await profilHash(dateien);
  return {
    profil: { manifest, schema, ui, dateien, sops, kontakte, ...(Object.keys(eingangSchemata).length ? { eingangSchemata } : {}), hash },
    befunde,
  };
}
