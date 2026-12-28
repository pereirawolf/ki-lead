// Management Summary (Darstellung): eine konsolidierte Gesamtfassung für die Behördenleitung.
// Die KI schreibt Kernaussage, je Analysefeld höchstens zwei Sätze für die gesamte Lage und je
// Sachverhalt einen Kurztitel. Kopfzeile (mit Entwurfsvermerk), Beurteilung und Tendenz je Sachverhalt
// sowie die Fristen setzt die App aus der Meldung; sie entfernt Quellenverweise und prüft die Richtwerte.

import type { Fortschritt, LlmAnbieter } from "../anbieter/typen";
import type { AnbieterOptionenTeil } from "../anbieter/optionen";
import { analysebereiche } from "../kern/analysebereiche";
import { datumDE, freigabeStand } from "../kern/ausgabe";
import { holeWert, teilePfad } from "../kern/pfad";
import { enumWerte, unterSchema } from "../kern/schema";
import { parseQuellen, sachverhalte } from "../kern/quellen";
import { kennsaetzeAlle, KENNSATZ_ERSATZ, mehrereFristen, parseDatumDE } from "../kern/kennsaetze";
import { isoLokalZuZeitpunkt, zoneOder } from "../kern/zeit";
import type { Meldung, Profil } from "../kern/typen";
import { kennsatzPlatzhalter, ersetzePlatzhalter, profilPlatzhalter } from "../profil/platzhalter";
import { STANDARD_ANWEISUNG } from "../profil/standardtexte";
import { aufwandFuer, modellFuer, type Einstellungen } from "./einstellungen";
import { zerlegeAntwort } from "./json";
import { istV2 } from "../kern/referenzen";
import { UEBERGREIFEND } from "../kern/v2darstellung";
import { zeitDE } from "../kern/baustein";
import { MODUL_BAUSTEIN } from "../kern/meldung-v2.js";
import type { StufenEintrag } from "./lauf";
import { offenePlatzhalter } from "../kern/feldhilfen";
import { anweisungPlatzhalterText } from "./kontext";
import { schaetzeKurzfassung, type Schaetzung } from "./schaetzung";

// Seit 0.6.3 (TP-2026-W44-23) im Profilmodul; hier weiter exportiert, damit die Schnittstelle der Pipeline gleich bleibt
export { STANDARD_ANWEISUNG } from "../profil/standardtexte";

/**
 * Richtwerte für die Leitungsfassung (gleichlautend in der Arbeitsanweisung Kurzfassung): rund 150 Wörter, höchstens 180
 * (seit 0.5.15 Obergrenze statt Toleranz, AV-2026-W43-36), Sätze möglichst bis 25 Wörter, Kernaussage bis 30. Die App weist
 * jenseits der Obergrenze hin.
 */
export const GRENZEN = { woerterZiel: 150, woerterGesamt: 180, woerterJeSatz: 25, woerterSatzHinweis: 30, saetzeJeAbschnitt: 2, fristenMax: 3 };

export interface Abschnitt {
  schluessel: string;
  pfad: string;
  label: string;
}

/** Analysebereiche des Profils als Abschnitte der Kurzfassung, bei LEAD-Meldung-v2 mit dem Handlungsbedarf (seit 0.9.25) */
export function abschnitte(profil: Profil): Abschnitt[] {
  const r = profil.ui.rollen;
  const felder = analysebereiche(profil);
  const genutzt = new Set<string>();
  return felder.map((pfad, i) => {
    let s = (pfad.split(".").pop() || `feld${i + 1}`).replace(/[^a-z0-9_]/gi, "_");
    if (genutzt.has(s)) s = `${s}_${i + 1}`;
    genutzt.add(s);
    return { schluessel: s, pfad, label: profil.ui.felder[`${r.sachverhalte}[].${pfad}`]?.label || pfad };
  });
}

