// @vitest-environment jsdom
// Bedingung „nur_wenn“ in der Darstellungsdatei (seit App 0.9.13, Profilformat 1.40). Soll aus Befund KL-2026-W46-02
// (ki-lead-befund_kritis_2026-W46.json, wieder vorgelegt im Sammellauf offener Befunde KW 48/2026, Freigabe des
// Herausgebers vom 01.12.2026, Vorentscheidungen vom 15.11.2026): Die Maske bietet an, was das Schema für die Rolle der
// meldenden Stelle zulässt; leere Felder entfallen, belegte bleiben mit Hinweis, die App löscht nichts.
import React, { act } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { unterSchema } from "../../src/kern/schema";
import type { Segment } from "../../src/kern/pfad";
import type { Befund, Profil } from "../../src/kern/typen";
import { nurWennErfuellt } from "../../src/kern/ui";
import { pruefeUiGegenSchema, pruefeUiStruktur } from "../../src/profil/laden";
import { Feld } from "../../src/ui/Feld";
import { MeldungWurzelKontext } from "../../src/ui/meldungWurzel";
import { aushaengen, einhaengen, reactUmgebung } from "../support/dom";
import { profil as ladeProfil, profilPflicht } from "../support/dateien";
import { ilkaMeldungV2 } from "../support/fixtures";
import { speicherLeeren, type SpeicherZustand } from "../support/speicher";
import { STANDARD } from "../../src/pipeline/einstellungen";

const db = vi.hoisted(() => ({ werte: new Map<string, any>() }) as SpeicherZustand);
vi.mock("idb-keyval", async () => (await import("../support/speicher")).idbAttrappe(db));

import { MeldungAnsicht } from "../../src/ui/Meldung";

beforeAll(reactUmgebung);
afterEach(async () => {
  await aushaengen();
  speicherLeeren(db);
});

const MODUL = "sachverhalte[].module.lead-bevoelkerungsschutz";
const NUR_BETREIBER = { feld: "absender.ebene", gleich: ["Betreiber"] };

async function profilMit(felder: Record<string, object>): Promise<Profil> {
  const p = structuredClone(await profilPflicht("lead-beispiel"));
  for (const [pfad, nurWenn] of Object.entries(felder)) p.ui.felder[pfad] = { ...(p.ui.felder[pfad] ?? {}), nur_wenn: nurWenn as any };
  return p;
}

function meldung(ebene: string | undefined, modul: unknown) {
  const m = ilkaMeldungV2("Bund");
  if (ebene === undefined) delete m.absender.ebene;
  else m.absender.ebene = ebene;
  m.sachverhalte = [{ ...m.sachverhalte[0], module: { "lead-bevoelkerungsschutz": modul } }];
  return m;
}

/** Ein Sachverhalt in der Maske, mit der ganzen Meldung im Kontext wie im Schritt */
async function sachverhalt(p: Profil, m: any) {
  const aufrufe: [Segment[], unknown][] = [];
  const segs: Segment[] = ["sachverhalte", 0];
  const feld = React.createElement(Feld, {
    profil: p,
    knoten: unterSchema(p.schema, segs),
    segs,
    wert: m.sachverhalte[0],
    setze: (s: Segment[], v: unknown) => aufrufe.push([s, v]),
  });
  await einhaengen(React.createElement(MeldungWurzelKontext.Provider, { value: m }, feld));
  const lagenradar = [...document.querySelectorAll<HTMLButtonElement>(".block-zeile")].find((b) => /Lagenradar/.test(b.textContent || ""));
  if (lagenradar) await act(async () => lagenradar.click());
  return aufrufe;
}
const modulFelder = () => document.querySelectorAll('[data-feld^="sachverhalte/0/module/lead-bevoelkerungsschutz/"]').length;
const hinweis = () => [...document.querySelectorAll(".nicht-vorgesehen > .hinweis")].map((h) => h.textContent);

