// @vitest-environment jsdom
// Aufgeräumte Erfassung (seit 0.9.20, Profilformat 1.42; Entscheidungen des Herausgebers vom 27.12.2026): Vorbelegtes als
// Text mit „Ändern“, Freiwilliges als Zeile mit Zweck. Soll: Ein zugeklappter Block verschweigt nichts – er nennt seine
// Werte und seine Befunde –, und ein Sprung aus dem Prüfschritt öffnet ihn.
import React, { act, useState } from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { blockWerte, loseFelder } from "../../src/kern/bloecke";
import { leererWert, unterSchema } from "../../src/kern/schema";
import type { Befund, Meldung, Profil } from "../../src/kern/typen";
import { beispielMeldung } from "../../src/lagebild/lagebild";
import { pruefeUiGegenSchema, pruefeUiStruktur } from "../../src/profil/laden";
import { aushaengen, bisWahr, dialogAntwort, eingeben, einhaengen, klick, knopf, reactUmgebung } from "../support/dom";
import { profilPflicht } from "../support/dateien";
import { ilkaMeldungV2 } from "../support/fixtures";
import { speicherLeeren, type SpeicherZustand } from "../support/speicher";

const db = vi.hoisted(() => ({ werte: new Map<string, any>() }) as SpeicherZustand);
vi.mock("idb-keyval", async () => (await import("../support/speicher")).idbAttrappe(db));

beforeAll(reactUmgebung);
let p: Profil;
beforeEach(async () => {
  p = await profilPflicht("lead-beispiel");
});
afterEach(async () => {
  await aushaengen();
  speicherLeeren(db);
  localStorage.clear();
});

const leererSv = (q: Profil) => leererWert(unterSchema(q.schema, ["sachverhalte", 0]), q.schema) as Record<string, unknown>;

async function neueApp() {
  const { default: App } = await import("../../src/App");
  await einhaengen(React.createElement(App));
  await bisWahr(() => expect(document.querySelector(".block")).toBeTruthy());
}
async function maske(m: Meldung) {
  const { MeldungAnsicht } = await import("../../src/ui/Meldung");
  const Huelle = () => {
    const [meldung, setMeldung] = useState<Meldung>(m);
    return React.createElement(MeldungAnsicht, { profil: p, meldung, setMeldung, neu: () => {} });
  };
  await einhaengen(React.createElement(Huelle));
}
const zuSchritt = async (name: RegExp) => {
  await klick([...document.querySelectorAll<HTMLButtonElement>("nav.schritte button")].find((b) => name.test(b.textContent || "")));
  // Kennung des Sachverhalts: seit 0.9.21 unter „Technische Angaben“
  const technik = [...document.querySelectorAll<HTMLButtonElement>('.element .block-zeile[aria-expanded="false"]')].find((b) =>
    /Technische Angaben/.test(b.textContent || ""),
  );
  if (technik) await klick(technik);
};
const block = (titel: string) => [...document.querySelectorAll<HTMLElement>(".block")].find((b) => b.querySelector(".block-titel")?.textContent === titel)!;
const eingaben = () => document.querySelectorAll(".meldung .schritt-inhalt :is(input, select, textarea)").length;

describe("Zwischenstand", () => {
  it("nennt nur den Zeitpunkt, auch wenn das Profil seither eine neue Fassung hat (seit 0.9.21)", async () => {
    const m = ilkaMeldungV2("Bund");
    m.status = "entwurf";
    m.absender.stelle = "Prüfstelle Nord";
    db.werte.set(`entwurf:${p.manifest.id}`, { gespeichertAm: "2026-12-26T10:00:00.000Z", daten: m, profilVersion: "2.12.0" });
    await neueApp();
    await bisWahr(() => expect(block("Absender").textContent).toContain("Prüfstelle Nord"));
    const zeile = document.querySelector(".zwischenstand")!.textContent!;
    expect(zeile).toMatch(/^Zwischenstand automatisch gesichert: 26\.12\.2026, [\d:]+$/);
  });
});

