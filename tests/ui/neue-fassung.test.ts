// @vitest-environment jsdom
// Erfassungsmaske mit einer freigegebenen Meldung (EG-2026-W52-11, Entscheidung des Herausgebers vom 23.12.2026): Die erste
// Änderung fragt nach und legt eine neue Fassung an; eine nur eingetragene Freigabe entfällt bei inhaltlicher Änderung;
// nach der finalen Ausgabe gilt die Meldung in der Maske als freigegeben.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import React from "react";
import { profilPflicht } from "../support/dateien";
import { ilkaMeldungV2 } from "../support/fixtures";
import { aushaengen, bisWahr, dialogAntwort, dialogeOffenLassen, eingeben, einhaengen, klick, knopf, reactUmgebung, takt } from "../support/dom";
import { speicherLeeren, type SpeicherZustand } from "../support/speicher";

const db = vi.hoisted(() => ({ werte: new Map<string, any>() }) as SpeicherZustand);
vi.mock("idb-keyval", async () => (await import("../support/speicher")).idbAttrappe(db));
const downloads = vi.hoisted(() => [] as { inhalt: string; name: string }[]);
vi.mock("../../src/speicher/speicher", async (original) => ({
  ...((await original()) as object),
  dateiAnbieten: (inhalt: string, name: string) => void downloads.push({ inhalt, name }),
}));

import { MeldungAnsicht } from "../../src/ui/Meldung";

beforeAll(reactUmgebung);
beforeEach(() => void downloads.splice(0));
afterEach(async () => {
  await aushaengen();
  speicherLeeren(db);
});

const FREIGABE = { name: "Leitung Lagezentrum", zeitpunkt: "2026-10-14T10:40+02:00" };
const meldung = (status: string): any => ({ ...ilkaMeldungV2("TH"), status, freigabe: { freigegeben: FREIGABE } });

let stand: any;
async function zeige(start: any) {
  const profil = await profilPflicht("lead-beispiel");
  stand = structuredClone(start);
  const Huelle = () => {
    const [m, setM] = React.useState<any>(stand);
    return React.createElement(MeldungAnsicht, {
      profil,
      meldung: m,
      setMeldung: (x: any) => {
        stand = x;
        setM(x);
      },
      neu: () => {},
    });
  };
  await einhaengen(React.createElement(Huelle));
  await absenderOeffnen();
}
/** Der Absender steht seit 0.9.20 als Text mit „Ändern“ im Schritt */
const absenderOeffnen = () => klick(document.querySelector<HTMLButtonElement>('button[aria-label="Absender ändern"]')!);
const schritt = (name: RegExp) => klick([...document.querySelectorAll<HTMLButtonElement>("nav.schritte button")].find((b) => name.test(b.textContent || ""))!);
const stelle = () => {
  const label = [...document.querySelectorAll("label")].find((l) => l.textContent?.trim().startsWith("Meldende Stelle"))!;
  return document.getElementById(label.htmlFor) as HTMLInputElement;
};
const dialog = () => document.querySelector<HTMLDialogElement>("dialog.rueckfrage");
const status = () => document.querySelector(".meldung > .kasten")?.textContent ?? "";

