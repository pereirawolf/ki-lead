// Zugriff auf die Darstellungsdatei: Feldeinstellungen, Bezeichnungen, Radare.

import { generischerPfad, holeWert, passtMuster, teilePfad, type Segment } from "./pfad";
import type { FeldUi, LagebildVerweis, NurWenn, Profil, RadarDef, UiKonfig } from "./typen";

export function feldUi(ui: UiKonfig, generisch: string): FeldUi {
  const direkt = ui.felder[generisch];
  if (direkt) return direkt;
  for (const [muster, wert] of Object.entries(ui.felder)) {
    if (passtMuster(generisch, muster)) return wert;
  }
  return {};
}

/**
 * Land der meldenden Stelle aus den Profilvariablen: zuerst der Pfad der Rolle „land“ (v2), dann `land` und `kreis` (v1).
 * Eine Regel für KI-Nachbearbeitung (Absender, Gebietsschlüssel) und Gebietssuche der Maske (GK-2026-W51-08).
 */
export function landDesProfils(p: Pick<Profil, "manifest" | "ui">): string {
  const v = p.manifest.variablen ?? {};
  for (const name of [p.ui.rollen.land, "land", "kreis"]) if (name && v[name]) return v[name];
  return "";
}

export function radarFuer(ui: UiKonfig, f: FeldUi): RadarDef | undefined {
  if (!f.radar) return undefined;
  return ui.radare?.[f.radar];
}

/** Menschenlesbare Bezeichnung eines Feldes, ersatzweise der Feldname. */
export function bezeichnung(ui: UiKonfig, generisch: string): string {
  const f = feldUi(ui, generisch);
  if (f.label) return f.label;
  const letzter = generisch.split(".").pop() || generisch;
  return letzter.replace(/\[\]$/, "");
}

/**
 * Bezeichnung einer Rolle für Übersichten (Kennzahlen, Filter, Balken): Zeigt die Rolle auf den Wert eines Objekts
 * (v2: `bewertung.beurteilung.stufe`, `bewertung.tendenz.richtung`, `absender.gebiet.name`), gilt die Bezeichnung des
 * Objekts („Beurteilung“, „Tendenz“, „Gebiet der meldenden Stelle“) statt der des Werts („Stufe“, „Richtung“, „Name“), die
 * nur in der Maske neben dem Objekt verständlich ist (seit 0.9.0).
 */
export function rollenBezeichnung(ui: UiKonfig, generisch: string): string {
  const m = /^(.+)\.(stufe|richtung|name)$/.exec(generisch);
  const eltern = m ? feldUi(ui, m[1]!).label : undefined;
  return eltern || bezeichnung(ui, generisch);
}

/** Pfadbezeichnung für Prüfmeldungen, z. B. „Ereignis/Sachverhalt 1 › Sofortbereich › D1“. */
export function pfadBezeichnung(ui: UiKonfig, pfad: string | Segment[]): string {
  const segs = typeof pfad === "string" ? teilePfad(pfad) : pfad;
  if (segs.length === 0) return "Meldung";
  const teile: string[] = [];
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    const bisher = segs.slice(0, i + 1);
    if (typeof seg === "number") {
      const listenFeld = feldUi(ui, generischerPfad(segs.slice(0, i)));
      const vorher = teile.pop();
      const name = listenFeld.element_label || vorher || "Eintrag";
      teile.push(`${name} ${seg + 1}`);
      continue;
    }
    // Radarachsen: Kurzbezeichnung „D1“ statt langem Label
    const eltern = feldUi(ui, generischerPfad(segs.slice(0, i)));
    const radar = eltern.widget === "radar" ? radarFuer(ui, eltern) : undefined;
    if (radar) {
      const achse = radar.achsen.find((a) => a.key === seg);
      if (achse) {
        const kurz = achse.label.match(/^(D\d+)\b/);
        teile.push(kurz?.[1] ?? achse.label);
        continue;
      }
    }
    teile.push(bezeichnung(ui, generischerPfad(bisher)));
  }
  return teile.join(" › ");
}

/** Radarwerte als Klartext je Achse: „D1 Räumliche Auswirkung: 4 – landesweit“, offene Achsen als „offen“. */
/**
 * Stufen eines Radars je Achse. Ein Wert ist eine ganze Zahl (LEAD-Meldung-v1) oder seit 0.7.3 (UP-2026-W45-03) ein
 * Objekt mit „stufe“ (Radarachse nach LEAD-Meldung-v2, Modul lead-bevoelkerungsschutz); sonst offen (null).
 */
export function radarWerte(wert: unknown): Record<string, number | null> {
  const out: Record<string, number | null> = {};
  if (!wert || typeof wert !== "object" || Array.isArray(wert)) return out;
  for (const [k, v] of Object.entries(wert as Record<string, unknown>)) {
    const s = v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>).stufe : v;
    out[k] = Number.isInteger(s) ? (s as number) : null;
  }
  return out;
}

