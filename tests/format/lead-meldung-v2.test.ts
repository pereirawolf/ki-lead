// Meldungsformat LEAD-Meldung-v2 (Entwurf 2.0, docs/LEAD-MELDUNG-V2.md, 01.11.2026): Kern- und Modulschema, erzeugte
// Profilschemata aktuell, Beispiele gültig (Ajv und eigener Prüfer im Gleichlauf), Vollständigkeit ab „zur_freigabe“,
// Referenzprüfung (Prüfebene 2) und Migration aller mitgelieferten v1-Meldungen.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { migriereV1, mitVersatz, pruefeReferenzen, quellenV1, stelleSchemaZusammen, verweise, zeitstrahlV1 } from "../../scripts/lead-meldung-v2.mjs";
import { schemaFehler } from "../../src/kern/validierung";
import { ajvGueltig, gleichWieAjv, referenzAjv } from "../support/ajv";
import { repoPfad } from "../support/dateien";

const ORDNER = "formate/lead-meldung-v2";
const json = (pfad: string) => JSON.parse(readFileSync(repoPfad(pfad), "utf-8"));
const kopie = <T>(x: T): T => JSON.parse(JSON.stringify(x));

const ZUSAMMENSTELLUNGEN = [
  ["lead-beispiel", "beispiel"],
  ["lead-thueringen", "beispiel-land"],
] as const;
const SCHEMA_BUND = json(`${ORDNER}/beispiel/meldung.schema.json`);
const SCHEMA_LAND = json(`${ORDNER}/beispiel-land/meldung.schema.json`);
const BEISPIEL_TH = json(`${ORDNER}/beispiele/LEAD-Meldung-v2_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json`);
const BEISPIEL_SL = json(`${ORDNER}/beispiele/LEAD-Meldung-v2_SL_2026-10-14T10-00_FIKTIV_Fehlanzeige.json`);
const FEST = { meldungId: () => "019a2b4c-6d10-7e3a-9f21-000000000000", jetzt: () => new Date("2026-11-01T09:00:00Z") };

const fehlerDerReferenzpruefung = (m: unknown) => pruefeReferenzen(m).filter((b: { stufe: string }) => b.stufe === "fehler");

describe("LEAD-Meldung-v2: Schemata", () => {
  it("Kern- und Modulschema sind gültige Schemata nach Draft 2020-12", () => {
    for (const datei of ["kern.schema.json", "module/lead-bevoelkerungsschutz.schema.json", "module/lead-baustein.schema.json"])
      expect(() => referenzAjv().compile(json(`${ORDNER}/${datei}`)), datei).not.toThrow();
  });

  it.each(ZUSAMMENSTELLUNGEN)("Zusammenstellung %s: erzeugtes Schema ist aktuell (sonst „npm run meldung:v2 -- schema …“)", (name, ziel) => {
    const erzeugt = stelleSchemaZusammen(json(`${ORDNER}/zusammenstellungen/${name}.json`));
    expect(json(`${ORDNER}/${ziel}/meldung.schema.json`)).toEqual(erzeugt);
  });

  it.each(ZUSAMMENSTELLUNGEN)("Zusammenstellung %s: nur Schlüsselwörter, die der eigene Prüfer der App kennt", (_name, ziel) => {
    expect(schemaFehler(json(`${ORDNER}/${ziel}/meldung.schema.json`))).toBeNull();
  });

  it("das Modul ist im zusammengestellten Schema Pflicht, unbekannte Module bleiben zulässig", () => {
    const ohneModul = kopie(BEISPIEL_TH);
    delete ohneModul.sachverhalte[0].module["lead-bevoelkerungsschutz"];
    gleichWieAjv(SCHEMA_BUND, ohneModul, false);
    const fremd = kopie(BEISPIEL_TH);
    fremd.sachverhalte[0].module["lagebild-justiz"] = { fassung: "0.1", funktionen: { F1: "eingeschränkt" } };
    gleichWieAjv(SCHEMA_BUND, fremd, true);
    expect(pruefeReferenzen(fremd).some((b: { pfad: string; stufe: string }) => b.stufe === "hinweis" && b.pfad.endsWith("module.lagebild-justiz"))).toBe(true);
  });
});