describe("Schritt „Absender und Zeitpunkt“", () => {
  it("neue Meldung: keine Eingabefelder, vorbelegte Werte als Text, Freiwilliges mit seinem Zweck", async () => {
    await neueApp();
    expect(eingaben()).toBe(0);
    expect(block("Absender").textContent).toContain("Koordinierungsstelle (Beispiel)Bund"); // Ebene und Gebiet „Bund“ nur einmal
    expect(block("Meldezeitpunkt (t0)").textContent).toMatch(/(Mo|Di|Mi|Do|Fr|Sa|So), \d{2}\.\d{2}\.\d{4}, \d{2}:\d{2} Uhr/);
    expect(block("Meldezeitraum").textContent).toContain("Welchen Zeitraum deckt die Meldung ab?");
    expect(block("Technische Angaben").textContent).toContain("Deutschland – MEZ/MESZ");
  });

  it("„Ändern“ zeigt die Felder und meldet den Zustand; die Eingabe steht danach in der Zeile", async () => {
    await maske(ilkaMeldungV2("Bund"));
    await klick(knopf("Absender ändern"));
    expect(knopf("Absender einklappen")!.getAttribute("aria-expanded")).toBe("true");
    const feld = block("Absender").querySelector<HTMLInputElement>('[data-feld="absender/stelle"] input')!;
    await dialogFrei(() => eingeben(feld, "Lagezentrum Nord"));
    await klick(knopf("Absender einklappen"));
    expect(block("Absender").querySelector("input")).toBeNull();
    expect(block("Absender").textContent).toContain("Lagezentrum Nord");
  });

  it("geladene Meldung: zugeklappte Blöcke nennen ihre Werte statt des Zwecks", async () => {
    const m = ilkaMeldungV2("Bund");
    m.meldezeitraum = { von: "2026-10-13", bis: "2026-10-14T14:00+02:00" };
    m.berichtsraum = {
      gebiete: [
        { name: "Thüringen", schluessel: "16" },
        { name: "Hessen", schluessel: "06" },
      ],
    };
    await maske(m);
    expect(block("Meldezeitraum").textContent).toContain("Di, 13.10.2026 bis Mi, 14.10.2026, 14:00 Uhr (MESZ)");
    expect(block("Berichtsraum").textContent).toContain("Thüringen, Hessen");
    expect(block("Berichtsraum").textContent).not.toContain("Wenn er vom Gebiet");
  });

  it("fehlt eine Pflichtangabe, ist der Block von Anfang an offen und nennt den Befund", async () => {
    const m = ilkaMeldungV2("Bund");
    m.absender.stelle = "";
    await maske(m);
    expect(block("Absender").querySelector('[data-feld="absender/stelle"] input')).toBeTruthy();
    expect(block("Absender").textContent).toContain("1 Feld mit Befund");
  });

  it("Sprung aus dem Prüfschritt öffnet den Block und fokussiert das Feld", async () => {
    const m = ilkaMeldungV2("Bund");
    m.status = "entwurf";
    m.freigabe = {};
    m.meldezeitpunkt = null;
    await maske(m);
    await klick(knopf("Meldezeitpunkt (t0) einklappen"));
    await zuSchritt(/Prüfen und Exportieren/);
    await klick([...document.querySelectorAll<HTMLButtonElement>("button.befund-sprung")].find((b) => /Meldezeitpunkt/.test(b.textContent || "")));
    expect(document.activeElement).toBe(block("Meldezeitpunkt (t0)").querySelector("input"));
  });
});

/** Beantwortet die Rückfrage zur neuen Fassung, falls die Beispielmeldung freigegeben ist */
async function dialogFrei(tun: () => Promise<void>) {
  dialogAntwort(true);
  await tun();
}

