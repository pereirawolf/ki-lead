// KI-Herkunft einer Meldung aus ihrem Entstehungsfeld und der sichtbare Vermerk dazu (Grunddesign LD-M04). Bis 0.9.16 in
// src/dokumente/kennzeichnung.ts; seit 0.9.17 im Kern, weil auch Lagebild und Kopiervorlage den Vermerk tragen.

import { freigabeStand } from "./ausgabe";
import type { Meldung, Profil } from "./typen";

export type KiHerkunft = "ki" | "manuell" | "unbekannt";

export interface Herkunftsangabe {
  herkunft: KiHerkunft;
  modell?: string;
  werkzeug?: string;
  erstellt?: string;
}

/** Herkunft einer Meldung aus ihrem Entstehungsfeld */
export function herkunftAusMeldung(d: Meldung | undefined, profil: Profil): Herkunftsangabe {
  const feld = profil.ui.rollen?.entstehung_feld;
  const e = feld && d && typeof d === "object" ? (d as Record<string, any>)[feld] : undefined;
  if (!e || typeof e !== "object" || typeof e.verfahren !== "string" || !e.verfahren) return { herkunft: "unbekannt" };
  const text = (v: unknown) => (typeof v === "string" && v ? v : undefined);
  // LEAD-Meldung-v2 (seit 0.8.0, UP-2026-W45-04): Modelle je Stufe als Liste, Werkzeug als Objekt
  const modelle = Array.isArray(e.modelle) ? [...new Set(e.modelle.map((m: any) => text(m?.modell)).filter(Boolean))].join(", ") : "";
  const werkzeug =
    e.werkzeug && typeof e.werkzeug === "object" ? [text(e.werkzeug.name), text(e.werkzeug.version)].filter(Boolean).join(" ") : text(e.werkzeug);
  return {
    herkunft: e.verfahren === "KI-Entwurf" ? "ki" : "manuell",
    modell: text(e.modell) ?? (modelle || undefined),
    werkzeug: werkzeug || undefined,
    erstellt: text(e.erstellt),
  };
}

/** Zusammengefasste Herkunft mehrerer Meldungen: KI, sobald eine KI-erzeugt ist; manuell nur, wenn alle manuell sind */
export function herkunftMehrerer(angaben: Herkunftsangabe[]): KiHerkunft {
  if (angaben.some((a) => a.herkunft === "ki")) return "ki";
  if (angaben.length && angaben.every((a) => a.herkunft === "manuell")) return "manuell";
  return "unbekannt";
}

/**
 * Sichtbarer Vermerk einer Meldung (seit 0.9.17, EG-2026-W52-01 bis -04): „KI-Entwurf“ mit dem Stand der Freigabe, leer
 * ohne KI-Herkunft. „fachlich geprüft“ steht hier nie, weil die App das nicht feststellen kann. `entwurf`: Ausgabe als
 * Entwurf, unabhängig vom Statusfeld; `fremd`: Meldung nach fremdem Schema, deren Status das Profil nicht deutet.
 */
export function kiVermerk(d: Meldung | undefined, profil: Profil, o: { entwurf?: boolean; fremd?: boolean } = {}): string {
  if (!d || herkunftAusMeldung(d, profil).herkunft !== "ki") return "";
  const stand = o.fremd ? "" : o.entwurf ? "nicht freigegeben" : freigabeStand(d, profil);
  return `KI-Entwurf${stand ? `, ${stand}` : ""}`;
}

/** Sichtbarer Vermerk einer Zusammenstellung: Zahl der KI-Entwürfe und der Meldungen ohne Herkunftsangabe, leer ohne KI */
export function kiVermerkMehrerer(angaben: Herkunftsangabe[]): string {
  const zahl = (h: KiHerkunft) => angaben.filter((a) => a.herkunft === h).length;
  if (!zahl("ki")) return "";
  const ohne = zahl("unbekannt");
  return `Enthält KI-Entwürfe (${zahl("ki")} von ${angaben.length} Meldungen${ohne ? `, ${ohne} ohne Herkunftsangabe` : ""})`;
}