export function kurzfassungSchema(profil: Profil): object {
  const ab = abschnitte(profil);
  const props: Record<string, object> = {};
  for (const a of ab) props[a.schluessel] = { type: "string", description: `„${a.label}“ für die gesamte Lage: höchstens zwei kurze Sätze` };
  return {
    type: "object",
    additionalProperties: false,
    required: ["kernaussage", "abschnitte", "kurztitel"],
    properties: {
      kernaussage: { type: "string", description: "Ein Satz: Was ist los, und was folgt daraus für die Leitung?" },
      abschnitte: { type: "object", additionalProperties: false, required: ab.map((a) => a.schluessel), properties: props },
      kurztitel: {
        type: "array",
        description: "Je Sachverhalt der Meldung, in derselben Reihenfolge, ein Kurztitel mit höchstens fünf Wörtern",
        items: { type: "string" },
      },
    },
  };
}

/** Arbeitsanweisung Kurzfassung mit ersetzten Platzhaltern und den offen gebliebenen (seit 0.6.4, TP-2026-W44-33) */
export function kurzfassungAnweisungErsetzt(profil: Profil): { text: string; offen: string[] } {
  const pfad = profil.manifest.anweisungen?.kurzfassung;
  const roh = (pfad && profil.dateien[pfad]) || STANDARD_ANWEISUNG;
  return ersetzePlatzhalter(roh, { profil: profilPlatzhalter(profil.manifest), kennsatz: kennsatzPlatzhalter(profil.ui) });
}

export function kurzfassungAnweisung(profil: Profil): string {
  return kurzfassungAnweisungErsetzt(profil).text;
}

/** Meldung ohne Quellenverzeichnis, Zeitstrahl (seit 0.6.9), Freigabe und Herkunft: nur der Stoff der Kurzfassung. */
export function meldungFuerKurzfassung(d: Meldung, profil: Profil): Meldung {
  const r = profil.ui.rollen;
  const kopie: Meldung = structuredClone(d);
  for (const k of [r.quellen, r.zeitstrahl, r.entstehung_feld, "freigabe", r.status_feld]) if (k) delete kopie[k];
  // LEAD-Meldung-v2 (seit 0.8.0, UP-2026-W45-04): Zeitstrahl je Sachverhalt und Herkunft der Kennzahlen wie in v1 ohne
  if (istV2(kopie, profil.ui))
    for (const sv of sachverhalte(kopie, profil.ui)) {
      delete sv.zeitstrahl;
      if (sv.module && typeof sv.module === "object") delete sv.module[MODUL_BAUSTEIN];
    }
  return kopie;
}

export function bereinigeAbsatz(t: string): { text: string; entfernt: boolean } {
  const vorher = t;
  const text = t
    .replace(/\s*\[Q[^\]]*\]/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/\s+([.,;:])/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
  return { text, entfernt: text !== vorher.trim() };
}

export interface KurzfassungStruktur {
  kernaussage: string;
  abschnitte: Record<string, string>;
  kurztitel: string[];
}

export interface Kurzfassung {
  text: string;
  struktur: KurzfassungStruktur;
  hinweise: string[];
  eintrag: StufenEintrag;
  erstellt: string;
}

/**
 * Herkunftsliste für die Kurzfassung: je Quelle Nummer, Kategorie und Herausgeber, ohne Titel und URL.
 * Damit kann die KI sprechend zuordnen („laut Netzbetreiber“), ohne Quellenmarker auszugeben.
 */
