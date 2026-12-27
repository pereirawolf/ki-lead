// @vitest-environment jsdom
// Gemeindeverbände in der Gebietssuche (KL-2026-W49-02, Freigabe des Herausgebers vom 07.12.2026; erweitert die
// Entscheidung vom 21.11.2026): Verbände sind in Listen von Gebieten suchbar und werden bei der Auswahl in ihre Gemeinden
// aufgelöst (ohne doppelte), der Name des Verbands geht in die Beschreibung des Raums; ein 9-stelliger Verbandsschlüssel
// ergibt einen Hinweis. Soll: GV-ISys 30.09.2026, Verwaltungsgemeinschaft Heldburger Unterland (160695004) mit sechs
// Gemeinden im Landkreis Hildburghausen.
import { readFileSync } from "node:fs";
import React, { act } from "react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { mitWert, type Segment } from "../../src/kern/pfad";
import {
  beschreibungMitVerband,
  schluesselFormHinweis,
  sucheVerbaende,
  verbaendeAus,
  verbandAufloesen,
  verzeichnisAus,
  VERBAENDE_FORMAT,
  type GebietDatei,
  type VerbandDatei,
} from "../../src/kern/gebiete";
import { gebietsschluesselHinweise } from "../../src/kern/kennsaetze";
import { verzeichnisAusZeilen } from "../../scripts/gebietsverzeichnis.mjs";
import { Feld } from "../../src/ui/Feld";
import { allesAufklappen, aushaengen, bisWahr, einhaengen, eingeben, reactUmgebung } from "../support/dom";
import { repoPfad } from "../support/dateien";
import { v2Profil } from "../support/v2profil";

const lies = (datei: string) => JSON.parse(readFileSync(repoPfad("formate/fremd/gv-isys", datei), "utf-8"));
const VERBAENDE: VerbandDatei = lies("gebiete-verbaende.json");
const GEMEINDEN: GebietDatei = lies("gebiete-gemeinden.json");
const KERN: GebietDatei = lies("gebiete-kern.json");
const GV = verzeichnisAus(KERN, GEMEINDEN);
const VV = verbaendeAus(VERBAENDE);
const HELDBURG = ["16069041", "16069046", "16069049", "16069052", "16069056", "16069063"];

beforeAll(reactUmgebung);
afterEach(aushaengen);

describe("Gemeindeverbände: Daten und Auflösung (KL-2026-W49-02)", () => {
  it("KL-2026-W49-02: Verbandsdatei aus derselben Ausgabe, jedes Mitglied steht im Verzeichnis und im Kreis des Verbands", () => {
    expect(VERBAENDE.format).toBe(VERBAENDE_FORMAT);
    expect(VERBAENDE.stand).toBe(GEMEINDEN.stand);
    expect(VERBAENDE.quelle).toBe(GEMEINDEN.quelle);
    const schluessel = VERBAENDE.eintraege.map((e) => e[0]);
    expect(new Set(schluessel).size).toBe(schluessel.length);
    expect([...schluessel].sort()).toEqual(schluessel);
    for (const [s, name, art, gemeinden] of VERBAENDE.eintraege) {
      expect(s, name).toMatch(/^\d{9}$/);
      expect(art, name).toMatch(/^(Amt|Samtgemeinde|Verbandsgemeinde|Verwaltungsgemeinschaft|Kirchspielslandgemeinde|Verwaltungsverband|Erfüllende Gemeinde)$/);
      expect(gemeinden.length, name).toBeGreaterThan(0);
      for (const g of gemeinden) {
        expect(GV.nach.get(g)?.ebene, `${name}: ${g}`).toBe("Gemeinde");
        expect(g.startsWith(s.slice(0, 5)), `${name}: ${g}`).toBe(true);
      }
    }
    expect(VV.nach.get("160695004")).toEqual({
      schluessel: "160695004",
      name: "Verwaltungsgemeinschaft Heldburger Unterland",
      art: "Verwaltungsgemeinschaft",
      gemeinden: HELDBURG,
    });
  });

  it("KL-2026-W49-02: Skript liest Satzart 50 mit Mitgliedern aus Satzart 60, ohne verbandsfreie Gemeinden", () => {
    const zeilen = [
      ["Alle politisch selbständigen Gemeinden mit ausgewählten Merkmalen am 30.09.2026 (3. Quartal)"],
      ["10", "", "16", "", "", "", "", "Thüringen"],
      ["40", "44", "16", "0", "69", "", "", "Hildburghausen"],
      ["50", "54", "16", "0", "69", "5004", "", "Heldburger Unterland"],
      ["50", "50", "16", "0", "69", "0001", "", "Hildburghausen, Stadt"],
      ["60", "63", "16", "0", "69", "5004", "063", "Heldburg, Stadt"],
      ["60", "64", "16", "0", "69", "5004", "041", "Schlechtsart"],
      ["60", "61", "16", "0", "69", "0001", "023", "Hildburghausen, Stadt"],
    ];
    const { verbaende, gemeinden } = verzeichnisAusZeilen(zeilen);
    expect(verbaende.format).toBe(VERBAENDE_FORMAT);
    expect(verbaende.stand).toBe("2026-09-30");
    expect(verbaende.eintraege).toEqual([["160695004", "Verwaltungsgemeinschaft Heldburger Unterland", "Verwaltungsgemeinschaft", ["16069041", "16069063"]]]);
    expect(gemeinden.eintraege.map((e: string[]) => e[0])).toEqual(["16069063", "16069041", "16069023"]);
  });

  it("KL-2026-W49-02: Auflösung ersetzt den Eintrag durch die Gemeinden ohne doppelte; Beschreibung nennt den Verband", () => {
    const v = VV.nach.get("160695004")!;
    const liste = [{ name: "Landkreis Sonneberg", schluessel: "16072" }, { name: "Heldb" }, { name: "Heldburg, Stadt", schluessel: "16069063" }];
    const erg = verbandAufloesen(liste, 1, v, GV);
    expect(erg.neu).toBe(5);
    expect(erg.schon).toBe(1);
    expect(erg.liste.map((g) => g.schluessel)).toEqual(["16072", "16069041", "16069046", "16069049", "16069052", "16069056", "16069063"]);
    expect(erg.liste[1]).toEqual({ name: "Schlechtsart", schluessel: "16069041" });
    expect(beschreibungMitVerband("", v)).toBe("Verwaltungsgemeinschaft Heldburger Unterland");
    expect(beschreibungMitVerband("Werratal", v)).toBe("Werratal; Verwaltungsgemeinschaft Heldburger Unterland");
    expect(beschreibungMitVerband("Werratal; Verwaltungsgemeinschaft Heldburger Unterland", v)).toBe("Werratal; Verwaltungsgemeinschaft Heldburger Unterland");
  });

  it("KL-2026-W49-02: Suche nach Verbänden ab drei Zeichen, nicht für Schlüssel; Hinweis bei 9-stelligem Schlüssel", () => {
    expect(sucheVerbaende(VV, "Heldburger").map((v) => v.schluessel)).toEqual(["160695004"]);
    expect(sucheVerbaende(VV, "He")).toEqual([]);
    expect(sucheVerbaende(VV, "160695004")).toEqual([]);
    expect(schluesselFormHinweis("160695004")).toMatch(/neun Stellen/);
    for (const s of ["16", "16069", "16069063", "DE-TH", "160690063063", ""]) expect(schluesselFormHinweis(s), s).toBeNull();
    const m = {
      schema: "LEAD-Meldung-v2",
      absender: { gebiet: { name: "Thüringen", schluessel: "16" } },
      sachverhalte: [{ raum: { gebiete: [{ name: "VG Heldburger Unterland", schluessel: "160695004" }] } }],
    };
    expect(gebietsschluesselHinweise(m)).toEqual([expect.objectContaining({ stufe: "hinweis", pfad: "sachverhalte[0].raum.gebiete[0].schluessel" })]);
    expect(gebietsschluesselHinweise({ ...m, schema: "LEAD-Meldung-v1" })).toEqual([]);
  });
});

