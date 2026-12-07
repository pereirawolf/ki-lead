// Redaktionscheck für das Lagebild: wertet vorhandene Felder und Kennsätze aus (SOP-LEAD A.3/A.4/A.7/A.8).
// Er ersetzt nicht die fachliche Prüfung: Gleiche Ereignisart heißt nicht gleicher Sachverhalt, und die Zahl
// der Meldungen belegt keine Verschärfung. Ein Abschnitt ohne Befund heißt nur, dass die automatischen Regeln
// dieses Abschnitts nichts gefunden haben; nicht konfigurierte Regeln weist die Abdeckung aus.

import { kennsatz, kennsaetzeAlle, KENNSATZ_ERSATZ, leseFrist, MEHRERE_FRISTEN_HINWEIS, mehrereFristen } from "../kern/kennsaetze";
import { offenePlatzhalter } from "../kern/feldhilfen";
import { holeWert } from "../kern/pfad";
import { bezugVon, istKennungV2 } from "../kern/kennung";
import { quellenHinweise } from "../kern/quellen";
import { bezeichnung } from "../kern/ui";
import { datumDE } from "../kern/ausgabe";
import { isoLokalZuZeitpunkt, tagInZone, zeitpunktDE, zeitpunktInZone, zoneOder } from "../kern/zeit";
import { istV2 } from "../kern/referenzen";
import { BAUSTEIN_FORMATE } from "../kern/baustein";
import { belegachsen } from "../kern/bausteinverdichtung";
import { MODUL_BAUSTEIN, SCHEMA_ID as SCHEMA_V2 } from "../kern/meldung-v2.js";
import { UEBERGREIFEND } from "../kern/v2darstellung";
import { fassungsstand, type KettenBefund } from "./fassungen";
import { zeitDE } from "../kern/baustein";
import type { Profil } from "../kern/typen";
import {
  absender,
  alleSachverhalte,
  hochStufen,
  mehrfachMeldungen,
  statusVon,
  svKennung,
  verschaerfungsWert,
  zeitpunktVon,
  type LagebildEintrag,
  type SvEintrag,
} from "./lagebild";

/** Einstufung: alert = zeitkritisch, warn = zu klären, info = Information, ok = ohne Befund */
export type Klasse = "ok" | "warn" | "alert" | "info";

export interface Zeitfenster {
  sv: SvEintrag;
  text: string;
  datum: Date | null;
  /** „minute“ mit Uhrzeit, „tag“ ohne (Tagesende angenommen) */
  genauigkeit: "minute" | "tag";
  /** Hinweis zur Lesart der Zeitangabe */
  hinweis?: string;
  status: string;
  klasse: Klasse;
}

export interface ArtGruppe {
  art: string;
  liste: SvEintrag[];
  meldungen: number;
  /** Beurteilungen unterscheiden sich */
  abweichend: boolean;
  /** Tendenzen unterscheiden sich (z. B. Stabilisierung und Verschärfung) */
  tendenzAbweichend: boolean;
  /** Tendenzen sind gegenläufig: Entspannung und Verschärfung zugleich */
  tendenzGegenlaeufig: boolean;
  baustein?: string;
}

export interface QuellenBefund {
  eintrag: LagebildEintrag;
  zeilen: string[];
  schema: number;
  quellen: number;
  klasse: Klasse;
}

/** Ein Kennsatz, der vorhanden, aber leer oder ausdrücklich offen ist */
export interface MarkerBefund {
  sv: SvEintrag;
  kennsatz: string;
  art: "leer" | "offen";
  text: string;
}

export interface Pruefstand {
  /** Zeitpunkt, auf den sich Fristen beziehen */
  jetzt: Date;
  /** Beginn der nächsten Ausgabe; ohne Uhrzeit der Tagesbeginn */
  /** null, wenn die Angabe nicht lesbar ist */
  ausgabe: Date | null;
  ausgabeMitUhrzeit: boolean;
  zeitzone: string;
}

export interface Abdeckung {
  /** Meldungen nach dem Schema des Profils (ausgewertet) */
  meldungen: number;
  /** Meldungen fremder Schemata (nicht ausgewertet) */
  fremd: number;
  /** Regeln, die mangels Profilangabe nicht laufen */
  nichtKonfiguriert: string[];
  /** Hinweise zur Lesart, z. B. aus dem Schema abgeleitete Schwelle */
  hinweise: string[];
}

/** Befund zur Sachverhaltskennung (ZS-2026-W44-06): Fortschreibung, Doppelvergabe oder Bezug ins Leere */
export interface KennungsBefund {
  /** fortschreibung: dieselbe Kennung in mehreren Meldungen derselben Stelle (warn);
   *  doppelt: dieselbe Kennung bei verschiedenen Stellen oder mehrfach in einer Meldung (warn);
   *  bezug: Bezug auf eine Kennung, die im Lagebild nicht geladen ist (info) */
  art: "fortschreibung" | "doppelt" | "bezug";
  kennung: string;
  sachverhalte: SvEintrag[];
}

export interface Redaktion {
  stand: Pruefstand;
  zeit: Zeitfenster[];
  gruppen: ArtGruppe[];
  vermerkt: { sv: SvEintrag; text: string }[];
  nachlauf: SvEintrag[];
  abschluss: { sv: SvEintrag; text: string; rueckblick: boolean }[];
  aenderung: { sv: SvEintrag; text: string }[];
  marker: MarkerBefund[];
  /** Mehrere Meldungen derselben Stelle, die sich nicht über die Kennung zuordnen lassen (Rückfall) */
  mehrfach: { stelle: string; eintraege: LagebildEintrag[] }[];
  /** Befunde zur Sachverhaltskennung (seit 0.6.12, nur bei Rolle „sv_kennung“) */
  kennungen: KennungsBefund[];
  /** Kettenbefunde zu Fortschreibung und Berichtigung über `beziehungen` (seit 0.9.14, KL-2026-W49-01) */
  ketten: KettenBefund[];
  kern: { sv: SvEintrag; fehlt: string[] }[];
  /** Für Abschnitt 4 verwendete hohe Beurteilungen */
  hoch: { stufen: string[]; abgeleitet: boolean };
  quellen: QuellenBefund[];
  abdeckung: Abdeckung;
  /** Befunde je Einstufung; zeitkritisch und zu klären bilden die Anzahl */
  uebersicht: { zeitkritisch: number; zuKlaeren: number; info: number };
  /** Befunde je Abschnitt 1–5 (zeitkritisch und zu klären) */
  abschnitte: [number, number, number, number, number];
  /** Zahl der zu bearbeitenden Befunde (zeitkritisch + zu klären) */
  anzahl: number;
}

/** Kurze Antworten, die keinen Abschluss aussagen („Abschluss im Lagebild: nein“) */
const OFFEN = /^(nein|offen|noch offen|noch nicht|nicht abgeschlossen|nicht beendet|kein abschluss|unklar|ausstehend|tbd|k\.\s?a\.|\?|–|-)(?=$|[\s.,;:!?)])/i;

