// Bettet Kodierhilfe und Fallmaterial wörtlich aus den Teilnahmedateien der Erprobung in das Werkzeug ein.
// Aufruf: node einbetten.mjs            (schreibt LEAD-Gegenpruefung.html)
//         node einbetten.mjs --pruefen  (Exit 1, wenn die eingebetteten Daten nicht aktuell sind)
// Übernommen werden nur Felder, die den Teilnehmenden beim Kodieren vorlagen; Referenz, Begründungen der Referenz und
// KI-Entwürfe nicht.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HIER = dirname(fileURLToPath(import.meta.url));
const WERKZEUGE = join(HIER, "..", "..", "erprobung-lagenradar", "werkzeuge");
export const ZIEL = join(HIER, "LEAD-Gegenpruefung.html");
const FALLFELDER = ["id", "kurz", "titel", "sachverhalt", "t0_text", "raum", "material"];
const MUSTER = /(<script id="daten" type="application\/json">)([\s\S]*?)(<\/script>)/;

function teilnahmedaten(datei) {
  const t = readFileSync(join(WERKZEUGE, datei), "utf-8");
  const m = t.match(MUSTER);
  if (!m) throw new Error(`Kein Datenblock in ${datei}`);
  return JSON.parse(m[2]);
}

/** Daten für das Werkzeug aus beiden Teilnahmedateien */
export function datenAusTeilnahmedateien() {
  const s1 = teilnahmedaten("LEAD-Kodierung_Sitzung1.html");
  const s2 = teilnahmedaten("LEAD-Kodierung_Sitzung2.html");
  for (const k of ["leitfaden", "grundregeln", "pruefreihenfolge", "achsen"]) {
    if (JSON.stringify(s1[k]) !== JSON.stringify(s2[k])) throw new Error(`Kodierhilfe der Sitzungen weicht ab: ${k}`);
  }
  const faelle = [...s1.faelle, ...s2.faelle]
    .filter((f) => f.rolle === "mess")
    .map((f) => Object.fromEntries(FALLFELDER.map((k) => [k, f[k]])))
    .sort((a, b) => (a.id < b.id ? -1 : 1));
  return {
    workshop: s1.workshop,
    leitfaden: s1.leitfaden,
    grundregeln: s1.grundregeln,
    pruefreihenfolge: s1.pruefreihenfolge,
    achsen: s1.achsen.map((a) => ({ key: a.key, name: a.name, frage: a.frage, regeln: a.regeln, stufen: a.stufen })),
    faelle,
  };
}

export function datenblock(daten) {
  return JSON.stringify(daten).replace(/</g, "\\u003c");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const html = readFileSync(ZIEL, "utf-8");
  const neu = html.replace(MUSTER, (_, a, __, c) => a + datenblock(datenAusTeilnahmedateien()) + c);
  if (process.argv.includes("--pruefen")) {
    if (neu !== html) {
      console.error("Eingebettete Daten sind nicht aktuell: node einbetten.mjs ausführen.");
      process.exit(1);
    }
    console.log("Eingebettete Daten aktuell.");
  } else {
    writeFileSync(ZIEL, neu, "utf-8");
    console.log("Daten eingebettet.");
  }
}