export function herkunftsliste(d: Meldung, profil: Profil): string[] {
  const rolle = profil.ui.rollen.quellen;
  if (!rolle) return [];
  return parseQuellen(holeWert(d, rolle)).map((e) => {
    const rest = (e.text.split("\n")[0] ?? "").replace(/^\s*\[Q\d+\]\s*/, "").replace(/^[A-Z]\s*[–\-·:|,]\s*/, "");
    const herausgeber = (rest.split(/\s\(\d|:\s|\.\s+Online/)[0] ?? "").trim().slice(0, 90);
    return `[Q${e.nr}] ${e.code || "?"} – ${herausgeber || "ohne Angabe"}`;
  });
}

export interface Frist {
  datum: Date;
  /** Kennsatzinhalt ohne Quellenmarker und ohne „Grundlage: …“; Bedingungen bleiben erhalten */
  text: string;
  /** vor dem Meldezeitpunkt der Meldung abgelaufen */
  ueberfaellig: boolean;
}

/** Meldezeitpunkt als Zeitpunkt in der Profilzeitzone (wie die Fristen) */
function meldestand(d: Meldung, profil: Profil): Date | null {
  const p = profil.ui.rollen.meldezeitpunkt;
  return p ? (isoLokalZuZeitpunkt(String(holeWert(d, p) || ""), zoneOder(profil.manifest.variablen?.zeitzone))?.datum ?? null) : null;
}

/**
 * Alle Fristen aus den Kennsätzen „Handlungsrelevant bis:“ aller Sachverhalte (jede Zeile, nicht nur die erste),
 * früheste zuerst, ohne Dubletten. Der Kennsatzinhalt bleibt bis zum Zeilenende erhalten, damit keine Aufgabe oder
 * Bedingung abgeschnitten wird; entfernt werden nur Quellenmarker und der Zusatz „Grundlage: …“. Fristen vor dem
 * Meldezeitpunkt gelten als überfällig.
 */
export function fristen(d: Meldung, profil: Profil): Frist[] {
  if (istV2(d, profil.ui)) return fristenV2(d, profil);
  const ui = profil.ui;
  const prefix = ui.kennsaetze?.handlungsrelevant;
  const feld = ui.rollen.sv_bewertung_text;
  if (!prefix || !feld) return [];
  const stand = meldestand(d, profil);
  const gesehen = new Set<string>();
  const out: Frist[] = [];
  for (const sv of sachverhalte(d, ui)) {
    for (const wert of kennsaetzeAlle(holeWert(sv, feld), prefix)) {
      const datum = parseDatumDE(wert, zoneOder(profil.manifest.variablen?.zeitzone));
      if (!datum) continue;
      // Offene Vorlagenstellen ⟦…⟧ samt Trennzeichen davor nicht in die Fassung übernehmen, aber kennzeichnen
      const unvollstaendig = offenePlatzhalter(wert).length > 0;
      // GK-2026-W44-01: Stehen mehrere Fristen in einer Zeile (entgegen A.4), entfällt nur jeder Zusatz „Grundlage: …“
      // bis zum nächsten „;“, damit keine spätere Aufgabe abgeschnitten wird; die Zeile wird gekennzeichnet, nicht zerlegt.
      const mehrere = mehrereFristen(wert);
      const text = wert
        .replace(/\s*(?:–|-|;|,)?\s*⟦[^⟦⟧\n]*⟧/g, "")
        .replace(/\s*\[Q[^\]]*\]/g, "")
        .replace(mehrere ? /[;,.]?\s*Grundlage:[^;]*/gi : /[;,.]?\s*Grundlage:.*$/i, "")
        .replace(/[\s;,.]+$/, "")
        .trim();
      if (!text || gesehen.has(text)) continue;
      gesehen.add(text);
      const zusatz = [unvollstaendig ? "Angaben unvollständig" : "", mehrere ? "mehrere Fristen in einer Zeile, Berichtigung nötig" : ""].filter(Boolean);
      out.push({ datum, text: zusatz.length ? `${text} (${zusatz.join("; ")})` : text, ueberfaellig: !!stand && datum < stand });
    }
  }
  return out.sort((a, b) => a.datum.getTime() - b.datum.getTime());
}

/**
 * Fristen bei LEAD-Meldung-v2 aus `handlungsbedarf.fristen` (seit 0.8.0, UP-2026-W45-04): Termin, Aufgabe, Adressat
 * und Bedingung; ein Kalendertag gilt bis zum Tagesende in der Zeitzone des Profils, wie bei „Handlungsrelevant bis:“.
 * Seit 0.9.19 (GK-2026-W51-01) auch die Fristen der übergreifenden Lage: Dort stehen Fristen, die für mehrere eigene
 * Sachverhalte gelten (Arbeitsanweisung Verdichtung, Regel 8). Eine wortgleiche Frist erscheint einmal.
 */
