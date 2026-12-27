// @vitest-environment jsdom
// App-Zustand: Übergabe Lagebild → KI-Erfassung beim Profilwechsel, auch im StrictMode (Review 20.10.2026, F02),
// Start bei gestörtem Gerätespeicher (Review 20.10.2026, F13), Zwischenstand je Profil beim Wechsel und beim Aushängen.
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import React, { StrictMode } from "react";
import { readFileSync } from "node:fs";
import { aushaengen, bisWahr, einhaengen, eingeben, klick, reactUmgebung, seitentext, takt } from "../support/dom";
import { speicherLeeren, type SpeicherZustand } from "../support/speicher";
import { leseOrdner, repoPfad } from "../support/dateien";

const speicher = vi.hoisted(() => ({ werte: new Map<string, any>() }) as SpeicherZustand);
vi.mock("idb-keyval", async () => (await import("../support/speicher")).idbAttrappe(speicher));
vi.mock("../../src/profil/eingebaut", async () => (await import("../support/eingebaut")).zweiProfile());

beforeAll(reactUmgebung);
afterEach(async () => {
  await aushaengen();
  speicherLeeren(speicher);
  vi.doUnmock("../../src/ui/Profile");
  vi.doUnmock("../../src/ui/Lagebild");
  vi.resetModules();
});

const materialNamen = () => [...document.querySelectorAll(".material-name")].map((e) => e.textContent);
const aktivesProfil = () => document.querySelector(".kopf-rechts")?.getAttribute("data-profil");

/** Der Absender steht seit 0.9.20 als Text mit „Ändern“ im Schritt; erst danach gibt es das Textfeld */
async function absenderOeffnen() {
  const knopf = () => document.querySelector<HTMLButtonElement>('button[aria-label="Absender ändern"]');
  await bisWahr(() => expect(knopf()).toBeTruthy());
  await klick(knopf()!);
}

/** Lässt ausstehende Effekte und Speicherzugriffe auslaufen, bevor etwas als „nicht passiert“ gilt */
async function ruhe() {
  for (let i = 0; i < 5; i++) await takt();
}

/** App im StrictMode mit Attrappen für Profilansicht (Wechsel per Knopf) und Lagebild (Übergabe per Knopf) */
async function appMitUebergabe(weitere: { id: string; name: string; text: string; rolle: string }[] = []) {
  vi.doMock("../../src/ui/Profile", () => ({
    ProfileAnsicht: ({ aktivieren }: any) =>
      React.createElement(
        "div",
        null,
        React.createElement("button", { onClick: () => aktivieren("a") }, "Profil A aktivieren"),
        React.createElement("button", { onClick: () => aktivieren("b") }, "Profil B aktivieren"),
      ),
  }));
  vi.doMock("../../src/ui/Lagebild", () => ({
    LagebildAnsicht: ({ uebergeben }: any) =>
      React.createElement(
        "button",
        {
          onClick: () =>
            uebergeben([
              {
                id: "x",
                name: "eingang-a.json",
                text: JSON.stringify({ schema: "LEAD-Meldung-v1", land: "TH", meldende_stelle: "Stelle A", sachverhalte: [{}] }),
                rolle: "eingang",
              },
              ...weitere,
            ]),
        },
        "Testübergabe",
      ),
  }));
  const { default: App } = await import("../../src/App");
  await einhaengen(React.createElement(StrictMode, null, React.createElement(App)));
  await bisWahr(() => expect(aktivesProfil()).toBeTruthy());
}

describe("Übergabe aus dem Lagebild (F02)", () => {
  it("übernimmt eine Übergabe unter dem eigenen Profil genau einmal, auch im StrictMode", async () => {
    await appMitUebergabe();
    await klick("Auswertung");
    await klick("Testübergabe");
    await bisWahr(() => expect(materialNamen()).toEqual(["eingang-a.json"]));
    await ruhe();
    expect(materialNamen()).toEqual(["eingang-a.json"]);
  });

  it("trägt Material aus Profil A nicht in Profil B und beim Zurückwechseln nicht erneut ein", async () => {
    await appMitUebergabe();
    const profilA = aktivesProfil();
    await klick("Auswertung");
    await klick("Testübergabe");
    await bisWahr(() => expect(materialNamen()).toEqual(["eingang-a.json"]));

    await klick("Profile");
    await klick("Profil B aktivieren");
    await bisWahr(() => expect(aktivesProfil()).toBe("Profil B"));
    await ruhe();
    expect(materialNamen()).toEqual([]);

    await klick("Profile");
    await klick("Profil A aktivieren");
    await bisWahr(() => expect(aktivesProfil()).toBe(profilA));
    await ruhe();
    expect(materialNamen()).toEqual([]);
  });
});

describe("UP-2026-W45-05: Kennzahlen-Baustein mit der Rolle „material“ aus der Auswertung", () => {
  it("wird als Kennzahlen-Baustein übernommen, nicht als Eingang oder Vormeldung", async () => {
    const text = readFileSync(repoPfad("profile/lead-thueringen/beispiele/orkantief-ilka-thessa/kennzahlen_Ilm-Kreis_2026-10-14T10-00_FIKTIV.json"), "utf-8");
    await appMitUebergabe([{ id: "b", name: "kennzahlen_Ilm-Kreis.json", text, rolle: "material" }]);
    await klick("Auswertung");
    await klick("Testübergabe");
    await bisWahr(() => expect(materialNamen()).toEqual(["eingang-a.json", "kennzahlen_Ilm-Kreis.json"]));
    expect(seitentext()).toContain("Kennzahlen-Baustein (Thessa 0.3, FIKTIV): Ilm-Kreis (16070)");
  });
});

