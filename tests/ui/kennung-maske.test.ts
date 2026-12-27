// @vitest-environment jsdom
// Kennungen aus der Erfassungsmaske (OB-2026-W49-01, Freigabe des Herausgebers vom 07.12.2026, Variante B): Nach
// LEAD-Meldung-v2 vergibt die Maske wie die KI-Erfassung sechs Zufallszeichen (Kodierleitfaden Abschnitt 8, Form) und
// prüft gegen alle v2-Kennungen der Meldung; Profile nach anderen Formaten behalten vier Zeichen.
import { describe, expect, it } from "vitest";
import { kennungenDerMeldung, kennungenDerMeldungV2, KENNUNG_V2_RE, neueKennung, zufallslaengeFuer, ZUFALL_V2 } from "../../src/kern/kennung";
import { kennungFuerNeu } from "../../src/kern/neuerSachverhalt";
import { profilPflicht, V1_PROFIL } from "../support/dateien";

const zufallsteil = (k: string) => k.split("-").pop()!;

describe("Kennungen aus der Maske (OB-2026-W49-01)", () => {
  it("OB-2026-W49-01: Beispiel- und Landesprofil (LEAD-Meldung-v2) vergeben in der Maske sechs Zufallszeichen", async () => {
    for (const name of ["lead-beispiel", "lead-thueringen"]) {
      const p = await profilPflicht(name);
      expect(p.manifest.meldung.schema_id, name).toBe("LEAD-Meldung-v2");
      const ohneMeldung = kennungFuerNeu(p, undefined);
      const mitMeldung = kennungFuerNeu(p, { schema: "LEAD-Meldung-v2", absender: { gebiet: { name: "Thüringen" } }, sachverhalte: [] });
      for (const k of [ohneMeldung, mitMeldung]) {
        expect(k, name).toMatch(KENNUNG_V2_RE);
        expect(zufallsteil(k), name).toHaveLength(6);
      }
    }
  });

  it("OB-2026-W49-01: ein Profil nach einem anderen Format behält vier Zeichen", async () => {
    const p = await profilPflicht(V1_PROFIL);
    expect(zufallsteil(kennungFuerNeu(p, undefined))).toHaveLength(4);
    expect(zufallslaengeFuer("Lagebild-Justiz-Meldung-v1")).toBe(4);
    expect(zufallslaengeFuer(undefined)).toBe(4);
    expect(zufallslaengeFuer("LEAD-Meldung-v2")).toBe(ZUFALL_V2);
  });

  it("OB-2026-W49-01: Kollisionsmenge der Maske enthält vier- und sechsstellige Kennungen der Meldung", async () => {
    const p = await profilPflicht("lead-beispiel");
    const meldung = {
      schema: "LEAD-Meldung-v2",
      sachverhalte: [{ kennung: "DE-TH-20261207-ABCD" }, { kennung: "DE-TH-20261207-ABCDEF" }, { kennung: "NEU-1" }, { kennung: "" }],
    };
    expect(kennungenDerMeldungV2(meldung, p.ui)).toEqual(["DE-TH-20261207-ABCD", "DE-TH-20261207-ABCDEF"]);
    // Die bisherige Funktion kennt nur vier Zeichen und hätte die sechsstellige Kennung übersehen
    expect(kennungenDerMeldung(meldung, p.ui)).toEqual(["DE-TH-20261207-ABCD"]);
    // Fester Zufall, der zuerst die belegte Kennung träfe: die Vergabe weicht aus
    const folge = [..."ABCDEF", ..."ABCDEG"].map((z) => "0123456789ABCDEFGHJKMNPQRSTVWXYZ".indexOf(z) / 32);
    let i = 0;
    const zufall = () => folge[i++ % folge.length]!;
    const k = neueKennung(p.ui, "Thüringen", "2026-12-07", kennungenDerMeldungV2(meldung, p.ui), zufall, zufallslaengeFuer(p.manifest.meldung.schema_id));
    expect(k).toBe("DE-TH-20261207-ABCDEG");
  });
});