describe("Neue Meldung", () => {
  it("der erste Sachverhalt hat sofort eine Kennung, und ein leerer folgt dem Gebiet der Stelle", async () => {
    await neueApp();
    const kennung = () => (document.querySelector('[data-feld="sachverhalte/0/kennung"] input') as HTMLInputElement).value;
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const bund = kennung();
    expect(bund).toMatch(/^DE-.*\d{8}-[A-Z0-9]{6}$/);
    await zuSchritt(/Absender und Zeitpunkt/);
    await klick(knopf("Absender ändern"));
    await eingeben(block("Absender").querySelector('[data-feld="absender/gebiet/name"] select') as HTMLSelectElement, "Hessen");
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const hessen = kennung();
    expect(hessen).toMatch(/^DE-HE-\d{8}-[A-Z0-9]{6}$/);
    // Mit Inhalt bleibt sie, auch wenn das Gebiet noch einmal wechselt
    await eingeben(document.querySelector('[data-feld="sachverhalte/0/bezeichnung"] input') as HTMLInputElement, "Sturmfolgen");
    await zuSchritt(/Absender und Zeitpunkt/);
    await klick(knopf("Absender ändern"));
    await eingeben(block("Absender").querySelector('[data-feld="absender/gebiet/name"] select') as HTMLSelectElement, "Bayern");
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(kennung()).toBe(hessen);
  });

  it("kein Befundpunkt vor der ersten Eingabe; nach dem Prüfschritt meldet Schritt 4 die fehlende Quelle", async () => {
    await neueApp();
    expect(document.querySelectorAll(".schritt-befund")).toHaveLength(0);
    await zuSchritt(/Prüfen und Exportieren/);
    const quellen = [...document.querySelectorAll("nav.schritte button")].find((b) => /Quellen/.test(b.textContent || ""))!;
    expect(quellen.querySelector(".schritt-befund")).toBeTruthy();
  });

  it("„Beispiel öffnen“ nimmt die Meldung der eigenen Stelle und nennt sie fiktiv; nur eine unberührte Meldung ersetzt es ohne Frage", async () => {
    await neueApp();
    const frage = dialogAntwort(false);
    await klick("Beispiel öffnen");
    await bisWahr(() => expect(document.querySelector(".meldung > .kasten")?.textContent).toMatch(/FIKTIV.*Erfundene Lage/));
    expect(frage).not.toHaveBeenCalled();
    expect(block("Absender").textContent).toContain("Koordinierungsstelle (Beispiel) – Redaktionskonferenz");
    await klick("Beispiel öffnen"); // jetzt steht eine geladene Meldung in der Maske
    expect(frage).toHaveBeenCalledTimes(1);
  });
});