/** Textbaustein nach A.7.2: Bewertungen nebeneinander, mit Urheber, Sachverhalt, Stand und Platz für den tragenden Grund. */
export function abweichungsBaustein(liste: SvEintrag[], profil: Profil): string {
  const prefix = profil.ui.kennsaetze?.abweichung || KENNSATZ_ERSATZ.abweichung;
  const teile = liste
    .filter((s) => s.beurteilung)
    .map((s) => {
      const stand = datumDE(zeitpunktVon(s.eintrag, profil));
      return `${absender(s.eintrag, profil)} (${s.bezeichnung || "ohne Bezeichnung"}${stand ? `, Stand ${stand}` : ""}) „${s.beurteilung}“ – [tragender Grund]`;
    });
  return `${prefix} ${teile.join("; ")}. Ursache: [Bezugsraum / Datenstand / Zielzustand / Maßstab]. Klärend wäre: [Information].`;
}

/**
 * Nächste Ausgabe als „JJJJ-MM-TT“ oder „JJJJ-MM-TTThh:mm“ (Wanduhrzeit der Profilzeitzone) oder als Zeitpunkt.
 * Ohne Uhrzeit reicht der Ausgabetag von beginn bis ende.
 */
function ausgabeAufloesen(a: string | Date, zone: string): { beginn: Date; ende: Date; mitUhrzeit: boolean } | null {
  if (a instanceof Date) return isNaN(a.getTime()) ? null : { beginn: a, ende: a, mitUhrzeit: true };
  const z = isoLokalZuZeitpunkt(a, zone);
  // Nicht lesbare Ausgabe: keine Ersatzzeit, sonst gälte jede künftige Frist still als unkritisch
  if (!z) return null;
  if (z.mitUhrzeit) return { beginn: z.datum, ende: z.datum, mitUhrzeit: true };
  const [j, m, t] = a.slice(0, 10).split("-").map(Number) as [number, number, number];
  return { beginn: z.datum, ende: zeitpunktInZone(j, m, t + 1, 0, 0, zone), mitUhrzeit: false };
}

/** Einstufung einer Frist gegen Prüfzeitpunkt und nächste Ausgabe. */
function fristEinstufen(
  datum: Date | null,
  genauigkeit: "minute" | "tag",
  jetzt: Date,
  aus: { beginn: Date; ende: Date; mitUhrzeit: boolean } | null,
  zone: string,
): [string, Klasse] {
  if (!datum) return ["Datum nicht erkennbar (TT.MM.JJJJ)", "warn"];
  const t = datum.getTime();
  if (t <= jetzt.getTime()) return ["Zeitfenster abgelaufen – Aktualität prüfen", "warn"];
  if (!aus) return ["nächste Ausgabe nicht lesbar – Einstufung offen", "warn"];
  if (t < aus.beginn.getTime()) return ["vor der nächsten Ausgabe – frühere Weitergabe prüfen", "alert"];
  if (aus.mitUhrzeit && t === aus.beginn.getTime()) return ["zeitgleich mit der nächsten Ausgabe – Weitergabe vorher prüfen", "alert"];
  if (!aus.mitUhrzeit && t < aus.ende.getTime()) return ["am Tag der nächsten Ausgabe; deren Uhrzeit ist nicht angegeben – Reihenfolge klären", "warn"];
  if (genauigkeit === "tag" && tagInZone(datum, zone) === tagInZone(aus.beginn, zone))
    return ["am Tag der nächsten Ausgabe, Frist ohne Uhrzeit – Reihenfolge klären", "warn"];
  return ["nach der nächsten Ausgabe – aus dieser Frist kein Anlass für eine frühere Weitergabe", "ok"];
}

/** Beschriftungen der v2-Felder, die bei v1 Kennsätze waren (seit 0.8.3, UP-2026-W45-06) */
export const LABEL_V2 = {
  handlungsrelevant: "Handlungsrelevant bis:",
  abweichung: "Abweichende Bewertung:",
  abschluss: "Abschluss im Lagebild:",
  aenderung: "Änderung zur Vormeldung:",
  neubewertung: "Neubewertung bei",
} as const;

/**
 * Kennsätze für Anzeige und Auswertung: bei Profilen nach LEAD-Meldung-v2 die Beschriftungen der Felder als Vorgabe
 * (Kennsätze sind dort Beschriftungen der Darstellung, Profilformat 1.33), ergänzt um die des Profils; sonst die des Profils.
 */
export function kennsaetzeFuer(profil: Pick<Profil, "manifest" | "ui">): Record<string, string> {
  const eigene = profil.ui.kennsaetze || {};
  return profil.manifest?.meldung?.schema_id === SCHEMA_V2 ? { ...LABEL_V2, ...eigene } : eigene;
}

const listeVon = (x: unknown): any[] => (Array.isArray(x) ? x.filter((y) => y && typeof y === "object") : []);

/** Frist nach LEAD-Meldung-v2 als Zeile und Zeitpunkt; ein Kalendertag gilt bis 23:59 in der Zeitzone */
export function fristV2(f: Record<string, any>, zone: string): { text: string; datum: Date | null; genauigkeit: "minute" | "tag" } {
  const bis = typeof f.bis === "string" ? f.bis.trim() : "";
  let datum: Date | null = null;
  let genauigkeit: "minute" | "tag" = "minute";
  const tag = /^(\d{4})-(\d{2})-(\d{2})$/.exec(bis);
  if (tag) {
    datum = zeitpunktInZone(+tag[1]!, +tag[2]!, +tag[3]!, 23, 59, zone);
    genauigkeit = "tag";
  } else if (bis) {
    const d = new Date(bis);
    datum = Number.isNaN(d.getTime()) ? null : d;
  }
  const teile = [
    `${f.id ? `${f.id}: ` : ""}${zeitDE(bis) || "Termin unbekannt"} – ${String(f.aufgabe ?? "").trim() || "ohne Aufgabe"}`,
    f.adressat ? `, ${String(f.adressat).trim()}` : "",
    f.bedingung ? ` – ${String(f.bedingung).trim()}` : "",
    f.grundlage ? `; Grundlage: ${String(f.grundlage).trim()}` : "",
  ];
  return { text: teile.join(""), datum, genauigkeit };
}

function abweichungTextV2(a: Record<string, any>): string {
  return [
    `${String(a.stelle ?? "").trim() || "Stelle ohne Angabe"} „${a.stufe ?? "keine Angabe"}“ – ${String(a.grund).trim()}`,
    a.ursache ? `Ursache: ${String(a.ursache).trim()}` : "",
    a.klaerend ? `klärend: ${String(a.klaerend).trim()}` : "",
  ]
    .filter(Boolean)
    .join(". ");
}

const istText = (x: unknown): boolean => typeof x === "string" && !!x.trim();

function abschlussTextV2(a: Record<string, any>): string {
  return [
    a.ende ? `Ende ${zeitDE(a.ende)}` : "",
    istText(a.ergebnis) ? `Ergebnis: ${String(a.ergebnis).trim()}` : "",
    a.offene_punkte ? `offen: ${String(a.offene_punkte).trim()}` : "",
    a.nachsorge ? `Nachsorge: ${String(a.nachsorge).trim()}` : "",
  ]
    .filter(Boolean)
    .join("; ");
}

/**
 * Felder für Änderung zur Vormeldung und Abschluss nach LEAD-Meldung-v2: Rollen `sv_aenderung` und `sv_abschluss`
 * (Profilformat 1.34, seit 0.9.4, KL-2026-W46-01), je ein Pfad relativ zum Sachverhalt oder eine Liste von Pfaden.
 * Ohne Angabe gelten die Felder der Bewertung.
 */