function fristenV2(d: Meldung, profil: Profil): Frist[] {
  const zone = zoneOder(profil.manifest.variablen?.zeitzone);
  const stand = meldestand(d, profil);
  const gesehen = new Set<string>();
  const out: Frist[] = [];
  for (const traeger of [...sachverhalte(d, profil.ui), d[UEBERGREIFEND]])
    for (const f of Array.isArray(traeger?.handlungsbedarf?.fristen) ? traeger.handlungsbedarf.fristen : []) {
      const bis = typeof f?.bis === "string" ? f.bis : "";
      const tag = /^(\d{4})-(\d{2})-(\d{2})$/.exec(bis);
      const datum = tag ? (isoLokalZuZeitpunkt(`${bis}T23:59`, zone)?.datum ?? null) : Number.isNaN(Date.parse(bis)) ? null : new Date(Date.parse(bis));
      if (!datum) continue;
      const zusatz = [f.adressat, f.bedingung ? `Bedingung: ${f.bedingung}` : ""].filter((x) => typeof x === "string" && x.trim()).join("; ");
      const text = bereinigeAbsatz(`${zeitDE(bis)} – ${String(f.aufgabe ?? "").trim()}${zusatz ? ` (${zusatz})` : ""}`).text;
      if (!text || gesehen.has(text)) continue;
      gesehen.add(text);
      out.push({ datum, text, ueberfaellig: !!stand && datum < stand });
    }
  return out.sort((a, b) => a.datum.getTime() - b.datum.getTime());
}

function fristZeile(f: Frist): string {
  return f.ueberfaellig ? `${f.text} – vor dem Meldestand abgelaufen; Erledigung prüfen` : f.text;
}

/** Früheste Frist als Zeile „Handlungsrelevant bis: …“ (leer, wenn keine). */
export function fruehesteFrist(d: Meldung, profil: Profil): string {
  const f = fristen(d, profil)[0];
  return f ? `${profil.ui.kennsaetze?.handlungsrelevant || KENNSATZ_ERSATZ.handlungsrelevant} ${fristZeile(f)}` : "";
}

/** Fristenblock der Leitungsfassung: eine Zeile bei einer Frist, sonst bis zu drei Punkte, früheste zuerst. */
export function fristenText(d: Meldung, profil: Profil): string {
  const alle = fristen(d, profil);
  const prefix = profil.ui.kennsaetze?.handlungsrelevant || KENNSATZ_ERSATZ.handlungsrelevant;
  if (!alle.length) return "";
  if (alle.length === 1 && alle[0]) return `${prefix} ${fristZeile(alle[0])}`;
  const zeilen = alle.slice(0, GRENZEN.fristenMax).map((f) => `• ${fristZeile(f)}`);
  if (alle.length > GRENZEN.fristenMax) zeilen.push(`• weitere ${alle.length - GRENZEN.fristenMax} Frist(en) in der Meldung`);
  return [prefix, ...zeilen].join("\n");
}

/**
 * Bearbeitungsstatus der Meldung für die Kopfzeile: leer bei freigegebener Meldung, sonst „Entwurf“.
 * Freigegeben ist eine Meldung mit dem Status der Rolle status_freigegeben (LEAD-Meldung-v2: „freigegeben“), ohne diese
 * Rolle mit status_final (v1). Bis 0.9.11 galt immer status_final; bei v2 („zur_freigabe“) trug eine freigegebene Meldung
 * dadurch den Vermerk und eine Meldung zur Freigabe keinen (DK-2026-W49-01).
 */
export function entwurfsVermerk(d: Meldung, profil: Profil): string {
  return freigabeStand(d, profil) === "nicht freigegeben" ? "ENTWURF – Meldung nicht freigegeben" : "";
}

export function woerter(t: string): number {
  return t.split(/\s+/).filter(Boolean).length;
}

export function saetze(t: string): string[] {
  return t
    .split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„"])/)
    .map((x) => x.trim())
    .filter(Boolean);
}

/**
 * Klartext der Leitungsfassung: Kopf, Kernaussage, eigene Zeile „Bewertung & Tendenz“ (bei einem Sachverhalt
 * mit den Werten in der Zeile, bei mehreren je Sachverhalt eine Zeile mit Kurztitel), Abschnitte je Analysefeld,
 * Frist. Alle Abschnitte sind durch Leerzeilen getrennt.
 */
