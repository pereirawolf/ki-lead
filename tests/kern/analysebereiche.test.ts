// Die vier Analysebereiche in allen Ausgaben (seit 0.9.25, Rückmeldung des Herausgebers vom 28.12.2026). Seit der Umstellung
// auf LEAD-Meldung-v2 (0.9.0) fehlten Maßnahmen und Empfehlungen in Management Summary und Reiter „Sachverhalte“.
// Unabhängiges Soll: Bezeichnungen und Reihenfolge der Meldevorlage (docs/GRUNDLAGEN.md, Arbeitsanweisung Kurzfassung,
// „Je Analysefeld“) und Werte aus der festen Beispielmeldung der Koordinierungsstelle; kein Zufall.
import { describe, expect, it } from "vitest";
import { analysebereiche, analysebereichText, HANDLUNGSBEDARF } from "../../src/kern/analysebereiche";
import { managementSummary } from "../../src/kern/ausgabe";
import { alleSachverhalte, einlesen } from "../../src/lagebild/lagebild";
import { kopiervorlageHtml, kopiervorlageText } from "../../src/lagebild/ausgabe";
import { abschnitte, kurzfassungSchema, kurzfassungText } from "../../src/pipeline/kurzfassung";
import { profilPflicht, V1_PROFIL } from "../support/dateien";
import { ilkaMeldungV2 } from "../support/fixtures";

const VIER = ["Lage & Ereignis", "Risiken & Auswirkungen", "Maßnahmen & Handlungsempfehlungen", "Abhängigkeiten & Interdependenzen"];
/** Reihenfolge der vier Überschriften in einem Text */
const folge = (text: string) => VIER.map((v) => text.indexOf(v));
const aufsteigend = (z: number[]) => z.every((x, i) => x >= 0 && (i === 0 || x > z[i - 1]!));

describe("Vier Analysebereiche", () => {
  it.each(["lead-beispiel", "lead-thueringen", "muster", V1_PROFIL])("%s: Management Summary mit vier Abschnitten in fester Reihenfolge", async (ordner) => {
    const p = await profilPflicht(ordner);
    expect(abschnitte(p).map((a) => a.label)).toEqual(VIER);
    expect((kurzfassungSchema(p) as any).properties.abschnitte.required).toHaveLength(4);
  });

  it("Management Summary gibt den Abschnitt der KI zu den Maßnahmen aus", async () => {
    const p = await profilPflicht("lead-beispiel");
    const k = { kernaussage: "K.", kurztitel: [], abschnitte: { [HANDLUNGSBEDARF]: "Nachbetankung bis 15.10. sichern." } };
    expect(kurzfassungText(ilkaMeldungV2("Bund"), p, k)).toContain("Maßnahmen & Handlungsempfehlungen: Nachbetankung bis 15.10. sichern.");
  });

  it("Auszug ohne KI: vier Bereiche, Bewertungstext und jede Frist, ohne Quellenverweise", async () => {
    const p = await profilPflicht("lead-beispiel");
    const m = ilkaMeldungV2("Bund");
    const h = m.sachverhalte[0].handlungsbedarf;
    h.fristen = [
      { id: "F1", bis: "2026-10-15", aufgabe: "erste Aufgabe", adressat: "Land A", grundlage: "G" },
      { id: "F2", bis: "2026-10-16", aufgabe: "zweite Aufgabe", adressat: "Land B", grundlage: "G" },
    ];
    const text = managementSummary(m, p);
    expect(aufsteigend(folge(text))).toBe(true);
    expect(text).toContain(h.empfehlungen[0].auftrag.slice(0, 40));
    expect(text).toContain("Kernaussage: ");
    expect(text).toContain("erste Aufgabe");
    expect(text).toContain("zweite Aufgabe");
    expect(text).not.toMatch(/\[Q\d|\[object/);
  });

  it("Kopiervorlage: vier Bereiche in derselben Reihenfolge, der Handlungsbedarf genau einmal", async () => {
    const p = await profilPflicht("lead-beispiel");
    const { eintraege } = einlesen([{ name: "b.json", text: JSON.stringify(ilkaMeldungV2("Bund")), importiertAm: "2026-10-14T15:00:00Z" }], p);
    const s = alleSachverhalte(eintraege, p)[0]!;
    const text = kopiervorlageText(s, p);
    expect(aufsteigend(folge(text))).toBe(true);
    expect(text.split("Maßnahmen & Handlungsempfehlungen")).toHaveLength(2);
    expect(kopiervorlageHtml(s, p).split("Maßnahmen &amp; Handlungsempfehlungen")).toHaveLength(2);
  });

  it("älteres v2-Paket ohne „handlungsbedarf“ in der Rolle: der Bereich steht am Ende, statt zu fehlen", async () => {
    const p = await profilPflicht("lead-beispiel");
    const alt = p.ui.rollen.sv_analysefelder!.filter((f) => f !== HANDLUNGSBEDARF);
    const q = { ...p, ui: { ...p.ui, rollen: { ...p.ui.rollen, sv_analysefelder: alt } } };
    expect(analysebereiche(q)).toEqual([...alt, HANDLUNGSBEDARF]);
  });

  it("Profile ohne diesen Block bleiben unverändert (Lagebild Justiz, v1)", async () => {
    for (const ordner of ["lead-justiz", V1_PROFIL]) {
      const p = await profilPflicht(ordner);
      expect(analysebereiche(p), ordner).toEqual(p.ui.rollen.sv_analysefelder);
    }
  });

  it("leerer Handlungsbedarf ergibt leeren Text", async () => {
    const p = await profilPflicht("lead-beispiel");
    expect(analysebereichText({ handlungsbedarf: { massnahmen: [], empfehlungen: [], fristen: [] } }, HANDLUNGSBEDARF, p.ui)).toBe("");
    expect(analysebereichText({}, HANDLUNGSBEDARF, p.ui)).toBe("");
  });
});