describe("LEAD-Meldung-v2: Meldungsmodule (SR-2026-W45-01)", () => {
  const MELDUNGSMODUL = {
    title: "Testmodul Meldungsebene",
    type: "object",
    required: ["fassung", "meldeanlass"],
    additionalProperties: false,
    properties: { fassung: { const: "0.1" }, meldeanlass: { type: "array", items: { type: "string" } } },
  };
  const lade = (d: string) => (d === "test/meldungsmodul.schema.json" ? MELDUNGSMODUL : json(`${ORDNER}/${d}`));
  const mitPflicht = stelleSchemaZusammen(
    {
      ...json(`${ORDNER}/zusammenstellungen/lead-beispiel.json`),
      meldungsmodule: { "test-meldung": { datei: "test/meldungsmodul.schema.json", pflicht: true } },
    },
    lade,
  );

  it("SR-2026-W45-01: Meldungsmodule sind optional; unbekannte bleiben zulässig und ergeben einen Hinweis", () => {
    gleichWieAjv(SCHEMA_BUND, BEISPIEL_TH, true);
    const fremd = kopie(BEISPIEL_TH);
    fremd.module = { "lead-kritis-meldung": { fassung: "0.3", meldeanlass: ["drohende Beeinträchtigung"] } };
    gleichWieAjv(SCHEMA_BUND, fremd, true);
    expect(pruefeReferenzen(fremd).some((b: { pfad: string; stufe: string }) => b.stufe === "hinweis" && b.pfad === "module.lead-kritis-meldung")).toBe(true);
    const ohneFassung = kopie(BEISPIEL_TH);
    ohneFassung.module = { "lead-kritis-meldung": { meldeanlass: [] } };
    gleichWieAjv(SCHEMA_BUND, ohneFassung, false);
  });

  it("SR-2026-W45-01: ein Pflicht-Meldungsmodul der Zusammenstellung macht module Pflicht und wird geprüft", () => {
    expect(schemaFehler(mitPflicht)).toBeNull();
    gleichWieAjv(mitPflicht, BEISPIEL_TH, false);
    const mit = kopie(BEISPIEL_TH);
    mit.module = { "test-meldung": { fassung: "0.1", meldeanlass: ["neuer Unterstützungsbedarf"] } };
    gleichWieAjv(mitPflicht, mit, true);
    const falsch = kopie(mit);
    falsch.module["test-meldung"].meldeanlass = "kein Array";
    gleichWieAjv(mitPflicht, falsch, false);
  });

  it("SR-2026-W45-01: dasselbe Modul in beiden Ebenen einzubinden ist ein Fehler der Zusammenstellung", () => {
    const z = {
      ...json(`${ORDNER}/zusammenstellungen/lead-beispiel.json`),
      meldungsmodule: { "lead-bevoelkerungsschutz": { datei: "module/lead-bevoelkerungsschutz.schema.json" } },
    };
    expect(() => stelleSchemaZusammen(z)).toThrow(/mehrfach/);
  });
});

describe("LEAD-Meldung-v2: Kennungen der Betreiber (SR-2026-W45-04, AUSTAUSCH.md Abschnitt 9)", () => {
  const mitKennung = (kennung: string) => {
    const m = kopie(BEISPIEL_TH);
    m.sachverhalte[0].kennung = kennung;
    return m;
  };
  it.each(["KRITIS-ZVTN-20261014-7KQ2MD", "KRITIS-NETZ-SUED-20261013-K2M9", "KRITIS-A1-B2-C3-20261014-7KQ2MD"])("%s ist eine gültige Kennung", (k) => {
    gleichWieAjv(SCHEMA_BUND, mitKennung(k), true);
  });
  it.each(["KRITIS-ZVTÖ-20261014-7KQ2MD", "KRITIS-A-B-C-D-20261014-7KQ2MD", "KRITIS-ZWECKVERBAND-20261014-7KQ2MD"])(
    "%s ist ungültig (Umlaut, mehr als drei Segmente nach KRITIS, Segment über acht Zeichen)",
    (k) => {
      gleichWieAjv(SCHEMA_BUND, mitKennung(k), false);
    },
  );
});

describe("LEAD-Meldung-v2: Meldungen von Betreibern ohne Bewertung (KL-2026-W45-01)", () => {
  // Zusammenstellung ohne Einschränkungen der Ebenen: das Modul lead-bevoelkerungsschutz optional, wie in einem
  // Profil, das Behörden- und Betreibermeldungen führt (KRITIS-LEAD).
  const SCHEMA_OFFEN = stelleSchemaZusammen({
    format: "lead-meldung-v2-zusammenstellung/1",
    $id: "https://example.org/test/meldung.schema.json",
    title: "Test: Kern ohne Einschränkungen",
    kern: "kern.schema.json",
    module: { "lead-bevoelkerungsschutz": { datei: "module/lead-bevoelkerungsschutz.schema.json", pflicht: false } },
  });
  const betreiber = (status: string) => {
    const m = kopie(BEISPIEL_TH);
    m.status = status;
    m.absender = { stelle: "Netzbetreiber Süd (FIKTIV)", ebene: "Betreiber", gebiet: { name: "Thüringen" } };
    for (const s of m.sachverhalte) {
      delete s.bewertung;
      delete s.module["lead-bevoelkerungsschutz"];
    }
    return m;
  };

  it.each(["entwurf", "zur_freigabe", "freigegeben"])(
    "KL-2026-W45-01: Betreibermeldung „%s“ ohne bewertung ist gültig, ohne Fehler der Referenzprüfung",
    (status) => {
      const m = betreiber(status);
      gleichWieAjv(SCHEMA_OFFEN, m, true);
      expect(fehlerDerReferenzpruefung(m)).toEqual([]);
    },
  );

  it.each(["Bund", "Land", "Kreis", "Gemeinde", "Einsatzstelle", "Sonstige"])(
    "KL-2026-W45-01: Absender der Ebene „%s“ ohne bewertung ist ungültig, auch im Entwurf",
    (ebene) => {
      for (const status of ["entwurf", "freigegeben"]) {
        const m = betreiber(status);
        m.absender.ebene = ebene;
        gleichWieAjv(SCHEMA_OFFEN, m, false);
      }
    },
  );

  it("KL-2026-W45-01: Betreibermeldung mit bewertung folgt den üblichen Regeln (leere Kernaussage erst ab „zur_freigabe“ ungültig)", () => {
    const mitHuelle = (status: string, kernaussage: string) => {
      const m = betreiber(status);
      m.sachverhalte[0].bewertung = { ...kopie(BEISPIEL_TH.sachverhalte[0].bewertung), kernaussage };
      return m;
    };
    gleichWieAjv(SCHEMA_OFFEN, mitHuelle("entwurf", ""), true);
    gleichWieAjv(SCHEMA_OFFEN, mitHuelle("zur_freigabe", ""), false);
    gleichWieAjv(SCHEMA_OFFEN, mitHuelle("zur_freigabe", "Versorgung im Netzgebiet eingeschränkt."), true);
  });

  it("KL-2026-W45-01: Behördenschemata der mitgelieferten Profile verlangen die Bewertung unverändert", () => {
    for (const [schema, ebene] of [
      [SCHEMA_BUND, "Land"],
      [SCHEMA_LAND, "Land"],
    ] as const) {
      const m = kopie(BEISPIEL_TH);
      m.absender.ebene = ebene;
      delete m.sachverhalte[0].bewertung;
      gleichWieAjv(schema, m, false);
    }
  });
});

