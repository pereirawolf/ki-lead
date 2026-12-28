// Die vier Analysebereiche eines Sachverhalts (seit 0.9.25, Profilformat 1.44; Rückmeldung des Herausgebers vom
// 28.12.2026): Lage & Ereignis, Risiken & Auswirkungen, Maßnahmen & Handlungsempfehlungen, Abhängigkeiten &
// Interdependenzen. Bei LEAD-Meldung-v2 sind drei davon Texte und einer der Block „handlungsbedarf“; er fehlte deshalb in
// der Management Summary und im Reiter „Sachverhalte“. Diese Stelle liefert allen Ausgaben dieselbe Liste und Reihenfolge.

import { gliedereAnalyse } from "./kennsaetze";
import { holeWert, teilePfad } from "./pfad";
import { aufloesen, unterSchema } from "./schema";
import type { Profil, UiKonfig } from "./typen";
import { alsText } from "./ui";
import { handlungsbedarfTextV2 } from "./v2darstellung";

/** Kernfeld von LEAD-Meldung-v2 mit Maßnahmen, Empfehlungen und Fristen */
export const HANDLUNGSBEDARF = "handlungsbedarf";

/** Führt der Sachverhalt im Schema des Profils den Block „handlungsbedarf“ mit Listen (nicht nur ein gleichnamiges Textfeld)? */
function hatHandlungsbedarf(profil: Profil): boolean {
  const liste = profil.ui.rollen.sachverhalte;
  if (!liste || !profil.schema) return false;
  const k = aufloesen(unterSchema(profil.schema, [...teilePfad(liste), 0, HANDLUNGSBEDARF]), profil.schema);
  return !!k?.properties?.massnahmen && !!k.properties.empfehlungen;
}

/**
 * Pfade der Analysebereiche in der Reihenfolge der Rolle `sv_analysefelder`. Nennt ein Profil nach LEAD-Meldung-v2 den
 * Handlungsbedarf dort nicht (Pakete vor Profilformat 1.44), steht er am Ende, damit er in keiner Ausgabe fehlt.
 */
export function analysebereiche(profil: Profil): string[] {
  const felder = profil.ui.rollen.sv_analysefelder || [];
  return !felder.length || felder.includes(HANDLUNGSBEDARF) || !hatHandlungsbedarf(profil) ? felder : [...felder, HANDLUNGSBEDARF];
}

/** Inhalt eines Analysebereichs als gegliederter Text; Fristen stehen im Bewertungstext */
export function analysebereichText(sv: unknown, feld: string, ui: UiKonfig): string {
  const wert = holeWert(sv, feld);
  if (feld === HANDLUNGSBEDARF && wert && typeof wert === "object") return handlungsbedarfTextV2(wert as Record<string, unknown>);
  return gliedereAnalyse(alsText(wert), ui);
}
