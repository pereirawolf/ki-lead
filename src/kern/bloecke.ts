// Blöcke eines Schritts (seit 0.9.20, Profilformat 1.42; Entscheidungen des Herausgebers vom 27.12.2026): Die Maske zeigt
// vorbelegte Angaben als Text mit „Ändern“ (Übersicht) und freiwillige Angaben als eine Zeile mit ihrem Zweck (Bedarf).
// Hier steht, was ein zugeklappter Block sagt. Ein Wert bleibt immer sichtbar: Wer nur die Zeile liest, sieht, was drinsteht.

import { elementTitel } from "./listen";
import { holeWert, teilePfad, type Segment } from "./pfad";
import { aufloesen, enumWerte, unterSchema } from "./schema";
import type { Meldung, Profil, Schritt, SchrittBlock, UiKonfig } from "./typen";
import { alsText, feldUi, istLeererWert, nurWennAnzeige, wertBezeichnung } from "./ui";
import { kontrolltext, wanduhrAusWert, zeitartImSchema, zeitzonenBezeichnung, zoneOder } from "./zeit";

/** Höchstlänge eines einzelnen Werts in der Zeile eines Blocks */
const WERT_MAX = 90;

const istObjekt = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const kuerzen = (s: string) => (s.length > WERT_MAX ? `${s.slice(0, WERT_MAX - 1).trimEnd()}…` : s);

/** Liegt `pfad` im Feld `feld` (gleich oder darunter)? */
export const liegtIn = (pfad: string, feld: string): boolean => pfad === feld || pfad.startsWith(`${feld}.`) || pfad.startsWith(`${feld}[`);

/** Felder eines Schritts, die in keinem Block stehen; die Maske zeigt sie wie bisher vor den Blöcken */
export function loseFelder(schritt: Schritt): string[] {
  const inBloecken = (schritt.bloecke ?? []).flatMap((b) => b.felder);
  return schritt.felder.filter((f) => !inBloecken.some((b) => liegtIn(b, f) || liegtIn(f, b)));
}

/** Blöcke, von denen die Maske für diese Meldung mindestens ein Feld zeigt („nur_wenn“) */
export function sichtbareBloecke(ui: UiKonfig, schritt: Schritt, meldung: unknown): SchrittBlock[] {
  return (schritt.bloecke ?? []).filter((b) => b.felder.some((f) => nurWennAnzeige(ui, f, meldung, holeWert(meldung, teilePfad(f))) !== "ausblenden"));
}

/** Fehlt in dem Block eine Pflichtangabe? Dann öffnet ihn die Maske von sich aus. */
export function pflichtFehlt(ui: UiKonfig, block: SchrittBlock, meldung: unknown): boolean {
  return Object.entries(ui.felder).some(
    ([pfad, f]) => !!f.pflicht && !pfad.includes("[") && block.felder.some((b) => liegtIn(pfad, b)) && istLeererWert(holeWert(meldung, teilePfad(pfad))),
  );
}

function wertText(profil: Profil, segs: Segment[], wert: unknown, zone: string): string {
  if (istLeererWert(wert)) return "";
  const k = aufloesen(unterSchema(profil.schema, segs), profil.schema);
  const pfad = segs.join(".");
  const widget = feldUi(profil.ui, pfad).widget;
  if (Array.isArray(wert)) return kuerzen(wert.map((el) => elementTitel(profil, segs, el) || "ohne Bezeichnung").join(", "));
  if (istObjekt(wert)) {
    // Gebiet: der Name genügt, der Schlüssel gehört dazu
    if (typeof wert.name === "string" && wert.name.trim()) return kuerzen(wert.name.trim());
    const teil = (name: string) => wertText(profil, [...segs, name], wert[name], zone);
    if ("von" in wert || "bis" in wert) {
      const [von, bis] = [teil("von"), teil("bis")];
      return von && bis ? `${von} bis ${bis}` : von ? `ab ${von}` : bis ? `bis ${bis}` : "";
    }
    return kuerzen(Object.keys(wert).map(teil).filter(Boolean).join(" · "));
  }
  const text = alsText(wert).trim();
  if (widget === "zeitzone" || pfad === "zeitzone") return zeitzonenBezeichnung(text);
  if (zeitartImSchema(k, profil.schema) || widget === "datum" || widget === "datumzeit" || widget === "datum_uhrzeit") {
    const w = wanduhrAusWert(wert, zone);
    return kontrolltext(w.tag, w.zeit, zone, wert) || text;
  }
  return kuerzen(enumWerte(k) ? wertBezeichnung(profil.ui, wert) : text);
}

/** Werte des Blocks für seine Zeile, ohne Leeres und ohne Wiederholungen (Ebene „Bund“, Gebiet „Bund“) */
export function blockWerte(profil: Profil, block: SchrittBlock, meldung: Meldung): string[] {
  const zone = zoneOder(typeof meldung?.zeitzone === "string" && meldung.zeitzone ? meldung.zeitzone : profil.manifest.variablen?.zeitzone);
  const texte = (block.anzeige ?? block.felder).map((f) => {
    const segs = teilePfad(f);
    return wertText(profil, segs, holeWert(meldung, segs), zone);
  });
  return [...new Set(texte.filter(Boolean))];
}
