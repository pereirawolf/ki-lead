// Angabe aus der Maske übernehmen (seit 0.9.24): Wer ein Feld wieder leert, erhält den Ausgangszustand zurück. Eine
// Gruppe, die das Schema nicht verlangt (etwa Abschluss oder übergreifende Lage), entsteht mit der ersten Angabe und
// entfällt mit der letzten; sonst bliebe eine leere Gruppe stehen und forderte ihre übrigen Pflichtangaben.

import { FEHLANZEIGE } from "./fehlanzeige";
import { holeWert, mitWert, type Segment } from "./pfad";
import { unterSchema } from "./schema";
import { istLeererWert } from "./ui";

/** Verlangt das Schema das Feld am Pfad? Listenelemente zählen als verlangt: Sie entfallen nur über „Entfernen“. */
export function verlangt(schema: any, segs: Segment[]): boolean {
  const name = segs[segs.length - 1];
  return typeof name !== "string" || (unterSchema(schema, segs.slice(0, -1))?.required ?? []).includes(name);
}

/** Kopie mit dem Wert am Pfad; ist er leer, entfallen leer gewordene Gruppen darum, die das Schema nicht verlangt */
export function mitAngabe<T>(meldung: T, segs: Segment[], wert: unknown, schema: any): T {
  let neu = mitWert(meldung, segs, wert);
  if (!istLeererWert(wert)) return neu;
  for (let n = segs.length - 1; n > 0; n--) {
    const gruppe = segs.slice(0, n);
    // Die Fehlanzeige ist schon durch ihr Vorhandensein eine Angabe; über sie entscheidet nur die Eingangsfrage
    if (!istLeererWert(holeWert(neu, gruppe)) || gruppe[0] === FEHLANZEIGE) break;
    if (!verlangt(schema, gruppe)) neu = mitWert(neu, gruppe, undefined);
  }
  return neu;
}
