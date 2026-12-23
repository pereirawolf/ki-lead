// Freigabe und neue Fassung (seit 0.9.18, EG-2026-W52-11, Entscheidung des Herausgebers vom 23.12.2026). Nach LEAD-Meldung-v2
// bleibt eine freigegebene Fassung unverändert; Berichtigung und Fortschreibung sind neue Fassungen mit eigener
// `meldung_id` und Verweis in `beziehungen` (docs/LEAD-MELDUNG-V2.md, Abschnitte 1 und 6). Bis 0.9.17 galt das nur für die
// KI-Fortschreibung: Von Hand ließ sich eine freigegebene Meldung ändern und unter derselben Kennung weiter als
// „freigegeben“ ausgeben. v1 kennt weder Kennung noch Verweis; dort wird nur die Freigabe aufgehoben.

import { jetztLokal } from "./ausgabe";
import { mitVersatz } from "./meldung-v2.js";
import { holeWert, setzeWert, teilePfad, type Segment } from "./pfad";
import { istV2 } from "./referenzen";
import type { Meldung, Profil } from "./typen";
import { uuidV7 } from "./uuid";
import { zoneOder } from "./zeit";

export type FassungsArt = "berichtigung_von" | "fortschreibung_von";

const objekt = (x: unknown): Record<string, unknown> | undefined =>
  x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : undefined;
const gefuellt = (x: unknown) => typeof x === "string" && x.trim() !== "";

/** Zeichnung der Freigabe im Freigabeblock: v2 `freigegeben`, v1 `freigabe` */
const schluesselFreigabe = (profil: Profil) => (profil.ui.rollen.status_freigegeben ? "freigegeben" : "freigabe");

/** Ob im Freigabeblock die Freigabe gezeichnet ist: v2 mit Name und Zeitpunkt (wie `ausgabeStatus`), v1 mit Name */
export function istGezeichnet(d: Meldung, profil: Profil): boolean {
  const r = profil.ui.rollen;
  if (!r.freigabe) return false;
  const z = objekt(holeWert(d, `${r.freigabe}.${schluesselFreigabe(profil)}`));
  return !!z && gefuellt(z.name) && (!r.status_freigegeben || !!z.zeitpunkt);
}

/** Freigegebene Fassung: v2 nach dem Status, v1 final und gezeichnet */
export function istFreigegeben(d: Meldung, profil: Profil): boolean {
  const r = profil.ui.rollen;
  const status = holeWert(d, r.status_feld);
  return r.status_freigegeben ? status === r.status_freigegeben : status === r.status_final && istGezeichnet(d, profil);
}

/** Ob eine Änderung den Inhalt betrifft, also nicht nur den Freigabeblock */
export function istInhalt(segs: Segment[], profil: Profil): boolean {
  const freigabe = profil.ui.rollen.freigabe;
  return !freigabe || segs[0] !== teilePfad(freigabe)[0];
}

/** Ob ein Wert wirklich anders ist; leerer Text, null und fehlend gelten als gleich */
export function istAnders(alt: unknown, neu: unknown): boolean {
  const norm = (x: unknown) => (x === undefined || x === "" ? null : x);
  return JSON.stringify(norm(alt)) !== JSON.stringify(norm(neu));
}

/** Kopie ohne die Zeichnung der Freigabe; Erfassung und übriger Inhalt bleiben. v1: auch ohne den Versand, der danach folgte */
export function ohneFreigabe(d: Meldung, profil: Profil): Meldung {
  const neu = structuredClone(d);
  const r = profil.ui.rollen;
  const block = r.freigabe ? objekt(holeWert(neu, r.freigabe)) : undefined;
  if (!block) return neu;
  if (r.status_freigegeben) delete block[schluesselFreigabe(profil)];
  else
    for (const k of ["freigabe", "versand"]) {
      const z = objekt(block[k]);
      if (z) block[k] = Object.fromEntries(Object.keys(z).map((f) => [f, ""]));
    }
  return neu;
}

/**
 * Neue Fassung einer freigegebenen Meldung als Entwurf ohne Freigabe. v2: eigene Kennung und genau ein Verweis auf die
 * freigegebene Fassung (deren eigene Verweise bleiben dort); Fortschreibung = neuer Stand, daher t0 jetzt. v1: nur
 * Entwurf ohne Freigabe, `art` ohne Wirkung. Die Entstehung bleibt, damit ein KI-Entwurf gekennzeichnet bleibt.
 */
export function neueFassung(d: Meldung, profil: Profil, art: FassungsArt, jetzt = new Date(), zufall?: () => number): Meldung {
  const r = profil.ui.rollen;
  const neu = ohneFreigabe(d, profil);
  setzeWert(neu, r.status_feld, r.status_entwurf);
  if (!istV2(neu)) return neu;
  if (r.freigabe) setzeWert(neu, r.freigabe, {}); // auch „Erfasst“ gehört zur früheren Fassung, wie bei der KI-Fortschreibung
  const alt = neu.meldung_id;
  neu.meldung_id = uuidV7(jetzt, zufall);
  if (gefuellt(alt)) neu.beziehungen = [{ art, meldung_id: alt }];
  else delete neu.beziehungen;
  if (art === "fortschreibung_von" && r.meldezeitpunkt) {
    const zone = zoneOder(typeof neu.zeitzone === "string" && neu.zeitzone ? neu.zeitzone : profil.manifest.variablen?.zeitzone);
    setzeWert(neu, r.meldezeitpunkt, mitVersatz(jetztLokal(zone, jetzt).slice(0, 16), zone));
  }
  return neu;
}