describe("LEAD-Meldung-v2: Beispiele", () => {
  it.each([
    ["Thüringen, zwei Sachverhalte", BEISPIEL_TH],
    ["Saarland, Fehlanzeige", BEISPIEL_SL],
  ])("%s: gültig nach Schema (Ajv und eigener Prüfer) und ohne Fehler der Referenzprüfung", (_n, m) => {
    gleichWieAjv(SCHEMA_BUND, m, true);
    expect(fehlerDerReferenzpruefung(m)).toEqual([]);
  });

  it("das Beispiel zeigt die neuen Strukturen: Kennzahlen mit Teilmenge, Maßnahmen mit Status, Frist mit Empfehlung, Mindestwert-fähiges Radar", () => {
    const sv = BEISPIEL_TH.sachverhalte[1];
    expect(sv.kennzahlen.find((k: { id: string }) => k.id === "K3").teilmenge_von).toBe("K2");
    expect(sv.handlungsbedarf.massnahmen.map((m: { status: string }) => m.status)).toEqual(["umgesetzt", "begonnen", "umgesetzt"]);
    expect(sv.handlungsbedarf.fristen[0].empfehlung).toBe("E1");
    expect(sv.module["lead-bevoelkerungsschutz"].lagenradar.d2).toMatchObject({ stufe: 3, status: "belegt" });
  });
});

describe("LEAD-Meldung-v2: Vollständigkeit und Konsistenz im Schema", () => {
  it("Befund der Fremdprüfung vom 31.10.2026: eine freigegebene Meldung ohne Quellen, Lagetext und Zeichnung ist ungültig", () => {
    const m = kopie(BEISPIEL_TH);
    m.quellen = [];
    m.sachverhalte[0].analyse.lage_ereignis = "";
    m.freigabe = {};
    expect(ajvGueltig(SCHEMA_BUND, m)).toBe(false);
    const fehler = referenzAjv();
    fehler.validate(SCHEMA_BUND, m);
    const pfade = (fehler.errors || []).map((e) => e.instancePath);
    expect(pfade).toEqual(expect.arrayContaining(["/quellen", "/sachverhalte/0/analyse/lage_ereignis", "/freigabe"]));
    gleichWieAjv(SCHEMA_BUND, m, false);
  });

  it("im Entwurf sind leere Felder, Platzhalter-Kennungen und fehlender Meldezeitpunkt zulässig", () => {
    const m = kopie(BEISPIEL_TH);
    m.status = "entwurf";
    m.meldezeitpunkt = null;
    m.quellen = [];
    m.freigabe = {};
    m.sachverhalte[0].kennung = "NEU-1";
    m.sachverhalte[0].bewertung.kernaussage = "";
    gleichWieAjv(SCHEMA_BUND, m, true);
    m.status = "zur_freigabe";
    gleichWieAjv(SCHEMA_BUND, m, false);
  });

  it.each([
    [
      "offene Achse mit Stufe",
      (m: any) =>
        (m.sachverhalte[0].module["lead-bevoelkerungsschutz"].lagenradar.d1 = {
          stufe: 2,
          status: "offen",
          offen_grund: "kein_beleg",
          begruendung: "x",
          quellen: [],
        }),
    ],
    [
      "offene Achse ohne Grund",
      (m: any) => (m.sachverhalte[0].module["lead-bevoelkerungsschutz"].lagenradar.d1 = { stufe: null, status: "offen", begruendung: "x", quellen: [] }),
    ],
    [
      "belegte Achse ohne Stufe",
      (m: any) => (m.sachverhalte[0].module["lead-bevoelkerungsschutz"].lagenradar.d1 = { stufe: null, status: "belegt", begruendung: "x", quellen: [] }),
    ],
    ["Stufe 7", (m: any) => (m.sachverhalte[0].module["lead-bevoelkerungsschutz"].lagenradar.d1.stufe = 7)],
    ["Zeitpunkt ohne UTC-Versatz", (m: any) => (m.meldezeitpunkt = "2026-10-14T10:30")],
    [
      "Berichtigung ohne berichtigte Zeile",
      (m: any) =>
        m.sachverhalte[1].zeitstrahl.push({ id: "Z99", zeit: "2026-10-14", typ: "Berichtigung", text: "x", quellen: ["Q1"], erstmals_gemeldet: null }),
    ],
    [
      "Zeitstrahlzeile ohne Beleg",
      (m: any) => m.sachverhalte[1].zeitstrahl.push({ id: "Z98", zeit: "2026-10-14", typ: "Ereignis", text: "x", quellen: [], erstmals_gemeldet: null }),
    ],
    ["Fehlanzeige neben Sachverhalten", (m: any) => (m.fehlanzeige = { umfang: "x", zeitraum: { von: "2026-10-13", bis: "2026-10-14" }, erklaerung: "x" })],
    ["Eintritt unbekannt mit Zeit", (m: any) => (m.sachverhalte[0].eintritt = { zeit: "2026-10-13", genauigkeit: "unbekannt" })],
    ["Maßnahme mit Status außerhalb von SOP-LEAD A.4", (m: any) => (m.sachverhalte[1].handlungsbedarf.massnahmen[0].status = "erledigt")],
    ["Absender außerhalb der Gebietsliste", (m: any) => (m.absender.gebiet.name = "Landkreis Sonneberg")],
    ["Quellenkategorie außerhalb des Profils", (m: any) => (m.quellen[0].kategorie = "K")],
  ])("ungültig: %s", (_n, aendern) => {
    const m = kopie(BEISPIEL_TH);
    aendern(m);
    gleichWieAjv(SCHEMA_BUND, m, false);
  });

  it("Landesschema: Kreise als Absender, Bundesebene ausgeschlossen", () => {
    const m = kopie(BEISPIEL_TH);
    m.absender = { stelle: "Landratsamt Sonneberg, Krisenstab", ebene: "Kreis", gebiet: { name: "Landkreis Sonneberg", schluessel: "16072" } };
    gleichWieAjv(SCHEMA_LAND, m, true);
    m.absender = { stelle: "Koordinierungsstelle", ebene: "Bund", gebiet: { name: "Bund", schluessel: "DE" } };
    gleichWieAjv(SCHEMA_LAND, m, false);
  });
});

