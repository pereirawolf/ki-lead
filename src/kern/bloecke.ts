// Blöcke eines Schritts (seit 0.9.20, Profilformat 1.42; Entscheidungen des Herausgebers vom 27.12.2026): Die Maske zeigt
// vorbelegte Angaben als Text mit „Ändern“ (Übersicht) und freiwillige Angaben als eine Zeile mit ihrem Zweck (Bedarf).
// Seit 0.9.21 (Profilformat 1.43) auch die Teile eines Sachverhalts (Abschnitt), mit Pfaden relativ zum Sachverhalt.
// Hier steht, was ein zugeklappter Block sagt. Ein Wert bleibt immer sichtbar: Wer nur die Zeile liest, sieht, was drinsteht.

import { elementTitel } from "./listen";
import { generischerPfad, holeWert, teilePfad, type Segment } from "./pfad";
import { aufloesen, enumWerte, leererWert, unterSchema } from "./schema";
import type { Meldung, Profil, Schritt, SchrittBlock, UiKonfig } from "./typen";
import { alsText, bezeichnung, feldUi, istLeererWert, nurWennAnzeige, radarFuer, radarWerte, wertBezeichnung } from "./ui";
import { kontrolltext, wanduhrAusWert, zeitartImSchema, zeitzonenBezeichnung, zoneOder } from "./zeit";

/** Höchstlänge eines einzelnen Werts in der Zeile eines Blocks */
const WERT_MAX = 90;

const istObjekt = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const kuerzen = (s: string) => (s.length > WERT_MAX ? `${s.slice(0, WERT_MAX - 1).trimEnd()}…` : s);

/** Liegt `pfad` im Feld `feld` (gleich oder darunter)? */
export const liegtIn = (pfad: string, feld: string): boolean => pfad === feld || pfad.startsWith(`${feld}.`) || pfad.startsWith(`${feld}[`);

/** Pfad eines Blockfelds in der Meldung: relativ zu `basis`, dem Objekt mit den Blöcken (im Schritt leer) */
export const blockPfad = (basis: Segment[], feld: string): Segment[] => [...basis, ...teilePfad(feld)];

/** Felder eines Schritts oder Objekts, die in keinem Block stehen; die Maske zeigt sie wie bisher */
export function loseFelder(felder: string[], bloecke: SchrittBlock[] = []): string[] {
  const inBloecken = bloecke.flatMap((b) => b.felder);
  return felder.filter((f) => !inBloecken.some((b) => liegtIn(b, f) || liegtIn(f, b)));
}

/**
 * Anzeige eines Blockfelds nach „nur_wenn“, auch nach der Bedingung der Gruppen darüber: Nennt ein Block nur Unterfelder
 * eines Moduls, zeichnet die Maske das Modul selbst nicht, seine Bedingung gilt trotzdem. `gruppe` nennt sie dann.
 */
export function blockAnzeige(ui: UiKonfig, segs: Segment[], meldung: unknown, basis: Segment[]): { art: "zeigen" | "ausblenden" | "hinweis"; gruppe?: string } {
  for (let n = basis.length + 1; n < segs.length; n++) {
    const gruppe = generischerPfad(segs.slice(0, n));
    const art = nurWennAnzeige(ui, gruppe, meldung, holeWert(meldung, segs.slice(0, n)));
    if (art !== "zeigen") return { art, gruppe };
  }
  const eigene = nurWennAnzeige(ui, generischerPfad(segs), meldung, holeWert(meldung, segs));
  return { art: eigene === "ausblenden" ? "ausblenden" : "zeigen" }; // den eigenen Hinweis zeigt das Feld selbst
}

/** Blöcke, von denen die Maske für diese Meldung mindestens ein Feld zeigt („nur_wenn“) */
export function sichtbareBloecke(ui: UiKonfig, bloecke: SchrittBlock[] = [], meldung: unknown, basis: Segment[] = []): SchrittBlock[] {
  return bloecke.filter((b) => b.felder.some((f) => blockAnzeige(ui, blockPfad(basis, f), meldung, basis).art !== "ausblenden"));
}

/** Blöcke vor und nach den Feldern ohne Block, nach der Reihenfolge in „felder“ des Schritts */
export function ordneBloecke(schritt: Schritt, bloecke: SchrittBlock[]): { vor: SchrittBlock[]; nach: SchrittBlock[] } {
  const stelle = (pfad: string) => schritt.felder.findIndex((f) => liegtIn(pfad, f));
  const erstes = loseFelder(schritt.felder, schritt.bloecke)[0];
  const istVor = (b: SchrittBlock) => erstes !== undefined && stelle(b.felder[0]!) < stelle(erstes);
  return { vor: bloecke.filter(istVor), nach: bloecke.filter((b) => !istVor(b)) };
}