describe("EG-2026-W52-11: freigegebene Meldung ändern", () => {
  it("fragt bei der ersten Änderung einmal, übernimmt sie in die Berichtigung und fragt danach nicht mehr", async () => {
    const alt = meldung("freigegeben");
    await zeige(alt);
    const frage = dialogAntwort(true);
    await eingeben(stelle(), "Neue Stelle");
    await bisWahr(() => expect(stand.absender.stelle).toBe("Neue Stelle"));
    expect(stand.status).toBe("entwurf");
    expect(stand.freigabe).toEqual({});
    expect(stand.beziehungen).toEqual([{ art: "berichtigung_von", meldung_id: alt.meldung_id }]);
    expect(stand.meldung_id).not.toBe(alt.meldung_id);
    expect(status()).toContain("Neue Fassung angelegt (Berichtigung)");
    const id = stand.meldung_id;
    await eingeben(stelle(), "Neue Stelle 2");
    expect(stand.absender.stelle).toBe("Neue Stelle 2");
    expect(stand.meldung_id).toBe(id);
    expect(frage).toHaveBeenCalledTimes(1);
  });

  it("bietet Berichtigen, Fortschreiben und Abbrechen mit dem ersten Fokus; Tab bleibt im Dialog", async () => {
    const alt = meldung("freigegeben");
    await zeige(alt);
    dialogeOffenLassen();
    await eingeben(stelle(), "Neue Stelle");
    expect([...dialog()!.querySelectorAll("button")].map((b) => b.textContent)).toEqual(["Abbrechen", "Fortschreiben", "Berichtigen"]);
    const folge = [document.activeElement?.textContent];
    for (const shiftKey of [false, false, false, true]) {
      dialog()!.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", shiftKey, bubbles: true, cancelable: true }));
      folge.push(document.activeElement?.textContent);
    }
    expect(folge).toEqual(["Abbrechen", "Fortschreiben", "Berichtigen", "Abbrechen", "Berichtigen"]);
    expect(stand).toEqual(alt); // bis zur Antwort unverändert
    await klick(knopf("Fortschreiben", dialog()!));
    await bisWahr(() => expect(stand.absender.stelle).toBe("Neue Stelle"));
    expect(stand.beziehungen).toEqual([{ art: "fortschreibung_von", meldung_id: alt.meldung_id }]);
    expect(stand.meldezeitpunkt).not.toBe(alt.meldezeitpunkt);
    expect(status()).toContain("Meldezeitpunkt steht auf jetzt");
  });

  it("Abbrechen lässt Meldung und Feld unverändert; die nächste Änderung fragt wieder", async () => {
    const alt = meldung("freigegeben");
    await zeige(alt);
    const frage = dialogAntwort(false);
    stelle().focus();
    await eingeben(stelle(), "Neue Stelle");
    await takt();
    expect(stand).toEqual(alt);
    expect(stelle().value).toBe(alt.absender.stelle);
    expect(document.activeElement).toBe(stelle());
    await eingeben(stelle(), "Neue Stelle");
    await takt();
    expect(frage).toHaveBeenCalledTimes(2);
    expect(stand).toEqual(alt);
  });

  it("eine nur eingetragene Freigabe entfällt bei inhaltlicher Änderung ohne Rückfrage; die Kennung bleibt", async () => {
    const alt = meldung("entwurf");
    await zeige(alt);
    const frage = dialogAntwort(true);
    await eingeben(stelle(), "Neue Stelle");
    expect(frage).not.toHaveBeenCalled();
    expect(stand.freigabe).toEqual({});
    expect(stand.meldung_id).toBe(alt.meldung_id);
    expect(stand.absender.stelle).toBe("Neue Stelle");
    expect(status()).toContain("Die eingetragene Freigabe ist entfernt");
  });

  it("nach „Final als JSON exportieren“ mit Freigabe fragt die nächste Änderung; ein Entwurf ändert daran nichts", async () => {
    const alt = meldung("entwurf");
    await zeige(alt);
    const frage = dialogAntwort(true);
    await schritt(/Prüfen und Exportieren/);
    await klick("Entwurf als JSON speichern");
    expect(stand.status).toBe("entwurf");
    await klick("Final als JSON exportieren");
    await bisWahr(() => expect(downloads).toHaveLength(2));
    const ausgabe = JSON.parse(downloads[1]!.inhalt);
    expect(ausgabe.status).toBe("freigegeben");
    await bisWahr(() => expect(stand).toEqual(ausgabe)); // Maske und Datei sind dieselbe Fassung
    // Zweite Ausgabe ohne Änderung: dieselbe Fassung, wortgleich
    await klick("Final als JSON exportieren");
    await bisWahr(() => expect(downloads).toHaveLength(3));
    expect(downloads[2]!.inhalt).toBe(downloads[1]!.inhalt);

    const vorher = frage.mock.calls.length;
    await schritt(/Absender und Zeitpunkt/);
    await absenderOeffnen();
    await eingeben(stelle(), "Neue Stelle");
    await bisWahr(() => expect(stand.absender.stelle).toBe("Neue Stelle"));
    expect(frage.mock.calls.length).toBe(vorher + 1);
    expect(stand.beziehungen).toEqual([{ art: "berichtigung_von", meldung_id: alt.meldung_id }]);
    await schritt(/Prüfen und Exportieren/);
    await klick("Final als JSON exportieren");
    await bisWahr(() => expect(downloads).toHaveLength(4));
    expect(JSON.parse(downloads[3]!.inhalt).status).toBe("zur_freigabe"); // ohne neue Zeichnung nicht freigegeben
  });
});
