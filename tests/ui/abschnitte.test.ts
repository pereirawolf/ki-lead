// @vitest-environment jsdom
// Aufgeräumte Erfassung, zweiter Teil (seit 0.9.21, Profilformat 1.43; Entscheidungen des Herausgebers vom 21.11. und
// 27.12.2026): Eingangsfrage „Gibt es etwas zu melden?“, Sachverhalt in Abschnitten, kurze Frage statt langer Hinweise.
import React, { act, useState } from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { fehlanzeigeNachziehen, neueFehlanzeige, schrittEntbehrlich } from "../../src/kern/fehlanzeige";
import { ausfuellHinweise, pflichtHinweise } from "../../src/kern/kennsaetze";
import { neuerSachverhalt } from "../../src/kern/neuerSachverhalt";
import { mitWert } from "../../src/kern/pfad";
import { unterSchema } from "../../src/kern/schema";
import type { Befund, Meldung, Profil } from "../../src/kern/typen";
import { pruefeGegenSchema } from "../../src/kern/validierung";
import { pruefeUiGegenSchema, pruefeUiStruktur } from "../../src/profil/laden";
import { MeldungAnsicht } from "../../src/ui/Meldung";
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
});

let stand: any;
async function maske(m: Meldung) {
  const Huelle = () => {
    const [meldung, setMeldung] = useState<Meldung>(m);
    stand = meldung;
    return React.createElement(MeldungAnsicht, { profil: p, meldung, setMeldung, neu: () => {} });
  };
  await einhaengen(React.createElement(Huelle));
}
const entwurf = () => {
  const m = ilkaMeldungV2("Bund");
  m.status = "entwurf";
  m.freigabe = {};
  return m;
};
const zuSchritt = (name: RegExp) => klick([...document.querySelectorAll<HTMLButtonElement>("nav.schritte button")].find((b) => name.test(b.textContent || "")));
const block = (titel: string) => [...document.querySelectorAll<HTMLElement>(".block")].find((b) => b.querySelector(".block-titel")?.textContent === titel)!;
const oeffne = (titel: string) => klick(block(titel).querySelector("button")!);
const wahl = (text: string) => [...document.querySelectorAll(".eingangsfrage label")].find((l) => l.textContent === text)!.querySelector("input")!;
const waehle = (text: string) => act(async () => wahl(text).click());

