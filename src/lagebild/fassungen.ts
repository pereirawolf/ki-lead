// Fassungen im Lagebild (seit 0.9.14, KL-2026-W49-01, Freigabe des Herausgebers vom 07.12.2026, Variante A): Meldungen
// nach LEAD-Meldung-v2 nennen in `beziehungen` die Fassung, die sie fortschreiben („fortschreibung_von“: neuer Stand
// derselben Stelle) oder berichtigen („berichtigung_von“: ersetzt eine Fassung desselben Stands), über deren `meldung_id`.
// Daraus folgt je Sachverhalt der aktuelle Stand: Ein Sachverhalt einer Fassung ist überholt, sobald eine nachfolgende
// Fassung (auch über mehrere Glieder) denselben Sachverhalt (Kennung) enthält. Erkannt wird über die formalen Beziehungen,
// nicht über den jüngsten Zeitstempel. Überholte Fassungen bleiben erhalten und nachvollziehbar; Übersichten, Zählungen,
// Ausgaben und der Vorschlag für die KI-Verdichtung beruhen nur auf den aktuellen Ständen.
//
// Was sich nicht eindeutig auflösen lässt, löst die App nicht still auf, sondern meldet es im Redaktionscheck
// (Kettenbefunde): gleiche meldung_id mit anderem Inhalt, zwei Fortschreibungen derselben Vormeldung, Fortschreibung
// einer berichtigten Fassung, beide Beziehungsarten in einer Meldung, Fortschreibung durch eine andere Stelle,
// Folgemeldung nach Abschluss, ein Sachverhalt, den die Folgemeldung nicht mehr enthält (er bleibt als aktueller Stand
// stehen), und Kreisbezüge. Vorbild der Regeln: Prüfwerkzeug von KRITIS-LEAD ab 0.4.7.

import { holeWert } from "../kern/pfad";
import { istKennungV2 } from "../kern/kennung";
import { istV2 } from "../kern/referenzen";
import type { Profil } from "../kern/typen";
import type { LagebildEintrag } from "./lagebild";

export type BeziehungsArt = "fortschreibung_von" | "berichtigung_von";

/** Überholt durch eine nachfolgende Fassung */
export interface Ueberholung {
  durch: LagebildEintrag;
  /** Art der ersten Beziehung auf dem Weg zur überholenden Fassung */
  art: BeziehungsArt;
}

export type KettenArt =
  "id_konflikt" | "verzweigung" | "fortschreibung_berichtigter" | "beide_arten" | "andere_stelle" | "nach_abschluss" | "nicht_fortgeschrieben" | "kreis";

export interface KettenBefund {
  art: KettenArt;
  /** Beteiligte Meldungen, die betroffene Fassung zuerst */
  eintraege: LagebildEintrag[];
  /** Sachverhaltskennung, wo der Befund einen Sachverhalt betrifft */
  kennung?: string;
  /** meldung_id, auf die sich der Befund bezieht */
  meldungId?: string;
}

export interface Fassungsstand {
  /** Schlüssel `<Eintrag-ID>:<Index des Sachverhalts>` → Überholung */
  sachverhalte: Map<string, Ueberholung>;
  /** Meldungen, deren Sachverhalte alle überholt sind (ganz überholte Fassungen) */
  meldungen: Map<string, Ueberholung>;
  ketten: KettenBefund[];
}

export const svSchluessel = (eintragId: string, index: number) => `${eintragId}:${index}`;

const LEER: Fassungsstand = { sachverhalte: new Map(), meldungen: new Map(), ketten: [] };

function beziehungenVon(e: LagebildEintrag): { art: BeziehungsArt; id: string }[] {
  const b = e.daten?.beziehungen;
  if (!Array.isArray(b)) return [];
  return b.flatMap((x) =>
    x && typeof x === "object" && (x.art === "fortschreibung_von" || x.art === "berichtigung_von") && typeof x.meldung_id === "string" && x.meldung_id.trim()
      ? [{ art: x.art as BeziehungsArt, id: x.meldung_id.trim() }]
      : [],
  );
}

