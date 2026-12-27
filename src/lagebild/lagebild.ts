// Modul Lagebild: mehrere Meldungen einlesen, prüfen und gemeinsam auswerten.
// Rekursives Prinzip: Die Meldungen nachgeordneter oder lateraler Stellen ergeben das eigene Lagebild.
// Alles Organisationsspezifische kommt aus Schema, Darstellungsdatei (Rollen, Kennsätze) und Kontakten.

import { istEigeneStelle } from "../kern/ui";
import { migriere } from "../kern/migration";
import { pruefeGegenSchema, type SchemaBefund } from "../kern/validierung";
import { holeWert, teilePfad } from "../kern/pfad";
import { sachverhalte } from "../kern/quellen";
import { enumWerte, unterSchema } from "../kern/schema";
import { eingangsInfo, type EingangsInfo } from "../kern/eingang";
import { istV2, moduleImSchema, referenzBefunde } from "../kern/referenzen";
import { bewertungTextV2 } from "../kern/v2darstellung";
import { erkenneBaustein, type BausteinErkennung, type BausteinInfo } from "../kern/baustein";
import type { Befund, Kontakte, Meldung, Profil } from "../kern/typen";
import { fassungsstand, svSchluessel, type Ueberholung } from "./fassungen";

export interface LagebildDatei {
  name: string;
  text: string;
  importiertAm: string;
}

export interface LagebildEintrag {
  /** Kennung über den Dateiinhalt; gleiche Inhalte werden nur einmal geführt */
  id: string;
  name: string;
  importiertAm: string;
  /** Meldung nach Migration (bei fremdem Schema: unverändert) */
  daten: Meldung;
  herkunft: string;
  /** Hinweise aus der Migration */
  hinweise: string[];
  /** Schemaprüfung gegen das Profil (bei fremdem Schema leer) */
  schema: SchemaBefund[];
  /** Gesetzt, wenn die Meldung einem fremden Schema folgt: dann nur für die KI-Verdichtung */
  fremd: EingangsInfo | null;
  /** Fremde Meldung gegen ihr Schema aus `meldung.eingang_schemata` geprüft (seit 0.6.19, TP-2026-W44-59); Befunde in `schema` */
  fremdGeprueft?: boolean;
  /** Referenzprüfung (Prüfebene 2) bei Meldungen nach LEAD-Meldung-v2 (seit 0.7.0, UP-2026-W45-02); fehlt ohne Befund */
  referenzen?: Befund[];
}

export interface LagebildFehler {
  name: string;
  text: string;
}

/**
 * Material im Lagebild (seit 0.8.2, UP-2026-W45-05): Kennzahlen-Bausteine (Thessa, KSNV). Sie sind keine Meldungen:
 * nicht in Meldestatus, Zählern, Sachverhalten, Ausgaben und Redaktionscheck; sie gehen mit der Rolle „material“ an die
 * KI-Verdichtung.
 */
export interface LagebildMaterial {
  /** Inhaltskennung wie bei den Meldungen */
  id: string;
  name: string;
  importiertAm: string;
  /** Prüfung gegen das eingebettete Schema: gültig, unbekannte Fassung oder Schemabefunde */
  erkennung: BausteinErkennung;
  daten: Record<string, unknown>;
}

export interface SvEintrag {
  eintrag: LagebildEintrag;
  index: number;
  sv: any;
  land: string;
  stelle: string;
  /** Herkunftsrolle der meldenden Stelle (Rolle „herkunft“, seit 0.6.13); ohne die Rolle leer */
  herkunftsrolle: string;
  bezeichnung: string;
  arten: string[];
  ort: string;
  eintritt: string;
  beurteilung: string;
  tendenz: string;
  bewertungText: string;
  /**
   * Durch Fortschreibung oder Berichtigung überholt (seit 0.9.14, KL-2026-W49-01): bleibt erhalten und nachvollziehbar,
   * zählt aber in Übersichten, Ausgaben und Redaktionscheck nicht mehr (aktuelleSachverhalte)
   */
  ueberholt?: Ueberholung;
}

export type Farbe = "rot" | "orange" | "gelb" | "gruen" | "grau";