describe("KL-2026-W46-02: Bedingung „nur_wenn“", () => {
  it("Bedingung: „gleich“ verlangt einen gesetzten passenden Wert, „nicht_gleich“ gilt auch ohne Wert", () => {
    const m = (ebene?: string) => ({ absender: { ebene } });
    expect(nurWennErfuellt(NUR_BETREIBER, m("Betreiber"))).toBe(true);
    expect(nurWennErfuellt(NUR_BETREIBER, m("Kreis"))).toBe(false);
    expect(nurWennErfuellt(NUR_BETREIBER, m())).toBe(false);
    const ohneBetreiber = { feld: "absender.ebene", nicht_gleich: ["Betreiber"] };
    expect(nurWennErfuellt(ohneBetreiber, m("Kreis"))).toBe(true);
    expect(nurWennErfuellt(ohneBetreiber, m("Betreiber"))).toBe(false);
    expect(nurWennErfuellt(ohneBetreiber, m())).toBe(true);
  });

  it("Maske: leeres Modul mit nicht erfüllter Bedingung entfällt, bei „Betreiber“ erscheint es", async () => {
    const p = await profilMit({ [MODUL]: NUR_BETREIBER });
    const aufrufe = await sachverhalt(p, meldung("Kreis", {}));
    expect(modulFelder()).toBe(0);
    expect(aufrufe).toEqual([]);
    await aushaengen();
    await sachverhalt(p, meldung("Betreiber", {}));
    expect(modulFelder()).toBeGreaterThan(0);
    expect(hinweis()).toEqual([]);
  });

  it("Maske: belegtes Modul bleibt bei nicht erfüllter Bedingung mit Hinweis sichtbar, nichts wird gelöscht", async () => {
    const p = await profilMit({ [MODUL]: NUR_BETREIBER });
    const m = meldung("Kreis", ilkaMeldungV2("Bund").sachverhalte[0].module["lead-bevoelkerungsschutz"]);
    const aufrufe = await sachverhalt(p, m);
    expect(modulFelder()).toBeGreaterThan(0);
    expect(hinweis()).toHaveLength(1);
    expect(hinweis()[0]).toMatch(/^Für diese Meldung nicht vorgesehen \(Bedingung: .+ ist „Betreiber“\)\.$/);
    expect(aufrufe).toEqual([]);
  });

  it("Schritt, dessen Felder alle ausgeblendet sind, entfällt", async () => {
    const p = await profilMit({ uebergreifende_lage: NUR_BETREIBER });
    const titel = p.ui.schritte.find((s) => s.felder.includes("uebergreifende_lage"))!.titel;
    const zeige = async (m: any) =>
      einhaengen(
        React.createElement(MeldungAnsicht, {
          profil: p,
          meldung: m,
          setMeldung: () => {},
          neu: () => {},
          ki: { schluessel: { anthropic: "", openai: "", mistral: "", stelle: "" }, einstellungen: STANDARD },
        }),
      );
    const schritte = () => [...document.querySelectorAll("nav.schritte button .schritt-titel")].map((s) => s.textContent);
    const ohneLage = (ebene: string) => {
      const m = meldung(ebene, {});
      delete m.uebergreifende_lage;
      return m;
    };
    await zeige(ohneLage("Kreis"));
    expect(schritte()).not.toContain(titel);
    expect(schritte()).toHaveLength(p.ui.schritte.length);
    await aushaengen();
    await zeige(ohneLage("Betreiber"));
    expect(schritte()).toContain(titel);
  });

  it("Laden: falsche Form ist ein Fehler, unbekanntes oder zusammengesetztes Bedingungsfeld eine Warnung; Profile ohne nur_wenn unverändert", async () => {
    const p = await profilPflicht("lead-beispiel");
    const fehler: Befund[] = [];
    pruefeUiStruktur(
      {
        ...structuredClone(p.ui),
        felder: {
          a: { nur_wenn: { feld: "absender.ebene" } },
          b: { nur_wenn: { feld: "absender.ebene", gleich: ["Betreiber"], nicht_gleich: ["Kreis"] } },
          c: { nur_wenn: { feld: "sachverhalte[].kennung", gleich: ["x"] } },
          d: { nur_wenn: { feld: "absender.ebene", gleich: [] } },
          e: { nur_wenn: "Betreiber" },
          ok: { nur_wenn: NUR_BETREIBER },
        },
      },
      fehler,
    );
    const zu = (f: string) =>
      `Darstellungsdatei: Feld „${f}“: „nur_wenn“ braucht „feld“ (Pfad auf Meldungsebene ohne Listen) und genau eine der Angaben „gleich“ oder „nicht_gleich“ (Liste von Werten).`;
    expect(fehler.map((x) => x.text).filter((t) => t.includes("nur_wenn"))).toEqual(["a", "b", "c", "d", "e"].map(zu));

    const ui = structuredClone(p.ui);
    ui.felder[MODUL] = { nur_wenn: { feld: "absender.rolle", gleich: ["Betreiber"] } };
    ui.felder.uebergreifende_lage = { nur_wenn: { feld: "absender", gleich: ["Betreiber"] } };
    ui.felder.quellen = { nur_wenn: NUR_BETREIBER };
    const b: Befund[] = [];
    pruefeUiGegenSchema(ui, p.schema, b);
    expect(b.filter((x) => x.text.includes("nur_wenn")).map((x) => [x.stufe, x.text])).toEqual([
      ["warnung", `Darstellungsdatei: Feld „${MODUL}“: Bedingung „nur_wenn“ nennt das unbekannte Feld „absender.rolle“.`],
      ["warnung", "Darstellungsdatei: Feld „uebergreifende_lage“: Bedingung „nur_wenn“ nennt „absender“, kein einzelner Wert."],
    ]);

    for (const name of ["lead-beispiel", "lead-thueringen", "muster"]) {
      const { befunde } = await ladeProfil(name);
      expect(
        befunde.filter((x) => x.text.includes("nur_wenn")),
        name,
      ).toEqual([]);
    }
  });
});
