// KI-Gegenprüfung menschlicher Radar-Kodierungen (evaluation/gegenpruefung/, Plan vom 02.12.2026): Werkzeug, Eingabe und
// Auswertung ohne KI-Aufruf. Kodierhilfe und Fallmaterial gleich den Teilnahmedateien, Prompts und Prüfsummen wie im
// Plan, Anfragen und Antworten je Anbieter, Kostenbremse und Fortsetzen mit simulierten Antworten, keine Schlüssel in
// Exporten, Kennzahlen und Deutung an konstruierten Fällen.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { repoPfad } from "../support/dateien";

const ORDNER = "evaluation/gegenpruefung";
const HTML = repoPfad(ORDNER, "werkzeug", "LEAD-Gegenpruefung.html");
const PLAN = repoPfad("evaluation", "plaene", "2026-12-02-ki-gegenpruefung-kodierungen.md");
const SCHLUESSEL = "sk-test-NICHT-EXPORTIEREN-7f3a";
const ACHSEN = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];
/** Bootstrap-Wiederholungen in Tests; die Auswertung nach Plan rechnet mit 5.000 */
const WDH_TEST = 200;

const sha = (t: string) => createHash("sha256").update(t, "utf8").digest("hex");
const html = () => readFileSync(HTML, "utf-8");

/** Kern des Werkzeugs und eingebettete Daten, wie der Browser sie lädt */
function werkzeug(): { G: any; D: any } {
  const t = html();
  const kern = t.match(/<script id="kern">([\s\S]*?)<\/script>/)![1];
  const daten = JSON.parse(t.match(/<script id="daten" type="application\/json">([\s\S]*?)<\/script>/)![1]);
  const m: any = { exports: {} };
  runInNewContext(kern, { module: m, TextEncoder, setTimeout, clearTimeout, AbortController, Promise, Math, JSON, Date, Object, Array, String, Number, Error });
  return { G: m.exports, D: daten };
}

async function modul(pfad: string): Promise<any> {
  return import(repoPfad(ORDNER, pfad));
}

/** Referenz der zwölf Messfälle aus den Auswertungsdaten der Erprobung */
function referenz(): Record<string, Record<string, [number, number] | null>> {
  const d = JSON.parse(readFileSync(repoPfad("evaluation/erprobung-lagenradar/auswertung/auswertungsdaten.json"), "utf-8"));
  return Object.fromEntries(
    Object.entries<any>(d.faelle)
      .filter(([, f]) => f.rolle === "mess")
      .map(([id, f]) => [id, f.ref]),
  );
}

/** Konstruierter Eingabedatensatz: je Fall drei selbst kodierte Einträge (einer auf der Referenz, zwei daneben) und ein geprüfter */
function eingabe() {
  const ref = referenz();
  const eintraege: any[] = [];
  let n = 0;
  for (const [fall, r] of Object.entries(ref)) {
    for (const art of ["selbst", "selbst", "selbst", "geprueft"]) {
      const versatz = n % 4 === 0 ? 0 : (n % 3) + 1;
      const werte = Object.fromEntries(
        ACHSEN.map((a) => {
          const s = r[a];
          if (versatz === 0) return [a, s === null ? null : s[0]];
          if (s === null) return [a, versatz % 7];
          return [a, (s[1] + versatz) % 7 === s[0] ? null : (s[1] + versatz) % 7];
        }),
      );
      eintraege.push({ lauf: `L-T${String(n).padStart(5, "0")}`, fall, art, werte });
      n++;
    }
  }
  const x = { format: "ki-lead-gegenpruefung-eingabe/1", erprobung: "lead-lagenradar-erprobung", leitfaden: "Test", eintraege };
  return { x, text: JSON.stringify(x) };
}

