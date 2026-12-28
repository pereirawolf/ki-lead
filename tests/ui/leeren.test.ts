// @vitest-environment jsdom
// Pflichtfelder betreten und Felder wieder leeren (seit 0.9.24, Rückmeldung des Herausgebers vom 28.12.2026: „Sobald man
// ein Feld aufgeklappt hat, wird es als Fehler markiert, und man kann es auch nicht leeren“). Grunddesign LD-E02.
import React, { act, useState } from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { mitAngabe } from "../../src/kern/angabe";
import { leererWert } from "../../src/kern/schema";
import type { Meldung, Profil } from "../../src/kern/typen";
import { MeldungAnsicht } from "../../src/ui/Meldung";
import { allesAufklappen, aushaengen, eingeben, einhaengen, klick, knopf, reactUmgebung } from "../support/dom";
import { profilPflicht } from "../support/dateien";
import { speicherLeeren, type SpeicherZustand } from "../support/speicher";

const db = vi.hoisted(() => ({ werte: new Map<string, any>() }) as SpeicherZustand);
vi.mock("idb-keyval", async () => (await import("../support/speicher")).idbAttrappe(db));

beforeAll(reactUmgebung);
let p: Profil;
let stand: any;
beforeEach(async () => {
  p = await profilPflicht("lead-beispiel");
});
afterEach(async () => {
  await aushaengen();
  speicherLeeren(db);
});

/** Neue Meldung mit vorbelegter Stelle und einem leeren Sachverhalt, Schritt 2 ganz aufgeklappt */
async function neueMaske() {
  const m = leererWert(p.schema, p.schema) as Meldung;
  m.status = "entwurf";
  m.absender = { ...m.absender, stelle: "Lagezentrum (fiktiv)" };
  m.sachverhalte = [leererWert(p.schema.properties.sachverhalte.items, p.schema)];
  const Huelle = () => {
    const [meldung, setMeldung] = useState<Meldung>(m);
    stand = meldung;
    return React.createElement(MeldungAnsicht, { profil: p, meldung, setMeldung, neu: () => {} });
  };
  await einhaengen(React.createElement(Huelle));
}
const zuSchritt = (name: RegExp) => klick([...document.querySelectorAll<HTMLButtonElement>("nav.schritte button")].find((b) => name.test(b.textContent || "")));
const feld = (k: string) => document.querySelector(`[data-feld="${k}"]`)!.querySelector("input, textarea, select") as HTMLInputElement;
const betreten = (k: string) => act(async () => feld(k).focus());
const verlassen = (k: string) => act(async () => feld(k).blur());
const markiert = () => [...document.querySelectorAll<HTMLElement>(".feld-fehler")].map((e) => e.closest<HTMLElement>("[data-feld]")?.dataset.feld);
/** Füllen, verlassen, zurückkehren, leeren, verlassen */
async function fuellenUndLeeren(k: string, wert: string) {
  await betreten(k);
  await eingeben(feld(k), wert);
  await verlassen(k);
  await betreten(k);
  await eingeben(feld(k), "");
  await verlassen(k);
}

const LAGE = "sachverhalte/0/analyse/lage_ereignis";

describe("LD-E02: Pflichtfelder ohne vorschnellen Befund", () => {
  it("Hineinklicken und Verlassen markiert nichts", async () => {
    await neueMaske();
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await allesAufklappen();
    for (const k of ["sachverhalte/0/bezeichnung", LAGE, "sachverhalte/0/bewertung/kernaussage"]) {
      await betreten(k);
      await verlassen(k);
    }
    expect(markiert()).toEqual([]);
    expect(document.body.textContent).not.toMatch(/Felder? mit Befund/);
  });

  it("ein anfangs leeres Pflichtfeld lässt sich ohne Befund wieder leeren; der Prüfschritt meldet es weiter", async () => {
    await neueMaske();
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await allesAufklappen();
    await fuellenUndLeeren(LAGE, "Dammbruch");
    expect(stand.sachverhalte[0].analyse.lage_ereignis).toBe("");
    expect(markiert()).toEqual([]);
    await zuSchritt(/Prüfen und Exportieren/);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await allesAufklappen();
    expect(markiert()).toContain(LAGE);
  });

  it("eine vorbelegte Pflichtangabe zu entfernen, zeigt den Befund nach dem Verlassen", async () => {
    await neueMaske();
    await klick(document.querySelector<HTMLButtonElement>('button[aria-label="Absender ändern"]')!);
    await betreten("absender/stelle");
    await eingeben(feld("absender/stelle"), "");
    expect(markiert()).toEqual([]);
    await verlassen("absender/stelle");
    expect(markiert()).toEqual(["absender/stelle"]);
  });
});