describe("LEAD-Meldung-v2: Referenzprüfung (Prüfebene 2)", () => {
  it.each([
    ["Verweis im Text ohne Quelle", (m: any) => (m.sachverhalte[0].analyse.lage_ereignis += " [Q42]"), "Q42 steht nicht im Quellenverzeichnis"],
    [
      "Beleg einer Achse ohne Quelle",
      (m: any) => m.sachverhalte[0].module["lead-bevoelkerungsschutz"].lagenradar.d1.quellen.push("Q9"),
      "Q9 steht nicht im Quellenverzeichnis",
    ],
    ["doppelte Quellen-ID", (m: any) => m.quellen.push({ ...m.quellen[0] }), "doppelte Quellen-ID Q1"],
    ["Ursprung verweist auf sich selbst", (m: any) => (m.quellen[0].ursprung = ["Q1"]), "Quelle verweist auf sich selbst"],
    [
      "Zeitstrahl nach t0",
      (m: any) =>
        (m.sachverhalte[1].zeitstrahl = [{ id: "Z1", zeit: "2026-10-14T12:00+02:00", typ: "Ereignis", text: "x", quellen: ["Q3"], erstmals_gemeldet: null }]),
      "Ereigniszeit nach dem Meldezeitpunkt",
    ],
    ["Teilmenge ohne Gesamtmenge", (m: any) => (m.sachverhalte[1].kennzahlen[2].teilmenge_von = "K7"), "K7 ist keine andere Kennzahl"],
    ["Mindestwert ohne Wert", (m: any) => Object.assign(m.sachverhalte[1].kennzahlen[0], { wert: null, mindestwert: true }), "Mindestwert ohne Wert"],
    ["Frist verweist auf fehlende Empfehlung", (m: any) => (m.sachverhalte[1].handlungsbedarf.fristen[0].empfehlung = "E9"), "E9 gibt es nicht"],
    [
      "Achse ohne Begründung ab zur_freigabe",
      (m: any) => (m.sachverhalte[0].module["lead-bevoelkerungsschutz"].lagenradar.d3.begruendung = ""),
      "D3 ohne Begründung",
    ],
    ["doppelte Kennung", (m: any) => (m.sachverhalte[1].kennung = m.sachverhalte[0].kennung), "doppelt"],
  ])("Fehler: %s", (_n, aendern, text) => {
    const m = kopie(BEISPIEL_TH);
    aendern(m);
    expect(
      fehlerDerReferenzpruefung(m)
        .map((b: { text: string }) => b.text)
        .join(" | "),
    ).toContain(text);
  });

  it("Quellenverweise einschließlich Bereichen", () => {
    expect(verweise("a [Q1] b [Q2, Q4] c [Q5–Q7] d [Q9-Q10]")).toEqual(["Q1", "Q2", "Q4", "Q5", "Q6", "Q7", "Q9", "Q10"]);
  });
});