/** Ergebnis-Export mit festen Werten je Aufruf */
function export_(
  anbieter: string,
  eingabeSha: string,
  E: any,
  p: (e: any, w: number) => Record<string, number | null>,
  k: (fall: string, w: number) => Record<string, number | null>,
) {
  const { G } = werkzeug();
  const ref = referenz();
  const aufrufe = [];
  for (const fall of Object.keys(ref).sort())
    for (let w = 1; w <= 5; w++) {
      const v = k(fall, w);
      aufrufe.push({
        id: `K|${fall}|${w}`,
        bedingung: "K",
        fall,
        lauf: null,
        wiederholung: w,
        status: "gueltig",
        werte: Object.fromEntries(ACHSEN.map((a) => [a, { wert: v[a], begruendung: "." }])),
        kosten_usd: 0.01,
      });
    }
  for (const e of E.eintraege)
    for (let w = 1; w <= 3; w++) {
      const v = p(e, w);
      aufrufe.push({
        id: `P|${e.lauf}|${w}`,
        bedingung: "P",
        fall: e.fall,
        lauf: e.lauf,
        wiederholung: w,
        status: "gueltig",
        werte: Object.fromEntries(ACHSEN.map((a) => [a, { wert: v[a], geaendert: v[a] !== e.werte[a], begruendung: "." }])),
        kosten_usd: 0.01,
      });
    }
  return {
    name: `${anbieter}.json`,
    inhalt: {
      format: "ki-lead-gegenpruefung-ergebnis/1",
      werkzeug: { fassung: G.FASSUNG },
      eingabe_sha256: eingabeSha,
      anbieter,
      modell: G.ANBIETER[anbieter].modell,
      aufwand: G.ANBIETER[anbieter].aufwand,
      simuliert: false,
      aufrufe,
    },
  };
}

const refWert = (r: [number, number] | null) => (r === null ? null : r[0]);

describe("KI-Gegenprüfung: Werkzeug, eingebettete Daten und Plan", () => {
  it("Kodierhilfe und Fallmaterial sind aktuell aus den Teilnahmedateien übernommen", async () => {
    const { datenAusTeilnahmedateien, datenblock } = await modul("werkzeug/einbetten.mjs");
    const block = html().match(/<script id="daten" type="application\/json">([\s\S]*?)<\/script>/)![1];
    expect(block).toBe(datenblock(datenAusTeilnahmedateien()));
  });

  it("enthält keine Referenz, Begründungen der Referenz und keine KI-Entwürfe, aber alle zwölf Messfälle", () => {
    const { D } = werkzeug();
    expect(D.faelle.map((f: any) => f.id).sort()).toEqual(Object.keys(referenz()).sort());
    for (const f of D.faelle) expect(Object.keys(f).sort()).toEqual(["id", "kurz", "material", "raum", "sachverhalt", "t0_text", "titel"]);
    const t = JSON.stringify(D);
    for (const verboten of ['"ref"', '"grund"', '"vorschlag"', '"vbegr"', '"fehler"']) expect(t).not.toContain(verboten);
  });

  it("Systemtext und Nutzertexte stehen wörtlich im Plan", () => {
    const { G, D } = werkzeug();
    const bloecke = [...readFileSync(PLAN, "utf-8").matchAll(/```text\n([\s\S]*?)\n```/g)].map((m) => m[1]);
    const fall = {
      titel: "{Titel}",
      sachverhalt: "{Sachverhalt}",
      t0_text: "{t0}",
      raum: "{Referenzraum}",
      material: [
        ["{Quelle 1: Kennung, Stelle, Zeit}", "{Text der Quelle 1}"],
        ["{Quelle 2 …}", "{Text der Quelle 2 …}"],
      ],
    };
    const werte = Object.fromEntries(ACHSEN.map((a) => [a, `{${a.toUpperCase()}}`]));
    expect(bloecke[0]).toBe(G.systemText(D));
    expect(bloecke[1]).toBe(G.aufgabeP(D, fall, werte).replace(/\n$/, ""));
    expect(bloecke[2]).toBe(G.aufgabeK(D, fall).replace(/\n$/, ""));
  });

  it("der Plan nennt die Prüfsummen von Werkzeug und Auswertungsskript", () => {
    const plan = readFileSync(PLAN, "utf-8");
    expect(plan).toContain(`SHA-256 \`${sha(html())}\``);
    expect(plan).toContain(`SHA-256 \`${sha(readFileSync(repoPfad(ORDNER, "auswertung", "auswerten.mjs"), "utf-8"))}\``);
  });

  it("Modelle und Aufwand gleichen dem Plan und dem Auswertungsskript", async () => {
    const { G } = werkzeug();
    const { PLAN_MODELLE } = await modul("auswertung/auswerten.mjs");
    for (const [a, m] of Object.entries<any>(PLAN_MODELLE)) expect({ modell: G.ANBIETER[a].modell, aufwand: G.ANBIETER[a].aufwand }).toEqual(m);
  });

  it("trägt Hinweisband nach Grunddesign und keinen Schlüssel im Quelltext", () => {
    const t = html();
    expect(t).toContain(
      'role="note"><b>Forschungsdemonstrator</b> · Nur fiktive oder offen zugängliche Inhalte verwenden – keine personenbezogenen und keine eingestuften Daten.</div>',
    );
    expect(t).not.toMatch(/localStorage|sessionStorage/);
  });
});