const meldungIdVon = (e: LagebildEintrag) => {
  const id = e.daten?.meldung_id;
  return typeof id === "string" && id.trim() ? id.trim() : "";
};

/** Inhalt zum Vergleich gleicher meldung_id: ohne den Zeitstempel entstehung.erstellt (wie KRITIS-LEAD ab 0.4.7) */
function vergleichsInhalt(d: unknown): string {
  const sortiert = (x: unknown): unknown =>
    Array.isArray(x)
      ? x.map(sortiert)
      : x && typeof x === "object"
        ? Object.fromEntries(
            Object.keys(x)
              .sort()
              .map((k) => [k, sortiert((x as Record<string, unknown>)[k])]),
          )
        : x;
  const kopie = structuredClone(d) as Record<string, any>;
  if (kopie?.entstehung && typeof kopie.entstehung === "object") delete kopie.entstehung.erstellt;
  return JSON.stringify(sortiert(kopie));
}

/** Kennungen der Sachverhalte einer Meldung mit Index */
function kennungenMitIndex(e: LagebildEintrag, profil: Profil): { kennung: string; index: number; sv: any }[] {
  const r = profil.ui.rollen;
  const liste = holeWert(e.daten, r.sachverhalte);
  if (!Array.isArray(liste)) return [];
  return liste.map((sv, index) => ({ kennung: r.sv_kennung ? String(holeWert(sv, r.sv_kennung) ?? "").trim() : "", index, sv }));
}

const abgeschlossen = (sv: any) => {
  const a = sv?.bewertung?.abschluss;
  return !!a && typeof a === "object" && !Array.isArray(a);
};

/**
 * Fassungsstand aller Meldungen nach LEAD-Meldung-v2 im Lagebild. Meldungen anderer Formate und fremde Meldungen bleiben
 * unberührt (ohne Beziehungen gibt es nichts zu überholen).
 */