/** Kurzkennung über einen Text (FNV-1a, 32 Bit) plus Länge – genügt zum Erkennen doppelter Dateien. */
export function inhaltsKennung(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `${h.toString(16).padStart(8, "0")}-${text.length.toString(16)}`;
}

/**
 * Liest Meldungsdateien ein: Migration und Schemaprüfung nach dem Profil, fremde Schemata erkennen. Kennzahlen-Bausteine
 * stehen seit 0.8.2 (UP-2026-W45-05) als Material in einer eigenen Liste; ihre Schemata reicht der Aufrufer herein
 * (`BAUSTEIN_SCHEMATA` aus src/pipeline/bausteinschemata.ts), ohne sie gilt jede Fassung als unbekannt.
 */
export function einlesen(
  dateien: LagebildDatei[],
  profil: Profil,
  bausteinSchemata: Record<string, Record<string, object>> = {},
): { eintraege: LagebildEintrag[]; fehler: LagebildFehler[]; material: LagebildMaterial[] } {
  const eintraege: LagebildEintrag[] = [];
  const fehler: LagebildFehler[] = [];
  const material: LagebildMaterial[] = [];
  const gesehen = new Set<string>();
  for (const datei of dateien) {
    const id = inhaltsKennung(datei.text);
    if (gesehen.has(id)) continue;
    gesehen.add(id);
    let obj: unknown;
    try {
      obj = JSON.parse(datei.text);
    } catch (e) {
      fehler.push({ name: datei.name, text: `kein gültiges JSON (${(e as Error).message})` });
      continue;
    }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
      fehler.push({ name: datei.name, text: "keine Meldung (erwartet ein JSON-Objekt)" });
      continue;
    }
    // Kennzahlen-Baustein: Material, keine Meldung (vor der Migration, damit er nicht als fremde Meldung gilt)
    const baustein = erkenneBaustein(obj, bausteinSchemata);
    if (baustein) {
      material.push({ id, name: datei.name, importiertAm: datei.importiertAm, erkennung: baustein, daten: obj as Record<string, unknown> });
      continue;
    }
    const mig = migriere(obj, profil);
    const basis = { id, name: datei.name, importiertAm: datei.importiertAm, herkunft: mig.herkunft };
    if (mig.bekannt) {
      const referenzen = referenzBefunde(mig.daten, profil.ui, moduleImSchema(profil.schema));
      eintraege.push({
        ...basis,
        daten: mig.daten,
        hinweise: mig.hinweise,
        // Eingangsschema der eigenen Kennung, falls das Profil eines nennt (seit 0.8.3, Profilformat 1.33)
        schema: pruefeGegenSchema(eigenesEingangsschema(profil) ?? profil.schema, mig.daten, profil.ui),
        fremd: null,
        ...(referenzen.length ? { referenzen } : {}),
      });
      continue;
    }
    const info = eingangsInfo(obj, profil);
    if (!info) {
      fehler.push({ name: datei.name, text: "keine Meldung nach diesem Profil und keine erkennbare Liste von Sachverhalten" });
      continue;
    }
    const es = profil.eingangSchemata?.[info.schema];
    eintraege.push({
      ...basis,
      daten: obj,
      hinweise: [],
      schema: es ? pruefeGegenSchema(es.schema, obj, profil.ui) : [],
      fremd: info,
      ...(es ? { fremdGeprueft: true } : {}),
      ...(referenzBefunde(obj).length ? { referenzen: referenzBefunde(obj) } : {}),
    });
  }
  return { eintraege, fehler, material };
}

/**
 * Eingangsschema für Meldungen der eigenen Schemakennung (seit 0.8.3, Profilformat 1.33, UP-2026-W45-06): weiter gefasst
 * als das Profilschema, etwa ohne Liste der Ebenen und Gebiete des Absenders; ohne Eintrag undefined.
 */
export function eigenesEingangsschema(profil: Profil): object | undefined {
  const id = profil.manifest.meldung?.schema_id;
  return id ? profil.eingangSchemata?.[id]?.schema : undefined;
}