describe("KI-Gegenprüfung: Anfragen, Antworten, Kosten", () => {
  it("baut je Anbieter die Anfrage mit Modell, Aufwand und strengem Schema; der Schlüssel steht nur in den Kopfzeilen", () => {
    const { G } = werkzeug();
    const a = G.anfrage("anthropic", "S", "N", "P");
    expect(a.body.model).toBe("claude-opus-5-5");
    expect(a.body.output_config.effort).toBe("medium");
    expect(a.body.output_config.format.schema.properties.d1.required).toEqual(["wert", "geaendert", "begruendung"]);
    expect(a.body.system[0].cache_control).toEqual({ type: "ephemeral" });
    const o = G.anfrage("openai", "S", "N", "K");
    expect(o.body).toMatchObject({ model: "gpt-6.2-sol", store: false, reasoning: { effort: "high" } });
    expect(o.body.text.format.strict).toBe(true);
    expect(o.body.text.format.schema.properties.d1.required).toEqual(["wert", "begruendung"]);
    const m = G.anfrage("mistral", "S", "N", "P");
    expect(m.url).toBe("https://api.eu.mistral.ai/v1/chat/completions");
    expect(m.body).toMatchObject({ model: "mistral-medium-3-5", reasoning_effort: "high" });
    for (const x of [a, o, m]) expect(JSON.stringify(x)).not.toContain("temperature");
    expect(G.kopfzeilen("anthropic", "k")["x-api-key"]).toBe("k");
    expect(G.kopfzeilen("openai", "k").authorization).toBe("Bearer k");
  });

  it("liest Text, Nutzung und Abbruch an der Ausgabegrenze je Anbieter", () => {
    const { G } = werkzeug();
    const an = G.antwortLesen("anthropic", {
      content: [{ type: "thinking" }, { type: "text", text: "{}" }],
      stop_reason: "max_tokens",
      usage: { input_tokens: 10, cache_read_input_tokens: 5, cache_creation_input_tokens: 2, output_tokens: 7 },
    });
    expect(an).toMatchObject({ text: "{}", abgeschnitten: true, nutzung: { eingabe: 10, cacheLesen: 5, cacheSchreiben: 2, ausgabe: 7 } });
    const oa = G.antwortLesen("openai", {
      status: "completed",
      output: [{ type: "reasoning" }, { type: "message", content: [{ type: "output_text", text: '{"a":1}' }] }],
      usage: { input_tokens: 100, input_tokens_details: { cached_tokens: 40 }, output_tokens: 20, output_tokens_details: { reasoning_tokens: 15 } },
    });
    expect(oa).toMatchObject({ text: '{"a":1}', abgeschnitten: false, nutzung: { eingabe: 60, cacheLesen: 40, ausgabe: 20, denken: 15 } });
    const mi = G.antwortLesen("mistral", {
      choices: [
        {
          message: {
            content: [
              { type: "thinking", thinking: [] },
              { type: "text", text: "{}" },
            ],
          },
          finish_reason: "length",
        },
      ],
      usage: { prompt_tokens: 30, completion_tokens: 4 },
    });
    expect(mi).toMatchObject({ text: "{}", abgeschnitten: true, nutzung: { eingabe: 30, ausgabe: 4 } });
    expect(G.kosten("mistral", { eingabe: 1e6, cacheLesen: 0, cacheSchreiben: 0, ausgabe: 0 })).toBeCloseTo(1.65, 6);
    expect(G.kosten("anthropic", { eingabe: 0, cacheLesen: 1e6, cacheSchreiben: 0, ausgabe: 1e6 })).toBeCloseTo(20.2, 6);
  });

  it("prüft das Ausgabeformat; ein widersprüchliches „geaendert“ ist ein Befund, der Wert gilt", () => {
    const { G } = werkzeug();
    const vorher = Object.fromEntries(ACHSEN.map((a) => [a, 2]));
    const gut = Object.fromEntries(ACHSEN.map((a) => [a, { wert: a === "d1" ? null : 2, geaendert: false, begruendung: "." }]));
    const r = G.pruefe("P", gut, vorher);
    expect(r.gueltig).toBe(true);
    expect(r.befunde).toHaveLength(1);
    expect(G.pruefe("P", { ...gut, d3: { wert: 7, geaendert: true, begruendung: "." } }, vorher).gueltig).toBe(false);
    expect(G.pruefe("K", { ...gut, d8: undefined }, {}).gueltig).toBe(false);
    expect(G.jsonAusText('```json\n{"x":1}\n```')).toEqual({ x: 1 });
    expect(G.jsonAusText("kein JSON")).toBeNull();
  });

  it("SHA-256 des Werkzeugs gleicht Node", () => {
    const { G } = werkzeug();
    for (const t of ["", "abc", "Prüfsumme – äöü ß €", "x".repeat(1000)]) expect(G.sha256(t)).toBe(sha(t));
  });

  it("prüft den Eingabedatensatz", () => {
    const { G } = werkzeug();
    const { x } = eingabe();
    expect(G.pruefeEingabe(x)).toBeNull();
    expect(G.pruefeEingabe({ ...x, format: "x" })).toMatch(/Format/);
    expect(G.pruefeEingabe({ ...x, eintraege: [...x.eintraege, x.eintraege[0]] })).toMatch(/doppelt/);
  });
});