// Rückmeldung einer externen KI-Prüfung zu Pull Request #219 (27.12.2026), Freigabe des Herausgebers vom selben Tag
describe("Rückmeldung zu PR #219", () => {
  const stelleFeld = () => block("Absender").querySelector<HTMLInputElement>('[data-feld="absender/stelle"] input')!;
  const kennung = () => document.querySelector('[data-feld="sachverhalte/0/kennung"] input') as HTMLInputElement;
  const gebiet = async (name: string) => {
    await zuSchritt(/Absender und Zeitpunkt/);
    if (!block("Absender").classList.contains("offen")) await klick(knopf("Absender ändern"));
    await eingeben(block("Absender").querySelector('[data-feld="absender/gebiet/name"] select') as HTMLSelectElement, name);
    await zuSchritt(/Ereignisse und Sachverhalte/);
  };
  const punkte = () =>
    [...document.querySelectorAll('nav[aria-label="Schritte"] button')].map((b) => Number(/(\d+) Feld(er)? mit Befund/.exec(b.textContent || "")?.[1] ?? 0));
  const dateiOeffnen = async (m: unknown) => {
    const eingabe = document.querySelector<HTMLInputElement>('.werkzeugleiste input[type="file"]')!;
    const datei = new File([JSON.stringify(m)], "entwurf.json", { type: "application/json" });
    Object.defineProperty(datei, "text", { value: async () => JSON.stringify(m) });
    Object.defineProperty(eingabe, "files", { configurable: true, value: [datei] });
    await act(async () => void eingabe.dispatchEvent(new Event("change", { bubbles: true })));
    await bisWahr(() => expect(document.querySelector(".meldung > .kasten")?.textContent).toContain("entwurf.json geladen"));
  };

  it("01: nur der Absender geändert – Rückfrage, auch nach einem Wechsel der Ansicht; Abbrechen erhält den Stand", async () => {
    await neueApp();
    await klick(knopf("Absender ändern"));
    await eingeben(stelleFeld(), "Prüfstelle Nord");
    await klick(knopf("KI-Erfassung", document.querySelector(".hauptnav")!));
    await klick(knopf("Erfassung", document.querySelector(".hauptnav")!));
    const frage = dialogAntwort(false);
    await klick("Beispiel öffnen");
    expect(frage).toHaveBeenCalledTimes(1);
    expect(block("Absender").textContent).toContain("Prüfstelle Nord");
  });

  it("01: geladene Fehlanzeige ohne Sachverhalte und Quellen – Rückfrage", async () => {
    await neueApp();
    const m = ilkaMeldungV2("Bund");
    m.sachverhalte = [];
    m.quellen = [];
    delete m.uebergreifende_lage;
    m.fehlanzeige = { umfang: "alle Länder", zeitraum: { von: "2026-10-13", bis: "2026-10-14" }, erklaerung: "Abfrage" };
    await dateiOeffnen(m);
    const frage = dialogAntwort(false);
    await klick("Beispiel öffnen");
    expect(frage).toHaveBeenCalledTimes(1);
  });

  it("02: eine von Hand gesetzte Kennung bleibt beim Wechsel des Gebiets", async () => {
    await neueApp();
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await eingeben(kennung(), "DE-HE-20261014-K7QM2X");
    await gebiet("Hessen");
    expect(kennung().value).toBe("DE-HE-20261014-K7QM2X");
  });

  it("02: eine geladene Kennung bleibt, auch wenn die App sie in dieser Sitzung vergeben hat", async () => {
    await neueApp();
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const eigene = kennung().value;
    const m = ilkaMeldungV2("Bund");
    m.status = "entwurf";
    m.freigabe = {};
    m.sachverhalte = [{ ...leererSv(p), kennung: eigene }];
    await dateiOeffnen(m);
    await gebiet("Hessen");
    expect(kennung().value).toBe(eigene);
  });

  it("03: passt der Schlüssel nicht zum Gebiet, steht das in der zugeklappten Zeile", async () => {
    const m = ilkaMeldungV2("Bund");
    m.absender.ebene = "Land";
    m.absender.gebiet = { name: "Hessen", schluessel: "16" };
    await maske(m);
    expect(block("Absender").textContent).toContain("Hinweis: Schlüssel 16 steht für Thüringen, nicht für Hessen");
    await aushaengen();
    m.absender.gebiet = { name: "Hessen", schluessel: "06" };
    m.berichtsraum = { gebiete: [{ name: "Bayern", schluessel: "14" }] };
    await maske(m);
    expect(block("Absender").textContent).not.toContain("Hinweis");
    expect(block("Berichtsraum").textContent).toContain("Schlüssel 14 steht für Sachsen, nicht für Bayern");
  });

  it("04: ein geöffneter Entwurf zeigt dieselben Befundzahlen wie vor dem Speichern, ohne Umweg über den Prüfschritt", async () => {
    await neueApp();
    expect(punkte()).toEqual([0, 0, 0, 0, 0, 0]);
    await zuSchritt(/Prüfen und Exportieren/);
    const vorher = punkte();
    expect(vorher[1]).toBeGreaterThan(0);
    expect(vorher[3]).toBe(1);
    const id = p.manifest.id;
    await zuSchritt(/Absender und Zeitpunkt/);
    await klick(knopf("Absender ändern"));
    await eingeben(stelleFeld(), "Prüfstelle Nord");
    await bisWahr(() => expect(db.werte.get(`entwurf:${id}`)?.daten?.absender?.stelle).toBe("Prüfstelle Nord"));
    const entwurf = structuredClone(db.werte.get(`entwurf:${id}`).daten);
    dialogAntwort(true);
    await klick("Neue Meldung");
    await bisWahr(() => expect(punkte()).toEqual([0, 0, 0, 0, 0, 0]));
    await dateiOeffnen(entwurf);
    expect(punkte()).toEqual(vorher);
  });
});