describe("Eingangsfrage „Gibt es etwas zu melden?“", () => {
  it("„Nein“ legt eine vorbelegte Fehlanzeige an und entfernt leere Sachverhalte ohne Rückfrage; die Meldung ist schemagültig", async () => {
    const m = entwurf();
    m.sachverhalte = [];
    m.quellen = [];
    delete m.uebergreifende_lage;
    m.meldezeitraum = { von: "2026-10-13", bis: "2026-10-14" };
    m.berichtsraum = {
      gebiete: [
        { name: "Thüringen", schluessel: "16" },
        { name: "Hessen", schluessel: "06" },
      ],
      beschreibung: "",
    };
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(wahl("Ja").checked).toBe(true);
    const frage = dialogAntwort(false);
    await waehle("Nein, Fehlanzeige");
    expect(frage).not.toHaveBeenCalled();
    expect(stand.fehlanzeige).toMatchObject({ umfang: "Thüringen, Hessen", zeitraum: { von: "2026-10-13", bis: "2026-10-14" } });
    expect(stand.sachverhalte).toEqual([]);
    expect(document.querySelector('[data-feld="fehlanzeige/umfang"]')).toBeTruthy();
    expect(document.querySelector(".meldung .liste")).toBeNull();
    await eingeben(document.querySelector('[data-feld="fehlanzeige/erklaerung"] textarea') as HTMLTextAreaElement, "Abfrage der Länder");
    expect(pruefeGegenSchema(p.schema, { ...stand, status: "zur_freigabe" }, p.ui)).toEqual([]);
  });

  it("erfasste Sachverhalte entfallen nur nach Rückfrage; Abbrechen ändert nichts", async () => {
    const m = entwurf();
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const frage = dialogAntwort(false);
    await waehle("Nein, Fehlanzeige");
    expect(frage).toHaveBeenCalledTimes(1);
    expect(stand).toEqual(m);
    expect(wahl("Ja").checked).toBe(true);
    dialogAntwort(true);
    await waehle("Nein, Fehlanzeige");
    expect(stand.sachverhalte).toEqual([]);
    expect(stand).not.toHaveProperty("uebergreifende_lage");
  });

  it("zurück zu „Ja“: Fehlanzeige entfällt, ein leerer Sachverhalt mit Kennung steht bereit; Bearbeitetes fragt nach", async () => {
    const m = entwurf();
    m.sachverhalte = [];
    delete m.uebergreifende_lage;
    m.fehlanzeige = neueFehlanzeige(p, m);
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const frage = dialogAntwort(false);
    await eingeben(document.querySelector('[data-feld="fehlanzeige/erklaerung"] textarea') as HTMLTextAreaElement, "Abfrage");
    await waehle("Ja");
    expect(frage).toHaveBeenCalledTimes(1);
    expect(stand.fehlanzeige.erklaerung).toBe("Abfrage");
    dialogAntwort(true);
    await waehle("Ja");
    expect(stand).not.toHaveProperty("fehlanzeige");
    expect(stand.sachverhalte).toHaveLength(1);
    expect(stand.sachverhalte[0].kennung).toMatch(/^DE-/);
  });

  it("geladene Datei mit beidem: beides bleibt sichtbar", async () => {
    const m = entwurf();
    m.fehlanzeige = { umfang: "Bund", zeitraum: { von: "2026-10-13", bis: "2026-10-14" }, erklaerung: "x" };
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(document.querySelector('[data-feld="fehlanzeige/umfang"]')).toBeTruthy();
    expect(document.querySelectorAll("section.element")).toHaveLength(m.sachverhalte.length);
  });

  it("freigegebene Meldung: eine Rückfrage zur neuen Fassung, danach nur noch die Fehlanzeige", async () => {
    const m = ilkaMeldungV2("Bund");
    m.status = "freigegeben";
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    dialogAntwort(true);
    await waehle("Nein, Fehlanzeige");
    await bisWahr(() => expect(stand.fehlanzeige).toBeTruthy());
    expect(stand.status).toBe("entwurf");
    expect(stand.sachverhalte).toEqual([]);
    expect(stand.meldung_id).not.toBe(m.meldung_id);
  });
});

describe("Sachverhalt in Abschnitten", () => {
  it("zugeklappt nennt jeder Abschnitt seinen Inhalt; ohne Aufklappen steht nur die Bezeichnung offen", async () => {
    await maske(entwurf());
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(document.querySelectorAll("section.element :is(input, select, textarea)")).toHaveLength(1);
    const sv = stand.sachverhalte[0];
    expect(block("Lage & Ereignis").textContent).toContain(sv.analyse.lage_ereignis.slice(0, 40));
    expect(block("Ereignisart und Lagenradar").textContent).toMatch(/\d von 8 Achsen eingestuft/);
    expect(block("Bewertung").textContent).toContain(sv.bewertung.beurteilung.stufe);
    expect(block("Technische Angaben").textContent).toContain(sv.kennung);
    expect(document.querySelectorAll("section.element h4")).toHaveLength(8);
  });

  // Rückmeldung des Herausgebers vom 28.12.2026: „die vier Analysebereiche in der App sind verschwunden“
  it.each(["lead-beispiel", "lead-thueringen", "muster"])("%s: die vier Analysebereiche stehen unter ihren Namen hintereinander", async (ordner) => {
    p = await profilPflicht(ordner);
    const m = entwurf();
    m.sachverhalte = [neuerSachverhalt(p, unterSchema(p.schema, ["sachverhalte", 0]), undefined) as any];
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const titel = [...document.querySelectorAll("section.element h4 .block-titel")].map((x) => x.textContent);
    expect(titel.slice(1, 5)).toEqual(["Lage & Ereignis", "Risiken & Auswirkungen", "Maßnahmen & Handlungsempfehlungen", "Abhängigkeiten & Interdependenzen"]);
  });

  it("Eingabe in einem Abschnitt landet am richtigen Pfad und steht danach in der Zeile", async () => {
    const m = entwurf();
    m.sachverhalte[0].analyse.risiken_auswirkungen = "";
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(block("Risiken & Auswirkungen").textContent).toContain("was kann noch folgen?");
    await oeffne("Risiken & Auswirkungen");
    await eingeben(document.querySelector('[data-feld="sachverhalte/0/analyse/risiken_auswirkungen"] textarea') as HTMLTextAreaElement, "Ausfall bis Tag 3");
    expect(stand.sachverhalte[0].analyse.risiken_auswirkungen).toBe("Ausfall bis Tag 3");
    await oeffne("Risiken & Auswirkungen");
    expect(block("Risiken & Auswirkungen").textContent).toContain("Ausfall bis Tag 3");
  });

  it("Sprung aus dem Prüfschritt öffnet Abschnitt und Block darin und fokussiert das Feld", async () => {
    const m = entwurf();
    m.sachverhalte[0].bewertung.abschluss = { ende: null, offene_punkte: "", nachsorge: 7 };
    await maske(m);
    await zuSchritt(/Prüfen und Exportieren/);
    await klick([...document.querySelectorAll<HTMLButtonElement>("button.befund-sprung")].find((b) => /Nachsorge/.test(b.textContent || "")));
    expect(document.activeElement).toBe(document.querySelector('[data-feld="sachverhalte/0/bewertung/abschluss/nachsorge"] input'));
  });

  it("kurze Frage am Feld, der übrige Hinweis unter „Mehr dazu“; zusammen der bisherige Wortlaut", () => {
    const f = p.ui.felder["sachverhalte[].analyse.lage_ereignis"]!;
    expect(f.hinweis).toBe("Was ist geschehen, und was davon ist bestätigt?");
    expect(f.schreibhilfe).toMatch(/^Mit der Kernaussage beginnen, .*Quellen und Referenzen“\.$/);
  });
});