/** Prüfstand eines Bausteins in Worten */
export function materialPruefstand(m: LagebildMaterial): string {
  const e = m.erkennung;
  if (e.status === "gueltig") return "Schema erfüllt";
  if (e.status === "unbekannte_fassung") return `Fassung „${e.fassung || "ohne Angabe"}“ unbekannt, nicht geprüft`;
  return `${e.befunde.length} Schemabefund${e.befunde.length === 1 ? "" : "e"}`;
}

/** Gültige Bausteine für die Rechenhilfe (Reihenfolge wie geladen) */
export function bausteineFuerLagebild(material: LagebildMaterial[]): { name: string; info: BausteinInfo; daten: Record<string, any> }[] {
  return material.flatMap((m) => (m.erkennung.status === "gueltig" ? [{ name: m.name, info: m.erkennung.info, daten: m.daten as Record<string, any> }] : []));
}

const IGNORIEREN = /(^|\/)(__MACOSX|\.)/;

/** Dateiauswahl oder Ablage: JSON-Dateien direkt, ZIP-Archive mit ihren JSON-Dateien. */
export const GRENZEN = { dateien: 500, bytesJeDatei: 20 * 1024 * 1024, bytesGesamt: 100 * 1024 * 1024 };

export async function dateienAusAuswahl(liste: File[]): Promise<{ dateien: LagebildDatei[]; fehler: LagebildFehler[] }> {
  const dateien: LagebildDatei[] = [];
  const fehler: LagebildFehler[] = [];
  const jetzt = new Date().toISOString();
  let gesamt = 0;
  // Grenzen vor der Verarbeitung: Anzahl, Größe je Datei und entpackte Gesamtgröße
  const passt = (name: string, bytes: number): boolean => {
    if (dateien.length >= GRENZEN.dateien) {
      fehler.push({ name, text: `mehr als ${GRENZEN.dateien} Dateien; der Rest wird nicht eingelesen` });
      return false;
    }
    if (bytes > GRENZEN.bytesJeDatei) {
      fehler.push({ name, text: "größer als 20 MB" });
      return false;
    }
    if (gesamt + bytes > GRENZEN.bytesGesamt) {
      fehler.push({ name, text: "Gesamtgröße über 100 MB; nicht eingelesen" });
      return false;
    }
    gesamt += bytes;
    return true;
  };
  for (const f of liste) {
    const endung = f.name.toLowerCase().split(".").pop();
    if (endung === "json") {
      if (passt(f.name, f.size)) dateien.push({ name: f.name, text: await f.text(), importiertAm: jetzt });
    } else if (endung === "zip") {
      try {
        // jszip erst bei Bedarf laden (seit 0.6.5, TP-2026-W44-18): nicht im Haupt-JavaScript
        const { default: JSZip } = await import("jszip");
        const zip = await JSZip.loadAsync(await f.arrayBuffer());
        const json = Object.values(zip.files).filter((z) => !z.dir && /\.json$/i.test(z.name) && !IGNORIEREN.test(z.name));
        if (!json.length) fehler.push({ name: f.name, text: "das Archiv enthält keine JSON-Dateien" });
        // Vollständigen Pfad im Archiv behalten: Nord/meldung.json und Sued/meldung.json bleiben unterscheidbar
        for (const z of json) {
          const name = `${f.name.replace(/\.zip$/i, "")}/${z.name}`;
          const entpackt = Number((z as any)._data?.uncompressedSize) || 0;
          if (!passt(name, entpackt)) continue;
          const text = await z.async("string");
          if (!entpackt && !passt(name, text.length)) continue;
          dateien.push({ name, text, importiertAm: jetzt });
        }
      } catch (e) {
        fehler.push({ name: f.name, text: `ZIP nicht lesbar (${(e as Error).message})` });
      }
    } else {
      fehler.push({ name: f.name, text: "nur JSON-Dateien oder ZIP-Archive mit JSON-Dateien" });
    }
  }
  return { dateien, fehler };
}

/**
 * Beispiel mit Meldungen und, seit 0.8.2 (Profilformat 1.32, UP-2026-W45-05), den Ordnern unter „material“
 * (Kennzahlen-Bausteine), die „Beispiel laden“ zusätzlich holt.
 */
export function beispielMitMaterial(profil: Profil, b: { ordner: string; material?: string[] }): LagebildDatei[] {
  return [b.ordner, ...(b.material ?? [])].flatMap((o) => beispielDateien(profil, o));
}