export const PFADE_V2 = { aenderung: "bewertung.aenderung_zur_vormeldung", abschluss: "bewertung.abschluss" } as const;

export function rollenPfade(wert: unknown, vorgabe: string): string[] {
  const liste = (Array.isArray(wert) ? wert : [wert]).filter((x): x is string => typeof x === "string" && !!x.trim());
  return liste.length ? liste : [vorgabe];
}

/** Änderung zur Vormeldung: der erste Pfad mit Text; sonst der erste vorhandene Text (auch leer, für den Befund „ohne Inhalt“) */
export function aenderungV2(sv: unknown, pfade: string[]): string | undefined {
  const werte = pfade.map((p) => holeWert(sv, p)).filter((w): w is string => typeof w === "string");
  return werte.find((w) => w.trim()) ?? werte[0];
}

/** Abschluss: das erste Objekt unter den Pfaden */
export function abschlussV2(sv: unknown, pfade: string[]): Record<string, any> | undefined {
  for (const p of pfade) {
    const w = holeWert(sv, p);
    if (w && typeof w === "object" && !Array.isArray(w)) return w;
  }
  return undefined;
}

/**
 * Übergreifende Lage einer v2-Meldung als Pseudo-Sachverhalt (Index −1) für Fristen und Zuordnung im Redaktionscheck
 * (seit 0.8.3, UP-2026-W45-06; LEAD-MELDUNG-V2.md Abschnitt 2, offener Punkt 10).
 */
export function uebergreifendeEintraege(eintraege: LagebildEintrag[], profil: Profil): SvEintrag[] {
  return eintraege.flatMap((e) => {
    const ul = e.fremd || !istV2(e.daten, profil.ui) ? null : e.daten?.[UEBERGREIFEND];
    if (!ul || typeof ul !== "object") return [];
    return [
      {
        eintrag: e,
        index: -1,
        sv: ul,
        land: "",
        stelle: "",
        herkunftsrolle: "",
        bezeichnung: "Übergreifende Lage",
        arten: [],
        ort: "",
        eintritt: "",
        beurteilung: "",
        tendenz: "",
        bewertungText: "",
      },
    ];
  });
}

/**
 * Hinweis „Kennzahl als Beleg prüfen“ (KENNZAHL_BELEG) für eine v2-Meldung mit Kennzahlen aus Kennzahlen-Bausteinen
 * (Modul lead-baustein): je Sachverhalt mit übernommenen Kennzahlen, mit den möglichen Belegachsen der liefernden App,
 * wenn das Profil ein Lagenradar führt. Die App setzt keine Stufe. Leer ohne solche Kennzahlen.
 */
export function kennzahlBelegHinweis(e: LagebildEintrag, profil: Profil): string {
  if (e.fremd || !istV2(e.daten, profil.ui)) return "";
  const mitRadar = !!profil.ui.rollen.sv_radar;
  const teile: string[] = [];
  listeVon(e.daten?.sachverhalte).forEach((sv, i) => {
    const eintraege = listeVon(sv?.module?.[MODUL_BAUSTEIN]?.bausteine).filter((b) => listeVon(b.kennzahlen).length);
    if (!eintraege.length) return;
    const formate = [...new Set(eintraege.map((b) => String(b.format ?? "")))];
    const achsen = mitRadar ? [...new Set(formate.flatMap((f) => belegachsen(f)))] : [];
    const name = String(sv.bezeichnung ?? "").trim() || `Sachverhalt ${i + 1}`;
    teile.push(
      `${name}${achsen.length ? ` (mögliche Belegachsen nach ${formate.map((f) => BAUSTEIN_FORMATE[f]?.app ?? f).join(", ")}: ${achsen.join(", ")})` : ""}`,
    );
  });
  if (!teile.length) return "";
  return `Kennzahl als Beleg prüfen: Kennzahlen aus Kennzahlen-Bausteinen übernommen in ${teile.join("; ")}. Beurteilung${mitRadar ? " und Lagenradar" : ""} bleiben eine Entscheidung nach Kodierleitfaden und SOP; die App setzt keine Stufe.`;
}

/**
 * Redaktionscheck. naechsteAusgabe als „JJJJ-MM-TT[Thh:mm]“ in der Zeitzone des Profils (oder als Zeitpunkt),
 * jetzt ist der Prüfzeitpunkt (Echtzeit oder ausdrücklich gewählter Stichtag).
 */