describe("KI-Gegenprüfung: Lauf mit simulierten Antworten", () => {
  it("hält an der Kostenbremse, setzt fort, erledigt alle Aufrufe und exportiert ohne Schlüssel", async () => {
    const { G, D } = werkzeug();
    const { x: E, text } = eingabe();
    const alle = G.aufrufliste(E, D);
    expect(alle).toHaveLength(12 * 5 + E.eintraege.length * 3);
    const s = G.schaetzung("anthropic", alle, E, D);
    expect(s.von).toBeGreaterThan(0);
    expect(s.bis).toBeGreaterThan(s.von);
    const erledigt: Record<string, any> = {};
    const roh: Record<string, any> = {};
    const opt = {
      anbieter: "anthropic",
      schluessel: SCHLUESSEL,
      simuliert: true,
      abruf: () => {
        throw new Error("kein Netz im Test");
      },
      eingabe: E,
      daten: D,
      erledigt,
      parallel: 3,
      hoechstJeAufruf: s.hoechstJeAufruf,
      beiErgebnis: (d: any, r: any) => {
        roh[d.id] = r;
      },
    };
    const erst = await G.laufen({ ...opt, budget: 0.5 });
    expect(erst.grund).toBe("kostenbremse");
    expect(erst.kosten).toBeLessThanOrEqual(0.5);
    const zahl = Object.keys(erledigt).length;
    expect(zahl).toBeGreaterThan(0);
    const zweit = await G.laufen({ ...opt, budget: 1000 });
    expect(zweit.grund).toBe("fertig");
    expect(Object.keys(erledigt)).toHaveLength(alle.length);
    expect(Object.values(erledigt).every((d: any) => d.status === "gueltig" || d.status === "ungueltig")).toBe(true);
    const meta = { eingabeSha: G.sha256(text), anbieter: "anthropic", simuliert: true, budget: 1000, jetzt: "2026-12-02T12:00:00Z" };
    const ergebnis = JSON.stringify(G.exportErgebnis(meta, erledigt));
    const rohExport = JSON.stringify(G.exportRoh(meta, roh));
    expect(ergebnis).not.toContain(SCHLUESSEL);
    expect(rohExport).not.toContain(SCHLUESSEL);
    expect(G.dateiname("Ergebnis", "anthropic", true, meta.jetzt)).toBe("2026-12-02 KI-Gegenpruefung Ergebnis anthropic simuliert.json");

    // Auswertung der simulierten Exporte: läuft, keine Laufkennungen in der Ausgabe
    const { auswerten, referenzLaden } = await modul("auswertung/auswerten.mjs");
    const erg = auswerten({
      eingabe: E,
      eingabeSha: meta.eingabeSha,
      exporte: [{ name: "a.json", inhalt: JSON.parse(ergebnis) }],
      referenz: referenzLaden(),
      simuliert: true,
      wiederholungen: WDH_TEST,
    });
    expect(erg.anbieter.anthropic.aufrufe.soll).toBe(alle.length);
    expect(JSON.stringify(erg)).not.toMatch(/L-T\d{5}/);
  }, 120_000);

  it("hält bei einem nicht wiederholbaren HTTP-Fehler an und wiederholt 429", async () => {
    const { G, D } = werkzeug();
    const { x: E } = eingabe();
    const s = G.schaetzung("openai", G.aufrufliste(E, D), E, D);
    let n = 0;
    const abruf = async () => ({ status: ++n === 1 ? 429 : 401, text: async () => "{}" });
    const erledigt: Record<string, any> = {};
    const e = await G.laufen({
      anbieter: "openai",
      schluessel: SCHLUESSEL,
      simuliert: false,
      abruf,
      warteMs: 1,
      eingabe: E,
      daten: D,
      erledigt,
      budget: 100,
      parallel: 1,
      hoechstJeAufruf: s.hoechstJeAufruf,
    });
    expect(e.grund).toBe("fehler");
    expect(n).toBe(2);
    expect(Object.values(erledigt)[0]).toMatchObject({ status: "fehler", meldung: "HTTP 401" });
  });
});