describe("Start bei gestörtem Gerätespeicher (F13)", () => {
  it("zeigt die mitgelieferten Profile und einen Hinweis, wenn importierte Profile nicht lesbar sind", async () => {
    speicher.keysFehler = true;
    const { default: App } = await import("../../src/App");
    await einhaengen(React.createElement(App));
    await bisWahr(() => expect(seitentext()).toContain("Importierte Profile konnten nicht aus dem Gerätespeicher gelesen werden"));
    expect(aktivesProfil()).toBeTruthy();
  });

  it("meldet einen Lesefehler der Einstellungen sichtbar und arbeitet mit den Vorgaben weiter", async () => {
    speicher.lesen = (k) => (k === "einstellungen" ? Promise.reject(new Error("gesperrt")) : undefined);
    const { default: App } = await import("../../src/App");
    await einhaengen(React.createElement(App));
    await bisWahr(() => expect(seitentext()).toContain("Die gespeicherten Einstellungen konnten nicht gelesen werden; es gelten die Vorgaben (gesperrt)"));
    await bisWahr(() => expect(aktivesProfil()).toBeTruthy());
  });
});

describe("Zwischenstand je Profil", () => {
  it("schreibt eine noch ausstehende Änderung beim Profilwechsel unter das bisherige Profil und stellt sie dort wieder her", async () => {
    const idA = JSON.parse(leseOrdner(repoPfad("profile", "lead-beispiel"))["profil.json"]).id;
    await appMitUebergabe();
    const profilA = aktivesProfil();
    const textfeld = () => document.querySelector('.schritt-inhalt input[type="text"]') as HTMLInputElement;
    await absenderOeffnen();
    await bisWahr(() => expect(textfeld()).toBeTruthy());
    await eingeben(textfeld(), "Entwurf nur für A");

    // Wechsel vor Ablauf der Speicherverzögerung: die Änderung gehört zu A, nicht zu B
    await klick("Profile");
    await klick("Profil B aktivieren");
    await bisWahr(() => expect(aktivesProfil()).toBe("Profil B"));
    await bisWahr(() => expect(JSON.stringify(speicher.werte.get("entwurf:" + idA)?.daten)).toContain("Entwurf nur für A"));
    await ruhe();
    expect(JSON.stringify(speicher.werte.get("entwurf:profil-b") ?? {})).not.toContain("Entwurf nur für A");
    await klick("Erfassung");
    await absenderOeffnen();
    await bisWahr(() => expect(textfeld()).toBeTruthy());
    expect(textfeld().value).not.toBe("Entwurf nur für A");

    await klick("Profile");
    await klick("Profil A aktivieren");
    await bisWahr(() => expect(aktivesProfil()).toBe(profilA));
    await klick("Erfassung");
    await absenderOeffnen();
    await bisWahr(() => expect(textfeld().value).toBe("Entwurf nur für A"));
  });
});

describe("Zwischenstand beim Aushängen (seit 0.7.23)", () => {
  it("schreibt eine ausstehende Änderung beim Aushängen sofort und danach nichts mehr", async () => {
    // Zeitgeber der App gefälscht (Autospeichern 1,2 s nach der letzten Eingabe; docs/TESTS.md, Regel 3)
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      const id = JSON.parse(leseOrdner(repoPfad("profile", "lead-beispiel"))["profil.json"]).id;
      const { default: App } = await import("../../src/App");
      await einhaengen(React.createElement(App));
      const textfeld = () => document.querySelector('.schritt-inhalt input[type="text"]') as HTMLInputElement;
      await absenderOeffnen();
      await bisWahr(() => expect(textfeld()).toBeTruthy());
      await eingeben(textfeld(), "Entwurf vor dem Aushängen");
      // Aushängen vor Ablauf der Speicherverzögerung: die Änderung ist danach gespeichert
      await aushaengen();
      await ruhe();
      expect(JSON.stringify(speicher.werte.get("entwurf:" + id)?.daten)).toContain("Entwurf vor dem Aushängen");
      // Kein Zeitgeber läuft über das Aushängen hinaus und schreibt in einen inzwischen geleerten Speicher
      speicherLeeren(speicher);
      await vi.advanceTimersByTimeAsync(5000);
      await ruhe();
      expect([...speicher.werte.keys()]).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("Seitentitel und Kopfleiste (seit 0.7.18, Grunddesign 1.8)", () => {
  it("LD-N07: der Seitentitel nennt die Ansicht vor dem Produktnamen und folgt jedem Wechsel", async () => {
    const { default: App } = await import("../../src/App");
    await einhaengen(React.createElement(App));
    await bisWahr(() => expect(document.title).toBe("Erfassung – KI-LEAD"));
    const knopf = (name: string) => [...document.querySelectorAll<HTMLButtonElement>("nav.hauptnav button")].find((b) => b.textContent === name)!;
    for (const [name, titel] of [
      ["Auswertung", "Auswertung – KI-LEAD"],
      ["KI-Erfassung", "KI-Erfassung – KI-LEAD"],
      ["Profile", "Profile – KI-LEAD"],
      ["Einstellungen", "Einstellungen – KI-LEAD"],
      ["Erfassung", "Erfassung – KI-LEAD"],
    ]) {
      await klick(knopf(name));
      await bisWahr(() => expect(document.title).toBe(titel));
    }
  });

  it("LD-R02: Zusatz zum Produktnamen nennt den Gegenstand, nicht den Status", async () => {
    const { default: App } = await import("../../src/App");
    await einhaengen(React.createElement(App));
    expect(document.querySelector(".marke-zusatz")?.textContent).toBe("Lagemeldungen mit KI-Unterstützung");
  });
});
