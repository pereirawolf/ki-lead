// Auswertung nach Plan: node auswerten.mjs <auswertungsdaten.json> <ordner-mit-exporten> [ki-kodierungen.json] > ergebnis.json
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const K = require(join(dirname(fileURLToPath(import.meta.url)), "kern.js"));
const [daten, ordner, kiDatei] = process.argv.slice(2);
if (!daten || !ordner) { console.error("Aufruf: node auswerten.mjs <auswertungsdaten.json> <ordner> [ki-kodierungen.json]"); process.exit(2); }
const D = JSON.parse(readFileSync(daten, "utf-8"));
const dateien = readdirSync(ordner).filter((n) => n.endsWith(".json")).sort().map((n) => {
  try { return { name: n, inhalt: JSON.parse(readFileSync(join(ordner, n), "utf-8")) }; } catch { return { name: n, inhalt: null }; }
});
const e = K.einlesen(dateien, D);
const d = { workshop: D.workshop, faelle: D.faelle };
if (kiDatei) d.ki = JSON.parse(readFileSync(kiDatei, "utf-8")).werte;
const erg = K.auswerten(e.gueltig, d, { wiederholungen: 5000, jetzt: new Date().toISOString() });
erg.befunde = e.befunde; erg.dateien = dateien.map((x) => x.name);
process.stdout.write(JSON.stringify(erg, null, 1));
