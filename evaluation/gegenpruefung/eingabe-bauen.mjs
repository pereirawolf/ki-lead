// Baut den Eingabedatensatz der KI-Gegenprüfung aus den Exporten der Erprobung (ki-lead-kodierung/1).
// Aufruf: node eingabe-bauen.mjs <ordner-mit-exporten> <ausgabe.json> [--ohne KENNUNG,KENNUNG]
// Exporte und Ausgabe liegen außerhalb des Repositorys. Die Ausgabe enthält je Kodierung nur eine zufällige Laufkennung,
// die Fall-ID, die Art (selbst kodiert oder geprüft) und die acht Werte; keine Kennung, keine Erfahrungsangabe, keine
// Zeiten, keine Reihenfolge. Die Zuordnung von Laufkennung zu Kennung wird nicht gespeichert.
import { readFileSync, readdirSync, writeFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, randomBytes } from "node:crypto";

const ACHSEN = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];
const ZEICHEN = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const WORKSHOP = "lead-lagenradar-erprobung";

function dateienIn(ordner) {
  return readdirSync(ordner).flatMap((n) => {
    const p = join(ordner, n);
    if (statSync(p).isDirectory()) return dateienIn(p);
    return n.endsWith(".json") ? [p] : [];
  });
}

function laufkennung(vergeben) {
  for (;;) {
    const b = randomBytes(6);
    const k = "L-" + Array.from(b, (x) => ZEICHEN[x % ZEICHEN.length]).join("");
    if (!vergeben.has(k)) {
      vergeben.add(k);
      return k;
    }
  }
}

/** Reine Funktion: Exporte → Einträge (ohne Laufkennung, ohne Reihenfolge); für Tests getrennt. */
export function eintraegeAus(exporte, ohne = []) {
  const ausgeschlossen = new Set(ohne.map((k) => k.toUpperCase()));
  const letzte = new Map();
  for (const x of exporte) {
    if (!x || x.format !== "ki-lead-kodierung/1" || x.workshop !== WORKSHOP) continue;
    const schl = `${x.sitzung}|${x.kennung}`;
    const alt = letzte.get(schl);
    if (!alt || alt.exportiert <= x.exportiert) letzte.set(schl, x);
  }
  const eintraege = [];
  const befunde = [];
  for (const x of letzte.values()) {
    if (ausgeschlossen.has(String(x.kennung).toUpperCase())) {
      befunde.push(`Kennung ausgeschlossen (Sitzung ${x.sitzung})`);
      continue;
    }
    for (const f of x.faelle || []) {
      if (f.uebung) continue;
      if (f.bedingung !== "erstellen" && f.bedingung !== "pruefen") continue;
      const werte = {};
      for (const a of ACHSEN) {
        const w = f.werte?.[a];
        if (w === null || (Number.isInteger(w) && w >= 0 && w <= 6)) werte[a] = w;
        else throw new Error(`Unzulässiger Wert in ${f.id}, ${a}`);
      }
      eintraege.push({ fall: f.id, art: f.bedingung === "erstellen" ? "selbst" : "geprueft", werte });
    }
  }
  return { eintraege, befunde, ausgeschlossen: ausgeschlossen.size };
}

function sha256(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const args = process.argv.slice(2);
  const i = args.indexOf("--ohne");
  const ohne = i >= 0 ? String(args[i + 1] || "").split(",").filter(Boolean) : [];
  const [ordner, ziel] = args.filter((_, j) => i < 0 || (j !== i && j !== i + 1));
  if (!ordner || !ziel) {
    console.error("Aufruf: node eingabe-bauen.mjs <ordner-mit-exporten> <ausgabe.json> [--ohne KENNUNG,KENNUNG]");
    process.exit(2);
  }
  const exporte = dateienIn(ordner).map((p) => JSON.parse(readFileSync(p, "utf-8")));
  const { eintraege, befunde, ausgeschlossen } = eintraegeAus(exporte, ohne);
  const vergeben = new Set();
  const mitKennung = eintraege.map((e) => ({ lauf: laufkennung(vergeben), ...e }));
  mitKennung.sort((a, b) => (a.lauf < b.lauf ? -1 : 1));
  const datensatz = {
    format: "ki-lead-gegenpruefung-eingabe/1",
    erprobung: WORKSHOP,
    leitfaden: "Kodierleitfaden LEAD, Beispielfassung 1.12.1 vom 06.11.2026",
    umfang: {
      selbst: mitKennung.filter((e) => e.art === "selbst").length,
      geprueft: mitKennung.filter((e) => e.art === "geprueft").length,
    },
    eintraege: mitKennung,
  };
  const text = JSON.stringify(datensatz, null, 1) + "\n";
  writeFileSync(ziel, text, "utf-8");
  console.log(`Einträge: ${datensatz.umfang.selbst} selbst kodiert, ${datensatz.umfang.geprueft} geprüft`);
  console.log(`Ausgeschlossene Kennungen: ${ausgeschlossen}${befunde.length ? ` (${befunde.length} Dateien)` : ""}`);
  console.log(`SHA-256: ${sha256(text)}`);
}