export function redaktionscheck(eintraege: LagebildEintrag[], profil: Profil, naechsteAusgabe: string | Date, jetzt = new Date()): Redaktion {
  const ui = profil.ui;
  const r = ui.rollen;
  const ks = kennsaetzeFuer(profil);
  const zone = zoneOder(profil.manifest.variablen?.zeitzone);
  const aus = ausgabeAufloesen(naechsteAusgabe, zone);
  // Nur aktuelle Stände (seit 0.9.14, KL-2026-W49-01): Was eine Fortschreibung oder Berichtigung überholt, erzeugt keine
  // Befunde mehr; die Zuordnung über die Kennung sieht alle Fassungen, die Kettenbefunde kommen aus dem Fassungsstand.
  const alleSvs = alleSachverhalte(eintraege, profil);
  const svs = alleSvs.filter((s) => !s.ueberholt);
  const fassungen = fassungsstand(eintraege, profil);
  const hoch = hochStufen(profil);
  const hochSet = new Set(hoch.stufen);
  const marker: MarkerBefund[] = [];

  // 1) Zeitfenster „Handlungsrelevant bis“ (A.5 Nr. 2, A.7.3). Jede Kennsatzzeile zählt einzeln. Bei LEAD-Meldung-v2
  // (seit 0.8.3, UP-2026-W45-06) jede Frist der Liste handlungsbedarf.fristen, auch in der übergreifenden Lage.
  const zeit: Zeitfenster[] = [];
  const v2 = (s: SvEintrag) => istV2(s.eintrag.daten, ui);
  const ueber = uebergreifendeEintraege(eintraege, profil).filter((s) => !fassungen.meldungen.has(s.eintrag.id));
  for (const sv of [...svs.filter(v2), ...ueber])
    for (const f of listeVon(sv.sv?.handlungsbedarf?.fristen)) {
      const g = fristV2(f, zone);
      const [status, klasse] = g.datum
        ? fristEinstufen(g.datum, g.genauigkeit, jetzt, aus, zone)
        : ["Termin unbekannt – Bedingung oder nächsten Prüfanlass prüfen", "warn" as Klasse];
      zeit.push({ sv, text: g.text, datum: g.datum, genauigkeit: g.genauigkeit, status, klasse });
    }
  if (ks.handlungsrelevant) {
    for (const sv of svs.filter((s) => !v2(s)))
      for (const t of kennsaetzeAlle(sv.bewertungText, ks.handlungsrelevant)) {
        const f = leseFrist(t, zone);
        const [status, eingestuft] = fristEinstufen(f.datum, f.genauigkeit, jetzt, aus, zone);
        // Aus einer Vorlage mit noch offenen Stellen ⟦…⟧: als unvollständig kennzeichnen
        const offen = offenePlatzhalter(t).length ? "offene Vorlagenstellen ⟦…⟧ – Angaben unvollständig, bitte ausfüllen oder streichen" : "";
        // GK-2026-W44-01: mehrere Fristen in einer Zeile erhalten keinen eigenen Zeitstatus; kennzeichnen, nicht zerlegen
        const mehrere = mehrereFristen(t);
        const klasse: Klasse = mehrere && eingestuft === "ok" ? "warn" : eingestuft;
        const hinweis = [f.hinweis, offen, mehrere ? MEHRERE_FRISTEN_HINWEIS : ""].filter(Boolean).join("; ");
        zeit.push({ sv, text: t, datum: f.datum, genauigkeit: f.genauigkeit, ...(hinweis ? { hinweis } : {}), status, klasse });
      }
  }
  // Nicht lesbare Fristen zuerst (sie brauchen Klärung), danach zeitlich
  zeit.sort((a, b) => (a.datum?.getTime() ?? -Infinity) - (b.datum?.getTime() ?? -Infinity));

  // 2) Zusammenhang und abweichende Bewertungen (A.7.1, A.7.2)
  const entspannung = r.tendenz_entspannung;
  const verschaerfung = verschaerfungsWert(profil);
  const nachArt = new Map<string, SvEintrag[]>();
  for (const sv of svs) for (const a of sv.arten) nachArt.set(a, [...(nachArt.get(a) || []), sv]);
  const gruppen: ArtGruppe[] = [...nachArt.entries()]
    .map(([art, liste]) => {
      const meldungen = new Set(liste.map((s) => s.eintrag.id)).size;
      const abweichend = new Set(liste.map((s) => s.beurteilung).filter(Boolean)).size > 1;
      const tendenzen = new Set(liste.map((s) => s.tendenz).filter(Boolean));
      const tendenzGegenlaeufig = !!entspannung && !!verschaerfung && tendenzen.has(entspannung) && tendenzen.has(verschaerfung);
      return {
        art,
        liste,
        meldungen,
        abweichend,
        tendenzAbweichend: tendenzen.size > 1,
        tendenzGegenlaeufig,
        baustein: abweichend ? abweichungsBaustein(liste, profil) : undefined,
      };
    })
    .filter((g) => g.meldungen > 1)
    .sort(
      (a, b) =>
        Number(b.abweichend || b.tendenzGegenlaeufig) - Number(a.abweichend || a.tendenzGegenlaeufig) ||
        b.liste.length - a.liste.length ||
        a.art.localeCompare(b.art, "de"),
    );
  const vermerkt: Redaktion["vermerkt"] = [];
  // LEAD-Meldung-v2: Liste bewertung.abweichende_bewertungen (A.7.2)
  for (const sv of svs.filter(v2)) {
    const liste = listeVon(sv.sv?.bewertung?.abweichende_bewertungen);
    if (!liste.length) continue;
    const ohneGrund = liste.filter((a) => !String(a?.grund ?? "").trim());
    if (ohneGrund.length) marker.push({ sv, kennsatz: LABEL_V2.abweichung, art: "leer", text: `${ohneGrund.length} Eintrag/Einträge ohne tragenden Grund` });
    const texte = liste.filter((a) => String(a?.grund ?? "").trim()).map(abweichungTextV2);
    if (texte.length) vermerkt.push({ sv, text: texte.join("; ") });
  }
  if (ks.abweichung)
    for (const sv of svs.filter((s) => !v2(s))) {
      const t = kennsatz(sv.bewertungText, ks.abweichung);
      if (t === null) continue;
      if (offenePlatzhalter(t).length) marker.push({ sv, kennsatz: ks.abweichung, art: "offen", text: "offene Vorlagenstellen ⟦…⟧ – noch kein Vermerk" });
      else if (t) vermerkt.push({ sv, text: t });
      else marker.push({ sv, kennsatz: ks.abweichung, art: "leer", text: "Kennsatz ohne Inhalt" });
    }

  // 3) Fortschreibung, Nachlauf und Abschluss (A.8.1, A.8.2). Ein leerer oder offener Abschlusskennsatz ist kein Abschluss.
  const nachlauf: SvEintrag[] = [];
  const abschluss: Redaktion["abschluss"] = [];
  const aenderung: Redaktion["aenderung"] = [];
  /** Sachverhalte mit Abschlusskennsatz (auch leer/offen): Die Nachlauffrage steckt dann im Befund dazu */
  const abschlussZeile = new Set<SvEintrag>();
  /** Sachverhalte mit inhaltlichem Abschluss: keine Vollständigkeitsprüfung mehr */
  const abgeschlossen = new Set<SvEintrag>();
  // Pfade nach den Rollen sv_aenderung und sv_abschluss (seit 0.9.4, KL-2026-W46-01), etwa auch aus einem Modul der Betreiber
  const pfadAenderung = rollenPfade(r.sv_aenderung, PFADE_V2.aenderung);
  const pfadAbschluss = rollenPfade(r.sv_abschluss, PFADE_V2.abschluss);
  for (const sv of svs) {
    // LEAD-Meldung-v2 (seit 0.8.3): Abschluss und Änderung als Felder (A.8.1, A.8.2)
    if (v2(sv)) {
      const nachlaufZusatz = entspannung && sv.tendenz === entspannung ? `; Tendenz „${entspannung}“ – Nachlauf prüfen` : "";
      const a = abschlussV2(sv.sv, pfadAbschluss);
      if (a) {
        abschlussZeile.add(sv);
        const t = abschlussTextV2(a);
        // Ausgesagt ist ein Abschluss mit Ende oder mit Ergebnis (seit 0.9.4, KL-2026-W46-01)
        if (!a.ende && !istText(a.ergebnis))
          marker.push({ sv, kennsatz: LABEL_V2.abschluss, art: "offen", text: `kein Ende angegeben – kein Abschluss ausgesagt${nachlaufZusatz}` });
        else {
          abschluss.push({ sv, text: t, rueckblick: hochSet.has(sv.beurteilung) });
          abgeschlossen.add(sv);
        }
      } else if (entspannung && sv.tendenz === entspannung) nachlauf.push(sv);
      const aen = aenderungV2(sv.sv, pfadAenderung);
      if (typeof aen === "string") {
        if (aen.trim()) aenderung.push({ sv, text: aen.trim() });
        else marker.push({ sv, kennsatz: LABEL_V2.aenderung, art: "leer", text: "Feld ohne Inhalt" });
      }
      continue;
    }
    const abs = ks.abschluss ? kennsatz(sv.bewertungText, ks.abschluss) : null;
    if (abs !== null && ks.abschluss) {
      // Bei Tendenz Entspannung schließt der Markerbefund die Nachlauffrage ein (ein Befund, nicht zwei)
      const nachlaufZusatz = entspannung && sv.tendenz === entspannung ? `; Tendenz „${entspannung}“ – Nachlauf prüfen` : "";
      if (!abs) marker.push({ sv, kennsatz: ks.abschluss, art: "leer", text: `Abschlusskennsatz ohne Inhalt – kein Abschluss erkennbar${nachlaufZusatz}` });
      else if (OFFEN.test(abs)) marker.push({ sv, kennsatz: ks.abschluss, art: "offen", text: `„${abs}“ – kein Abschluss ausgesagt${nachlaufZusatz}` });
      // Vorlage aus dem Baukasten, noch nicht ausgefüllt: kein Abschluss
      else if (offenePlatzhalter(abs).length)
        marker.push({ sv, kennsatz: ks.abschluss, art: "offen", text: `offene Vorlagenstellen ⟦…⟧ – kein Abschluss ausgesagt${nachlaufZusatz}` });
      else {
        abschluss.push({ sv, text: abs, rueckblick: hochSet.has(sv.beurteilung) });
        abgeschlossen.add(sv);
      }
      abschlussZeile.add(sv);
    }
    if (!abschlussZeile.has(sv) && entspannung && sv.tendenz === entspannung) nachlauf.push(sv);
    const aen = ks.aenderung ? kennsatz(sv.bewertungText, ks.aenderung) : null;
    if (aen !== null && ks.aenderung) {
      if (offenePlatzhalter(aen).length)
        marker.push({ sv, kennsatz: ks.aenderung, art: "offen", text: "offene Vorlagenstellen ⟦…⟧ – noch keine Änderung vermerkt" });
      else if (aen) aenderung.push({ sv, text: aen });
      else marker.push({ sv, kennsatz: ks.aenderung, art: "leer", text: "Kennsatz ohne Inhalt" });
    }
  }
  // Fortschreibung vorrangig über die Sachverhaltskennung (ZS-2026-W44-06, Kodierleitfaden Abschnitt 8, A.7.1);
  // die Gruppierung nach meldender Stelle bleibt Rückfall für Meldungen ohne Kennung.
  const kennungen: KennungsBefund[] = [];
  const mitKennung = new Set<string>();
  if (r.sv_kennung) {
    const nachKennung = new Map<string, SvEintrag[]>();
    for (const sv of alleSvs) {
      const k = String(holeWert(sv.sv, r.sv_kennung) ?? "").trim();
      // Zufallsteil 4 bis 8 Zeichen (LEAD-Meldung-v2; v1 hat 4), seit 0.8.3
      if (istKennungV2(k)) {
        nachKennung.set(k, [...(nachKennung.get(k) || []), sv]);
        mitKennung.add(sv.eintrag.id);
      }
    }
    const zeit = (s: SvEintrag) => zeitpunktVon(s.eintrag, profil);
    for (const [kennung, liste] of nachKennung) {
      if (liste.length < 2) continue;
      const stellen = new Set(liste.map((s) => absender(s.eintrag, profil)));
      const meldungen = new Set(liste.map((s) => s.eintrag.id));
      const art = stellen.size > 1 || meldungen.size < liste.length ? "doppelt" : "fortschreibung";
      // Formal aufgelöste Fortschreibung (seit 0.9.14, KL-2026-W49-01): Über `beziehungen` bleibt genau ein aktueller Stand
      if (art === "fortschreibung" && liste.filter((s) => !s.ueberholt).length === 1) continue;
      kennungen.push({ art, kennung, sachverhalte: [...liste].sort((a, b) => zeit(a).localeCompare(zeit(b))) });
    }
    if (r.sv_bezug)
      for (const sv of svs)
        for (const b of bezugVon(sv.sv, ui)) if (istKennungV2(b) && !nachKennung.has(b)) kennungen.push({ art: "bezug", kennung: b, sachverhalte: [sv] });
  }
  // Rückfall: Gruppen nach Stelle nur, wenn mindestens eine Meldung der Gruppe keine Kennung trägt
  const mehrfach = mehrfachMeldungen(eintraege, profil).filter((m) => m.eintraege.some((e) => !mitKennung.has(e.id)));

  // 4) Formale Vollständigkeit bei hoher Beurteilung (A.4, A.5): Bewertungstext, Neubewertung, Maßnahmen
  const kern: Redaktion["kern"] = [];
  const feldLabel = (pfad: string, ersatz: string) => ui.felder?.[`${r.sachverhalte}[].${pfad}`]?.label || ersatz;
  const massnahmenLabel = r.sv_massnahmen ? bezeichnung(ui, `${r.sachverhalte}[].${r.sv_massnahmen}`) : "";
  for (const sv of svs) {
    if (!hochSet.has(sv.beurteilung) || abgeschlossen.has(sv)) continue;
    const fehlt: string[] = [];
    if (v2(sv)) {
      // LEAD-Meldung-v2 (seit 0.8.3): Kernaussage, Neubewertungsanlässe, Maßnahmen oder Empfehlungen als Felder
      const b = sv.sv?.bewertung;
      if (!String(b?.kernaussage ?? "").trim()) fehlt.push(`keine ${feldLabel("bewertung.kernaussage", "Kernaussage")}`);
      if (!listeVon(b?.neubewertung_bei).some((x) => String(x?.indikator ?? "").trim()))
        fehlt.push(`keine Angaben in „${feldLabel("bewertung.neubewertung_bei", LABEL_V2.neubewertung)}“`);
      const h = sv.sv?.handlungsbedarf;
      if (!listeVon(h?.massnahmen).length && !listeVon(h?.empfehlungen).length)
        fehlt.push(`keine ${feldLabel("handlungsbedarf.massnahmen", "Maßnahmen")} oder ${feldLabel("handlungsbedarf.empfehlungen", "Empfehlungen")}`);
      if (fehlt.length) kern.push({ sv, fehlt });
      continue;
    }
    if (r.sv_bewertung_text && !sv.bewertungText.trim()) fehlt.push("kein Bewertungstext");
    else if (ks.neubewertung) {
      const nb = kennsatz(sv.bewertungText, ks.neubewertung);
      if (nb === null) fehlt.push(`kein Kennsatz „${ks.neubewertung}“`);
      else if (!nb) fehlt.push(`Kennsatz „${ks.neubewertung}“ ohne Inhalt`);
      else if (offenePlatzhalter(nb).length) fehlt.push(`Kennsatz „${ks.neubewertung}“ mit offenen Vorlagenstellen`);
    }
    if (r.sv_massnahmen && !String(holeWert(sv.sv, r.sv_massnahmen) || "").trim()) fehlt.push(`keine Angaben in „${massnahmenLabel}“`);
    if (fehlt.length) kern.push({ sv, fehlt });
  }

  // 5) Quellen, Schema und Status (A.3, A.4). Hinweise der Quellenprüfung bleiben nachrangig; nicht prüfbare
  // Verweise meldet die Quellenprüfung selbst als Warnung.
  const quellen: QuellenBefund[] = [];
  for (const e of eintraege) {
    if (e.fremd) {
      quellen.push({
        eintrag: e,
        zeilen: [
          `Fremdes Schema „${e.herkunft}“: nicht in den Auswertungen enthalten, aber an die KI-Verdichtung übergebbar.`,
          // Seit 0.6.19 (TP-2026-W44-59): Prüfung gegen das Schema aus „meldung.eingang_schemata“
          ...(e.fremdGeprueft ? (e.schema.length ? e.schema.map((b) => `Schema: ${b.text}`) : ["Gegen das mitgelieferte Schema geprüft, ohne Befund."]) : []),
        ],
        schema: e.schema.length,
        quellen: 0,
        klasse: e.schema.length ? "alert" : "info",
      });
      continue;
    }
    // LEAD-Meldung-v2 (seit 0.8.3): Fehler der Referenzprüfung (Prüfebene 2) statt der Textregeln für Quellen
    const q = [...quellenHinweise(e.daten, ui), ...(e.referenzen ?? [])].filter((h) => h.stufe !== "hinweis");
    const zeilen = [
      ...e.hinweise,
      ...(statusVon(e, profil) === r.status_entwurf ? [`Status „${r.status_entwurf}“: Die Meldung ist nicht als final gekennzeichnet.`] : []),
      ...e.schema.map((b) => `Schema: ${b.text}`),
      ...q.map((h) => (h.code?.startsWith("REFERENZ") ? h.text : `Quellen: ${h.text}`)),
    ];
    // Hinweis „Kennzahl als Beleg prüfen“ (KENNZAHL_BELEG; Entscheidung des Herausgebers vom 14.11.2026 zu UP-2026-W45-05)
    const beleg = kennzahlBelegHinweis(e, profil);
    if (zeilen.length || beleg)
      quellen.push({
        eintrag: e,
        zeilen: [...zeilen, ...(beleg ? [beleg] : [])],
        schema: e.schema.length,
        quellen: q.length,
        klasse: e.schema.length ? "alert" : zeilen.length ? "warn" : "info",
      });
  }

  // Abdeckung: welche Regeln mangels Profilangabe nicht laufen
  const nichtKonfiguriert: string[] = [];
  const alleV2 = svs.length > 0 && svs.every(v2);
  if (!ks.handlungsrelevant && !alleV2) nichtKonfiguriert.push("Zeitfenster: kein Kennsatz „Handlungsrelevant bis“ im Profil");
  else if (!aus) nichtKonfiguriert.push("Zeitfenster: nächste Ausgabe nicht lesbar – Fristen nur gegen den Prüfzeitpunkt eingestuft");
  if (!r.sv_beurteilung) nichtKonfiguriert.push("Abweichende Bewertungen: keine Beurteilung im Profil");
  if (!ks.abschluss && !alleV2) nichtKonfiguriert.push("Abschluss: kein Abschlusskennsatz im Profil");
  if (!entspannung) nichtKonfiguriert.push("Nachlauf: keine Tendenz „Entspannung“ im Profil");
  if (!hoch.stufen.length) nichtKonfiguriert.push("Formale Vollständigkeit: keine hohen Beurteilungsstufen bestimmbar");
  else if (!alleV2 && !r.sv_bewertung_text && !ks.neubewertung && !r.sv_massnahmen)
    nichtKonfiguriert.push("Formale Vollständigkeit: weder Bewertungstext, Neubewertung noch Maßnahmen im Profil");
  if (!r.quellen) nichtKonfiguriert.push("Quellen: kein Quellenverzeichnis im Profil");
  const hinweise: string[] = [];
  if (hoch.abgeleitet && hoch.stufen.length)
    hinweise.push(`Hohe Beurteilung aus dem Schema abgeleitet (${hoch.stufen.map((s) => `„${s}“`).join(", ")}); das Profil nennt keine „beurteilung_hoch“.`);
  const abdeckung: Abdeckung = {
    meldungen: eintraege.filter((e) => !e.fremd).length,
    fremd: eintraege.filter((e) => e.fremd).length,
    nichtKonfiguriert,
    hinweise,
  };

  const abschnitte: Redaktion["abschnitte"] = [
    zeit.filter((z) => z.klasse === "alert" || z.klasse === "warn").length,
    gruppen.filter((g) => g.abweichend || g.tendenzGegenlaeufig).length,
    nachlauf.length + mehrfach.length + marker.length + kennungen.filter((k) => k.art !== "bezug").length + fassungen.ketten.length,
    kern.length,
    quellen.filter((q) => q.klasse !== "info").length,
  ];
  const zeitkritisch = zeit.filter((z) => z.klasse === "alert").length;
  const anzahl = abschnitte.reduce((a, b) => a + b, 0);
  const info =
    gruppen.filter((g) => !g.abweichend && !g.tendenzGegenlaeufig).length +
    quellen.filter((q) => q.klasse === "info").length +
    vermerkt.length +
    aenderung.length +
    abschluss.length +
    kennungen.filter((k) => k.art === "bezug").length;

  return {
    stand: { jetzt, ausgabe: aus?.beginn ?? null, ausgabeMitUhrzeit: aus?.mitUhrzeit ?? false, zeitzone: zone },
    zeit,
    gruppen,
    vermerkt,
    nachlauf,
    abschluss,
    aenderung,
    marker,
    mehrfach,
    kennungen,
    ketten: fassungen.ketten,
    kern,
    hoch,
    quellen,
    abdeckung,
    uebersicht: { zeitkritisch, zuKlaeren: anzahl - zeitkritisch, info },
    abschnitte,
    anzahl,
  };
}