/** Name und Schlüssel der Gebiete, die ein Block zeigt: einzelne Gebiete und Listen „gebiete“ eines Raums */
export function gebieteImBlock(profil: Profil, block: SchrittBlock, meldung: Meldung, basis: Segment[] = []): { name: string; schluessel: string }[] {
  const out: { name: string; schluessel: string }[] = [];
  const sammeln = (pfad: string, wert: unknown) => {
    if (Array.isArray(wert)) wert.forEach((el) => sammeln(`${pfad}[]`, el));
    else if (istObjekt(wert)) {
      if (feldUi(profil.ui, pfad).widget === "gebiet") out.push({ name: alsText(wert.name), schluessel: alsText(wert.schluessel) });
      else for (const [k, v] of Object.entries(wert)) sammeln(`${pfad}.${k}`, v);
    }
  };
  for (const f of block.felder) sammeln(generischerPfad(blockPfad(basis, f)), holeWert(meldung, blockPfad(basis, f)));
  return out;
}

/** Fehlt in dem Block eine Pflichtangabe? Dann öffnet die Maske eine Übersicht von sich aus. */
export function pflichtFehlt(ui: UiKonfig, block: SchrittBlock, meldung: unknown): boolean {
  return Object.entries(ui.felder).some(
    ([pfad, f]) => !!f.pflicht && !pfad.includes("[") && block.felder.some((b) => liegtIn(pfad, b)) && istLeererWert(holeWert(meldung, teilePfad(pfad))),
  );
}

/** Titel der ersten Einträge einer Liste, bei mehr als drei „… und 4 weitere“ */
function listenText(profil: Profil, segs: Segment[], liste: unknown[]): string {
  const titel = liste.map((el) => elementTitel(profil, segs, el) || "ohne Bezeichnung");
  return titel.length > 3 ? `${kuerzen(titel.slice(0, 2).join(", "))} und ${titel.length - 2} weitere` : kuerzen(titel.join(", "));
}

function wertText(profil: Profil, segs: Segment[], wert: unknown, zone: string): string {
  if (istLeererWert(wert)) return "";
  const k = aufloesen(unterSchema(profil.schema, segs), profil.schema);
  const pfad = generischerPfad(segs);
  const f = feldUi(profil.ui, pfad);
  const widget = f.widget;
  if (Array.isArray(wert)) return listenText(profil, segs, wert);
  if (istObjekt(wert)) {
    const radar = widget === "radar" ? radarFuer(profil.ui, f) : undefined;
    if (radar) {
      const werte = radarWerte(wert);
      const n = radar.achsen.filter((a) => werte[a.key] !== null && werte[a.key] !== undefined).length;
      return n ? `${n} von ${radar.achsen.length} Achsen eingestuft` : "";
    }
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

/** Ausgefüllte Angaben unter `segs`, einzeln; was noch der Vorgabe eines neuen Eintrags entspricht, zählt nicht */
function angaben(profil: Profil, segs: Segment[], wert: unknown): Segment[][] {
  if (istLeererWert(wert)) return [];
  const pfad = generischerPfad(segs);
  const einzeln = !istObjekt(wert) || "von" in wert || "bis" in wert || !!feldUi(profil.ui, pfad).widget;
  if (!einzeln) return Object.keys(wert).flatMap((k) => angaben(profil, [...segs, k], wert[k]));
  return JSON.stringify(wert) === JSON.stringify(leererWert(unterSchema(profil.schema, segs), profil.schema)) ? [] : [segs];
}

/**
 * Werte des Blocks für seine Zeile, ohne Leeres und ohne Wiederholungen (Ebene „Bund“, Gebiet „Bund“). Nennt `anzeige` nur einen Teil der
 * Felder, verschweigt die Zeile den Rest nicht (LD-E06, Rückmeldung zu #220): Ist davon nichts ausgefüllt, steht die erste
 * andere Angabe mit ihrem Namen da; `weitere` zählt bei einem Abschnitt die übrigen.
 */
export function blockInhalt(profil: Profil, block: SchrittBlock, meldung: Meldung, basis: Segment[] = []): { werte: string[]; weitere: number } {
  const zone = zoneOder(typeof meldung?.zeitzone === "string" && meldung.zeitzone ? meldung.zeitzone : profil.manifest.variablen?.zeitzone);
  const text = (segs: Segment[]) => wertText(profil, segs, holeWert(meldung, segs), zone);
  const werte = [...new Set((block.anzeige ?? block.felder).map((f) => text(blockPfad(basis, f))).filter(Boolean))];
  if (!block.anzeige || block.art === "uebersicht") return { werte, weitere: 0 };
  const gezeigt = block.anzeige.map((f) => generischerPfad(blockPfad(basis, f)));
  const weitere = block.felder
    .flatMap((f) => angaben(profil, blockPfad(basis, f), holeWert(meldung, blockPfad(basis, f))))
    .filter((segs) => !gezeigt.some((g) => liegtIn(generischerPfad(segs), g)));
  if (!werte.length && weitere.length) {
    const segs = weitere.shift()!;
    werte.push(`${bezeichnung(profil.ui, generischerPfad(segs))}: ${text(segs)}`);
  }
  return { werte, weitere: block.art === "abschnitt" ? weitere.length : 0 };
}

export const blockWerte = (profil: Profil, block: SchrittBlock, meldung: Meldung, basis: Segment[] = []): string[] =>
  blockInhalt(profil, block, meldung, basis).werte;