// Soll: docs/LEAD-MELDUNG-V2.md, Abschnitt 1 Nr. 4 (Zeitsemantik) und Abschnitt 8, Prüfebene 2. Erwartete Befunde stehen
// wörtlich fest; sie werden nicht mit der geprüften Vergleichsfunktion berechnet. Beispiel TH: t0 14.10.2026 10:30 +02:00.
describe("LEAD-Meldung-v2: Datenstand und Zeitvergleiche (GK-2026-W44-03, -04)", () => {
  const befunde = (m: unknown) => pruefeReferenzen(m) as { stufe: string; pfad: string; text: string }[];
  const zeile = (id: string, zeit: string, erstmals: string | null = null) => ({
    id,
    zeit,
    typ: "Ereignis",
    text: "x",
    quellen: ["Q3"],
    erstmals_gemeldet: erstmals,
  });

  it("GK-2026-W44-03: Datenstand einer Quelle nach t0 ist ein Fehler am Pfad der Quelle", () => {
    const m = kopie(BEISPIEL_TH);
    m.quellen[0].datenstand = "2026-10-15T12:00+02:00";
    expect(
      befunde(m)
        .filter((b) => b.stufe === "fehler")
        .map((b) => [b.pfad, b.text]),
    ).toEqual([["quellen[0].datenstand", "Datenstand nach dem Meldezeitpunkt"]]);
  });

  it.each([
    ["gleicher Zeitpunkt", "2026-10-14T10:30+02:00"],
    ["gleicher Zeitpunkt mit anderem Versatz", "2026-10-14T08:30Z"],
    ["älterer Stand", "2026-10-14T09:00+02:00"],
    ["Tag von t0", "2026-10-14"],
    ["unbekannt", null],
  ])("GK-2026-W44-03: kein Fehler bei %s", (_n, stand) => {
    const m = kopie(BEISPIEL_TH);
    m.quellen[0].datenstand = stand;
    expect(befunde(m).filter((b) => b.pfad.startsWith("quellen[0]"))).toEqual([]);
  });

  it("GK-2026-W44-03: Datenstand von Quelle und Kennzahl werden getrennt geprüft", () => {
    const m = kopie(BEISPIEL_TH);
    m.sachverhalte[1].kennzahlen[0].datenstand = "2026-10-15";
    const pfade = befunde(m)
      .filter((b) => b.stufe === "fehler")
      .map((b) => b.pfad);
    expect(pfade).toEqual(["sachverhalte[1].kennzahlen[0].datenstand"]);
  });

  it("GK-2026-W44-04: Berichtszeitraum am selben Tag rückwärts ist ein Fehler, auch bei aufsteigendem Datumstext", () => {
    const m = kopie(BEISPIEL_TH);
    m.meldezeitraum = { von: "2026-10-14T10:00+02:00", bis: "2026-10-14T08:00+02:00" };
    expect(
      befunde(m)
        .filter((b) => b.pfad === "meldezeitraum")
        .map((b) => b.text),
    ).toEqual(["von liegt nach bis"]);
    const n = kopie(BEISPIEL_TH);
    // 13.10.2026 23:30 −10:00 ist 14.10.2026 09:30 UTC, also nach 14.10.2026 01:00 +02:00 (13.10.2026 23:00 UTC)
    n.meldezeitraum = { von: "2026-10-13T23:30-10:00", bis: "2026-10-14T01:00+02:00" };
    expect(
      befunde(n)
        .filter((b) => b.pfad === "meldezeitraum")
        .map((b) => b.text),
    ).toEqual(["von liegt nach bis"]);
  });

  it("GK-2026-W44-04: gleiche Zeitpunkte mit verschiedenen Versätzen sind gleich, kein Befund", () => {
    const m = kopie(BEISPIEL_TH);
    m.meldezeitraum = { von: "2026-10-14T08:00Z", bis: "2026-10-14T10:00+02:00" };
    m.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-14T07:00Z"), zeile("Z2", "2026-10-14T09:00+02:00")];
    expect(befunde(m).filter((b) => b.pfad === "meldezeitraum" || b.pfad.includes("zeitstrahl"))).toEqual([]);
  });

  it("GK-2026-W44-04: Zeitstrahl innerhalb eines Tages rückwärts ergibt einen Chronologiehinweis", () => {
    const m = kopie(BEISPIEL_TH);
    m.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-14T09:00+02:00"), zeile("Z2", "2026-10-14T08:00+02:00")];
    expect(
      befunde(m)
        .filter((b) => b.pfad.includes("zeitstrahl"))
        .map((b) => [b.stufe, b.pfad, b.text]),
    ).toEqual([["hinweis", "sachverhalte[1].zeitstrahl[1].zeit", "nicht chronologisch"]]);
  });

  it("GK-2026-W44-04: erstmals_gemeldet vor einem taggenauen Ereignis ist ein Fehler, am selben Tag nicht entscheidbar", () => {
    const m = kopie(BEISPIEL_TH);
    m.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-14", "2026-10-13T20:00+02:00")];
    expect(
      befunde(m)
        .filter((b) => b.pfad.includes("zeitstrahl"))
        .map((b) => [b.pfad, b.text]),
    ).toEqual([["sachverhalte[1].zeitstrahl[0].erstmals_gemeldet", "vor der Ereigniszeit"]]);
    const n = kopie(BEISPIEL_TH);
    n.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-14", "2026-10-14T06:00+02:00")];
    expect(befunde(n).filter((b) => b.pfad.includes("zeitstrahl"))).toEqual([]);
  });

  it("GK-2026-W44-04: ein Kalendertag gilt in der Zeitzone der Meldung, nicht im UTC-Datum von t0", () => {
    const m = kopie(BEISPIEL_TH);
    // t0 13.10.2026 23:30 UTC ist in Europe/Berlin bereits der 14.10.2026 01:30
    m.meldezeitpunkt = "2026-10-13T23:30Z";
    m.meldezeitraum = { von: "2026-10-13", bis: "2026-10-14" };
    m.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-14")];
    expect(befunde(m).filter((b) => b.pfad.includes("zeitstrahl"))).toEqual([]);
    m.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-15")];
    expect(
      befunde(m)
        .filter((b) => b.pfad.includes("zeitstrahl"))
        .map((b) => b.text),
    ).toEqual(["Ereigniszeit nach dem Meldezeitpunkt (nur Eingetretenes bis t0)"]);
  });
  // Soll: Kodierleitfaden Abschnitt 8.3, Regel 4 – ein Tag ohne Uhrzeit steht vor den Uhrzeiten desselben Tags (wie in v1,
  // Hinweis ZEITSTRAHL_REIHENFOLGE); „nicht entscheidbar“ gilt nur für Zeitvergleiche, nicht für die Reihenfolge.
  it("GK-2026-W44-10: Zeitpunkt, danach der Tag desselben Tags, ergibt einen Chronologiehinweis; umgekehrt nicht", () => {
    const m = kopie(BEISPIEL_TH);
    m.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-13T18:00+02:00"), zeile("Z2", "2026-10-13")];
    expect(
      befunde(m)
        .filter((b) => b.pfad.includes("zeitstrahl"))
        .map((b) => [b.stufe, b.pfad, b.text]),
    ).toEqual([["hinweis", "sachverhalte[1].zeitstrahl[1].zeit", "nicht chronologisch"]]);
    const n = kopie(BEISPIEL_TH);
    n.sachverhalte[1].zeitstrahl = [zeile("Z1", "2026-10-13"), zeile("Z2", "2026-10-13T18:00+02:00")];
    expect(befunde(n).filter((b) => b.pfad.includes("zeitstrahl"))).toEqual([]);
  });
});