/** true, wenn die Achsen Objekte nach LEAD-Meldung-v2 sind (mindestens eine Achse ist ein Objekt) */
export function radarAlsObjekte(wert: unknown): boolean {
  return !!wert && typeof wert === "object" && Object.values(wert as Record<string, unknown>).some((v) => !!v && typeof v === "object" && !Array.isArray(v));
}

/**
 * Neuer Radarwert mit geänderter Stufe einer Achse. Bei v2-Achsen bleiben Begründung und Belege erhalten; „status“
 * folgt der Stufe (null → offen, Zahl → belegt, ein Mindestwert bleibt einer). Ein schon gewählter Grund bleibt; fehlt
 * er, setzt die App keinen (seit 0.9.7, bis dahin „sonstiges“): Den Grund wählt, wer die Achse offen lässt
 * (Kodierleitfaden, Grundregel 10), und die Prüfung erinnert daran.
 */
export function radarMitStufe(def: RadarDef, wert: unknown, key: string, stufe: number | null): Record<string, unknown> {
  if (!radarAlsObjekte(wert)) {
    const basis: Record<string, number | null> = {};
    const w = radarWerte(wert);
    for (const a of def.achsen) basis[a.key] = w[a.key] ?? null;
    basis[key] = stufe;
    return basis;
  }
  const alt = (wert as Record<string, any>)[key] ?? {};
  const achse: Record<string, unknown> = { ...alt, stufe };
  if (stufe === null) {
    achse.status = "offen";
    if (typeof alt.offen_grund !== "string" || !alt.offen_grund) delete achse.offen_grund;
  } else {
    achse.status = alt.status === "mindestwert" ? "mindestwert" : "belegt";
    delete achse.offen_grund;
  }
  return { ...(wert as Record<string, unknown>), [key]: achse };
}

export function radarZeilen(def: RadarDef, wert: Record<string, unknown> | undefined, ui?: Pick<UiKonfig, "werte">): string[] {
  const w = radarWerte(wert);
  return def.achsen.map((a) => {
    const v = w[a.key] ?? null;
    const o = wert?.[a.key] && typeof wert[a.key] === "object" ? (wert[a.key] as Record<string, unknown>) : undefined;
    const zusatz =
      o?.status === "mindestwert" ? " (Mindestwert)" : v === null && typeof o?.offen_grund === "string" ? ` (${wertBezeichnung(ui, o.offen_grund)})` : "";
    return `${a.label}: ${v !== null ? `${String(v)}${a.stufen[v] ? ` – ${a.stufen[v]}` : ""}` : "offen"}${zusatz}`;
  });
}

export function istAusgeblendet(ui: UiKonfig, feld: string): boolean {
  return (ui.ausblenden || []).includes(feld);
}

/** Leer im Sinn der Maske: nicht gesetzt, null, leerer Text, leere Liste oder Gruppe nur aus leeren Angaben */
export function istLeererWert(v: unknown): boolean {
  if (v === undefined || v === null) return true;
  if (typeof v === "string") return !v.trim();
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "object") return Object.values(v as Record<string, unknown>).every(istLeererWert);
  return false;
}

/**
 * Ist die Bedingung „nur_wenn“ für die Meldung erfüllt (seit 0.9.13, KL-2026-W46-02)? Ein nicht gesetztes
 * Bedingungsfeld erfüllt „gleich“ nicht und „nicht_gleich“ immer.
 */
export function nurWennErfuellt(b: NurWenn, meldung: unknown): boolean {
  const w = holeWert(meldung, b.feld);
  const leer = w === undefined || w === null || w === "";
  if (b.gleich) return !leer && b.gleich.includes(w);
  return leer || !(b.nicht_gleich ?? []).includes(w);
}

/**
 * Wie zeigt die Maske ein Feld mit „nur_wenn“? „zeigen“ ohne Bedingung oder bei erfüllter Bedingung, sonst
 * „ausblenden“, wenn das Feld leer ist, und „hinweis“, wenn es einen Wert hat (der Wert bleibt, die App löscht nichts).
 */
export function nurWennAnzeige(ui: UiKonfig, generisch: string, meldung: unknown, wert: unknown): "zeigen" | "ausblenden" | "hinweis" {
  const b = feldUi(ui, generisch).nur_wenn;
  if (!b || nurWennErfuellt(b, meldung)) return "zeigen";
  return istLeererWert(wert) ? "ausblenden" : "hinweis";
}