describe("Leeren stellt den Ausgangszustand her", () => {
  it.each([
    ["sachverhalte/0/bewertung/abschluss/offene_punkte", "Damm beobachten"],
    ["sachverhalte/0/bewertung/tendenz/bezug", "Land, 24 Stunden"],
    ["sachverhalte/0/module/lead-baustein/fassung", "1.0"],
  ])("%s: keine leere Gruppe, kein Befund", async (k, wert) => {
    await neueMaske();
    const vorher = structuredClone(stand);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await allesAufklappen();
    await fuellenUndLeeren(k, wert);
    expect(stand).toEqual(vorher);
    expect(markiert()).toEqual([]);
  });

  it("Zahl ohne leeren Wert im Schema: geleert steht keine 0 in der Meldung", async () => {
    await neueMaske();
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await allesAufklappen();
    await klick(knopf("Kennzahl hinzufügen"));
    await allesAufklappen();
    const von = "sachverhalte/0/kennzahlen/0/bandbreite/von";
    await fuellenUndLeeren(von, "5");
    expect(feld(von).value).toBe("");
    expect(stand.sachverhalte[0].kennzahlen[0]).not.toHaveProperty("bandbreite");
  });

  it("freiwillige Auswahl lässt sich zurücknehmen", async () => {
    await neueMaske();
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await allesAufklappen();
    await klick(knopf("Bezug hinzufügen"));
    await allesAufklappen();
    const art = "sachverhalte/0/bezug/0/art";
    await eingeben(feld(art), "0");
    expect(stand.sachverhalte[0].bezug[0].art).toBeTruthy();
    await eingeben(feld(art), "");
    expect(stand.sachverhalte[0].bezug[0]).not.toHaveProperty("art");
  });
});

describe("mitAngabe", () => {
  const schema = {
    type: "object",
    required: ["kopf"],
    properties: {
      kopf: { type: "object", properties: { a: { type: "string" } } },
      frei: { type: "object", properties: { a: { type: "string" }, b: { type: "string" } } },
      liste: { type: "array", items: { type: "object", properties: { a: { type: "string" } } } },
      fehlanzeige: { type: "object", properties: { umfang: { type: "string" } } },
    },
  };
  it("entfernt nur ganz leere, nicht verlangte Gruppen; Listeneinträge und Fehlanzeige bleiben", () => {
    expect(mitAngabe({ kopf: {}, frei: { a: "x" } }, ["frei", "a"], "", schema)).toEqual({ kopf: {} });
    expect(mitAngabe({ kopf: {}, frei: { a: "x", b: "y" } }, ["frei", "a"], "", schema)).toEqual({ kopf: {}, frei: { a: "", b: "y" } });
    expect(mitAngabe({ kopf: { a: "x" } }, ["kopf", "a"], "", schema)).toEqual({ kopf: { a: "" } });
    expect(mitAngabe({ kopf: {}, liste: [{ a: "x" }] }, ["liste", 0, "a"], "", schema)).toEqual({ kopf: {}, liste: [{ a: "" }] });
    expect(mitAngabe({ kopf: {}, fehlanzeige: { umfang: "x" } }, ["fehlanzeige", "umfang"], "", schema)).toEqual({ kopf: {}, fehlanzeige: { umfang: "" } });
  });
});