// Externe Rückmeldung zu Pull Request #220 vom 27.12.2026, freigegeben vom Herausgeber am selben Tag
describe("Rückmeldung zu PR #220", () => {
  const neuer = () => neuerSachverhalt(p, unterSchema(p.schema, ["sachverhalte", 0]), undefined) as any;
  /** Meldung ohne Inhalt mit einem neuen Sachverhalt */
  const leere = (sv: any = neuer()) => {
    const m = entwurf();
    m.sachverhalte = [sv];
    m.quellen = [];
    delete m.uebergreifende_lage;
    return m;
  };
  const feld = (pfad: string) => document.querySelector(`[data-feld="${pfad}"] :is(input, textarea)`) as HTMLInputElement;

  it("01: eine von Hand gesetzte oder geladene Kennung entfällt nur nach Rückfrage, die sie nennt; Abbrechen erhält sie", async () => {
    const m = leere({ ...neuer(), kennung: "DE-20261014-K7QM2X" });
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const frage = dialogAntwort(false);
    await waehle("Nein, Fehlanzeige");
    expect(frage).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(frage.mock.calls[0])).toContain("DE-20261014-K7QM2X");
    expect(stand).toEqual(m);
    expect(wahl("Ja").checked).toBe(true);
    dialogAntwort(true);
    await waehle("Nein, Fehlanzeige");
    expect(stand.sachverhalte).toEqual([]);
  });

  it("01: die unberührte Kennung der App erlaubt den direkten Wechsel", async () => {
    await maske(leere());
    await zuSchritt(/Ereignisse und Sachverhalte/);
    const frage = dialogAntwort(false);
    await waehle("Nein, Fehlanzeige");
    expect(frage).not.toHaveBeenCalled();
    expect(stand.fehlanzeige).toBeTruthy();
  });

  it("02: liegt die Fehlanzeige im Profil noch in einem Block, entscheidet trotzdem die Eingangsfrage", async () => {
    // Aufbau des Beispielprofils 2.14.0
    const schritt = p.ui.schritte.find((s) => s.id === "sachverhalte")!;
    p = {
      ...p,
      ui: {
        ...p.ui,
        schritte: p.ui.schritte.map((s) =>
          s === schritt ? { ...s, bloecke: [{ titel: "Fehlanzeige", art: "bedarf", zweck: "Nur wenn es nichts zu melden gibt", felder: ["fehlanzeige"] }] } : s,
        ),
      },
    };
    const sv = { ...neuer(), bezeichnung: "Feuer" };
    await maske(leere(sv));
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(block("Fehlanzeige")).toBeUndefined();
    expect(feld("fehlanzeige/umfang")).toBeNull();
    const frage = dialogAntwort(true);
    await waehle("Nein, Fehlanzeige");
    expect(frage).toHaveBeenCalledTimes(1);
    expect(feld("fehlanzeige/umfang").value).toBe(stand.fehlanzeige.umfang);
    expect(document.querySelectorAll("section.element")).toHaveLength(0);
    // geladen mit beidem: beides bleibt zugänglich
    await aushaengen();
    await maske({ ...leere(sv), fehlanzeige: { umfang: "Bund", zeitraum: { von: "2026-10-13", bis: "2026-10-14" }, erklaerung: "x" } } as Meldung);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(feld("fehlanzeige/umfang").value).toBe("Bund");
    expect(document.querySelectorAll("section.element")).toHaveLength(1);
  });

  it("03: eine Fehlanzeige verlangt keinen Sachverhalt; ohne beides bleibt der Hinweis", () => {
    const m = leere();
    m.sachverhalte = [];
    const kein = /Es ist kein .* erfasst/;
    expect(pflichtHinweise(m, p.ui).some((b) => kein.test(b.text))).toBe(true);
    m.fehlanzeige = { umfang: "alle Länder", zeitraum: { von: "2026-10-13", bis: "2026-10-14" }, erklaerung: "Abfrage" };
    expect(pflichtHinweise(m, p.ui)).toEqual([]);
    delete m.fehlanzeige.zeitraum.von; // unvollständig: Das nennt die Schemaprüfung
    expect(
      pruefeGegenSchema(p.schema, { ...m, status: "zur_freigabe" }, p.ui)
        .map((b) => b.text)
        .join(),
    ).toContain("Geprüfter Zeitraum");
  });

  it("H2: leere Grundlage und leerer Umfang sind ein Ausfüllhinweis, keine Schemaabweichung", () => {
    const m = leere();
    m.sachverhalte = [];
    m.fehlanzeige = { umfang: "alle Länder", zeitraum: { von: "2026-10-13", bis: "2026-10-14" }, erklaerung: "  " };
    const texte = () => ausfuellHinweise(m, p.ui).filter((b) => b.pfad?.startsWith("fehlanzeige"));
    expect(texte()).toEqual([{ stufe: "hinweis", pfad: "fehlanzeige.erklaerung", text: "Fehlanzeige: Grundlage ist leer." }]);
    expect(pruefeGegenSchema(p.schema, { ...m, status: "zur_freigabe" }, p.ui)).toEqual([]);
    m.fehlanzeige.erklaerung = "Abfrage";
    expect(texte()).toEqual([]);
    m.fehlanzeige.umfang = "";
    expect(texte()).toHaveLength(1);
  });

  it("04: ein allein eingetragenes Risiko steht in der zugeklappten Zeile, nach dem Leeren wieder die Frage", async () => {
    for (const ordner of ["lead-beispiel", "lead-thueringen"]) {
      p = await profilPflicht(ordner);
      await maske(leere());
      await zuSchritt(/Ereignisse und Sachverhalte/);
      const leer = block("Risiken & Auswirkungen").querySelector(".block-zeile")!.textContent;
      const eintragen = async (text: string) => {
        await oeffne("Risiken & Auswirkungen");
        await eingeben(document.querySelector('[data-feld="sachverhalte/0/analyse/risiken_auswirkungen"] textarea') as HTMLTextAreaElement, text);
        await oeffne("Risiken & Auswirkungen");
        return block("Risiken & Auswirkungen").querySelector(".block-zeile")!.textContent;
      };
      expect(await eintragen("Ausfall von 3 Pumpen"), ordner).toContain("Ausfall von 3 Pumpen");
      expect(await eintragen(""), ordner).toBe(leer);
      await aushaengen();
    }
  });

  it("04: neben den gezeigten Werten zählt die Zeile weitere Angaben; Vorgaben eines neuen Sachverhalts zählen nicht", async () => {
    const sv = neuer();
    sv.bewertung = { kernaussage: "Deich gebrochen", erlaeuterung: "Einordnung", aenderung_zur_vormeldung: "neu" };
    sv.bekannt_seit = "2026-10-14";
    await maske(leere(sv));
    await zuSchritt(/Ereignisse und Sachverhalte/);
    expect(block("Bewertung").textContent).toContain("Deich gebrochen2 weitere Angaben");
    expect(block("Grunddaten").textContent).toContain("Bekannt seit: Mi, 14.10.2026");
    expect(block("Lage & Ereignis").textContent).toContain("Was ist geschehen");
    expect(document.querySelector(".element")!.textContent).not.toContain("1 weitere Angabe");
  });

  it("H1: Umfang und Zeitraum der Fehlanzeige folgen dem Meldekopf, bis sie jemand bearbeitet", async () => {
    const m = leere();
    m.absender.gebiet = { name: "Bund", schluessel: "DE" };
    delete m.berichtsraum;
    m.meldezeitraum = { von: "2026-10-13", bis: "2026-10-14" };
    m.sachverhalte = [];
    m.fehlanzeige = neueFehlanzeige(p, m);
    await maske(m);
    const gebiet = async (name: string) => {
      const auswahl = document.querySelector('[data-feld="absender/gebiet/name"] select') as HTMLSelectElement;
      await act(async () => {
        auswahl.value = name;
        auswahl.dispatchEvent(new Event("change", { bubbles: true }));
      });
    };
    await klick(knopf("Absender ändern"));
    await gebiet("Hessen");
    expect(stand.fehlanzeige).toMatchObject({ umfang: "Hessen", zeitraum: { von: "2026-10-13", bis: "2026-10-14" } });
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await eingeben(feld("fehlanzeige/umfang"), "alle Kreise in Hessen");
    await zuSchritt(/Absender und Zeitpunkt/);
    await klick(knopf("Absender ändern"));
    await gebiet("Bayern");
    expect(stand.fehlanzeige.umfang).toBe("alle Kreise in Hessen");
    expect(fehlanzeigeNachziehen(stand, mitWert(stand, ["meldezeitraum", "bis"], "2026-10-15"), p).fehlanzeige.zeitraum).toEqual({
      von: "2026-10-13",
      bis: "2026-10-15",
    });
  });
});