/** Beispieldatensätze aus dem Profilpaket (Manifest „beispiele“). */
export function beispielDateien(profil: Profil, ordner: string): LagebildDatei[] {
  const praefix = ordner.replace(/^\.?\/*/, "").replace(/\/?$/, "/");
  const jetzt = new Date().toISOString();
  return Object.keys(profil.dateien)
    .filter((p) => p.startsWith(praefix) && p.toLowerCase().endsWith(".json"))
    .sort()
    .map((p) => ({ name: p.slice(praefix.length), text: profil.dateien[p] ?? "", importiertAm: jetzt }));
}

/**
 * Eine Beispielmeldung für die Erfassung (seit 0.9.20): aus dem ersten Beispiel des Profils die Meldung der eigenen
 * Stelle, sonst die erste mit Sachverhalten. Ohne Beispiel undefined, die Erfassung bietet dann keins an.
 */
export function beispielMeldung(profil: Profil): { datei: LagebildDatei; titel: string; hinweis?: string } | undefined {
  const r = profil.ui.rollen;
  for (const b of profil.manifest.beispiele ?? []) {
    const meldungen = beispielDateien(profil, b.ordner).flatMap((datei) => {
      try {
        const daten = JSON.parse(datei.text);
        return Array.isArray(daten?.[r.sachverhalte]) && daten[r.sachverhalte].length ? [{ datei, daten }] : [];
      } catch {
        return [];
      }
    });
    const eigene = meldungen.find((m) => r.meldende_stelle && istEigeneStelle(holeWert(m.daten, r.meldende_stelle), profil.manifest));
    const wahl = eigene ?? meldungen[0];
    if (wahl) return { datei: wahl.datei, titel: b.titel, hinweis: b.hinweis };
  }
  return undefined;
}

const text = (v: unknown) => (v === null || v === undefined ? "" : String(v));

export function landVon(e: LagebildEintrag, profil: Profil): string {
  const r = profil.ui.rollen;
  if (e.fremd) return e.fremd.land;
  return r.land ? text(holeWert(e.daten, r.land)).trim() : "";
}

export function stelleVon(e: LagebildEintrag, profil: Profil): string {
  const r = profil.ui.rollen;
  if (e.fremd) return e.fremd.stelle;
  return r.meldende_stelle ? text(holeWert(e.daten, r.meldende_stelle)).trim() : "";
}

export function zeitpunktVon(e: LagebildEintrag, profil: Profil): string {
  const r = profil.ui.rollen;
  if (e.fremd) return e.fremd.zeitpunkt;
  return r.meldezeitpunkt ? text(holeWert(e.daten, r.meldezeitpunkt)) : "";
}

export function statusVon(e: LagebildEintrag, profil: Profil): string {
  return e.fremd ? "" : text(holeWert(e.daten, profil.ui.rollen.status_feld));
}

/**
 * Herkunftsrolle der meldenden Stelle (seit 0.6.13, Issue #114, A1): Wert des Felds der Rolle „herkunft“, ohne Wert
 * „herkunft_standard“. Ohne die Rolle leer; dann zeigt das Lagebild keine Herkunft.
 */
export function herkunftsrolleVon(e: LagebildEintrag, profil: Profil): string {
  const r = profil.ui.rollen;
  if (!r.herkunft) return "";
  const v = holeWert(e.daten, r.herkunft);
  const w = typeof v === "string" || typeof v === "number" ? String(v).trim() : "";
  return w || (r.herkunft_standard ?? "").trim();
}

/** Quellenkategorie zu einer Herkunft nach „herkunft_kategorie“; ohne Zuordnung leer. */
export function herkunftsrolleKategorie(profil: Profil, herkunft: string): string {
  const k = profil.ui.rollen.herkunft_kategorie;
  return k && Object.prototype.hasOwnProperty.call(k, herkunft) ? String(k[herkunft]) : "";
}

/** Herkunft für Anzeige und Ausgaben: Wert und, falls zugeordnet, Kategorie, z. B. „Betreiber (B)“. */
export function herkunftsrolleAnzeige(profil: Profil, herkunft: string): string {
  if (!profil.ui.rollen.herkunft) return "";
  const kat = herkunftsrolleKategorie(profil, herkunft);
  return `${herkunft || "keine Angabe"}${kat ? ` (${kat})` : ""}`;
}

/** Vorkommende Herkunftswerte der Meldungen in der Reihenfolge des ersten Auftretens; „“ steht für keine Angabe. */
export function herkunftsrolleWerte(eintraege: LagebildEintrag[], profil: Profil): string[] {
  if (!profil.ui.rollen.herkunft) return [];
  return [...new Set(eintraege.map((e) => herkunftsrolleVon(e, profil)))];
}

/** Meldungen ohne die ausgeblendeten Herkunftswerte (Filter des Lagebilds); ohne Rolle unverändert. */
export function nachHerkunftsrolle(eintraege: LagebildEintrag[], profil: Profil, ausgeblendet: ReadonlySet<string>): LagebildEintrag[] {
  if (!profil.ui.rollen.herkunft || !ausgeblendet.size) return eintraege;
  return eintraege.filter((e) => !ausgeblendet.has(herkunftsrolleVon(e, profil)));
}

/** Kurzbezeichnung der meldenden Stelle für Listen: Land (falls vorhanden) und Stelle. */
export function absender(e: LagebildEintrag, profil: Profil): string {
  const land = landVon(e, profil);
  const stelle = stelleVon(e, profil);
  if (land && stelle && !stelle.startsWith(land)) return `${land} · ${stelle}`;
  return stelle || land || e.name;
}

/**
 * Absender für Überschriften der Oberfläche (seit UX-2026-W45-04): kurz der Wert der Rolle „land“ (Land/Bund), als
 * Zusatz der volle Name der Stelle; ohne Land die Stelle bzw. der Dateiname. Ausgaben verwenden weiter absender().
 */
export function absenderTeile(e: LagebildEintrag, profil: Profil): { kurz: string; zusatz: string } {
  const land = landVon(e, profil);
  const stelle = stelleVon(e, profil);
  if (land) return { kurz: land, zusatz: stelle && stelle !== land ? stelle : "" };
  return { kurz: stelle || e.name, zusatz: "" };
}

function arten(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(text).filter(Boolean);
  return text(v) ? [text(v)] : [];
}

/**
 * Alle Sachverhalte der Meldungen im Profilschema, flach mit Herkunft; seit 0.9.14 (KL-2026-W49-01) mit der Angabe, ob
 * eine nachfolgende Fassung sie überholt (lagebild/fassungen.ts).
 */
export function alleSachverhalte(eintraege: LagebildEintrag[], profil: Profil): SvEintrag[] {
  const r = profil.ui.rollen;
  const wert = (sv: any, rolle?: string) => (rolle ? text(holeWert(sv, rolle)) : "");
  const stand = fassungsstand(eintraege, profil);
  const out: SvEintrag[] = [];
  for (const e of eintraege) {
    if (e.fremd) continue;
    sachverhalte(e.daten, profil.ui).forEach((sv, index) => {
      out.push({
        eintrag: e,
        index,
        sv,
        land: landVon(e, profil),
        stelle: stelleVon(e, profil),
        herkunftsrolle: herkunftsrolleVon(e, profil),
        bezeichnung: wert(sv, r.sv_bezeichnung).trim(),
        arten: r.sv_art ? arten(holeWert(sv, r.sv_art)) : [],
        ort: wert(sv, r.sv_ort),
        eintritt: wert(sv, r.sv_eintritt),
        beurteilung: wert(sv, r.sv_beurteilung),
        tendenz: wert(sv, r.sv_tendenz),
        // LEAD-Meldung-v2 (seit 0.8.3, UP-2026-W45-06): ohne Textfeld aus den Feldern erzeugt, in der Form der Kennsätze
        bewertungText: r.sv_bewertung_text ? wert(sv, r.sv_bewertung_text) : istV2(e.daten, profil.ui) ? bewertungTextV2(sv) : "",
        ...(stand.sachverhalte.has(svSchluessel(e.id, index)) ? { ueberholt: stand.sachverhalte.get(svSchluessel(e.id, index)) } : {}),
      });
    });
  }
  return out;
}

/** Nur die aktuellen Stände: ohne Sachverhalte, die eine Fortschreibung oder Berichtigung überholt (seit 0.9.14, KL-2026-W49-01) */
export function aktuelleSachverhalte(eintraege: LagebildEintrag[], profil: Profil): SvEintrag[] {
  return alleSachverhalte(eintraege, profil).filter((s) => !s.ueberholt);
}

export function svKennung(s: SvEintrag, profil: Profil): string {
  return `${absender(s.eintrag, profil)} · ${s.bezeichnung || "(ohne Bezeichnung)"}`;
}

function aufzaehlung(profil: Profil, rolle?: string): string[] {
  if (!rolle) return [];
  const k = unterSchema(profil.schema, [profil.ui.rollen.sachverhalte, 0, ...teilePfad(rolle)]);
  return (enumWerte(k) || []).filter((w) => typeof w === "string" && w !== "") as string[];
}

/** Beurteilungsstufen aufsteigend nach Schwere (Reihenfolge der Aufzählung im Schema). */
export function beurteilungsStufen(profil: Profil): string[] {
  return aufzaehlung(profil, profil.ui.rollen.sv_beurteilung);
}

export function tendenzStufen(profil: Profil): string[] {
  return aufzaehlung(profil, profil.ui.rollen.sv_tendenz);
}

export function schwere(profil: Profil, beurteilung: string): number {
  return beurteilungsStufen(profil).indexOf(beurteilung);
}

/** Rang einer Beurteilung für die Darstellung: 3 höchste Stufe, 2 und 1 die beiden darunter, 0 jede weitere */
export type Rang = 0 | 1 | 2 | 3;

/**
 * Rang einer Beurteilung nach der Reihenfolge der Aufzählung (seit 0.6.5, TP-2026-W44-16); undefined ohne gültige
 * Stufe. Die Oberfläche färbt danach (Attribut data-rang), nicht nach den Wörtern eines bestimmten Profils.
 */
export function rangBeurteilung(profil: Profil, beurteilung: unknown): Rang | undefined {
  const stufen = beurteilungsStufen(profil);
  const i = typeof beurteilung === "string" ? stufen.indexOf(beurteilung) : -1;
  if (i < 0) return undefined;
  const abstand = stufen.length - 1 - i;
  return abstand === 0 ? 3 : abstand === 1 ? 2 : abstand === 2 ? 1 : 0;
}

export function farbeBeurteilung(profil: Profil, beurteilung: string): Farbe {
  const rang = rangBeurteilung(profil, beurteilung);
  return rang === 3 ? "rot" : rang === 2 ? "orange" : rang === 1 ? "gelb" : "grau";
}

export function verschaerfungsWert(profil: Profil): string | undefined {
  const r = profil.ui.rollen;
  if (r.tendenz_verschaerfung) return r.tendenz_verschaerfung;
  const t = tendenzStufen(profil);
  const letzter = t[t.length - 1];
  return t.length > 1 && letzter !== r.tendenz_entspannung ? letzter : undefined;
}

/** Tendenz für die Darstellung (seit 0.6.5, TP-2026-W44-16, Attribut data-tendenz): Entspannung, Verschärfung oder keine */
export function signalTendenz(profil: Profil, tendenz: unknown): "entspannung" | "verschaerfung" | undefined {
  if (typeof tendenz !== "string" || !tendenz) return undefined;
  if (tendenz === profil.ui.rollen.tendenz_entspannung) return "entspannung";
  return tendenz === verschaerfungsWert(profil) ? "verschaerfung" : undefined;
}

/** Rot bei Verschärfung, Grün bei Entspannung, sonst grau; seit UX-2026-W46-04 auch die mittleren Stufen grau statt
 * gelb, damit sie nicht wie die Beurteilung „geringfügig“ gelesen werden */
export function farbeTendenz(profil: Profil, tendenz: string): Farbe {
  if (tendenz && tendenz === profil.ui.rollen.tendenz_entspannung) return "gruen";
  if (tendenz && tendenz === verschaerfungsWert(profil)) return "rot";
  return "grau";
}

/** Sortiert nach Schwere der Beurteilung (höchste zuerst), sonst stabil. */
export function nachSchwere(svs: SvEintrag[], profil: Profil): SvEintrag[] {
  const stufen = beurteilungsStufen(profil);
  return [...svs].sort((a, b) => stufen.indexOf(b.beurteilung) - stufen.indexOf(a.beurteilung));
}

export function zaehle(werte: string[]): [string, number][] {
  const m = new Map<string, number>();
  for (const w of werte) {
    const k = w || "(keine Angabe)";
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "de"));
}

export interface Kennzahlen {
  meldungen: number;
  fremd: number;
  sachverhalte: number;
  /** Überholte Fassungen von Sachverhalten, nicht in den Zahlen (seit 0.9.14, KL-2026-W49-01) */
  ueberholt: number;
  hoch: { stufe: string; anzahl: number; farbe: Farbe }[];
  verschaerfung?: { wert: string; anzahl: number };
  schemaAbweichungen: number;
  entwuerfe: number;
}

/**
 * Hohe Beurteilungsstufen, schwerste zuerst: aus „beurteilung_hoch“ des Profils, sonst die beiden höchsten Stufen
 * des Schemas (abgeleitet = true). Kennzahlen und Redaktionscheck verwenden dieselbe Regel.
 */
export function hochStufen(profil: Profil): { stufen: string[]; abgeleitet: boolean } {
  const r = profil.ui.rollen;
  const alle = beurteilungsStufen(profil);
  const abgeleitet = !r.beurteilung_hoch?.length;
  const stufen = (abgeleitet ? alle.slice(-2) : r.beurteilung_hoch!).slice().sort((a, b) => alle.indexOf(b) - alle.indexOf(a));
  return { stufen, abgeleitet };
}

export function kennzahlen(eintraege: LagebildEintrag[], profil: Profil): Kennzahlen {
  const alle = alleSachverhalte(eintraege, profil);
  // Nur aktuelle Stände (seit 0.9.14, KL-2026-W49-01): überholte Fassungen zählen nicht doppelt
  const svs = alle.filter((s) => !s.ueberholt);
  const r = profil.ui.rollen;
  const hoch = hochStufen(profil).stufen;
  const vs = verschaerfungsWert(profil);
  return {
    meldungen: eintraege.filter((e) => !e.fremd).length,
    fremd: eintraege.filter((e) => e.fremd).length,
    sachverhalte: svs.length,
    ueberholt: alle.length - svs.length,
    hoch: hoch.map((stufe) => ({ stufe, anzahl: svs.filter((s) => s.beurteilung === stufe).length, farbe: farbeBeurteilung(profil, stufe) })),
    verschaerfung: vs ? { wert: vs, anzahl: svs.filter((s) => s.tendenz === vs).length } : undefined,
    schemaAbweichungen: eintraege.filter((e) => e.schema.length).length,
    entwuerfe: eintraege.filter((e) => !e.fremd && statusVon(e, profil) === r.status_entwurf).length,
  };
}

export interface StatusZeile {
  name: string;
  feld: string;
  email?: string;
  eintraege: LagebildEintrag[];
}

/** Meldestatus nach der Kontaktliste des Profils: Wer hat gemeldet, wer noch nicht? */
export function meldestatus(eintraege: LagebildEintrag[], profil: Profil): { zeilen: StatusZeile[]; weitere: LagebildEintrag[] } | null {
  const k = profil.kontakte;
  if (!k?.stellen?.length) return null;
  const zugeordnet = new Set<string>();
  const zeilen = k.stellen.map((s) => {
    const treffer = eintraege.filter((e) => {
      const wert = e.fremd ? (s.feld === profil.ui.rollen.land || s.feld === "land" ? e.fremd.land : e.fremd.stelle) : text(holeWert(e.daten, s.feld));
      return wert.trim() === s.name;
    });
    treffer.forEach((e) => zugeordnet.add(e.id));
    return { name: s.name, feld: s.feld, email: s.email, eintraege: treffer };
  });
  return { zeilen, weitere: eintraege.filter((e) => !zugeordnet.has(e.id)) };
}

export function istPlatzhalterAdresse(email?: string): boolean {
  return !email || /\.invalid$|@beispiel\.|example\./i.test(email);
}

/** Betreff und Text der Erinnerung an eine Stelle nach der Vorlage des Profils ({name}/{land} = Name der Stelle) */
export function erinnerungText(zeile: StatusZeile, kontakte?: Kontakte): { betreff: string; text: string } {
  const vorlage = kontakte?.erinnerung || {
    betreff: "Erinnerung: Meldung {name}",
    text: "Guten Tag,\n\nfür den aktuellen Berichtszeitraum liegt noch keine Meldung aus {name} vor.\n\nMit freundlichen Grüßen",
  };
  const ersetze = (s: string) => s.replace(/\{name\}|\{land\}/g, zeile.name);
  return { betreff: ersetze(vorlage.betreff), text: ersetze(vorlage.text) };
}

export function erinnerungMailto(zeile: StatusZeile, kontakte?: Kontakte): string {
  const { betreff, text } = erinnerungText(zeile, kontakte);
  return `mailto:${encodeURIComponent(zeile.email || "")}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;
}

/**
 * Eine Erinnerung an alle offenen Stellen (seit UX-2026-W45-07): ein E-Mail-Entwurf mit allen echten Adressen in Bcc,
 * damit die Stellen einander nicht sehen. {name}/{land} der Vorlage werden zu „Ihrer Stelle“. Ohne echte Adresse null.
 */
export function sammelErinnerungMailto(zeilen: StatusZeile[], kontakte?: Kontakte): { href: string; anzahl: number } | null {
  const adressen = [...new Set(zeilen.filter((z) => !z.eintraege.length && !istPlatzhalterAdresse(z.email)).map((z) => z.email!.trim()))];
  if (!adressen.length) return null;
  const vorlage = kontakte?.erinnerung || {
    betreff: "Erinnerung: Meldung {name}",
    text: "Guten Tag,\n\nfür den aktuellen Berichtszeitraum liegt noch keine Meldung aus {name} vor.\n\nMit freundlichen Grüßen",
  };
  const ersetze = (t: string) => t.replace(/\{name\}|\{land\}/g, "Ihrer Stelle");
  return {
    href: `mailto:?bcc=${adressen.map(encodeURIComponent).join(",")}&subject=${encodeURIComponent(ersetze(vorlage.betreff))}&body=${encodeURIComponent(ersetze(vorlage.text))}`,
    anzahl: adressen.length,
  };
}

/** Alter einer Meldung in Worten („vor 3 Stunden“, „vor 2 Tagen“); leer ohne lesbaren Zeitpunkt oder in der Zukunft */
export function alterText(zeitpunkt: Date | null | undefined, jetzt: Date): string {
  if (!zeitpunkt) return "";
  const minuten = Math.floor((jetzt.getTime() - zeitpunkt.getTime()) / 60000);
  if (minuten < 0) return "";
  if (minuten < 60) return "vor weniger als 1 Stunde";
  const stunden = Math.floor(minuten / 60);
  if (stunden < 24) return `vor ${stunden} Stunde${stunden === 1 ? "" : "n"}`;
  const tage = Math.floor(stunden / 24);
  return `vor ${tage} Tag${tage === 1 ? "" : "en"}`;
}

/** Mehrere Meldungen derselben Stelle: mögliche Fortschreibung, Gefahr der Doppelzählung (A.7.1). */
export function mehrfachMeldungen(eintraege: LagebildEintrag[], profil: Profil): { stelle: string; eintraege: LagebildEintrag[] }[] {
  const gruppen = new Map<string, LagebildEintrag[]>();
  for (const e of eintraege) {
    const schluessel = absender(e, profil);
    if (!schluessel || schluessel === e.name) continue;
    gruppen.set(schluessel, [...(gruppen.get(schluessel) || []), e]);
  }
  return [...gruppen.entries()]
    .filter(([, liste]) => liste.length > 1)
    .map(([stelle, liste]) => ({ stelle, eintraege: [...liste].sort((a, b) => zeitpunktVon(a, profil).localeCompare(zeitpunktVon(b, profil))) }));
}

/** Datum „JJJJ-MM-TT“ in N Tagen (lokale Zeit). */
export function inTagen(tage: number, ab = new Date()): string {
  const d = new Date(ab.getFullYear(), ab.getMonth(), ab.getDate() + tage);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