describe("KI-Gegenprüfung: Eingabedatensatz", () => {
  it("übernimmt selbst kodierte und geprüfte Messfälle, ohne Übung, Kennung, Zeiten und Reihenfolge; Widersprüche werden herausgenommen", async () => {
    const { eintraegeAus } = await modul("eingabe-bauen.mjs");
    const fall = (id: string, bedingung: string, uebung = false) => ({
      id,
      bedingung,
      uebung,
      beginn: "t",
      dauer_s: 1,
      werte: Object.fromEntries(ACHSEN.map((a) => [a, 1])),
      unsicher: [],
    });
    const x = (kennung: string, sitzung: number, exportiert: string, faelle: any[]) => ({
      format: "ki-lead-kodierung/1",
      workshop: "lead-lagenradar-erprobung",
      sitzung,
      kennung,
      exportiert,
      angaben: { erfahrung: "2-5" },
      faelle,
    });
    const { eintraege } = eintraegeAus(
      [
        x("AAAA", 1, "2", [fall("u", "erstellen", true), fall("f1", "erstellen")]),
        x("AAAA", 1, "1", [fall("alt", "erstellen")]),
        x("AAAA", 2, "3", [fall("f2", "erstellen"), fall("f3", "pruefen")]),
        x("BBBB", 1, "1", [fall("f1", "erstellen")]),
      ],
      ["bbbb"],
    );
    expect(eintraege.map((e: any) => [e.fall, e.art])).toEqual([
      ["f1", "selbst"],
      ["f2", "selbst"],
      ["f3", "geprueft"],
    ]);
    for (const e of eintraege) expect(Object.keys(e).sort()).toEqual(["art", "fall", "werte"]);
  });
});

