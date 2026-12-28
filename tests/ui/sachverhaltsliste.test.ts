// @vitest-environment jsdom
// Reiter „Sachverhalte“ der Auswertung (seit 0.9.25, Rückmeldung des Herausgebers vom 28.12.2026): Bei LEAD-Meldung-v2 fehlten
// Bewertungstext und „Maßnahmen & Handlungsempfehlungen“. Soll: Bezeichnungen und Reihenfolge der Meldevorlage.
import React from "react";
import { afterEach, beforeAll, expect, it } from "vitest";
import { alleSachverhalte, einlesen } from "../../src/lagebild/lagebild";
import { KEIN_FILTER, Sachverhaltsliste } from "../../src/ui/lagebild/Sachverhaltsliste";
import { profilPflicht } from "../support/dateien";
import { aushaengen, einhaengen, reactUmgebung } from "../support/dom";
import { ilkaMeldungV2 } from "../support/fixtures";

beforeAll(reactUmgebung);
afterEach(aushaengen);

it("aufgeklappt stehen Bewertung und die vier Analysebereiche mit ihrem Inhalt", async () => {
  const p = await profilPflicht("lead-beispiel");
  const m = ilkaMeldungV2("Bund");
  const { eintraege } = einlesen([{ name: "b.json", text: JSON.stringify(m), importiertAm: "2026-10-14T15:00:00Z" }], p);
  await einhaengen(
    React.createElement(Sachverhaltsliste, {
      profil: p,
      sortiert: alleSachverhalte(eintraege, p),
      filter: KEIN_FILTER,
      setFilter: () => {},
      kennungsStelle: new Map(),
    }),
  );
  const paare = new Map([...document.querySelectorAll(".lb-sv-details dt")].map((dt) => [dt.textContent, dt.nextElementSibling?.textContent ?? ""]));
  const namen = [...paare.keys()];
  const ab = namen.indexOf("Bewertung");
  expect(namen.slice(ab, ab + 5)).toEqual([
    "Bewertung",
    "Lage & Ereignis",
    "Risiken & Auswirkungen",
    "Maßnahmen & Handlungsempfehlungen",
    "Abhängigkeiten & Interdependenzen",
  ]);
  const sv = m.sachverhalte[0];
  expect(paare.get("Bewertung")).toContain(sv.bewertung.kernaussage.slice(0, 60));
  expect(paare.get("Maßnahmen & Handlungsempfehlungen")).toContain(sv.handlungsbedarf.empfehlungen[0].adressat);
});