/** Bearbeitungsstand eines Befunds (seit UX-2026-W45-19): erledigt oder bewusst belassen, Begründung freiwillig */
export interface Bearbeitung {
  status: "erledigt" | "belassen";
  begruendung?: string;
  /** ISO-Zeitpunkt der Kennzeichnung */
  am: string;
}

const svId = (s: SvEintrag) => `${s.eintrag.id}#${s.index}`;

/**
 * Schlüssel eines Befunds für den Bearbeitungsstand (seit UX-2026-W45-19). Er hängt an der Inhaltskennung der
 * beteiligten Meldungen und am Gegenstand des Befunds, nicht an Uhrzeit oder Einstufung: Ändert sich eine Meldung,
 * entsteht ein neuer Schlüssel und der Befund ist wieder offen; das Fortschreiten der Zeit allein ändert ihn nicht.
 */
export const befundSchluessel = {
  zeit: (z: Zeitfenster) => `1|${svId(z.sv)}|${z.text}`,
  gruppe: (g: ArtGruppe) => `2|${g.art}|${g.liste.map(svId).join(",")}`,
  vermerkt: (x: { sv: SvEintrag }) => `2v|${svId(x.sv)}`,
  mehrfach: (m: { stelle: string; eintraege: LagebildEintrag[] }) => `3m|${m.stelle}|${m.eintraege.map((e) => e.id).join(",")}`,
  kennung: (k: KennungsBefund) => `3k|${k.art}|${k.kennung}|${k.sachverhalte.map(svId).join(",")}`,
  kette: (k: KettenBefund) => `3c|${k.art}|${k.kennung ?? ""}|${k.eintraege.map((e) => e.id).join(",")}`,
  marker: (x: MarkerBefund) => `3s|${svId(x.sv)}|${x.kennsatz}`,
  nachlauf: (s: SvEintrag) => `3n|${svId(s)}`,
  abschluss: (x: { sv: SvEintrag }) => `3a|${svId(x.sv)}`,
  aenderung: (x: { sv: SvEintrag }) => `3f|${svId(x.sv)}`,
  kern: (x: { sv: SvEintrag }) => `4|${svId(x.sv)}`,
  quellen: (q: QuellenBefund) => `5|${q.eintrag.id}`,
};

