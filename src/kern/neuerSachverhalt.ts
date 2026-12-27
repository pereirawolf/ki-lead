// Neuer Sachverhalt für die Maske mit Kennung (seit 0.9.21 aus src/ui/Feld.tsx): eine Regel für die neue Meldung, für
// „hinzufügen“ und für die Rückkehr aus einer Fehlanzeige.

import { jetztLokal } from "./ausgabe";
import { kennungenDerMeldung, kennungenDerMeldungV2, neueKennung, zufallslaengeFuer } from "./kennung";
import { holeWert, setzeWert } from "./pfad";
import { leererWert } from "./schema";
import type { Profil } from "./typen";
import { zoneOder } from "./zeit";

/**
 * Kennungen, die die App in dieser Sitzung selbst vergeben hat (seit 0.9.20). Nur sie darf die App beim Wechsel des Gebiets
 * ersetzen; eine von Hand gesetzte, geladene oder wiederhergestellte Kennung bleibt, im Zweifel auch eine eigene.
 */
const automatischVergeben = new Set<string>();
export const istAutomatischVergeben = (kennung: unknown): boolean => typeof kennung === "string" && automatischVergeben.has(kennung);
/** Beim Öffnen einer Datei: Ihre Kennungen gelten als geladen, auch wenn die App sie in dieser Sitzung vergeben hat */
export const automatischeKennungenVergessen = (): void => automatischVergeben.clear();

/**
 * Neue Sachverhaltskennung für die Maske: Herkunft aus dem Feld „land“, Datum heute in der Profilzeitzone. Nach
 * LEAD-Meldung-v2 mit sechs Zufallszeichen wie in der KI-Erfassung und gegen alle v2-Kennungen der Meldung geprüft
 * (seit 0.9.14, OB-2026-W49-01); bestehende Kennungen bleiben unverändert.
 */
export function kennungFuerNeu(profil: Profil, meldung: Record<string, any> | undefined): string {
  const r = profil.ui.rollen;
  const herkunft = meldung && r.land ? holeWert(meldung, r.land) : profil.manifest.variablen?.[r.land || "land"];
  const heute = jetztLokal(zoneOder(profil.manifest.variablen?.zeitzone), new Date());
  const laenge = zufallslaengeFuer(profil.manifest.meldung?.schema_id);
  const vergeben = laenge === 4 ? kennungenDerMeldung(meldung, profil.ui) : kennungenDerMeldungV2(meldung, profil.ui);
  const kennung = neueKennung(profil.ui, herkunft, heute, vergeben, undefined, laenge);
  automatischVergeben.add(kennung);
  return kennung;
}

/** Leerer Sachverhalt mit sofort vergebener Kennung (seit 0.6.9), `knoten`: Schema eines Elements der Liste */
export function neuerSachverhalt(profil: Profil, knoten: unknown, meldung: Record<string, any> | undefined): unknown {
  const neu = leererWert(knoten, profil.schema);
  const { sv_kennung } = profil.ui.rollen;
  if (sv_kennung && neu && typeof neu === "object") setzeWert(neu as Record<string, any>, sv_kennung, kennungFuerNeu(profil, meldung));
  return neu;
}