export function kurzfassungText(d: Meldung, profil: Profil, k: KurzfassungStruktur): string {
  const ui = profil.ui;
  const r = ui.rollen;
  const titel = ui.kurzfassung?.titel || "Management Summary";
  const stelle = r.meldende_stelle ? String(holeWert(d, r.meldende_stelle) || "") : "";
  const stand = r.meldezeitpunkt ? datumDE(holeWert(d, r.meldezeitpunkt)) : "";
  const entwurf = entwurfsVermerk(d, profil);
  const zeilen = [`${titel}${stelle ? ` – ${stelle}` : ""}${stand ? `, Stand ${stand}` : ""}${entwurf ? ` · ${entwurf}` : ""}`, "", k.kernaussage];
  const svs = sachverhalte(d, ui);
  const rollen = [r.sv_beurteilung, r.sv_tendenz].filter(Boolean) as string[];
  if (svs.length && rollen.length) {
    const label = rollen.map((p) => ui.felder[`${r.sachverhalte}[].${p}`]?.label || p.split(".").pop()).join(" & ");
    const werte = (sv: Meldung) => rollen.map((p) => String(holeWert(sv, p) || "keine Angabe")).join(", ");
    zeilen.push("");
    if (svs.length === 1) zeilen.push(`${label}: ${werte(svs[0])}`);
    else {
      zeilen.push(`${label}:`);
      // Kurztitel nur bei passender Anzahl; sonst würden Titel verschoben anderen Sachverhalten zugeordnet.
      const titelPassen = k.kurztitel.length === svs.length;
      svs.forEach((sv, i) => {
        const bez = r.sv_bezeichnung ? String(holeWert(sv, r.sv_bezeichnung) || "") : "";
        const kurz = bez.length > 70 ? bez.slice(0, 69).replace(/\s+\S*$/, "") + " …" : bez;
        const name = (titelPassen && k.kurztitel[i]) || kurz || `Sachverhalt ${i + 1}`;
        zeilen.push(`• ${name}: ${werte(sv)}`);
      });
    }
  }
  for (const a of abschnitte(profil)) zeilen.push("", `${a.label}: ${k.abschnitte[a.schluessel] || "Keine Angaben."}`);
  const frist = fristenText(d, profil);
  if (frist) zeilen.push("", frist);
  return zeilen.join("\n") + "\n";
}

/** Modalwörter, die an einer Zahl bleiben müssen (Arbeitsanweisung Kurzfassung, seit 0.6.4, TP-2026-W44-34) */
export const MODALWOERTER = [
  "voraussichtlich",
  "mindestens",
  "bis zu",
  "rund",
  "etwa",
  "ca.",
  "circa",
  "knapp",
  "mehr als",
  "geschätzt",
  "schätzungsweise",
  "vorläufig",
  "erwartet",
  "nach ersten Angaben",
];

/** Auswahlwerte einer Rolle des Sachverhalts aus dem Schema (z. B. Beurteilung, Tendenz), ohne Leerwert */
function auswahlwerte(profil: Profil, rolle: string | undefined): string[] {
  const r = profil.ui.rollen;
  if (!rolle) return [];
  const k = unterSchema(profil.schema, [...teilePfad(r.sachverhalte), 0, ...teilePfad(rolle)]);
  return (enumWerte(k) || []).filter((w): w is string => typeof w === "string" && w.trim() !== "");
}

/** Alle Texte einer Meldung (Werte beliebiger Tiefe), für den Abgleich der Kurzfassung */
function texteIn(x: unknown): string[] {
  if (typeof x === "string") return [x];
  if (Array.isArray(x)) return x.flatMap(texteIn);
  if (x && typeof x === "object") return Object.values(x).flatMap(texteIn);
  return [];
}

const ohneBuchstabeDavor = "(?<![\\p{L}\\p{N}])";

/**
 * Sprachliche Treue der Kurzfassung zur Meldung (seit 0.6.4, TP-2026-W44-34): Beurteilungs- und Tendenzwörter nur, wenn
 * ein Sachverhalt der Meldung den Wert trägt (oder die Meldung ihn als abweichende Bewertung vermerkt); Zahlen, die in
 * der Meldung nur mit Modalwort stehen („voraussichtlich“, „mindestens“ …), nicht ohne. Anlass: Management Summary
 * vom 25.10.2026 („anweisen“ statt „anregen“, „dauern bis 18.10. an“ statt „voraussichtlich“, „kritische
 * Versorgungslücken“ ohne kritische Beurteilung). Hinweise, keine Sperre.
 */