/** Ein einzelner Befund des Redaktionschecks (für Bericht, Zählung und Export) */
export interface Befundzeile {
  /** Schlüssel für den Bearbeitungsstand (seit UX-2026-W45-19) */
  schluessel: string;
  abschnitt: 1 | 2 | 3 | 4 | 5;
  klasse: Klasse;
  /** Meldung (Dateiname), auf die sich der Befund bezieht; bei Gruppen leer */
  datei?: string;
  /** Kennung der Meldung im Lagebild (Inhaltskennung) */
  meldung?: string;
  bezug: string;
  text: string;
}

export const ABSCHNITTE = [
  "Zeitfenster",
  "Zusammenhang und abweichende Bewertungen",
  "Fortschreibung, Nachlauf und Abschluss",
  "Formale Vollständigkeit bei hoher Beurteilung",
  "Quellen, Schema und Status",
] as const;

/** Text eines Kennungsbefunds für Bericht und Anzeige */
export function kennungsText(k: KennungsBefund, profil: Profil): string {
  const wo = k.sachverhalte
    .map((s) => `${absender(s.eintrag, profil)} · ${s.eintrag.name} (${datumDE(zeitpunktVon(s.eintrag, profil)) || "ohne Zeitpunkt"})`)
    .join("; ");
  if (k.art === "fortschreibung") return `Fortschreibung desselben Sachverhalts (Kennung ${k.kennung}): ${wo}`;
  if (k.art === "doppelt") return `Kennung ${k.kennung} mehrfach vergeben oder übernommen: ${wo}`;
  return `Bezug auf ${k.kennung}, im Lagebild nicht geladen: ${wo}`;
}

