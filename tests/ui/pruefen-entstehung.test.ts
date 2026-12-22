// @vitest-environment jsdom
// Kasten „Entstehung“ im Schritt „Prüfen und Exportieren“ (seit 0.9.15): LEAD-Meldung-v2 führt das Werkzeug als Objekt
// und Modelle, SOP und Kodierleitfaden an anderer Stelle als v1. Bis 0.9.14 brach die Ansicht nach jeder KI-Erfassung
// ab, weil das Objekt als Text ausgegeben wurde; die Beispielmeldungen führen kein Werkzeug und fielen nicht auf.
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import React from "react";
import { profilPflicht, V1_PROFIL } from "../support/dateien";
import { ilkaMeldung, ilkaMeldungV2 } from "../support/fixtures";
import { aushaengen, einhaengen, reactUmgebung } from "../support/dom";
import { speicherLeeren, type SpeicherZustand } from "../support/speicher";

const db = vi.hoisted(() => ({ werte: new Map<string, any>() }) as SpeicherZustand);
vi.mock("idb-keyval", async () => (await import("../support/speicher")).idbAttrappe(db));

import { Pruefen } from "../../src/ui/Pruefen";

beforeAll(reactUmgebung);
afterEach(async () => {
  await aushaengen();
  speicherLeeren(db);
});

/** Zeilen des Kastens „Entstehung“ */
async function entstehung(profilName: string, meldung: any): Promise<string[]> {
  await einhaengen(React.createElement(Pruefen, { profil: await profilPflicht(profilName), meldung, teil: "pruefung" }));
  const kasten = [...document.querySelectorAll(".kasten")].find((k) => k.querySelector("h3")?.textContent === "Entstehung");
  return [...(kasten?.querySelectorAll("p:not(.hinweis)") || [])].map((p) => p.textContent || "");
}

/** Entstehung, wie die App sie nach einer KI-Erfassung setzt (nachbearbeitenV2) */
const KI_ENTSTEHUNG = {
  verfahren: "KI-Entwurf",
  erstellt: "2026-10-14T10:40+02:00",
  werkzeug: { name: "KI-LEAD", version: "0.9.14" },
  profil: { id: "lead-beispiel", version: "2.12.0" },
  regelwerk: {
    sop: [
      { kennung: "B01", fassung: "2.2.1", bezeichnung: "Unwetter / Sturm" },
      { kennung: "B08", fassung: "2.3.0", bezeichnung: "Stromausfall" },
    ],
    kodierleitfaden: "Kodierleitfaden LEAD 2.5.0",
    arbeitsanweisung: "Arbeitsanweisung Erfassung 2.0",
  },
  modelle: [
    { stufe: "S1", anbieter: "anthropic", modell: "modell-a" },
    { stufe: "S2", anbieter: "anthropic", modell: "modell-b" },
  ],
  lauf_id: "lauf-1",
};

describe("Prüfschritt: Entstehung", () => {
  it("LEAD-Meldung-v2 nach KI-Erfassung: Werkzeug als Objekt wird als Text dargestellt, Angaben vollständig", async () => {
    expect(await entstehung("lead-beispiel", { ...ilkaMeldungV2("Bund"), entstehung: KI_ENTSTEHUNG })).toEqual([
      "Verfahren: KI-Entwurf",
      "Werkzeug: KI-LEAD 0.9.14",
      "Modell: S1 anthropic modell-a; S2 anthropic modell-b",
      "Erstellt: 14.10.2026, 10:40",
      "Beigefügte SOP und Bausteine (KI-Kontext, Teil A gilt immer): B01 Unwetter / Sturm 2.2.1; B08 Stromausfall 2.3.0",
      "Kodierleitfaden: Kodierleitfaden LEAD 2.5.0",
    ]);
  });

  it("LEAD-Meldung-v2 ohne SOP: „keine“ bei leerer Liste, „nicht dokumentiert“ ohne Angabe, bei manueller Meldung keine Zeile", async () => {
    const mit = async (e: any) => (await entstehung("lead-beispiel", { ...ilkaMeldungV2("Bund"), entstehung: e })).filter((z) => /SOP/.test(z));
    expect(await mit({ ...KI_ENTSTEHUNG, regelwerk: { sop: [] } })).toEqual(["Beigefügte SOP und Bausteine (KI-Kontext, Teil A gilt immer): keine"]);
    await aushaengen();
    expect(await mit({ verfahren: "KI-Entwurf" })).toEqual(["Beigefügte SOP und Bausteine: nicht dokumentiert"]);
    await aushaengen();
    expect(await mit({ verfahren: "manuell" })).toEqual([]);
  });

  it("v1-Profil: Angaben als Text bleiben unverändert", async () => {
    const e = {
      verfahren: "KI-Entwurf",
      werkzeug: "KI-LEAD 0.8.0",
      modell: "modell-a",
      erstellt: "14.10.2026, 10:40",
      sop: ["SOP-LEAD B01 Unwetter / Sturm v2.0"],
      kodierleitfaden: "Kodierleitfaden 1.2",
    };
    expect(await entstehung(V1_PROFIL, { ...ilkaMeldung("HE"), _entstehung: e })).toEqual([
      "Verfahren: KI-Entwurf",
      "Werkzeug: KI-LEAD 0.8.0",
      "Modell: modell-a",
      "Erstellt: 14.10.2026, 10:40",
      "Beigefügte SOP und Bausteine (KI-Kontext, Teil A gilt immer): SOP-LEAD B01 Unwetter / Sturm v2.0",
      "Kodierleitfaden: Kodierleitfaden 1.2",
    ]);
  });
});