describe("LEAD-Meldung-v2: Verhältniswerte, Beobachtungszeitraum und Bezugsgröße (SR-2026-W46-01 bis -04)", () => {
  const befunde = (m: unknown) => pruefeReferenzen(m) as { stufe: string; pfad: string; text: string }[];
  /** Niveau relativ zur Baseline für Oktober 2026, berechnet aus amtlichen Werten, vorläufig (fiktiv) */
  const niveau = () => ({
    id: "K9",
    gegenstand: "Lkw-Fahrleistung relativ zur Baseline",
    einheit: "%",
    art: "verhaeltnis",
    wert: 94.2,
    mindestwert: false,
    erhebung: "berechnet",
    raum: "Thüringen",
    beobachtungszeitraum: { von: "2026-09-01", bis: "2026-09-30" },
    bezug: {
      gegenstand: "Durchschnitt September 2016–2019",
      wert: 100,
      einheit: "Indexpunkte",
      beobachtungszeitraum: { von: "2016-09-01", bis: "2019-09-30" },
    },
    vorlaeufig: true,
    datenstand: "2026-10-09",
    quellen: ["Q2"],
  });
  const mit = (k: Record<string, unknown>) => {
    const m = kopie(BEISPIEL_TH);
    m.sachverhalte[0].kennzahlen.push(k);
    return m;
  };
  /** Pfad der angefügten Kennzahl */
  const K = `sachverhalte[0].kennzahlen[${BEISPIEL_TH.sachverhalte[0].kennzahlen.length}]`;
  const am = (m: unknown, pfad: string) => befunde(m).filter((b) => b.pfad.startsWith(pfad));

  it("SR-2026-W46-01: Kennzahl mit Art verhaeltnis, Erhebung berechnet, Beobachtungszeitraum, Bezug und vorlaeufig ist gültig, ohne Befund", () => {
    const m = mit(niveau());
    gleichWieAjv(SCHEMA_BUND, m, true);
    gleichWieAjv(SCHEMA_LAND, m, true);
    expect(am(m, K)).toEqual([]);
  });

  it.each([
    ["Beobachtungszeitraum ohne bis", { beobachtungszeitraum: { von: "2026-09-01" } }],
    ["Beobachtungszeitraum mit Uhrzeit", { beobachtungszeitraum: { von: "2026-09-01T00:00+02:00", bis: "2026-09-30" } }],
    ["Bezug ohne Gegenstand", { bezug: { wert: 100 } }],
    ["unbekannte Art", { art: "quote" }],
    ["vorlaeufig als Text", { vorlaeufig: "ja" }],
  ])("SR-2026-W46-01: ungültig nach Schema bei %s", (_n, aenderung) => {
    gleichWieAjv(SCHEMA_BUND, mit({ ...niveau(), ...aenderung }), false);
  });

  it("SR-2026-W46-01: von nach bis ist ein Fehler, auch in der Bezugsgröße", () => {
    const k = niveau();
    k.beobachtungszeitraum = { von: "2026-09-30", bis: "2026-09-01" };
    k.bezug.beobachtungszeitraum = { von: "2019-09-30", bis: "2016-09-01" };
    expect(
      am(mit(k), K)
        .filter((b) => b.stufe === "fehler")
        .map((b) => b.pfad),
    ).toEqual([`${K}.beobachtungszeitraum`, `${K}.bezug.beobachtungszeitraum`]);
  });

  it("SR-2026-W46-01: Beobachtungszeitraum nach t0 ist ein Fehler, am Tag von t0 nicht; bei prognostizierten Werten zulässig", () => {
    const k = { ...niveau(), beobachtungszeitraum: { von: "2026-10-12", bis: "2026-10-18" } };
    expect(am(mit(k), K).map((b) => [b.stufe, b.pfad])).toEqual([["fehler", `${K}.beobachtungszeitraum.bis`]]);
    expect(am(mit({ ...k, beobachtungszeitraum: { von: "2026-10-12", bis: "2026-10-14" } }), K)).toEqual([]);
    expect(am(mit({ ...k, erhebung: "prognostiziert" }), K)).toEqual([]);
  });

  it("SR-2026-W46-03: Bezugsgröße bei einer anderen Art als verhaeltnis ergibt einen Hinweis", () => {
    expect(am(mit({ ...niveau(), art: "bestand" }), K).map((b) => [b.stufe, b.pfad])).toEqual([["hinweis", `${K}.bezug`]]);
  });
});

