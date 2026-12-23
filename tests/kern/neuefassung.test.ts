// Neue Fassung einer freigegebenen Meldung (EG-2026-W52-11, Entscheidung des Herausgebers vom 23.12.2026, Weg D). Soll nach
// docs/LEAD-MELDUNG-V2.md, Abschnitte 1, 2 und 6: Eine freigegebene Fassung bleibt unverändert; Berichtigung und
// Fortschreibung haben eine eigene meldung_id und verweisen auf die frühere.
import { describe, expect, it } from "vitest";
import { istAnders, istFreigegeben, istGezeichnet, istInhalt, neueFassung, ohneFreigabe } from "../../src/kern/neuefassung";
import { pruefeReferenzen } from "../../src/kern/meldung-v2.js";
import { pruefeGegenSchema } from "../../src/kern/validierung";
import { fassungsstand } from "../../src/lagebild/fassungen";
import { einlesen } from "../../src/lagebild/lagebild";
import { profilPflicht, V1_PROFIL } from "../support/dateien";
import { ilkaMeldung, ilkaMeldungV2 } from "../support/fixtures";

const JETZT = new Date("2026-10-14T16:05:00Z"); // 18:05 Uhr in Deutschland (Sommerzeit)
const FREIGABE = { name: "Leitung Lagezentrum", zeitpunkt: "2026-10-14T10:40+02:00" };
const ERFASST = { name: "Lagedienst", zeitpunkt: "2026-10-14T10:20+02:00" };
const freigegeben = () => ({ ...ilkaMeldungV2("TH"), status: "freigegeben", freigabe: { erfasst: ERFASST, freigegeben: FREIGABE } });

describe("EG-2026-W52-11: neue Fassung nach LEAD-Meldung-v2", () => {
  it("Berichtigung: Entwurf ohne Freigabe, eigene Kennung, ein Verweis, sonst derselbe Inhalt; das Original bleibt", async () => {
    const p = await profilPflicht("lead-beispiel");
    const alt = { ...freigegeben(), beziehungen: [{ art: "fortschreibung_von", meldung_id: "019a2b4c-0000-7000-8000-000000000001" }] };
    const vorher = structuredClone(alt);
    const neu = neueFassung(alt, p, "berichtigung_von", JETZT);
    expect(alt).toEqual(vorher);
    expect(neu.status).toBe("entwurf");
    expect(neu.freigabe).toEqual({});
    expect(neu.meldung_id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(neu.meldung_id).not.toBe(alt.meldung_id);
    expect(neu.beziehungen).toEqual([{ art: "berichtigung_von", meldung_id: alt.meldung_id }]);
    // Stand, Entstehung (KI-Kennzeichnung) und Inhalt bleiben
    for (const k of ["meldezeitpunkt", "meldezeitraum", "absender", "entstehung", "quellen", "sachverhalte"]) expect(neu[k], k).toEqual(alt[k]);
    expect(pruefeGegenSchema(p.schema, neu, p.ui)).toEqual([]);
    expect(pruefeReferenzen(neu).filter((b: { stufe: string }) => b.stufe === "fehler")).toEqual([]);
  });

  it("Fortschreibung: zusätzlich der Meldezeitpunkt jetzt, in Ortszeit mit Versatz", async () => {
    const p = await profilPflicht("lead-beispiel");
    const alt = freigegeben();
    const neu = neueFassung(alt, p, "fortschreibung_von", JETZT);
    expect(neu.beziehungen).toEqual([{ art: "fortschreibung_von", meldung_id: alt.meldung_id }]);
    expect(neu.meldezeitpunkt).toBe("2026-10-14T18:05+02:00");
    expect(neu.sachverhalte).toEqual(alt.sachverhalte);
  });

  it("die Auswertung erkennt die freigegebene Fassung als überholt, ohne Konflikt der Kennungen", async () => {
    const p = await profilPflicht("lead-beispiel");
    const alt = freigegeben();
    for (const art of ["berichtigung_von", "fortschreibung_von"] as const) {
      const neu = neueFassung(alt, p, art, JETZT);
      neu.sachverhalte[0].bezeichnung = "Geändert";
      const datei = (name: string, d: unknown) => ({ name, text: JSON.stringify(d), importiertAm: "2026-10-15T12:00:00Z" });
      const { eintraege } = einlesen([datei("alt.json", alt), datei("neu.json", neu)], p);
      const stand = fassungsstand(eintraege, p);
      expect(stand.ketten).toEqual([]);
      expect([...stand.meldungen.values()].map((u) => [u.art, u.durch.name])).toEqual([[art, "neu.json"]]);
    }
  });
});

describe("EG-2026-W52-11: Freigabe erkennen und entfernen", () => {
  it("v2: freigegeben nach dem Status, gezeichnet mit Name und Zeitpunkt; Entfernen lässt die Kennung und „Erfasst“", async () => {
    const p = await profilPflicht("lead-beispiel");
    const d = freigegeben();
    expect(istFreigegeben(d, p)).toBe(true);
    for (const status of ["entwurf", "zur_freigabe", "zurueckgezogen"]) expect(istFreigegeben({ ...d, status }, p), status).toBe(false);
    expect(istGezeichnet({ ...d, freigabe: { freigegeben: { ...FREIGABE, zeitpunkt: null } } }, p)).toBe(false);
    expect(istGezeichnet({ ...d, freigabe: { freigegeben: { ...FREIGABE, name: " " } } }, p)).toBe(false);
    const ohne = ohneFreigabe({ ...d, status: "entwurf" }, p);
    expect(ohne.freigabe).toEqual({ erfasst: ERFASST });
    expect(ohne.meldung_id).toBe(d.meldung_id);
  });

  it("v1: final und gezeichnet; aufgehoben werden Freigabe und Versand, ohne Kennung und Verweis", async () => {
    const p = await profilPflicht(V1_PROFIL);
    const z = (name: string) => ({ name, datum: "2026-10-14", hz: "" });
    const d = { ...ilkaMeldung("HE"), _status: "final", freigabe: { erfassung: z("A"), freigabe: z("B"), versand: z("C") } };
    expect(istFreigegeben(d, p)).toBe(true);
    expect(istFreigegeben({ ...d, freigabe: { ...d.freigabe, freigabe: z("") } }, p)).toBe(false);
    const neu = neueFassung(d, p, "berichtigung_von", JETZT);
    const leer = { name: "", datum: "", hz: "" };
    expect(neu).toEqual({ ...d, _status: "Entwurf", freigabe: { erfassung: z("A"), freigabe: leer, versand: leer } });
  });

  it("Inhalt ist alles außer dem Freigabeblock; leerer Text, null und fehlend sind keine Änderung", async () => {
    const p = await profilPflicht("lead-beispiel");
    expect(istInhalt(["freigabe", "freigegeben", "name"], p)).toBe(false);
    expect(istInhalt(["sachverhalte", 0, "bezeichnung"], p)).toBe(true);
    expect(istAnders(null, "")).toBe(false);
    expect(istAnders(undefined, null)).toBe(false);
    expect(istAnders({ a: 1 }, { a: 1 })).toBe(false);
    expect(istAnders("a", "b")).toBe(true);
    expect(istAnders(0, null)).toBe(true);
  });
});
