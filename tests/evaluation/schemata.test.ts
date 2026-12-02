// Modellbewertung (evaluation/): Fälle und Ergebnisse entsprechen ihren Schemata, Material im Repository ist vorhanden
// und frei, keine Schlüssel. Ruft keine KI auf.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { referenzAjv } from "../support/ajv";
import { repoPfad } from "../support/dateien";

const lies = (pfad: string) => JSON.parse(readFileSync(repoPfad(pfad), "utf-8"));
const jsonIn = (ordner: string) =>
  readdirSync(repoPfad(ordner))
    .filter((n) => n.endsWith(".json") && !n.endsWith(".schema.json"))
    .sort();

function pruefer() {
  const ajv = referenzAjv();
  // Nur die verwendeten Formate, ohne zusätzliche Abhängigkeit
  ajv.addFormat("date", /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
  ajv.addFormat("uri", /^https?:\/\/\S+$/);
  return {
    fall: ajv.compile(lies("evaluation/faelle/fall.schema.json")),
    bewertung: ajv.compile(lies("evaluation/bewertungsschema.json")),
    plan: ajv.compile(lies("evaluation/plaene/plan.schema.json")),
  };
}

/** Vollständige, gültige Bewertung als Ausgangspunkt für Abwandlungen */
const bewertung = () => ({
  format: "ki-lead-bewertung/1",
  fall: "orkantief-ilka-verdichtung",
  kennung: "x7k2",
  bewertet_am: "2026-10-21",
  blind: true,
  kriterien: Object.fromEntries(
    ["belege", "zeit", "referenzraum", "unsicherheit", "radar", "empfehlungen"].map((k) => [k, { note: 3, begruendung: "Begründung" }]),
  ),
  unbelegte_aussagen: [{ aussage: "29.000 ohne Strom", feld: "sachverhalte[0].analyse", schwere: "erheblich" }],
  gesamt: { note: 3, begruendung: "brauchbar mit Nacharbeit" },
  variante: { s1: { modell: "claude-haiku-5-5", aufwand: "high" }, s2: { modell: "claude-opus-5-5", aufwand: "medium" }, material: "eingaenge" },
  lauf: { kosten_usd: 1.3, dauer_s: 320, websuchen: 0, schemakonform: true },
});

describe("Modellbewertung: Schemata", () => {
  it("alle Fälle entsprechen fall.schema.json und verweisen nur auf vorhandene, fiktive Dateien", () => {
    const { fall } = pruefer();
    const faelle = jsonIn("evaluation/faelle");
    expect(faelle.length).toBeGreaterThan(0);
    for (const name of faelle) {
      const f = lies(`evaluation/faelle/${name}`);
      expect(fall(f), `${name}: ${JSON.stringify(fall.errors)}`).toBe(true);
      expect(name).toBe(`${f.id}.json`);
      for (const m of f.material) if (m.datei) expect(existsSync(repoPfad(m.datei)), `${name}: ${m.datei}`).toBe(true);
      if (f.material.some((m: any) => m.datei)) expect(f.fiktiv, `${name}: Material im Repository nur bei fiktiven Fällen`).toBe(true);
    }
  });

  // Befunde LS-2026-W43-01 bis -03 (Lernschleife, 24.10.2026): Radarerwartungen, Abwandlungen, Bewertungspläne
  /** Kleinster gültiger Fall als Ausgangspunkt für Abwandlungen */
  const fallMinimal = () => ({
    format: "ki-lead-evaluationsfall/1",
    id: "beispiel-fall",
    titel: "Beispiel (FIKTIV)",
    stand: "2026-10-24",
    fiktiv: true,
    auftrag: { sachverhalt: "Beispiel" },
    material: [],
    erwartungen: { muss: ["Beispiel"] },
  });

  it("LS-2026-W43-01: erwartete Radarwerte sind je Achse offen oder eine Spanne mit Grund", () => {
    const { fall } = pruefer();
    const mit = (radar: any) => ({ ...fallMinimal(), erwartungen: { muss: ["Beispiel"], radar } });
    expect(fall(mit({ d2: { offen: true, grund: "x" }, d5: { min: 2, max: 3, grund: "y" } })), JSON.stringify(fall.errors)).toBe(true);
    const falsch: [string, any][] = [
      ["Achse d9", { d9: { min: 1, max: 1, grund: "x" } }],
      ["ohne Grund", { d1: { min: 1, max: 2 } }],
      ["offen und Spanne zugleich", { d1: { offen: true, min: 1, max: 2, grund: "x" } }],
      ["nur min", { d1: { min: 1, grund: "x" } }],
      ["Wert 7", { d1: { min: 5, max: 7, grund: "x" } }],
      ["gebrochener Wert", { d1: { min: 1.5, max: 2, grund: "x" } }],
      ["offen false", { d1: { offen: false, grund: "x" } }],
      ["leeres Objekt", {}],
    ];
    for (const [name, radar] of falsch) expect(fall(mit(radar)), name).toBe(false);
  });

  it("LS-2026-W43-01: in allen Fällen gilt min ≤ max", () => {
    for (const name of jsonIn("evaluation/faelle")) {
      const radar = lies(`evaluation/faelle/${name}`).erwartungen.radar || {};
      for (const [achse, w] of Object.entries<any>(radar)) if (!w.offen) expect(w.min <= w.max, `${name}: ${achse}`).toBe(true);
    }
  });

  it("LS-2026-W43-01: der Pilotfall erwartet D2 offen", () => {
    expect(lies("evaluation/faelle/sop-gas-stabil.json").erwartungen.radar).toEqual({
      d2: { offen: true, grund: "Keine einschlägige Grundgesamtheit direkt betroffener Personen im Material." },
    });
  });

  it("LS-2026-W43-02: Abwandlung und Ausgangsfall stehen nur gemeinsam", () => {
    const { fall } = pruefer();
    expect(fall({ ...fallMinimal(), variante_von: "sop-gas-stabil", abwandlung: "Speicherstand 40 statt 60 Prozent" }), JSON.stringify(fall.errors)).toBe(true);
    expect(fall({ ...fallMinimal(), variante_von: "sop-gas-stabil" }), "ohne abwandlung").toBe(false);
    expect(fall({ ...fallMinimal(), abwandlung: "x" }), "ohne variante_von").toBe(false);
    expect(fall({ ...fallMinimal(), variante_von: "Sop Gas", abwandlung: "x" }), "ID-Muster").toBe(false);
  });

  it("LS-2026-W43-02: Abwandlungen verweisen auf einen anderen vorhandenen Fall", () => {
    const ids = new Set(jsonIn("evaluation/faelle").map((n) => n.replace(/\.json$/, "")));
    for (const name of jsonIn("evaluation/faelle")) {
      const f = lies(`evaluation/faelle/${name}`);
      if (!f.variante_von) continue;
      expect(f.variante_von, `${name}: verweist auf sich selbst`).not.toBe(f.id);
      expect(ids.has(f.variante_von), `${name}: Ausgangsfall ${f.variante_von} fehlt`).toBe(true);
    }
  });

  it("LS-2026-W43-03: der Bewertungsplan verlangt Fragestellung und Fälle; Varianten wie in der Bewertung", () => {
    const { plan } = pruefer();
    const beispiel = () => ({
      format: "ki-lead-bewertungsplan/1",
      id: "gas-abwandlungen",
      stand: "2026-10-24",
      fragestellung: "Erkennen die Varianten offene Achsen?",
      faelle: ["sop-gas-stabil", "sop-gas-geschuetzt"],
      varianten: [
        { kennung: "A", s1: { modell: "claude-haiku-5-5", aufwand: "high" }, s2: { modell: "claude-opus-5-5", aufwand: "medium" }, material: "ohne" },
      ],
      wiederholungen: 2,
      budget_usd: 5,
    });
    expect(plan(beispiel()), JSON.stringify(plan.errors)).toBe(true);
    const falsch: [string, (p: any) => void][] = [
      ["ohne Fragestellung", (p) => delete p.fragestellung],
      ["keine Fälle", (p) => (p.faelle = [])],
      ["Fall doppelt", (p) => (p.faelle = ["sop-gas-stabil", "sop-gas-stabil"])],
      ["Aufwand unbekannt", (p) => (p.varianten[0].s1.aufwand = "extrem")],
      ["Wiederholungen 0", (p) => (p.wiederholungen = 0)],
      ["Budget negativ", (p) => (p.budget_usd = -1)],
      ["unbekanntes Feld", (p) => (p.ergebnis = "gut")],
    ];
    for (const [name, aendern] of falsch) {
      const p = beispiel();
      aendern(p);
      expect(plan(p), name).toBe(false);
    }
  });

  it("LS-2026-W43-03: Pläne haben ein bekanntes Format, Bewertungspläne verweisen nur auf vorhandene Fälle", () => {
    const { plan } = pruefer();
    const ids = new Set(jsonIn("evaluation/faelle").map((n) => n.replace(/\.json$/, "")));
    for (const name of jsonIn("evaluation/plaene")) {
      const p = lies(`evaluation/plaene/${name}`);
      expect(["ki-lead-bewertungsplan/1", "ki-lead-sop-abdeckung/1"], `${name}: Format`).toContain(p.format);
      const verweise = p.format === "ki-lead-bewertungsplan/1" ? p.faelle : Object.keys(p.faelle);
      if (p.format === "ki-lead-bewertungsplan/1") {
        expect(plan(p), `${name}: ${JSON.stringify(plan.errors)}`).toBe(true);
        expect(name).toBe(`${p.id}.json`);
      }
      // Fälle eines Fallpakets (Kontrollsatz) werden erst nach dem Lauf eingecheckt (2026-10-25-kontrollsatz.md, TP-2026-W44-64)
      if (!p.fallpaket) for (const id of verweise) expect(ids.has(id), `${name}: Fall ${id} fehlt`).toBe(true);
    }
  });

  it("TP-2026-W44-64: Plan für die Fallreihe: KI-Profil, Mistral-Endpunkt, Recherchetiefe und Fallpaket mit Prüfsumme", () => {
    const { plan } = pruefer();
    const p = (x: object) => ({
      format: "ki-lead-bewertungsplan/1",
      id: "b5",
      stand: "2026-11-03",
      fragestellung: "B5",
      faelle: ["pruefstein-wiesbaden-abkochgebot"],
      ...x,
    });
    const gut = p({
      varianten: [{ kennung: "mistral-global", ki_profil: "mistral", mistral_endpunkt: "global" }],
      recherche: "sparsam",
      budget_usd: 100,
      fallpaket: { name: "kontrollsatz.zip", sha256: "0".repeat(64) },
    });
    expect(plan(gut), JSON.stringify(plan.errors)).toBe(true);
    const falsch: [string, object][] = [
      ["KI-Profil unbekannt", { varianten: [{ kennung: "x", ki_profil: "ollama" }] }],
      ["Endpunkt unbekannt", { varianten: [{ kennung: "x", ki_profil: "mistral", mistral_endpunkt: "us" }] }],
      ["Recherche unbekannt", { recherche: "maximal" }],
      ["Paket ohne Prüfsumme", { fallpaket: { name: "x.zip" } }],
      ["Prüfsumme kein SHA-256", { fallpaket: { sha256: "abc" } }],
    ];
    for (const [name, x] of falsch) expect(plan(p(x)), name).toBe(false);
  });

  it("TP-2026-W44-63: Feld „profil“ im Fall ist eine Manifest-ID; ohne Angabe gilt das Beispielprofil", () => {
    const { fall } = pruefer();
    expect(fall({ ...fallMinimal(), profil: "lead.beispiel.thueringen" }), JSON.stringify(fall.errors)).toBe(true);
    expect(fall({ ...fallMinimal(), profil: "Landesprofil Thüringen" })).toBe(false);
    const manifestIds = new Set(["lead-beispiel", "lead-thueringen", "lead-justiz", "muster"].map((o) => lies(`profile/${o}/profil.json`).id));
    for (const name of jsonIn("evaluation/faelle")) {
      const f = lies(`evaluation/faelle/${name}`);
      if (f.profil) expect(manifestIds.has(f.profil), `${name}: Profil ${f.profil}`).toBe(true);
    }
  });

  // Befunde LS-2026-W43-14, -15 und -18 (Lernschleife, 25.10.2026): Ilka-Maßstab, fester S1-Gegenstand, Nacharbeit
  it("LS-2026-W43-14: beide Ilka-Fälle binden die Zusammenführung der Stromlosen an die Zählregeln", () => {
    for (const id of ["orkantief-ilka-verdichtung", "sop-verdichtung-ilka-vergleich"]) {
      const muss: string[] = lies(`evaluation/faelle/${id}.json`).erwartungen.muss;
      const punkt = muss.filter((m) => m.includes("Stromlosen"));
      expect(punkt, id).toHaveLength(1);
      expect(punkt[0], id).toContain("Regeln 3 und 4");
      expect(punkt[0], id).toContain("sonst wird die Nichtaggregation begründet");
    }
  });

  it("LS-2026-W43-15: fester S1-Gegenstand im Plan nur mit Datei unter evaluation/material/ und Prüfsumme", () => {
    const { plan } = pruefer();
    const mit = (s1_fest: unknown) => ({
      format: "ki-lead-bewertungsplan/1",
      id: "x",
      stand: "2026-10-25",
      fragestellung: "F",
      faelle: ["sop-gas-stabil"],
      s1_fest,
    });
    expect(plan(mit({ datei: "evaluation/material/ilka-s1-zuschnitt-a.json", sha256: "0".repeat(64) })), JSON.stringify(plan.errors)).toBe(true);
    for (const [name, s] of [
      ["Prüfsumme fehlt", { datei: "evaluation/material/a.json" }],
      ["Prüfsumme zu kurz", { datei: "evaluation/material/a.json", sha256: "abc" }],
      ["Datei außerhalb", { datei: "privat/a.json", sha256: "0".repeat(64) }],
      ["kein JSON", { datei: "evaluation/material/a.md", sha256: "0".repeat(64) }],
    ] as const)
      expect(plan(mit(s)), name).toBe(false);
  });

  it("LS-2026-W43-15: Pläne mit festem S1-Gegenstand verweisen auf eine vorhandene Datei mit passender Prüfsumme", () => {
    const mitFest = jsonIn("evaluation/plaene")
      .map((n) => lies(`evaluation/plaene/${n}`))
      .filter((p) => p.s1_fest);
    expect(mitFest.map((p) => p.id)).toEqual(expect.arrayContaining(["s2-isoliert-ilka", "reparatur-ilka"]));
    for (const p of mitFest) {
      expect(existsSync(repoPfad(p.s1_fest.datei)), p.s1_fest.datei).toBe(true);
      expect(
        createHash("sha256")
          .update(readFileSync(repoPfad(p.s1_fest.datei)))
          .digest("hex"),
        `${p.id}: Prüfsumme`,
      ).toBe(p.s1_fest.sha256);
    }
  });

  // Musterfassung Ilka (25.10.2026): Management Summary aus einer festen Meldung
  it("Pläne mit fester Meldung verweisen auf eine vorhandene Datei mit passender Prüfsumme, der Fall auf dieselbe Datei", () => {
    const plaene = jsonIn("evaluation/plaene")
      .map((n) => lies(`evaluation/plaene/${n}`))
      .filter((p) => p.meldung_fest);
    expect(plaene.map((p) => p.id)).toEqual(expect.arrayContaining(["management-summary-ilka", "reparatur-ilka"]));
    for (const p of plaene) {
      expect(
        createHash("sha256")
          .update(readFileSync(repoPfad(p.meldung_fest.datei)))
          .digest("hex"),
        `${p.id}: Prüfsumme`,
      ).toBe(p.meldung_fest.sha256);
      for (const id of p.faelle) {
        const f = lies(`evaluation/faelle/${id}.json`);
        // Management Summary oder Prüffall Reparatur (AV-2026-W43-25)
        expect(f.auftrag.kurzfassung === true || f.auftrag.reparatur === true, id).toBe(true);
        expect(
          f.material.filter((m: any) => m.rolle === "meldung").map((m: any) => m.datei),
          id,
        ).toEqual([p.meldung_fest.datei]);
      }
    }
  });

  it("LS-2026-W43-18: Korrekturen nach Art, Bearbeitungsdauer und Grad der Verblindung sind optional", () => {
    const { bewertung: pruefen } = pruefer();
    const voll = {
      ...bewertung(),
      verblindung: "teilweise",
      korrekturen: [{ art: "zahlen", beschreibung: "75 statt 79 Leichtverletzte", feld: "sachverhalte[0].analyse", schwere: "erheblich" }],
      bearbeitungsdauer_min: 25,
      verbleibende_unsicherheiten: ["Fortgeltung der Personenzahlen zu t0"],
    };
    expect(pruefen(voll), JSON.stringify(pruefen.errors)).toBe(true);
    expect(pruefen(bewertung()), "ohne die neuen Felder").toBe(true);
    const falsch: [string, (b: any) => void][] = [
      ["Art unbekannt", (b) => (b.korrekturen[0].art = "stil")],
      ["Beschreibung leer", (b) => (b.korrekturen[0].beschreibung = "")],
      ["Dauer negativ", (b) => (b.bearbeitungsdauer_min = -1)],
      ["Verblindung unbekannt", (b) => (b.verblindung = "halb")],
      ["nicht blind, aber als blind ausgewiesen", (b) => ((b.blind = false), (b.verblindung = "blind"))],
    ];
    for (const [name, aendern] of falsch) {
      const b = structuredClone(voll);
      aendern(b);
      expect(pruefen(b), name).toBe(false);
    }
  });

  it("die Bewertung verlangt alle Kriterien, Noten 1–5 und Begründungen", () => {
    const { bewertung: pruefen } = pruefer();
    expect(pruefen(bewertung()), JSON.stringify(pruefen.errors)).toBe(true);
    const falsch: [string, (b: any) => void][] = [
      ["Kriterium fehlt", (b) => delete b.kriterien.radar],
      ["Note 0", (b) => (b.kriterien.zeit.note = 0)],
      ["Note 6", (b) => (b.gesamt.note = 6)],
      ["Note gebrochen", (b) => (b.kriterien.belege.note = 2.5)],
      ["Begründung leer", (b) => (b.kriterien.belege.begruendung = "")],
      ["unbekanntes Kriterium", (b) => (b.kriterien.stil = { note: 3, begruendung: "x" })],
      ["Aufwand unbekannt", (b) => (b.variante.s2.aufwand = "extrem")],
      ["Kosten negativ", (b) => (b.lauf.kosten_usd = -1)],
      ["blind fehlt", (b) => delete b.blind],
    ];
    for (const [name, aendern] of falsch) {
      const b = bewertung();
      aendern(b);
      expect(pruefen(b), name).toBe(false);
    }
  });

  it("vorhandene Ergebnisse entsprechen dem Bewertungsschema", () => {
    const { bewertung: pruefen } = pruefer();
    for (const name of jsonIn("evaluation/ergebnisse")) {
      const inhalt = lies(`evaluation/ergebnisse/${name}`);
      if (inhalt.format === "ki-lead-workshop-auswertung/1" || inhalt.format === "ki-lead-gegenpruefung-auswertung/1") continue; // eigene Tests unten
      for (const b of Array.isArray(inhalt) ? inhalt : [inhalt]) expect(pruefen(b), `${name}: ${JSON.stringify(pruefen.errors)}`).toBe(true);
    }
  });

  it("zusammengefasste Auswertungen einer Erprobung enthalten keine Kennungen, Dateinamen oder Eingangsbefunde", () => {
    const auswertungen = jsonIn("evaluation/ergebnisse").filter((n) => lies(`evaluation/ergebnisse/${n}`).format === "ki-lead-workshop-auswertung/1");
    expect(auswertungen.length).toBeGreaterThan(0);
    for (const name of auswertungen) {
      const text = readFileSync(repoPfad(`evaluation/ergebnisse/${name}`), "utf-8");
      expect(text, name).not.toMatch(/"(kennung|dateien|befunde)"\s*:/);
      expect(text, name).not.toMatch(/LEAD-Kodierung_Sitzung\d_/);
      expect(existsSync(repoPfad(`evaluation/ergebnisse/${name.replace(/\.json$/, ".md")}`)), `${name}: Bericht fehlt`).toBe(true);
    }
  });

  it("Auswertungen der KI-Gegenprüfung enthalten keine Laufkennungen, nennen Plan und Eingabedatensatz und haben einen Bericht", () => {
    const auswertungen = jsonIn("evaluation/ergebnisse").filter((n) => lies(`evaluation/ergebnisse/${n}`).format === "ki-lead-gegenpruefung-auswertung/1");
    expect(auswertungen.length).toBeGreaterThan(0);
    const plan = readFileSync(repoPfad("evaluation/plaene/2026-12-02-ki-gegenpruefung-kodierungen.md"), "utf-8");
    for (const name of auswertungen) {
      const text = readFileSync(repoPfad(`evaluation/ergebnisse/${name}`), "utf-8");
      const inhalt = JSON.parse(text);
      expect(text, name).not.toMatch(/"L-[0-9A-Z]{6}"|"lauf"\s*:|"begruendung"\s*:/);
      expect(inhalt.simuliert, name).toBe(false);
      expect(plan, `${name}: Eingabedatensatz nicht im Plan`).toContain(inhalt.eingabe_sha256);
      expect(existsSync(repoPfad(inhalt.plan)), `${name}: Plan fehlt`).toBe(true);
      expect(existsSync(repoPfad(`evaluation/ergebnisse/${name.replace(/\.json$/, ".md")}`)), `${name}: Bericht fehlt`).toBe(true);
    }
  });

  it("das Befundregister entspricht seinem Schema, IDs sind eindeutig und passen zu Befunddatei und Stand", () => {
    const ajv = referenzAjv();
    ajv.addFormat("date", /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
    const pruefen = ajv.compile(lies("evaluation/befunde/befundregister.schema.json"));
    const register = lies("evaluation/befunde/befundregister.json");
    expect(pruefen(register), JSON.stringify(pruefen.errors)).toBe(true);
    const ids = register.eintraege.map((e: any) => e.id);
    expect(new Set(ids).size, "doppelte Befund-IDs").toBe(ids.length);
    for (const e of register.eintraege) {
      expect(e.befunddatei, `${e.id}: Kalenderwoche der Befunddatei`).toContain(e.id.slice(3, 11));
      expect(e.entschieden_am <= register.stand, `${e.id}: entschieden nach Registerstand`).toBe(true);
    }
  });

  it("das Befundschema verlangt Grund, Pull Request und Wiedervorlage je nach Status", () => {
    const ajv = referenzAjv();
    ajv.addFormat("date", /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
    const pruefen = ajv.compile(lies("evaluation/befunde/befundregister.schema.json"));
    const eintrag = () => ({
      id: "KP-2026-W44-01",
      agent: "konsistenzpruefer",
      befunddatei: "ki-lead-befund_konsistenz_2026-W44.json",
      commit: "4fbd397",
      dringlichkeit: "mittel",
      fundstellen: [{ datei: "profile/lead-beispiel/kodierleitfaden.md", stelle: "Abschnitt 3, D5" }],
      kurz: "Beispiel",
      status: "umgesetzt",
      entschieden_am: "2026-10-30",
      pr: 51,
    });
    const register = (e: any) => ({ format: "ki-lead-befundregister/1", stand: "2026-10-30", eintraege: [e] });
    expect(pruefen(register(eintrag())), JSON.stringify(pruefen.errors)).toBe(true);
    const falsch: [string, (e: any) => void][] = [
      ["umgesetzt ohne PR", (e) => delete e.pr],
      ["abgelehnt ohne Grund", (e) => (e.status = "abgelehnt")],
      ["zurückgestellt ohne Wiedervorlage", (e) => Object.assign(e, { status: "zurueckgestellt", grund: "später" })],
      ["ID ohne Kalenderwoche", (e) => (e.id = "KP-2026-01")],
      ["Status unbekannt", (e) => (e.status = "offen")],
      ["ohne Fundstelle", (e) => (e.fundstellen = [])],
    ];
    for (const [name, aendern] of falsch) {
      const e = eintrag();
      aendern(e);
      expect(pruefen(register(e)), name).toBe(false);
    }
  });

  it("enthält keine API-Schlüssel", () => {
    const dateien = [
      ...jsonIn("evaluation/faelle").map((n) => `evaluation/faelle/${n}`),
      ...jsonIn("evaluation/ergebnisse").map((n) => `evaluation/ergebnisse/${n}`),
      ...jsonIn("evaluation/befunde").map((n) => `evaluation/befunde/${n}`),
    ];
    for (const d of dateien) expect(readFileSync(repoPfad(d), "utf-8"), d).not.toMatch(/sk-(ant|proj|live)[-_][A-Za-z0-9_-]{8,}/);
  });
});

describe("Zählregeln im geprüften Prompt (TP-2026-W44-30)", () => {
  it("TP-2026-W44-30: je Zählregel-Fall steht das geprüfte Stichwort in Teil A, A.3, und damit im Prompt der Erfassung ohne Verdichtungsanweisung", async () => {
    const { profil } = await import("../support/dateien");
    const { profilGrundlagen, anweisungErfassung } = await import("../../src/pipeline/kontext");
    const p = (await profil("lead-beispiel")).profil!;
    const auftrag = { sachverhalt: "x", ausgangsquellen: "y", stichtag: "2026-11-05", prueffrage: "keine", ereignisarten: "frei" };
    const prompt = `${profilGrundlagen(p)}\n${anweisungErfassung(p, auftrag, "2026-11-05T10:00")}`;
    const teilA = p.sops.find((s) => s.gemeinsam)!.text;
    const a3 = teilA.slice(teilA.indexOf("### A.3"), teilA.indexOf("### A.4"));
    // Soll: Stichwort der Regel, die der Fall prüft (Erwartungen in evaluation/faelle/zaehlregel-*.json)
    const STICHWORT: Record<string, RegExp> = {
      "zaehlregel-fortgeltung": /Fortgeltung/,
      "zaehlregel-teilmenge": /Teilmenge/,
      "zaehlregel-hochrechnung": /Hochgerechnete|Hochrechnungen/,
      "zaehlregel-laenderzuordnung": /Ereignisraum/,
      "zaehlregel-mittelbar": /nicht direkt betroffen/,
    };
    const faelle = jsonIn("evaluation/faelle").filter((n) => n.startsWith("zaehlregel-"));
    expect(faelle.map((n) => n.replace(".json", "")).sort()).toEqual(Object.keys(STICHWORT).sort());
    for (const n of faelle) {
      const fall = lies(`evaluation/faelle/${n}`);
      expect(fall.auftrag.verdichtung, n).toBe(false);
      const muster = STICHWORT[fall.id]!;
      expect(a3, fall.id).toMatch(muster);
      expect(prompt, fall.id).toMatch(muster);
    }
  });

  it("TP-2026-W44-30: Zuordnung zum Ereignisraum gilt allgemein, mit der Ausnahme C09 in Teil A und als Prüfpunkt in C09", async () => {
    const { readFileSync } = await import("node:fs");
    const teilA = readFileSync(repoPfad("profile/lead-beispiel/sop/A_Gemeinsame-Regeln.md"), "utf-8");
    const c09 = readFileSync(repoPfad("profile/lead-beispiel/sop/teil-c/C09_medizinische-versorgung-manv.md"), "utf-8");
    const regel = teilA.split("\n").find((z) => z.startsWith("**Zuordnung zum Raum.**"))!;
    expect(regel).toMatch(/Betroffene werden dem Ereignisraum zugeordnet, nicht dem Behandlungs/);
    expect(regel).toMatch(/Ausnahme[^.]*\(C09\)/);
    expect(regel).toMatch(/Kapazitätsbezug/);
    expect(regel).toMatch(/nur einmal, im Ereignisraum/);
    const pruefpunkte = c09.slice(c09.indexOf("### 3."), c09.indexOf("### 4."));
    expect(pruefpunkte).toMatch(/\*\*Zuordnung zum Raum \(Ausnahme nach A\.3\):\*\*[^\n]*Kapazitätsbezug[^\n]*nicht erneut als Betroffene/);
    expect(c09).toMatch(/\| R4 \|[^\n]*Kapazitätsbezug[^\n]*A\.3/);
  });

  it("TP-2026-W44-30: Verdichtung, Regeln 3 und 4 verweisen auf A.3 und sind nummerierte Prüflisten", async () => {
    const { readFileSync } = await import("node:fs");
    const v = readFileSync(repoPfad("profile/lead-beispiel/anweisung-verdichtung.md"), "utf-8");
    const regel = (n: number) => v.slice(v.indexOf(`\n${n}. **`), v.indexOf(`\n${n + 1}. **`));
    for (const n of [3, 4]) {
      expect(regel(n), `Regel ${n}`).toMatch(/SOP-LEAD A\.3/);
      expect(regel(n).match(/\n {3}\d\. /g)?.length ?? 0, `Regel ${n}`).toBeGreaterThanOrEqual(3);
    }
    // die Regeltexte selbst stehen nicht mehr in der Verdichtung
    expect(v).not.toMatch(/trägt den Ist-Wert zu t0 nur, wenn ihre Fortgeltung begründet ist/);
    expect(v).not.toMatch(/Teilmengen zählst du nicht zusätzlich/);
  });
});