export function fassungsstand(eintraege: LagebildEintrag[], profil: Profil): Fassungsstand {
  const v2 = eintraege.filter((e) => !e.fremd && istV2(e.daten, profil.ui));
  if (!v2.length) return LEER;
  const ketten: KettenBefund[] = [];

  // meldung_id → Fassungen; gleiche ID mit anderem Inhalt ist ein Konflikt, gleicher Inhalt (andere Formatierung) eine Fassung
  const nachId = new Map<string, LagebildEintrag>();
  /** Weitere Dateien mit gleicher meldung_id und gleichem Inhalt (andere Formatierung): dieselbe Fassung */
  const gleiche = new Map<string, LagebildEintrag[]>();
  for (const e of v2) {
    const id = meldungIdVon(e);
    if (!id) continue;
    const da = nachId.get(id);
    if (!da) nachId.set(id, e);
    else if (vergleichsInhalt(da.daten) === vergleichsInhalt(e.daten)) gleiche.set(id, [...(gleiche.get(id) ?? []), e]);
    else {
      const k = ketten.find((x) => x.art === "id_konflikt" && x.meldungId === id);
      if (k) k.eintraege.push(e);
      else ketten.push({ art: "id_konflikt", eintraege: [da, e], meldungId: id });
    }
  }
  const konflikt = new Set(ketten.filter((k) => k.art === "id_konflikt").flatMap((k) => k.eintraege.map((e) => e.id)));

  // Nachfolger je Fassung: Kante Vorgänger → Nachfolger mit Art. Fassungen im ID-Konflikt bleiben außen vor.
  const nachfolger = new Map<string, { e: LagebildEintrag; art: BeziehungsArt }[]>();
  const fortschreibungen = new Map<string, LagebildEintrag[]>();
  const berichtigt = new Set<string>();
  for (const e of v2) {
    if (konflikt.has(e.id)) continue;
    const bz = beziehungenVon(e);
    if (new Set(bz.map((b) => b.art)).size > 1) ketten.push({ art: "beide_arten", eintraege: [e] });
    for (const b of bz) {
      const vor = nachId.get(b.id);
      if (!vor || vor.id === e.id || konflikt.has(vor.id)) continue;
      for (const x of [vor, ...(gleiche.get(b.id) ?? [])]) nachfolger.set(x.id, [...(nachfolger.get(x.id) ?? []), { e, art: b.art }]);
      if (b.art === "fortschreibung_von") fortschreibungen.set(vor.id, [...(fortschreibungen.get(vor.id) ?? []), e]);
      else berichtigt.add(vor.id);
      const stelle = (x: LagebildEintrag) => String(holeWert(x.daten, "absender.stelle") ?? "").trim();
      if (b.art === "fortschreibung_von" && stelle(vor) && stelle(e) && stelle(vor) !== stelle(e))
        ketten.push({ art: "andere_stelle", eintraege: [vor, e], meldungId: b.id });
    }
  }
  const nachEintrag = new Map(v2.map((e) => [e.id, e]));
  for (const [vorId, liste] of fortschreibungen) if (liste.length > 1) ketten.push({ art: "verzweigung", eintraege: [nachEintrag.get(vorId)!, ...liste] });
  for (const [vorId, liste] of fortschreibungen)
    if (berichtigt.has(vorId)) ketten.push({ art: "fortschreibung_berichtigter", eintraege: [nachEintrag.get(vorId)!, ...liste] });

  // Alle Nachfolger einer Fassung in Breitensuche, mit der Art der ersten Beziehung; ein Kreis wird einmal gemeldet
  const kreise = new Set<string>();
  const nachfolgerVon = (start: LagebildEintrag) => {
    const out: Ueberholung[] = [];
    const gesehen = new Set([start.id]);
    const schlange = (nachfolger.get(start.id) ?? []).map((n) => ({ durch: n.e, art: n.art }));
    while (schlange.length) {
      const x = schlange.shift()!;
      if (gesehen.has(x.durch.id)) {
        if (x.durch.id === start.id && !kreise.has(start.id)) kreise.add(start.id);
        continue;
      }
      gesehen.add(x.durch.id);
      out.push(x);
      for (const n of nachfolger.get(x.durch.id) ?? []) schlange.push({ durch: n.e, art: x.art });
    }
    return out;
  };

  const sachverhalte = new Map<string, Ueberholung>();
  const meldungen = new Map<string, Ueberholung>();
  for (const e of v2) {
    const folge = nachfolgerVon(e);
    if (!folge.length) continue;
    const eigene = kennungenMitIndex(e, profil);
    let alleUeberholt = eigene.length > 0;
    for (const { kennung, index, sv } of eigene) {
      let u: Ueberholung | undefined;
      if (istKennungV2(kennung)) u = folge.find((f) => kennungenMitIndex(f.durch, profil).some((x) => x.kennung === kennung));
      // Ohne gültige Kennung: Die Folgemeldung ersetzt die Fassung als Ganzes (neuer Stand derselben Stelle)
      else u = folge[0];
      if (u) {
        sachverhalte.set(svSchluessel(e.id, index), u);
        if (abgeschlossen(sv)) ketten.push({ art: "nach_abschluss", eintraege: [e, u.durch], kennung });
      } else {
        alleUeberholt = false;
        ketten.push({ art: "nicht_fortgeschrieben", eintraege: [e, folge[0]!.durch], kennung });
      }
    }
    if (alleUeberholt) meldungen.set(e.id, folge[0]!);
  }
  for (const id of kreise) ketten.push({ art: "kreis", eintraege: [nachEintrag.get(id)!] });
  return { sachverhalte, meldungen, ketten };
}

/** Kurzbeschreibung einer Überholung („Fortschreibung“, „Berichtigung“) */
export const ueberholungsArt = (u: Ueberholung) => (u.art === "fortschreibung_von" ? "Fortschreibung" : "Berichtigung");