/** Bedingung in Worten: „Ebene ist „Betreiber““ oder „Ebene ist nicht „Kreis“ oder „Land““ */
export function nurWennText(ui: UiKonfig, b: NurWenn): string {
  const werte = (b.gleich ?? b.nicht_gleich ?? []).map((w) => `„${wertBezeichnung(ui, w)}“`);
  const liste = werte.length > 1 ? `${werte.slice(0, -1).join(", ")} oder ${werte[werte.length - 1]}` : (werte[0] ?? "");
  return `${bezeichnung(ui, b.feld)} ist ${b.gleich ? "" : "nicht "}${liste}`;
}

function normalStelle(s: unknown): string {
  return String(s ?? "")
    .normalize("NFC")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Gehört eine meldende Stelle zur eigenen Stelle des Profils? Exakter Vergleich nach Normalisierung
 * (Groß-/Kleinschreibung, Leerraum, Gedankenstriche) mit der Profilvariable und den Aliasnamen
 * in „eigene_stellen“; ein bloßer gleicher Namensanfang genügt nicht.
 */
export function istEigeneStelle(stelle: unknown, manifest: { variablen: Record<string, string>; eigene_stellen?: string[] }): boolean {
  const n = normalStelle(stelle);
  if (!n) return false;
  return [manifest.variablen.meldende_stelle, ...(manifest.eigene_stellen || [])].some((x) => !!x && normalStelle(x) === n);
}

/** Sichere Anzeige eines Werts als Text: Objekte und Listen aus fehlerhaften Dateien bringen die Oberfläche nicht zum Absturz. */
export function alsText(v: unknown): string {
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  return "";
}

/**
 * Anzeigeform der Auswahlwerte von LEAD-Meldung-v2 und ihrer Fachmodule (seit 0.9.7, Entscheidung des Herausgebers vom
 * 21.11.2026): Die Werte im Schema bleiben technisch („ungefaehr“, „nicht_ueberpruefbar“), damit JSON, Arbeitsanweisungen
 * und Schnittstellen unverändert bleiben; Maske und lesbare Ausgaben zeigen Umlaute und Leerzeichen. Ein Profil kann in
 * der Darstellungsdatei unter „werte“ eigene Bezeichnungen festlegen oder diese überschreiben.
 */
export const WERT_BEZEICHNUNGEN: Readonly<Record<string, string>> = {
  amtlich_gemeldet: "amtlich gemeldet",
  bandbreite_ueber_stufengrenze: "Bandbreite über Stufengrenze",
  behoerdenintern: "behördenintern",
  berichtigung_von: "Berichtigung von",
  fortschreibung_von: "Fortschreibung von",
  geschaetzt: "geschätzt",
  gezaehlt: "gezählt",
  kapazitaet: "kapazität",
  kein_beleg: "kein Beleg",
  kein_bezugsgegenstand: "kein Bezugsgegenstand",
  nicht_ausgewertet: "nicht ausgewertet",
  nicht_ueberpruefbar: "nicht überprüfbar",
  oeffentlich: "öffentlich",
  ungefaehr: "ungefähr",
  unveraendert: "unverändert",
  veraendert: "verändert",
  verhaeltnis: "verhältnis",
  zur_freigabe: "zur Freigabe",
  zurueckgezogen: "zurückgezogen",
  zusammenfuehrung: "zusammenführung",
};

/** Anzeigeform eines Auswahlwerts: Bezeichnung des Profils, sonst der App, sonst der Wert selbst */
export function wertBezeichnung(ui: Pick<UiKonfig, "werte"> | undefined, v: unknown): string {
  if (typeof v !== "string") return alsText(v);
  const eigene = ui?.werte?.[v];
  return typeof eigene === "string" && eigene.trim() ? eigene : (WERT_BEZEICHNUNGEN[v] ?? v);
}

/**
 * Fundstelle des Profils für einen Prüfabschnitt als Klammerzusatz „ (…)“, z. B. „ (SOP-LEAD A.7.1, A.7.2)“ oder
 * „ (Teil A, A.7, A.7.1)“; ohne Angabe im Profil leer. Angezeigte Texte nennen Abschnitte nur so (GK-2026-W44-13).
 */
export function verweisKlammer(ui: UiKonfig, art: LagebildVerweis): string {
  const v = ui.lagebild?.verweise?.[art]?.trim();
  return v ? ` (${v})` : "";
}

/**
 * Unterfelder eines Objekts in der Reihenfolge der Darstellungsdatei (`reihenfolge`, seit Profilformat 1.38, App 0.9.10):
 * genannte Felder zuerst in dieser Reihenfolge, übrige danach in der Reihenfolge des Schemas; unbekannte Namen entfallen.
 */
export function ordneFelder(felder: string[], reihenfolge?: string[]): string[] {
  if (!reihenfolge?.length) return felder;
  const vorn = reihenfolge.filter((n, i) => felder.includes(n) && reihenfolge.indexOf(n) === i);
  return [...vorn, ...felder.filter((n) => !vorn.includes(n))];
}