describe("LEAD-Meldung-v2: Migration aus v1", () => {
  it("Zeitpunkte erhalten den Versatz der Zone, auch an den Umstellungen (doppelte Stunde die frühere, ausgefallene nach vorn)", () => {
    expect(mitVersatz("2026-10-24T13:00", "Europe/Berlin")).toBe("2026-10-24T13:00+02:00");
    expect(mitVersatz("2026-10-28T10:30", "Europe/Berlin")).toBe("2026-10-28T10:30+01:00");
    expect(mitVersatz("2026-10-25T03:30", "Europe/Berlin")).toBe("2026-10-25T03:30+01:00");
    expect(mitVersatz("2026-10-25T02:30", "Europe/Berlin")).toBe("2026-10-25T02:30+02:00");
    expect(mitVersatz("2026-03-29T02:30", "Europe/Berlin")).toBe("2026-03-29T03:30+02:00");
  });

  it("Quellenzeile v1 wird in Felder zerlegt", () => {
    const h: string[] = [];
    const [q] = quellenV1(
      "[Q2] B – Netzbetreiber Y (09.10.2026): Störungsmeldung. Online abrufbar unter: https://example.org/stoerung (Paywall) [Zugriff: 09.10.2026]. Datenstand: 09.10.2026, 12:00",
      "Europe/Berlin",
      h,
    );
    expect(q).toEqual({
      id: "Q2",
      kategorie: "B",
      herausgeber: "Netzbetreiber Y",
      titel: "Störungsmeldung",
      veroeffentlicht: "2026-10-09",
      url: "https://example.org/stoerung",
      zugriff: "2026-10-09",
      datenstand: "2026-10-09T12:00+02:00",
      zugang: "paywall",
    });
    expect(h).toEqual([]);
  });

  it("Zeitstrahlzeile v1 wird in Felder zerlegt, Berichtigung behält ihren Bezug", () => {
    const [a, b] = zeitstrahlV1(
      "[Z1] 2026-10-13T22:30 · DE-TH-20261014-P5VN · Ereignis – Höchststand mit 18.000 Anschlüssen [Q4] · aufgenommen 2026-10-14T10:30\n[Z2] 2026-10-14 · DE-TH-20261014-P5VN · Berichtigung – zu [Z1]: Höchststand um 22:15 statt 22:30 [Q4]",
      "Europe/Berlin",
      [],
    );
    expect(a).toEqual({
      kennung: "DE-TH-20261014-P5VN",
      zeile: {
        id: "Z1",
        zeit: "2026-10-13T22:30+02:00",
        typ: "Ereignis",
        text: "Höchststand mit 18.000 Anschlüssen",
        quellen: ["Q4"],
        erstmals_gemeldet: "2026-10-14T10:30+02:00",
      },
    });
    expect(b.zeile.berichtigt).toBe("Z1");
  });

  it("Kennsätze, Mindestwert und Bezug der verdichteten Bundesmeldung (Ilka) werden zu Feldern", () => {
    const v1 = json(
      "tests/fixtures/lead-beispiel-v1/beispiele/orkantief-ilka/LEAD-Meldung_Bund_Koordinierungsstelle_2026-10-14T14-00_FIKTIV_Orkantief-Ilka.json",
    );
    const { meldung } = migriereV1(v1, FEST);
    const sv = meldung.sachverhalte[0];
    expect(sv.bewertung.referenzraum).toBe("Deutschland");
    expect(sv.bewertung.kernaussage).toMatch(/^Die Sturmphase ist vorbei/);
    expect(sv.module["lead-bevoelkerungsschutz"].lagenradar.d2).toMatchObject({ stufe: 4, status: "mindestwert" });
    expect(sv.handlungsbedarf.fristen[0]).toMatchObject({ id: "F1", bis: "2026-10-15T12:00+02:00", grundlage: "Ländermeldungen Thüringen und Niedersachsen" });
    expect(sv.bewertung.abweichende_bewertungen[0]).toMatchObject({ stelle: "Landkreis Sonneberg", stufe: "kritisch", ursache: "Maßstab" });
    expect(sv.bewertung.neubewertung_bei).toHaveLength(3);
    expect(sv.bezug).toHaveLength(7);
    expect(sv.zeitstrahl.length).toBeGreaterThan(0);
    expect(meldung.meldezeitpunkt).toBe("2026-10-14T14:00+02:00");
    expect(meldung.entstehung.migration.hinweise).toEqual(expect.arrayContaining([expect.stringContaining("Versandvermerk aus v1 nicht übernommen")]));
  });

  const v1Dateien = [
    ...readdirSync(repoPfad("tests/fixtures/lead-beispiel-v1/beispiele/orkantief-ilka"))
      .filter((d) => d.endsWith(".json"))
      .map((d) => [`tests/fixtures/lead-beispiel-v1/beispiele/orkantief-ilka/${d}`, "bund"]),
    ...readdirSync(repoPfad("tests/fixtures/lead-thueringen-v1/beispiele/hochwasser-saale"))
      .filter((d) => d.endsWith(".json"))
      .map((d) => [`tests/fixtures/lead-thueringen-v1/beispiele/hochwasser-saale/${d}`, "land"]),
    ...readdirSync(repoPfad("tests/fixtures/lead-thueringen-v1/beispiele/orkantief-ilka"))
      .filter((d) => d.endsWith(".json"))
      .map((d) => [`tests/fixtures/lead-thueringen-v1/beispiele/orkantief-ilka/${d}`, "land"]),
    ["evaluation/material/ilka-musterfassung.json", "bund"],
    // Prüfsteine in v1 (bis KW 46/2026); ab KW 47/2026 stehen sie in v2 (ET-2026-W47-01)
    ...readdirSync(repoPfad("evaluation/pruefsteine"), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => join("evaluation/pruefsteine", d.name, "meldung.json"))
      .filter((datei) => json(datei).schema === "LEAD-Meldung-v1")
      .map((datei) => [datei, "bund"]),
  ];

  it.each(v1Dateien)("%s: migriert schemagültig und ohne Fehler der Referenzprüfung", (datei, ebene) => {
    const v1 = json(datei);
    const { meldung, hinweise } = migriereV1(v1, FEST);
    gleichWieAjv(ebene === "land" ? SCHEMA_LAND : SCHEMA_BUND, meldung, true);
    expect(fehlerDerReferenzpruefung(meldung)).toEqual([]);
    expect(meldung.entstehung.migration).toEqual({ von: v1.schema, am: "2026-11-01T10:00+01:00", werkzeug: "scripts/lead-meldung-v2.mjs 2.0", hinweise });
    expect(meldung.sachverhalte).toHaveLength(v1.sachverhalte.length);
  });

  it("Migration ist bei festen Kennungen und fester Uhr reproduzierbar und verändert die Eingabe nicht", () => {
    const v1 = json("tests/fixtures/lead-beispiel-v1/beispiele/orkantief-ilka/LEAD-Meldung_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json");
    const vorher = JSON.stringify(v1);
    expect(migriereV1(v1, FEST)).toEqual(migriereV1(v1, FEST));
    expect(JSON.stringify(v1)).toBe(vorher);
  });

  // EG-2026-W52-06: Bis 0.9.16 wurde ein unbekanntes Verfahren ohne Hinweis zu „manuell“
  it("weist auf ein in v2 nicht vorgesehenes oder fehlendes Verfahren hin, bekannte Werte ohne Hinweis", () => {
    const v1 = json("tests/fixtures/lead-beispiel-v1/beispiele/orkantief-ilka/LEAD-Meldung_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json");
    const mit = (verfahren: string) => {
      const { meldung, hinweise } = migriereV1({ ...v1, _entstehung: { ...v1._entstehung, verfahren } }, FEST);
      return { verfahren: meldung.entstehung.verfahren, hinweise: hinweise.filter((h) => h.startsWith("entstehung.verfahren")) };
    };
    const fremd = mit("KI-modifiziert");
    expect(fremd.verfahren).toBe("manuell");
    expect(fremd.hinweise).toEqual([expect.stringMatching(/„KI-modifiziert“.*prüfen, ob KI beteiligt war/)]);
    expect(mit("").hinweise).toEqual([expect.stringMatching(/nicht angegeben.*prüfen/)]);
    expect(mit("KI-Entwurf")).toEqual({ verfahren: "KI-Entwurf", hinweise: [] });
    expect(mit("manuell")).toEqual({ verfahren: "manuell", hinweise: [] });
  });

  it("lehnt fremde Schemakennungen ab", () => {
    expect(() => migriereV1({ schema: "Lagebild-Justiz-Meldung-v1" })).toThrow(/Nicht migrierbar/);
  });
});