describe("Übergreifende Lage", () => {
  it("„Weiter“ überspringt den Schritt bei weniger als zwei Sachverhalten, außer er enthält etwas", async () => {
    const schritt = p.ui.schritte.find((s) => s.id === "uebergreifend")!;
    const m = entwurf();
    delete m.uebergreifende_lage;
    m.sachverhalte = [m.sachverhalte[0]];
    expect(schrittEntbehrlich(p, schritt, m)).toBe(true);
    expect(schrittEntbehrlich(p, schritt, { ...m, sachverhalte: [m.sachverhalte[0], m.sachverhalte[0]] })).toBe(false);
    expect(schrittEntbehrlich(p, schritt, { ...m, uebergreifende_lage: { kernaussage: "x" } } as any)).toBe(false);
    await maske(m);
    await zuSchritt(/Ereignisse und Sachverhalte/);
    await klick(knopf("Weiter: Quellen und Referenzen"));
    expect(knopf("Zurück: Ereignisse und Sachverhalte")).toBeTruthy();
    await zuSchritt(/Übergreifende Lage/); // über die Leiste bleibt er erreichbar
    expect(document.querySelector("#schritt-titel")?.textContent).toBe("Übergreifende Lage");
  });
});

describe("Profilformat 1.43", () => {
  it("Blöcke eines Objekts: mitgelieferte Profile ohne Befund; vergessenes oder fremdes Unterfeld ist eine Warnung", async () => {
    for (const ordner of ["lead-beispiel", "lead-thueringen", "muster"]) {
      const q = await profilPflicht(ordner);
      const b: Befund[] = [];
      expect(pruefeUiStruktur(q.ui, b), ordner).toBe(true);
      pruefeUiGegenSchema(q.ui, q.schema, b);
      expect(
        b.filter((x) => /Block/.test(x.text)),
        ordner,
      ).toEqual([]);
    }
    const ui = structuredClone(p.ui);
    const bloecke = ui.felder["sachverhalte[]"]!.bloecke!;
    bloecke.find((x) => x.titel === "Ereignisart und Lagenradar")!.felder = ["module.lead-bevoelkerungsschutz.ereignisarten", "gibtsnicht"];
    const b: Befund[] = [];
    pruefeUiGegenSchema(ui, p.schema, b);
    const texte = b.map((x) => x.text).join("\n");
    expect(texte).toContain("In keinem Block und daher nicht in der Maske: module.lead-bevoelkerungsschutz.lagenradar.");
    expect(texte).toContain("Ein Block nennt „gibtsnicht“, kein Unterfeld.");
  });

  it("mitWert mit undefined entfernt das Feld, statt es leer stehen zu lassen", () => {
    expect(mitWert({ a: 1, b: { c: 2 } }, ["b"], undefined)).toEqual({ a: 1 });
    expect(Object.keys(mitWert({ a: 1, b: 2 }, ["b"], undefined))).toEqual(["a"]);
  });
});
