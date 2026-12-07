// @vitest-environment jsdom
// `erstmals_gemeldet` bei Handerfassung (OB-2026-W49-03, Freigabe des Herausgebers vom 07.12.2026, Variante B): Die
// Ausgabe aus der Maske setzt bei Zeitstrahlzeilen ohne Angabe den Meldezeitpunkt t0 der eigenen Meldung, wie die
// KI-Erfassung bei neuen Zeilen (Kodierleitfaden Abschnitt 8.3 Nr. 2). Vorhandene Angaben bleiben; ohne t0 bleibt das
// Feld leer, ein scheinbar präziser Zeitstempel wird nicht erfunden.
import React from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { erstmalsGemeldetErgaenzen } from "../../src/kern/zeitstrahl";
import { pruefeReferenzen } from "../../src/kern/meldung-v2.js";
import { Pruefen } from "../../src/ui/Pruefen";
import { aushaengen, einhaengen, klick, reactUmgebung } from "../support/dom";
import { profilPflicht } from "../support/dateien";

const downloads = vi.hoisted(() => [] as { inhalt: string; name: string }[]);
vi.mock("../../src/speicher/speicher", async (original) => ({
  ...(await original<typeof import("../../src/speicher/speicher")>()),
  dateiAnbieten: (inhalt: string, name: string) => void downloads.push({ inhalt, name }),
}));

const T0 = "2026-10-14T10:30+02:00";
const VORMELDUNG = "2026-10-14T08:00+02:00";

/** Kleine v2-Meldung mit drei Zeilen: neu, aus einer Vormeldung, mit Ereigniszeit nach t0 */
function meldung(t0: string | null = T0): any {
  return {
    schema: "LEAD-Meldung-v2",
    fassung: "2.0",
    status: "entwurf",
    meldezeitpunkt: t0,
    zeitzone: "Europe/Berlin",
    sachverhalte: [
      {
        kennung: "DE-TH-20261014-K7QM2X",
        zeitstrahl: [
          { id: "Z1", zeit: "2026-10-14T06:00+02:00", typ: "Warnung", text: "Unwetterwarnung.", quellen: ["Q1"], erstmals_gemeldet: VORMELDUNG },
          { id: "Z2", zeit: "2026-10-14T09:15+02:00", typ: "Ereignis", text: "Straße gesperrt.", quellen: ["Q1"] },
          { id: "Z3", zeit: "2026-10-14T11:00+02:00", typ: "Ereignis", text: "Nach t0.", quellen: ["Q1"], erstmals_gemeldet: null },
        ],
      },
    ],
  };
}

let p: any;
beforeAll(async () => {
  reactUmgebung();
  p = await profilPflicht("lead-beispiel");
});
beforeEach(() => void (downloads.length = 0));
afterEach(aushaengen);

describe("erstmals_gemeldet bei Handerfassung (OB-2026-W49-03)", () => {
  it("OB-2026-W49-03: Zeilen ohne Angabe erhalten t0, vorhandene Angaben bleiben, nach t0 keine Angabe", () => {
    const vorher = meldung();
    const erg = erstmalsGemeldetErgaenzen(vorher, p.ui);
    const zs = erg.sachverhalte[0].zeitstrahl;
    expect(zs.map((z: any) => z.erstmals_gemeldet)).toEqual([VORMELDUNG, T0, null]);
    // Kopie: die Meldung der Maske bleibt unverändert
    expect(vorher.sachverhalte[0].zeitstrahl[1].erstmals_gemeldet).toBeUndefined();
    // Die Referenzprüfung meldet für erstmals_gemeldet nichts Neues
    const zuErstmals = (m: any) => pruefeReferenzen(m).filter((b: any) => String(b.pfad ?? "").includes("erstmals_gemeldet"));
    expect(zuErstmals(erg)).toEqual([]);
    // Gegenprobe des Filters: eine Angabe nach t0 meldet die Prüfung
    const falsch = structuredClone(erg);
    falsch.sachverhalte[0].zeitstrahl[1].erstmals_gemeldet = "2026-10-14T12:00+02:00";
    expect(zuErstmals(falsch).length).toBeGreaterThan(0);
  });

  it("OB-2026-W49-03: ohne t0 und bei anderen Formaten bleibt die Meldung unverändert", () => {
    const ohneT0 = meldung(null);
    expect(erstmalsGemeldetErgaenzen(ohneT0, p.ui)).toBe(ohneT0);
    const v1 = { ...meldung(), schema: "LEAD-Meldung-v1" };
    expect(erstmalsGemeldetErgaenzen(v1, p.ui)).toBe(v1);
  });

  it("OB-2026-W49-03: die JSON-Ausgabe aus dem Prüfschritt trägt erstmals_gemeldet", async () => {
    await einhaengen(React.createElement(Pruefen, { profil: p, meldung: meldung(), teil: "ausgabe" }));
    await klick("Entwurf als JSON speichern");
    expect(downloads).toHaveLength(1);
    const daten = JSON.parse(downloads[0]!.inhalt);
    expect(daten.sachverhalte[0].zeitstrahl.map((z: any) => z.erstmals_gemeldet)).toEqual([VORMELDUNG, T0, null]);
  });
});