export function kurzfassungTreue(k: KurzfassungStruktur, d: Meldung, profil: Profil): string[] {
  const h: string[] = [];
  const r = profil.ui.rollen;
  const fassung = [k.kernaussage, ...Object.values(k.abschnitte), ...k.kurztitel].join("\n");
  const meldungstexte = texteIn(meldungFuerKurzfassung(d, profil));
  const svs = sachverhalte(d, profil.ui);
  const abweichung = profil.ui.kennsaetze?.abweichung || KENNSATZ_ERSATZ.abweichung;
  // v1: Kennsatz im Text; LEAD-Meldung-v2 (seit 0.8.0): bewertung.abweichende_bewertungen
  const vermerkt = [
    ...meldungstexte.flatMap((t) => t.split("\n")).filter((z) => z.trim().startsWith(abweichung)),
    ...(istV2(d, profil.ui)
      ? svs.flatMap((sv) =>
          (Array.isArray(sv?.bewertung?.abweichende_bewertungen) ? sv.bewertung.abweichende_bewertungen : []).map((a: any) =>
            [a?.stelle, a?.stufe, a?.grund].filter((x) => typeof x === "string").join(" "),
          ),
        )
      : []),
  ]
    .join(" ")
    .toLowerCase();
  for (const [rolle, art] of [
    [r.sv_beurteilung, "Beurteilung"],
    [r.sv_tendenz, "Tendenz"],
  ] as const) {
    if (!rolle) continue;
    const getragen = new Set(svs.map((sv) => String(holeWert(sv, rolle) ?? "").toLowerCase()));
    for (const w of auswahlwerte(profil, rolle)) {
      const klein = w.toLowerCase();
      // Wortstamm genügt: „kritisch“ trifft auch „kritische“, „Verschärfung“ nur sich selbst
      const stamm = klein.replace(/(ung|e)$/, "");
      const treffer = new RegExp(`${ohneBuchstabeDavor}${stamm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "iu").test(fassung);
      if (treffer && !getragen.has(klein) && !vermerkt.includes(stamm))
        h.push(
          `„${w}“ steht in der Kurzfassung, aber kein Sachverhalt der Meldung trägt diese ${art}. Bitte Wortwahl prüfen (Arbeitsanweisung Kurzfassung, Sprache).`,
        );
    }
  }
  const zahlen = (t: string) =>
    [...t.matchAll(/\d+(?:[.,]\d+)*/g)].map((m) => ({ zahl: m[0], vor: t.slice(Math.max(0, m.index - 40), m.index).toLowerCase() }));
  const mitModal = (vor: string) =>
    MODALWOERTER.some((m) => new RegExp(`${ohneBuchstabeDavor}${m.replace(".", "\\.")}(?![\\p{L}])(?:[^.;:!?]|\\.(?=\\d))*$`, "u").test(vor));
  const inMeldung = meldungstexte.flatMap(zahlen);
  const gemeldet = new Set<string>();
  for (const z of zahlen(fassung)) {
    if (mitModal(z.vor) || gemeldet.has(z.zahl)) continue;
    // Gleiche Zahl, auch Datum mit und ohne Jahr („18.10.“ und „18.10.2026“)
    const stellen = inMeldung.filter((m) => m.zahl === z.zahl || m.zahl.startsWith(`${z.zahl}.`) || z.zahl.startsWith(`${m.zahl}.`));
    if (stellen.length && stellen.every((m) => mitModal(m.vor))) {
      gemeldet.add(z.zahl);
      h.push(
        `„${z.zahl}“ steht in der Meldung nur mit Einschränkung (etwa „voraussichtlich“ oder „mindestens“), in der Kurzfassung ohne. Bitte das Modalwort übernehmen.`,
      );
    }
  }
  return h;
}

/** Prüft die Richtwerte und liefert Hinweise. */
export function kurzfassungHinweise(k: KurzfassungStruktur, zahlSv: number): string[] {
  const h: string[] = [];
  const texte = [k.kernaussage, ...Object.values(k.abschnitte)];
  const gesamt = texte.reduce((n, t) => n + woerter(t), 0);
  if (gesamt > GRENZEN.woerterGesamt)
    h.push(`${gesamt} Wörter; Zielwert rund ${GRENZEN.woerterZiel}, höchstens ${GRENZEN.woerterGesamt}. Bitte redaktionell prüfen.`);
  const lang = texte.flatMap(saetze).filter((x) => woerter(x) > GRENZEN.woerterSatzHinweis);
  if (lang.length)
    h.push(
      `${lang.length} Satz/Sätze mit mehr als ${GRENZEN.woerterSatzHinweis} Wörtern (Richtwert ${GRENZEN.woerterJeSatz}, Kernaussage ${GRENZEN.woerterSatzHinweis}).`,
    );
  const voll = Object.values(k.abschnitte).filter((t) => saetze(t).length > GRENZEN.saetzeJeAbschnitt);
  if (voll.length) h.push(`${voll.length} Abschnitt(e) mit mehr als ${GRENZEN.saetzeJeAbschnitt} Sätzen.`);
  if (k.kurztitel.length !== zahlSv)
    h.push(
      `Die Meldung hat ${zahlSv} Sachverhalt(e), die Kurzfassung nennt ${k.kurztitel.length} Kurztitel; ${zahlSv > 1 ? "statt der Kurztitel stehen die Bezeichnungen der Meldung" : "die Kurztitel werden nicht verwendet"}.`,
    );
  return h;
}

/** Nachricht an die KI: Meldung ohne Quellen und Herkunft der Angaben */
export function kurzfassungNachricht(profil: Profil, d: Meldung): string {
  const stoff = meldungFuerKurzfassung(d, profil);
  const zahl = sachverhalte(d, profil.ui).length;
  const herkunft = herkunftsliste(d, profil);
  return [
    `Meldung (${zahl} Sachverhalt${zahl === 1 ? "" : "e"}):\n\n\`\`\`json\n${JSON.stringify(stoff, null, 1)}\n\`\`\``,
    herkunft.length
      ? `Herkunft der Angaben (nur für sprechende Zuordnung wie „laut Betreiber“; keine Quellenmarker ausgeben):\n${herkunft.map((x) => `- ${x}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

/**
 * Schätzung von Dauer und Kosten für diese Meldung (seit 0.6.6): Eingabe grob mit vier Zeichen je Token aus Arbeitsanweisung
 * und Nachricht, sonst wie schaetzeKurzfassung.
 */
export function schaetzeKurzfassungFuer(profil: Profil, d: Meldung, e: Einstellungen, optionen: AnbieterOptionenTeil = {}): Schaetzung {
  const zeichen = kurzfassungAnweisungErsetzt(profil).text.length + kurzfassungNachricht(profil, d).length;
  return schaetzeKurzfassung(modellFuer("kurzfassung", e, profil), aufwandFuer("kurzfassung", e, profil), Math.ceil(zeichen / 4), optionen);
}

/** fortschritt (seit 0.6.6): Ereignisse des Anbieters für die Laufanzeige, etwa geschriebene Zeichen */
export async function kurzfassungErstellen(
  profil: Profil,
  d: Meldung,
  anbieter: LlmAnbieter,
  e: Einstellungen,
  signal?: AbortSignal,
  fortschritt?: (f: Fortschritt) => void,
): Promise<Kurzfassung> {
  const modell = modellFuer("kurzfassung", e, profil);
  const aufwand = aufwandFuer("kurzfassung", e, profil);
  const { text: system, offen: offenePl } = kurzfassungAnweisungErsetzt(profil);
  const schema = kurzfassungSchema(profil);
  const zahl = sachverhalte(d, profil.ui).length;
  const nachricht = kurzfassungNachricht(profil, d);
  const eintrag: StufenEintrag = {
    stufe: "Management Summary",
    start: new Date().toISOString(),
    modell,
    aufwand,
    anfrage: { system: [system], nachrichten: [{ role: "user", content: nachricht }], jsonSchema: schema, maxTokens: e.maxTokensErfassung },
  };
  if (offenePl.length) eintrag.offenePlatzhalter = offenePl;
  try {
    const a = await anbieter.senden({
      modell,
      aufwand,
      maxTokens: e.maxTokensErfassung,
      system: [{ text: system, cache: true }],
      nachrichten: [{ role: "user", content: nachricht }],
      jsonSchema: schema,
      signal,
      fortschritt,
    });
    eintrag.antwort = { text: a.text, inhalt: a.inhalt, stopGrund: a.stopGrund, runden: a.runden };
    eintrag.nutzung = a.nutzung;
    eintrag.kostenUsd = a.kostenUsd;
    eintrag.modell = a.modell;
    const z = zerlegeAntwort(a.text);
    const roh = z.json as any;
    if (!roh || typeof roh.kernaussage !== "string" || !roh.abschnitte) throw new Error(`Die Kurzfassung ist nicht auswertbar. ${z.fehler || ""}`.trim());
    let entfernt = false;
    const rein = (t: unknown) => {
      const r = bereinigeAbsatz(String(t ?? ""));
      entfernt ||= r.entfernt;
      return r.text;
    };
    const struktur: KurzfassungStruktur = {
      kernaussage: rein(roh.kernaussage),
      abschnitte: Object.fromEntries(abschnitte(profil).map((x) => [x.schluessel, rein(roh.abschnitte[x.schluessel])])),
      kurztitel: Array.isArray(roh.kurztitel) ? roh.kurztitel.map(rein) : [],
    };
    // Offene Vorlagenstellen ⟦…⟧ aus der Meldung gehören nicht in die Fassung
    let offen = false;
    const ohneOffen = (t: string) => {
      if (!offenePlatzhalter(t).length) return t;
      offen = true;
      return t
        .replace(/\s*(?:–|-|;|,)?\s*⟦[^⟦⟧\n]*⟧/g, "")
        .replace(/\s+([.,;:])/g, "$1")
        .trim();
    };
    struktur.kernaussage = ohneOffen(struktur.kernaussage);
    for (const s of Object.keys(struktur.abschnitte)) struktur.abschnitte[s] = ohneOffen(struktur.abschnitte[s] ?? "");
    struktur.kurztitel = struktur.kurztitel.map(ohneOffen);
    const hinweise = [...kurzfassungHinweise(struktur, zahl), ...kurzfassungTreue(struktur, d, profil)];
    if (entfernt) hinweise.push("Verbliebene Quellenverweise oder URLs wurden entfernt.");
    if (offen)
      hinweise.push("Offene Vorlagenstellen ⟦…⟧ aus der Meldung wurden nicht übernommen; die Meldung ist noch nicht vollständig ausgefüllt. Bitte prüfen.");
    if (offenePl.length) hinweise.push(anweisungPlatzhalterText("Kurzfassung", offenePl));
    eintrag.befunde = hinweise;
    return { text: kurzfassungText(d, profil, struktur), struktur, hinweise, eintrag, erstellt: new Date().toISOString() };
  } catch (err: any) {
    eintrag.fehler = err?.name === "AbortError" ? "abgebrochen" : String(err?.message || err);
    throw err;
  } finally {
    eintrag.ende = new Date().toISOString();
    eintrag.dauerMs = Date.parse(eintrag.ende) - Date.parse(eintrag.start);
  }
}

/** Kurzer, stabiler Fingerabdruck eines JSON-Werts. */
export function fingerabdruck(d: unknown): string {
  const s = JSON.stringify(d);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(16);
}

/**
 * Fingerabdruck des vollständigen Eingangs der Kurzfassung: Meldung ohne Quellenverzeichnis und Freigabe,
 * die daraus abgeleitete Herkunftsliste („laut Betreiber“) und die Arbeitsanweisung. Ändert sich einer
 * davon, gilt eine gespeicherte Fassung als veraltet. Fassungen mit älterem Fingerabdruck erscheinen
 * einmal als veraltet und sind neu zu prüfen.
 */
export function kurzfassungsFingerabdruck(d: Meldung, profil: Profil): string {
  return fingerabdruck({
    fassung: 2,
    meldung: meldungFuerKurzfassung(d, profil),
    herkunft: herkunftsliste(d, profil),
    anweisung: kurzfassungAnweisung(profil),
  });
}
