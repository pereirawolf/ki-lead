// Eingangsfrage „Gibt es etwas zu melden?“ (seit 0.9.21, Entscheidungen des Herausgebers vom 21.11. und 27.12.2026):
// LEAD-Meldung-v2 lässt eine Fehlanzeige nur ohne Sachverhalte und ohne übergreifende Lage zu. Die Maske fragt deshalb zuerst
// und setzt beides passend; was dabei entfiele, nennt sie vorher.

import { holeWert } from "./pfad";
import { aufloesen, leererWert } from "./schema";
import type { Meldung, Profil, Schritt } from "./typen";
import { istLeererWert } from "./ui";
import { UEBERGREIFEND } from "./v2darstellung";

export const FEHLANZEIGE = "fehlanzeige";

/** Trägt der Schritt Sachverhalte und Fehlanzeige und kennt das Schema beide? Dann stellt die Maske die Eingangsfrage. */
export function mitEingangsfrage(profil: Profil, schritt: Schritt): boolean {
  return schritt.felder.includes(FEHLANZEIGE) && schritt.felder.includes(profil.ui.rollen.sachverhalte) && !!profil.schema.properties?.[FEHLANZEIGE];
}

export const istFehlanzeige = (m: Meldung): boolean => holeWert(m, FEHLANZEIGE) !== undefined && holeWert(m, FEHLANZEIGE) !== null;

/** Umfang aus dem Berichtsraum, sonst aus dem Gebiet der Stelle; Zeitraum aus dem Meldezeitraum */
export function neueFehlanzeige(profil: Profil, m: Meldung): Record<string, any> {
  const f = leererWert(aufloesen(profil.schema.properties?.[FEHLANZEIGE], profil.schema), profil.schema) as Record<string, any>;
  const raum = holeWert(m, "berichtsraum");
  const gebiete = (Array.isArray(raum?.gebiete) ? raum.gebiete : []).map((g: any) => String(g?.name ?? "").trim()).filter(Boolean);
  f.umfang = [gebiete.join(", "), String(raum?.beschreibung ?? "").trim()].filter(Boolean).join("; ") || String(holeWert(m, "absender.gebiet.name") ?? "");
  const zeitraum = holeWert(m, "meldezeitraum");
  for (const k of ["von", "bis"]) if (zeitraum?.[k]) f.zeitraum = { ...f.zeitraum, [k]: zeitraum[k] };
  return f;
}

/** Hat jemand an der Fehlanzeige gearbeitet, über die Vorbelegung hinaus? */
export function fehlanzeigeBearbeitet(profil: Profil, m: Meldung): boolean {
  return istFehlanzeige(m) && JSON.stringify(holeWert(m, FEHLANZEIGE)) !== JSON.stringify(neueFehlanzeige(profil, m));
}

/** Übergreifende Lage nur bei mindestens zwei Sachverhalten: „Weiter“ überspringt ihren Schritt sonst, solange er leer ist */
export function schrittEntbehrlich(profil: Profil, schritt: Schritt, m: Meldung): boolean {
  const sv = holeWert(m, profil.ui.rollen.sachverhalte);
  return (
    schritt.felder.length > 0 &&
    schritt.felder.every((f) => f === UEBERGREIFEND) &&
    (Array.isArray(sv) ? sv.length : 0) < 2 &&
    istLeererWert(holeWert(m, UEBERGREIFEND))
  );
}