/** Einstufung eines Kettenbefunds: gleiche meldung_id mit anderem Inhalt ist ein Fehler, alles andere zu klären */
export function kettenKlasse(k: KettenBefund): Klasse {
  return k.art === "id_konflikt" ? "alert" : "warn";
}

/** Kettenbefund in Worten, mit den beteiligten Meldungen (seit 0.9.14, KL-2026-W49-01) */
export function kettenText(k: KettenBefund, profil: Profil): string {
  const m = (e: LagebildEintrag) => `${absender(e, profil)} (${datumDE(zeitpunktVon(e, profil)) || e.name})`;
  const [a, ...rest] = k.eintraege;
  const weitere = rest.map(m).join(", ");
  switch (k.art) {
    case "id_konflikt":
      return `Gleiche meldung_id ${k.meldungId} mit verschiedenem Inhalt: ${k.eintraege.map(m).join(", ")}. Eine Fassung ist falsch gekennzeichnet; keine wird als Vorgänger ausgewertet.`;
    case "verzweigung":
      return `Zwei oder mehr Fortschreibungen derselben Vormeldung ${m(a!)}: ${weitere}. Welche gilt? Die App überholt die Vormeldung, führt beide Folgemeldungen aber als aktuell.`;
    case "fortschreibung_berichtigter":
      return `Fortschreibung einer berichtigten Fassung: ${m(a!)} ist berichtigt, ${weitere} schreibt dennoch sie fort statt der Berichtigung.`;
    case "beide_arten":
      return `${m(a!)} nennt zugleich „fortschreibung_von“ und „berichtigung_von“. Eine Meldung ist entweder neuer Stand oder Berichtigung.`;
    case "andere_stelle":
      return `Fortschreibung durch eine andere Stelle: ${weitere} schreibt ${m(a!)} fort. Fortschreibung ist ein neuer Stand derselben Stelle.`;
    case "nach_abschluss":
      return `Folgemeldung nach Abschluss: Sachverhalt ${k.kennung || "ohne Kennung"} ist in ${m(a!)} abgeschlossen und steht in ${weitere} erneut.`;
    case "nicht_fortgeschrieben":
      return `Sachverhalt ${k.kennung || "ohne Kennung"} aus ${m(a!)} fehlt in der Folgemeldung ${weitere}. Er bleibt als aktueller Stand stehen, bis eine Meldung ihn fortschreibt oder abschließt.`;
    case "kreis":
      return `Kreisbezug in den Beziehungen ab ${m(a!)}: Fortschreibung oder Berichtigung verweist auf sich selbst zurück.`;
  }
}

/** Alle Befunde als Zeilen; zeitkritisch und zu klären ergeben zusammen die Anzahl des Checks. */
export function befundListe(red: Redaktion, profil: Profil): Befundzeile[] {
  const ks = kennsaetzeFuer(profil);
  const sv = (x: SvEintrag) => ({ datei: x.eintrag.name, meldung: x.eintrag.id, bezug: svKennung(x, profil) });
  const out: Befundzeile[] = [];
  for (const z of red.zeit)
    out.push({
      schluessel: befundSchluessel.zeit(z),
      abschnitt: 1,
      klasse: z.klasse,
      ...sv(z.sv),
      text: `${ks.handlungsrelevant || "Handlungsrelevant bis:"} ${z.text} → ${z.status}${z.hinweis ? ` (${z.hinweis})` : ""}`,
    });
  for (const g of red.gruppen) {
    const merkmale = [
      g.abweichend ? "Bewertungen weichen ab" : "",
      g.tendenzGegenlaeufig ? "Tendenzen gegenläufig" : g.tendenzAbweichend ? "Tendenzen unterschiedlich" : "",
    ].filter(Boolean);
    out.push({
      schluessel: befundSchluessel.gruppe(g),
      abschnitt: 2,
      klasse: g.abweichend || g.tendenzGegenlaeufig ? "warn" : "info",
      bezug: g.art,
      text: `${g.liste.length} Sachverhalte aus ${g.meldungen} Meldungen${merkmale.length ? ` – ${merkmale.join(", ")}` : " – möglicher Zusammenhang"}: ${g.liste
        .map((s) => `${absender(s.eintrag, profil)} „${s.beurteilung || "keine Angabe"}“${s.tendenz ? `/${s.tendenz}` : ""}`)
        .join("; ")}`,
    });
  }
  for (const x of red.vermerkt)
    out.push({ schluessel: befundSchluessel.vermerkt(x), abschnitt: 2, klasse: "info", ...sv(x.sv), text: `${ks.abweichung} ${x.text}` });
  for (const m of red.mehrfach)
    out.push({
      schluessel: befundSchluessel.mehrfach(m),
      abschnitt: 3,
      klasse: "warn",
      bezug: m.stelle,
      text: `Mehrere Meldungen derselben Stelle: ${m.eintraege.map((e) => `${e.name} (${datumDE(zeitpunktVon(e, profil)) || "ohne Zeitpunkt"})`).join(", ")}`,
    });
  for (const k of red.kennungen)
    out.push({
      schluessel: befundSchluessel.kennung(k),
      abschnitt: 3,
      klasse: k.art === "bezug" ? "info" : "warn",
      ...sv(k.sachverhalte[0]!),
      bezug: k.kennung,
      text: kennungsText(k, profil),
    });
  for (const k of red.ketten)
    out.push({
      schluessel: befundSchluessel.kette(k),
      abschnitt: 3,
      klasse: kettenKlasse(k),
      datei: k.eintraege[0]?.name,
      meldung: k.eintraege[0]?.id,
      bezug: k.kennung || k.meldungId || absender(k.eintraege[0]!, profil),
      text: kettenText(k, profil),
    });
  for (const x of red.marker)
    out.push({ schluessel: befundSchluessel.marker(x), abschnitt: 3, klasse: "warn", ...sv(x.sv), text: `„${x.kennsatz}“ – ${x.text}` });
  for (const x of red.nachlauf)
    out.push({
      schluessel: befundSchluessel.nachlauf(x),
      abschnitt: 3,
      klasse: "warn",
      ...sv(x),
      text: `Tendenz „${x.tendenz}“ ohne Abschlussvermerk – Nachlauf prüfen`,
    });
  for (const x of red.abschluss)
    out.push({
      schluessel: befundSchluessel.abschluss(x),
      abschnitt: 3,
      klasse: "info",
      ...sv(x.sv),
      text: `${ks.abschluss} ${x.text}${x.rueckblick ? " – Rückblick einplanen" : ""}`,
    });
  for (const x of red.aenderung)
    out.push({ schluessel: befundSchluessel.aenderung(x), abschnitt: 3, klasse: "info", ...sv(x.sv), text: `${ks.aenderung} ${x.text}` });
  for (const x of red.kern) out.push({ schluessel: befundSchluessel.kern(x), abschnitt: 4, klasse: "warn", ...sv(x.sv), text: x.fehlt.join(" · ") });
  for (const q of red.quellen)
    out.push({
      schluessel: befundSchluessel.quellen(q),
      abschnitt: 5,
      // Schemaabweichungen sind schwer, aber nicht zeitkritisch: in der Liste „zu klären“ (die Anzeige bleibt rot markiert)
      klasse: q.klasse === "info" ? "info" : "warn",
      datei: q.eintrag.name,
      meldung: q.eintrag.id,
      bezug: `${absender(q.eintrag, profil)} · ${q.eintrag.name}`,
      text: q.zeilen.join(" | "),
    });
  return out;
}