describe("Gemeindeverbände in der Maske (KL-2026-W49-02)", () => {
  const BEISPIEL = () => {
    const m = JSON.parse(readFileSync(repoPfad("formate/lead-meldung-v2/beispiele/LEAD-Meldung-v2_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json"), "utf-8"));
    return { ...m, sachverhalte: [{ ...m.sachverhalte[1], raum: { beschreibung: "Werratal", gebiete: [{ name: "" }] } }] };
  };

  async function maske(wert: any) {
    const p = await v2Profil("land", { mitDarstellung: true });
    const aufrufe: [Segment[], unknown][] = [];
    let stand = wert;
    function Huelle() {
      const [w, setW] = React.useState(wert);
      const setze = (segs: Segment[], v: unknown) => {
        aufrufe.push([segs, v]);
        stand = mitWert(stand, segs, v);
        setW(stand);
      };
      return React.createElement(Feld, { profil: p, knoten: p.schema, segs: [], wert: w, setze });
    }
    await einhaengen(React.createElement(Huelle));
    await allesAufklappen();
    return { aufrufe, stand: () => stand };
  }

  it("KL-2026-W49-02: Raum eines Sachverhalts – Verband als Vorschlag, Wahl setzt die Gemeinden und die Beschreibung", async () => {
    const { stand } = await maske(BEISPIEL());
    const sel = '[data-feld="sachverhalte/0/raum/gebiete/0/name"]';
    const feld = document.querySelector<HTMLInputElement>(`${sel} input[role="combobox"]`)!;
    await eingeben(feld, "Heldburger Unterland");
    await bisWahr(() =>
      [...document.querySelectorAll(`${sel} [role="option"]`)].some((o) => o.textContent?.startsWith("Verwaltungsgemeinschaft Heldburger Unterland")),
    );
    const option = [...document.querySelectorAll<HTMLElement>(`${sel} [role="option"]`)].find((o) =>
      o.textContent?.startsWith("Verwaltungsgemeinschaft Heldburger Unterland"),
    )!;
    expect(option.textContent).toBe("Verwaltungsgemeinschaft Heldburger UnterlandVerwaltungsgemeinschaft · 6 Gemeinden · Landkreis Hildburghausen, Thüringen");
    // Die Liste wählt bei mousedown (vor dem Blur der Eingabe)
    await act(async () => void option.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true })));
    const raum = stand().sachverhalte[0].raum;
    expect(raum.gebiete.map((g: any) => g.schluessel)).toEqual(HELDBURG);
    expect(raum.beschreibung).toBe("Werratal; Verwaltungsgemeinschaft Heldburger Unterland");
  });
});
