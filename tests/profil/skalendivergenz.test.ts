// Skalendivergenz im Regelwerk (Beispielprofil 2.17.0, Entscheidungen des Herausgebers vom 28. und 29.12.2026). Soll: der
// freigegebene Wortlaut der vierten Prüffrage und die Zahl der Prüffragen; das Beispiel nennt nur Werte seines Lagenradars.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { gliedereBewertung } from "../../src/kern/kennsaetze";
import { bewertungTextV2 } from "../../src/kern/v2darstellung";
import { profilPflicht, repoPfad } from "../support/dateien";
import { ilkaMeldungV2 } from "../support/fixtures";

const lies = (pfad: string) => readFileSync(repoPfad(pfad), "utf-8");

describe("Skalendivergenz", () => {
  it("SOP-LEAD A.5: vier nummerierte Prüffragen, die vierte im freigegebenen Wortlaut; die Arbeitsanweisungen nennen dieselbe Zahl", () => {
    const a5 = lies("profile/lead-beispiel/sop/A_Gemeinsame-Regeln.md").split("### A.5 ")[1]!.split("### A.6 ")[0]!;
    expect([...a5.matchAll(/^(\d)\. \*\*(.+?):\*\*/gm)].map((m) => `${m[1]} ${m[2]}`)).toEqual([
      "1 Kernaussage",
      "2 Zeitfenster",
      "3 Wirkungskette",
      "4 Skalendivergenz",
    ]);
    expect(a5).toContain("Zusätzlich vier Prüffragen:");
    expect(a5).toContain("entwickeln sich unterschiedlich oder weisen fachlich bedeutsame Unterschiede auf?");
    expect(a5).toContain("Welche offenen Dimensionen begrenzen diese Aussage?");
    expect(a5).toContain("KRITIS-Bezüge und Interdependenzen geprüft, unabhängig von der Ereignisart");
    for (const p of ["lead-beispiel", "lead-thueringen"]) expect(lies(`profile/${p}/anweisung-erfassung.md`), p).toContain("mit den vier Prüffragen");
  });

  it("Beispiel Ilka: die erläuterte Skalendivergenz nennt die Stufen des Lagenradars und steht in Ausgaben als eigener Absatz", async () => {
    const p = await profilPflicht("lead-beispiel");
    const sv = ilkaMeldungV2("Bund").sachverhalte[0];
    const text: string = sv.bewertung.erlaeuterung;
    expect(text).toMatch(/^Skalendivergenz: /);
    const genannt = [...text.matchAll(/D(\d) [^=()]+ = (\d)/g)];
    expect(genannt).toHaveLength(3);
    for (const [, achse, stufe] of genannt) expect(sv.module["lead-bevoelkerungsschutz"].lagenradar[`d${achse}`].stufe, `D${achse}`).toBe(Number(stufe));
    expect(gliedereBewertung(bewertungTextV2(sv), p.ui)).toContain("\n\nSkalendivergenz: ");
  });
});
