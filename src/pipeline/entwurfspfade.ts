// Schemabefunde einer nachbearbeiteten Meldung auf den Entwurf der KI beziehen (seit 0.9.19, GK-2026-W51-09, Entscheidung
// des Herausgebers vom 25.12.2026). Geprüft wird die nachbearbeitete Meldung, die Reparatur (S3) erhält aber den Entwurf,
// wie die KI ihn geschrieben hat. Die Nachbearbeitung nach LEAD-Meldung-v2 ordnet den Zeitstrahl, verwirft Zeilen und stellt
// Zeilen der Vormeldung wieder her; ein Pfad wie /sachverhalte/0/zeitstrahl/2 zeigte im Entwurf dann auf eine andere Zeile.
// Die Nachbearbeitung merkt sich deshalb zu jedem Objekt seinen Ort im Entwurf.

import { teilePfad } from "../kern/pfad";
import type { Meldung, UiKonfig } from "../kern/typen";
import { pfadBezeichnung } from "../kern/ui";
import type { SchemaBefund } from "../kern/validierung";
import { APP_FELDER_V2 } from "./ausgabeschema";

/** Ort je Objekt oder Liste im Entwurf (JSON-Zeiger); null: von der App eingetragen, steht nicht im Entwurf */
export type Entwurfsorte = Map<object, string | null>;

const zeiger = (pfad: string, teil: string | number) => `${pfad}/${String(teil).replace(/~/g, "~0").replace(/\//g, "~1")}`;

/** Merkt sich den Ort aller Objekte und Listen des Entwurfs, bevor die Nachbearbeitung sie umordnet */
export function orteMerken(entwurf: unknown, orte: Entwurfsorte, pfad = ""): void {
  if (!entwurf || typeof entwurf !== "object") return;
  orte.set(entwurf, pfad);
  for (const [k, v] of Object.entries(entwurf)) orteMerken(v, orte, zeiger(pfad, k));
}

/**
 * Pfad eines Befunds im Entwurf. Ein Listeneintrag, den die App neu gebildet hat, führt zur Liste (ohne Nummer); null,
 * wenn die Stelle allein von der App stammt (Felder der App, Zeilen der Vormeldung, Bewertungszeilen).
 */
export function pfadImEntwurf(d: Meldung, pfad: string, orte: Entwurfsorte): string | null {
  const segs = teilePfad(pfad);
  const wurzel = String(segs[0] ?? "");
  if ((APP_FELDER_V2 as readonly string[]).includes(wurzel) || wurzel === "entstehung" || segs.at(-1) === "erstmals_gemeldet") return null;
  let knoten: any = d;
  let ort = "";
  let unbestimmt = false; // unterhalb eines Listeneintrags ohne eigenen Ort im Entwurf
  for (const seg of segs) {
    const kind = knoten?.[seg];
    const bekannt = kind && typeof kind === "object" ? orte.get(kind) : undefined;
    if (bekannt === null) return null;
    if (bekannt !== undefined) {
      ort = bekannt;
      unbestimmt = false;
    } else if (Array.isArray(knoten) && ((kind && typeof kind === "object") || !orte.has(knoten))) unbestimmt = true;
    else if (!unbestimmt) ort = zeiger(ort, seg);
    knoten = kind;
  }
  return ort;
}

/** Schemabefunde für den Prüfbericht der Reparatur: Pfad und Bezeichnung im Entwurf, ohne Stellen, die die App setzt */
export function befundeImEntwurf(d: Meldung, befunde: SchemaBefund[], orte: Entwurfsorte, ui: UiKonfig): SchemaBefund[] {
  return befunde.flatMap((b) => {
    const pfad = pfadImEntwurf(d, b.pfad, orte);
    if (pfad === null) return [];
    if (pfad === b.pfad) return [b];
    const vorher = `${pfadBezeichnung(ui, teilePfad(b.pfad))}: `;
    const text = b.text.startsWith(vorher) ? `${pfadBezeichnung(ui, teilePfad(pfad))}: ${b.text.slice(vorher.length)}` : b.text;
    return [{ ...b, pfad, text }];
  });
}