describe("Fehlanzeige", () => {
  it("steht im Schritt der Sachverhalte als Eingangsfrage über der Liste (seit 0.9.21)", async () => {
    await neueApp();
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(document.querySelector('[data-feld^="fehlanzeige"]')).toBeNull();
    const frage = document.querySelector(".eingangsfrage")!;
    expect(frage.querySelector("legend")?.textContent).toBe("Gibt es etwas zu melden?");
    expect(frage.compareDocumentPosition(document.querySelector(".meldung .liste")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe("Profilformat 1.42: „bloecke“", () => {
  const pruefe = (aendern: (schritt: any) => void) => {
    const ui = structuredClone(p.ui);
    aendern(ui.schritte[0]);
    const befunde: Befund[] = [];
    if (pruefeUiStruktur(ui, befunde)) pruefeUiGegenSchema(ui, p.schema, befunde);
    return befunde.map((b) => `${b.stufe}: ${b.text}`).filter((t) => /Block|bloecke/.test(t));
  };

  it("mitgelieferte Profile: jedes Feld eines Schritts mit Blöcken ist erreichbar", async () => {
    for (const ordner of ["lead-beispiel", "lead-thueringen", "muster"]) {
      const q = await profilPflicht(ordner);
      const befunde: Befund[] = [];
      pruefeUiGegenSchema(q.ui, q.schema, befunde);
      expect(
        befunde.filter((b) => /Block/.test(b.text)),
        ordner,
      ).toEqual([]);
      expect(q.ui.schritte[0]!.bloecke?.length, ordner).toBeGreaterThan(0);
    }
  });

  it("falsche Form ist ein Fehler, ein fremdes Feld oder ein vergessenes Unterfeld eine Warnung", () => {
    expect(pruefe(() => {})).toEqual([]);
    expect(pruefe((s) => (s.bloecke[0].art = "karte"))[0]).toMatch(/^fehler: .*„bloecke“/);
    expect(pruefe((s) => (s.bloecke[0].felder = ["sachverhalte[].kennung"]))[0]).toMatch(/^fehler:/);
    expect(pruefe((s) => s.bloecke[2].felder.push("quellen"))[0]).toMatch(/^warnung: .*„quellen“/);
    expect(pruefe((s) => (s.bloecke[0].felder = ["absender.stelle", "absender.ebene"]))[0]).toMatch(/^warnung: .*absender\.gebiet/);
  });

  it("Felder ohne Block bleiben offen stehen; ohne Blöcke ändert sich nichts", () => {
    const felder = ["absender", "meldezeitpunkt", "zeitzone"];
    expect(loseFelder(felder)).toEqual(felder);
    expect(loseFelder(felder, [{ titel: "A", art: "bedarf", felder: ["absender.stelle"] }])).toEqual(["meldezeitpunkt", "zeitzone"]);
  });

  it("ein leerer Block hat keine Werte, eine Beziehung nennt ihre Art lesbar", () => {
    const b = p.ui.schritte[0]!.bloecke!.find((x) => x.felder.includes("beziehungen"))!;
    expect(blockWerte(p, b, { beziehungen: [] } as any)).toEqual([]);
    expect(blockWerte(p, b, { beziehungen: [{ art: "fortschreibung_von", meldung_id: "x" }] } as any)[0]).toMatch(/^Fortschreibung/);
  });

  it("ohne Beispiel im Profil gibt es keine Beispielmeldung", () => {
    expect(beispielMeldung(p)?.datei.name).toMatch(/Bund_Koordinierungsstelle/);
    expect(beispielMeldung({ ...p, manifest: { ...p.manifest, beispiele: undefined } })).toBeUndefined();
  });
});