describe("KI-Gegenprüfung: Kennzahlen und Deutung an konstruierten Fällen", () => {
  it("Modalwert mit „offen“ als Kategorie, ohne Wert bei Gleichstand", async () => {
    const { modalwert } = await modul("auswertung/auswerten.mjs");
    expect(modalwert([null, null, 2, 2, null])).toBeNull();
    expect(modalwert([1, 2, 1])).toBe(1);
    expect(modalwert([1, 2])).toBeUndefined();
    expect(modalwert([])).toBeUndefined();
  });

  it("KI setzt alle Werte auf die Referenz und kodiert allein ebenso: Verbesserung durch Übernahme (B)", async () => {
    const { auswerten, referenzLaden } = await modul("auswertung/auswerten.mjs");
    const ref = referenz();
    const { x: E, text } = eingabe();
    const s = sha(text);
    const auf = (fall: string) => Object.fromEntries(ACHSEN.map((a) => [a, refWert(ref[fall][a])]));
    const erg = auswerten({
      eingabe: E,
      eingabeSha: s,
      exporte: [
        export_(
          "mistral",
          s,
          E,
          (e) => auf(e.fall),
          (f) => auf(f),
        ),
      ],
      referenz: referenzLaden(),
      wiederholungen: WDH_TEST,
    });
    const m = erg.anbieter.mistral;
    expect(m.pruefung.treffer_nach).toBe(1);
    expect(m.pruefung.korrekturquote).toBe(1);
    expect(m.pruefung.verschlechterungen).toBe(0);
    expect(m.pruefung.aenderungen_auf_ki_wert.anteil).toBe(1);
    expect(m.allein.treffer_modalwert).toBe(1);
    expect(m.deutung).toMatchObject({
      verbesserung: true,
      gewinn_allein_durch_uebernahme: true,
      kategorie: "B: verbessert durch Angleichung an die eigene Sicht",
    });
    expect(m.stabilitaet.pruefung.alle_wiederholungen_gleich).toBe(1);
    expect(m.nur_beschreibend).toBe(false);
  });

  it("KI behält alle Werte: keine Verbesserung (D), Alpha unverändert", async () => {
    const { auswerten, referenzLaden } = await modul("auswertung/auswerten.mjs");
    const { x: E, text } = eingabe();
    const s = sha(text);
    const erg = auswerten({
      eingabe: E,
      eingabeSha: s,
      exporte: [
        export_(
          "openai",
          s,
          E,
          (e) => e.werte,
          () => Object.fromEntries(ACHSEN.map((a) => [a, 3])),
        ),
      ],
      referenz: referenzLaden(),
      wiederholungen: WDH_TEST,
    });
    const o = erg.anbieter.openai;
    expect(o.pruefung.netto).toBe(0);
    expect(o.pruefung.aenderungsquote).toBe(0);
    expect(o.deutung.kategorie).toBe("D: keine Verbesserung");
    expect(o.alpha.nach[1].differenz_ordinal).toBeCloseTo(0, 12);
  });

  it("KI behält richtige menschliche Werte gegen die eigene falsche Sicht: prüft eigenständig (A)", async () => {
    const { auswerten, referenzLaden } = await modul("auswertung/auswerten.mjs");
    const ref = referenz();
    const { x: E, text } = eingabe();
    const s = sha(text);
    const falsch = (fall: string) => Object.fromEntries(ACHSEN.map((a) => [a, ref[fall][a] === null ? 6 : ref[fall][a]![1] === 6 ? 0 : 6]));
    // Prüfung: richtige Werte bleiben, falsche werden auf die Referenz korrigiert; allein liegt die KI überall daneben
    const pruef = (e: any) => Object.fromEntries(ACHSEN.map((a) => [a, refWert(ref[e.fall][a])]));
    const erg = auswerten({
      eingabe: E,
      eingabeSha: s,
      exporte: [export_("anthropic", s, E, pruef, falsch)],
      referenz: referenzLaden(),
      wiederholungen: WDH_TEST,
    });
    const a = erg.anbieter.anthropic;
    expect(a.pruefung.abweichend_vom_ki_wert.mensch_innen_ki_aussen.beibehalten).toBe(1);
    expect(a.deutung).toMatchObject({ verbesserung: true, eigenstaendigkeit: "eigenständig", kategorie: "A: verbessert und prüft eigenständig" });
  });

  it("weist Exporte mit anderem Eingabedatensatz oder anderem Modell ab", async () => {
    const { auswerten, referenzLaden } = await modul("auswertung/auswerten.mjs");
    const { x: E, text } = eingabe();
    const s = sha(text);
    const ex = export_(
      "mistral",
      s,
      E,
      (e) => e.werte,
      () => Object.fromEntries(ACHSEN.map((a) => [a, 1])),
    );
    expect(() => auswerten({ eingabe: E, eingabeSha: "0".repeat(64), exporte: [ex], referenz: referenzLaden(), wiederholungen: WDH_TEST })).toThrow(
      /Eingabedatensatz/,
    );
    const anders = { ...ex, inhalt: { ...ex.inhalt, modell: "mistral-small-2603" } };
    expect(() => auswerten({ eingabe: E, eingabeSha: s, exporte: [anders], referenz: referenzLaden(), wiederholungen: WDH_TEST })).toThrow(/Modell/);
  });
});
