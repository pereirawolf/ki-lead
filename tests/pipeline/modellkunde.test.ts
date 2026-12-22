// Angaben zu den Modellen in der Wahl je Lauf (seit 0.5.22): Anzeigenamen, Kostenklasse, Vermerke aus den Testläufen.
// Vorschläge zu „Modelle für diesen Lauf“ vom 25.10.2026, Punkte 1 und 4. Soll als feste Werte aus den Ergebnisberichten.
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MODELL_AUSWAHL, MODELL_GRUPPEN, STANDARD_PROFILE } from "../../src/pipeline/einstellungen";
import { ABKUENDIGUNGEN, abkuendigungKurz, abkuendigungSatz, kostenklasse, modellName, preisSatz, VERMERKE, vermerkFuer } from "../../src/pipeline/modellkunde";

describe("Punkt 1: Anzeigenamen", () => {
  it("jedes wählbare Modell hat einen Namen; unbekannte Modelle behalten ihre Kennung", () => {
    for (const m of MODELL_AUSWAHL) expect(modellName(m), m).not.toBe(m);
    expect(modellName("claude-opus-5-5")).toBe("Opus 5.5");
    expect(modellName("gpt-6.1-sol")).toBe("GPT-6.1 Sol");
    expect(modellName("mistral-small-2603")).toBe("Mistral Small 4");
    expect(modellName("eigenes-modell-1")).toBe("eigenes-modell-1");
  });
});

describe("Punkt 4: Kostenklasse nach Listenpreis der Ausgabe", () => {
  it("niedrig bis 1, mittel bis 12, hoch bis 25, darüber sehr hoch (USD je Million)", () => {
    expect(kostenklasse("claude-haiku-5-5")).toBe("niedrig"); // 0,5
    expect(kostenklasse("mistral-small-2603")).toBe("niedrig"); // 0,6
    expect(kostenklasse("mistral-large-4")).toBe("mittel"); // 2,1
    expect(kostenklasse("claude-sonnet-5-5")).toBe("mittel"); // 10
    expect(kostenklasse("claude-opus-5-5")).toBe("hoch"); // 20
    expect(kostenklasse("claude-fable-5-1")).toBe("sehr hoch"); // 50
    expect(kostenklasse("gpt-6-astra")).toBe("sehr hoch"); // 50
    expect(kostenklasse("unbekannt")).toBeNull();
    expect(preisSatz("claude-opus-5-5")).toBe("Listenpreis 20 USD je Million Ausgabetoken.");
  });
});

describe("Auswahl und Abkündigungen seit 0.9.15 (Freigabe des Herausgebers vom 22.12.2026)", () => {
  it("bietet die Nachfolger zusätzlich an; die bisherigen Modelle bleiben wählbar", () => {
    expect(MODELL_GRUPPEN.map((g) => [g.anbieter, g.modelle])).toEqual([
      [
        "Anthropic",
        ["claude-haiku-5-5", "claude-sonnet-5-5", "claude-sonnet-5-6", "claude-opus-5-5", "claude-opus-5-6", "claude-fable-5-1", "claude-fable-5-2"],
      ],
      ["OpenAI", ["gpt-6-luna", "gpt-6.1-terra", "gpt-6.1-sol", "gpt-6.2-sol", "gpt-6-astra", "gpt-6.3-astra"]],
      ["Mistral", ["mistral-small-2603", "mistral-medium-3-5", "mistral-large-4"]],
    ]);
  });

  it("kein Standard-Profil nutzt ein neues, nicht erprobtes Modell", () => {
    const neu = ["claude-sonnet-5-6", "claude-opus-5-6", "claude-fable-5-2", "gpt-6.1-terra", "gpt-6.2-sol", "gpt-6.3-astra"];
    for (const a of ["anthropic", "openai", "mistral"] as const) for (const m of Object.values(STANDARD_PROFILE[a].modelle)) expect(neu, a).not.toContain(m);
    for (const m of neu)
      expect(
        VERMERKE.filter((v) => v.modell === m),
        m,
      ).toEqual([]);
  });

  it("Mistral Medium 3.5 trägt Abschaltung und Ersatz, andere Modelle nicht; der Ersatz ist wählbar", () => {
    expect(abkuendigungKurz("mistral-medium-3-5")).toBe("Abschaltung 30.04.2027");
    expect(abkuendigungSatz("mistral-medium-3-5")).toBe(
      "Mistral Medium 3.5 ist abgekündigt: Abschaltung laut Anbieter am 30.04.2027, als Ersatz nennt er Mistral Large 4.",
    );
    expect(abkuendigungKurz("mistral-large-4") + abkuendigungSatz("claude-opus-5-5")).toBe("");
    for (const a of Object.values(ABKUENDIGUNGEN)) expect(MODELL_AUSWAHL).toContain(a.ersatz);
  });
});

describe("Lokale Modelle (TP-2026-W44-26)", () => {
  it("TP-2026-W44-26: Ollama-Modelle heißen nach ihrem Namen mit „(lokal)“ und haben die Kostenklasse „keine“", () => {
    expect(modellName("ollama:llama3.1")).toBe("llama3.1 (lokal)");
    expect(modellName("ollama:qwen3:32b")).toBe("qwen3:32b (lokal)");
    expect(kostenklasse("ollama:llama3.1")).toBe("keine");
    expect(preisSatz("ollama:llama3.1")).toBe("Lokales Modell über Ollama, ohne Kosten beim Anbieter.");
  });
});

describe("Punkt 4: Vermerke aus den vergleichenden Testläufen", () => {
  it("nennen nur, was die Berichte feststellen", () => {
    expect(vermerkFuer("vorverarbeitung", "gpt-6-luna")?.art).toBe("vorn");
    expect(vermerkFuer("vorverarbeitung", "mistral-small-2603")).toBeUndefined();
    expect(vermerkFuer("verdichtung", "claude-opus-5-5")).toMatchObject({ art: "vorn", aufwand: "medium" });
    expect(vermerkFuer("verdichtung", "claude-sonnet-5-5")?.art).toBe("bewährt");
    expect(vermerkFuer("verdichtung", "gpt-6-astra")).toBeUndefined();
    expect(vermerkFuer("reparatur", "gpt-6-luna")).toBeUndefined();
    expect(vermerkFuer("kurzfassung", "claude-sonnet-5-5")?.art).toBe("vorn");
    // Für die Erfassung (S2 Recherche und Entwurf) gibt es noch keine Vergleichsläufe
    expect(VERMERKE.filter((v) => v.rolle === "erfassung")).toEqual([]);
  });

  it("jeder Vermerk verweist auf einen vorhandenen Ergebnisbericht und ein wählbares Modell", () => {
    for (const v of VERMERKE) {
      expect(existsSync(`evaluation/abnahmen/${v.bericht}`), v.bericht).toBe(true);
      expect(MODELL_AUSWAHL).toContain(v.modell);
    }
  });
});