/** Zu bearbeitende Befunde (zeitkritisch, zu klären) ohne Bearbeitungsstand (seit UX-2026-W45-19) */
export function offeneBefunde(red: Redaktion, profil: Profil, bearbeitung: Record<string, Bearbeitung> = {}): number {
  return befundListe(red, profil).filter((b) => (b.klasse === "alert" || b.klasse === "warn") && !bearbeitung[b.schluessel]).length;
}

const BEARBEITUNG_TEXT: Record<Bearbeitung["status"], string> = { erledigt: "erledigt", belassen: "bewusst belassen" };

/** „erledigt (04.11.2026, 21:30 Uhr)“ bzw. „bewusst belassen: Grund (…)“ */
export function bearbeitungText(b: Bearbeitung, zone: string): string {
  const d = new Date(b.am);
  const wann = Number.isNaN(d.getTime()) ? "" : ` (${zeitpunktDE(d, zone)})`;
  return `${BEARBEITUNG_TEXT[b.status]}${b.begruendung ? `: ${b.begruendung}` : ""}${wann}`;
}

const KLASSE_TEXT: Record<Klasse, string> = { alert: "zeitkritisch", warn: "zu klären", info: "Information", ok: "ohne Befund" };

/**
 * Redaktionsbericht zum Ablegen: Prüfstand, Profil (mit Prüfsumme), berücksichtigte Meldungen (mit Inhaltskennung),
 * Abdeckung und alle Befunde. Er dokumentiert den automatischen Check, keine fachliche Freigabe.
 */
export function redaktionsbericht(red: Redaktion, eintraege: LagebildEintrag[], profil: Profil, app: string, bearbeitung: Record<string, Bearbeitung> = {}) {
  const zone = red.stand.zeitzone;
  const befunde = befundListe(red, profil);
  const offen = offeneBefunde(red, profil, bearbeitung);
  const daten = {
    format: "ki-lead-redaktionsbericht/1",
    app,
    profil: { id: profil.manifest.id, version: profil.manifest.version, pruefsumme: profil.hash },
    pruefstand: {
      geprueft_fuer: zeitpunktDE(red.stand.jetzt, zone),
      naechste_ausgabe: !red.stand.ausgabe
        ? "nicht lesbar"
        : red.stand.ausgabeMitUhrzeit
          ? zeitpunktDE(red.stand.ausgabe, zone)
          : `${zeitpunktDE(red.stand.ausgabe, zone).slice(0, 10)} (Uhrzeit offen)`,
      zeitzone: zone,
    },
    abdeckung: red.abdeckung,
    uebersicht: { ...red.uebersicht, offen },
    meldungen: eintraege.map((e) => ({
      datei: e.name,
      kennung: e.id,
      stelle: absender(e, profil),
      zeitpunkt: zeitpunktVon(e, profil),
      ausgewertet: !e.fremd,
    })),
    befunde: befunde.map(({ schluessel, ...b }) => ({
      ...b,
      abschnitt: `${b.abschnitt} ${ABSCHNITTE[b.abschnitt - 1]}`,
      einstufung: KLASSE_TEXT[b.klasse],
      ...(bearbeitung[schluessel] ? { bearbeitung: bearbeitung[schluessel] } : {}),
    })),
    hinweis: "Automatischer Redaktionscheck nach Feldern und Kennsätzen. Keine fachliche Prüfung oder Freigabe.",
  };
  const z: string[] = [
    `Redaktionsbericht – ${profil.ui.lagebild?.titel || "Lagebild"}`,
    `${app} · Profil ${profil.manifest.id} ${profil.manifest.version} (Prüfsumme ${profil.hash.slice(0, 12)}…)`,
    `Geprüft für: ${daten.pruefstand.geprueft_fuer} · Nächste Ausgabe: ${daten.pruefstand.naechste_ausgabe} · Zeitzone ${zone}`,
    `Ausgewertet: ${red.abdeckung.meldungen} Meldung(en) nach Profilschema${red.abdeckung.fremd ? `; ${red.abdeckung.fremd} in fremdem Schema nicht ausgewertet` : ""}`,
    ...red.abdeckung.nichtKonfiguriert.map((x) => `Nicht geprüft: ${x}`),
    ...red.abdeckung.hinweise.map((x) => `Hinweis: ${x}`),
    `Befunde: ${red.uebersicht.zeitkritisch} zeitkritisch · ${red.uebersicht.zuKlaeren} zu klären · ${red.uebersicht.info} Information(en); offen: ${offen}`,
    "",
  ];
  ABSCHNITTE.forEach((titel, i) => {
    const liste = befunde.filter((b) => b.abschnitt === i + 1);
    z.push(`${i + 1} ${titel}`);
    if (!liste.length) z.push("  – keine Befunde der automatischen Prüfungen");
    for (const b of liste)
      z.push(`  [${KLASSE_TEXT[b.klasse]}] ${b.bezug}: ${b.text}${bearbeitung[b.schluessel] ? ` – ${bearbeitungText(bearbeitung[b.schluessel]!, zone)}` : ""}`);
    z.push("");
  });
  z.push(
    "Meldungen:",
    ...eintraege.map(
      (e) =>
        `  ${e.name} · ${absender(e, profil)} · ${datumDE(zeitpunktVon(e, profil)) || "ohne Zeitpunkt"} · Kennung ${e.id}${e.fremd ? " · fremdes Schema" : ""}`,
    ),
    "",
  );
  z.push(daten.hinweis);
  return { json: JSON.stringify(daten, null, 2) + "\n", text: z.join("\n") + "\n" };
}
