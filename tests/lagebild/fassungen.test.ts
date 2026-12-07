// @vitest-environment jsdom
// Fassungen im Lagebild (KL-2026-W49-01, Freigabe des Herausgebers vom 07.12.2026, Variante A, Dringlichkeit hoch): je
// Sachverhalt der aktuelle Stand über `beziehungen` (fortschreibung_von, berichtigung_von), überholte Fassungen erhalten
// und gekennzeichnet, aber nicht in Zählung, Redaktionscheck und Vorschlag der Übergabe; Kettenbefunde im Redaktionscheck.
// Unabhängiges Soll: von Hand gebaute Verläufe aus der festen Beispielmeldung TH 10:30 (zwei Sachverhalte K1, K2) mit
// von Hand gezählten Ergebnissen; kein Zufall.
import { readFileSync } from "node:fs";
import React from "react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { aktuelleSachverhalte, alleSachverhalte, einlesen, kennzahlen, type LagebildDatei } from "../../src/lagebild/lagebild";
import { fassungsstand, type KettenArt } from "../../src/lagebild/fassungen";
import { befundListe, redaktionscheck } from "../../src/lagebild/redaktion";
import { rohtabelle } from "../../src/lagebild/ausgabe";
import { LagebildUebergabe } from "../../src/ui/lagebild/Uebergabe";
import { aushaengen, einhaengen, reactUmgebung } from "../support/dom";
import { repoPfad } from "../support/dateien";
import { v2Profil } from "../support/v2profil";

const TH = () =>
  JSON.parse(readFileSync(repoPfad("formate/lead-meldung-v2/beispiele/LEAD-Meldung-v2_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json"), "utf-8"));
const K1 = "DE-TH-20261014-K7QM";
const K2 = "DE-TH-20261014-P5VN";
const ID_A = "019a2b4c-6d10-7e3a-9f21-5c8d4e7a1b20";
const ID_B = "019a2b4c-6d10-7e3a-9f21-5c8d4e7a1b21";
const ID_C = "019a2b4c-6d10-7e3a-9f21-5c8d4e7a1b22";
const datei = (name: string, d: unknown): LagebildDatei => ({ name, text: JSON.stringify(d), importiertAm: "2026-10-15T12:00:00Z" });

/** Folgefassung der Beispielmeldung: neue ID, Beziehung, späterer Meldezeitpunkt, Beurteilung von K1 geändert */
function folge(id: string, art: "fortschreibung_von" | "berichtigung_von", von: string, zeit: string, stufeK1: string, ohne?: string): any {
  const m = TH();
  m.meldung_id = id;
  m.beziehungen = [{ art, meldung_id: von }];
  m.meldezeitpunkt = zeit;
  m.sachverhalte = m.sachverhalte.filter((sv: any) => sv.kennung !== ohne);
  const k1 = m.sachverhalte.find((sv: any) => sv.kennung === K1);
  if (k1) k1.bewertung.beurteilung.stufe = stufeK1;
  return m;
}

/** Verlauf: Erstmeldung A (10:30), Fortschreibung B (14:00), Berichtigung C von B (15:00) */
const VERLAUF = () => [
  datei("a.json", TH()),
  datei("b.json", folge(ID_B, "fortschreibung_von", ID_A, "2026-10-14T14:00+02:00", "erheblich")),
  datei("c.json", folge(ID_C, "berichtigung_von", ID_B, "2026-10-14T15:00+02:00", "kritisch")),
];

let p: any;
beforeAll(async () => {
  reactUmgebung();
  p = await v2Profil("land");
});
afterEach(aushaengen);

const lies = (dateien: LagebildDatei[]) => einlesen(dateien, p).eintraege;
const arten = (dateien: LagebildDatei[]) => fassungsstand(lies(dateien), p).ketten.map((k) => k.art);

describe("Fassungen im Lagebild (KL-2026-W49-01)", () => {
  it("KL-2026-W49-01: Verlauf aus Erstmeldung, Fortschreibung und Berichtigung – je Sachverhalt ein aktueller Stand", () => {
    const e = lies(VERLAUF());
    const stand = fassungsstand(e, p);
    expect(stand.ketten).toEqual([]);
    const name = (id: string) => e.find((x) => x.id === id)!.name;
    // A und B ganz überholt, A durch die Fortschreibung B, B durch die Berichtigung C
    expect([...stand.meldungen].map(([id, u]) => [name(id), u.durch.name, u.art])).toEqual([
      ["a.json", "b.json", "fortschreibung_von"],
      ["b.json", "c.json", "berichtigung_von"],
    ]);
    const alle = alleSachverhalte(e, p);
    expect(alle).toHaveLength(6);
    const aktuell = aktuelleSachverhalte(e, p);
    expect(aktuell.map((s) => [s.eintrag.name, s.sv.kennung, s.beurteilung])).toEqual([
      ["c.json", K1, "kritisch"],
      ["c.json", K2, "erheblich"],
    ]);
    // Überholte Fassungen bleiben erhalten und gekennzeichnet
    expect(alle.filter((s) => s.ueberholt).map((s) => `${s.eintrag.name}:${s.sv.kennung}`)).toEqual([
      `a.json:${K1}`,
      `a.json:${K2}`,
      `b.json:${K1}`,
      `b.json:${K2}`,
    ]);
    // Zählung nur über aktuelle Stände: zwei Sachverhalte, nicht sechs; „kritisch“ einmal
    const kz = kennzahlen(e, p);
    expect(kz.sachverhalte).toBe(2);
    expect(kz.ueberholt).toBe(4);
    expect(kz.meldungen).toBe(3);
  });

  it("KL-2026-W49-01: Rohtabelle führt alle Fassungen mit Spalte „Fassung“; ohne überholte Fassung keine Spalte", () => {
    const t = rohtabelle(lies(VERLAUF()), p);
    expect(t[0]!.at(-1)).toBe("Fassung");
    expect(t.slice(1).map((z) => z.at(-1))).toEqual([
      "überholt (Fortschreibung)",
      "überholt (Fortschreibung)",
      "überholt (Berichtigung)",
      "überholt (Berichtigung)",
      "aktuell",
      "aktuell",
    ]);
    expect(rohtabelle(lies([datei("a.json", TH())]), p)[0]).not.toContain("Fassung");
  });

  it("KL-2026-W49-01: erkannt über die Beziehungen, nicht über den Zeitstempel", () => {
    // B ist zeitlich jünger als A, nennt A aber nicht: beide bleiben aktuell (keine stille Auflösung über die Zeit)
    const ohne = folge(ID_B, "fortschreibung_von", ID_A, "2026-10-14T14:00+02:00", "erheblich");
    delete ohne.beziehungen;
    const e = lies([datei("a.json", TH()), datei("b.json", ohne)]);
    expect(aktuelleSachverhalte(e, p)).toHaveLength(4);
    // Der bisherige Befund „Fortschreibung (Kennung)“ bleibt dann zu klären
    expect(redaktionscheck(e, p, "2026-10-20", new Date("2026-10-14T16:00:00Z")).kennungen.filter((k) => k.art === "fortschreibung")).toHaveLength(2);
  });

  it("KL-2026-W49-01: Redaktionscheck ohne Befunde aus überholten Fassungen, formal aufgelöste Fortschreibung ohne Befund", () => {
    const e = lies(VERLAUF());
    const red = redaktionscheck(e, p, "2026-10-20", new Date("2026-10-14T16:00:00Z"));
    expect(red.kennungen.filter((k) => k.art === "fortschreibung")).toEqual([]);
    expect(red.ketten).toEqual([]);
    // Jeder Befund mit Sachverhalt stammt aus der aktuellen Fassung c.json (Meldungsbefunde der Quellen ausgenommen)
    const mitSv = [...red.zeit.map((z) => z.sv), ...red.kern.map((k) => k.sv), ...red.nachlauf, ...red.gruppen.flatMap((g) => g.liste)];
    expect(mitSv.length).toBeGreaterThan(0);
    expect(mitSv.every((s) => s.eintrag.name === "c.json")).toBe(true);
  });

  it("KL-2026-W49-01: Kettenbefunde – je Art ein konstruierter Fall", () => {
    const B = (zeit = "2026-10-14T14:00+02:00") => folge(ID_B, "fortschreibung_von", ID_A, zeit, "erheblich");
    const fall: [KettenArt, LagebildDatei[]][] = [
      // gleiche meldung_id, anderer Inhalt (Zeitstempel entstehung.erstellt ausgenommen)
      ["id_konflikt", [datei("a.json", TH()), datei("a2.json", { ...TH(), meldezeitpunkt: "2026-10-14T11:30+02:00" })]],
      // zwei Fortschreibungen derselben Vormeldung
      [
        "verzweigung",
        [datei("a.json", TH()), datei("b.json", B()), datei("b2.json", folge(ID_C, "fortschreibung_von", ID_A, "2026-10-14T15:00+02:00", "kritisch"))],
      ],
      // Fortschreibung einer berichtigten Fassung (B ist durch C berichtigt, D schreibt B fort)
      [
        "fortschreibung_berichtigter",
        [
          datei("a.json", TH()),
          datei("b.json", B()),
          datei("c.json", folge(ID_C, "berichtigung_von", ID_B, "2026-10-14T15:00+02:00", "kritisch")),
          datei("d.json", folge("019a2b4c-6d10-7e3a-9f21-5c8d4e7a1b23", "fortschreibung_von", ID_B, "2026-10-14T18:00+02:00", "kritisch")),
        ],
      ],
      // beide Beziehungsarten in einer Meldung
      [
        "beide_arten",
        [
          datei("a.json", TH()),
          datei("b.json", {
            ...B(),
            beziehungen: [
              { art: "fortschreibung_von", meldung_id: ID_A },
              { art: "berichtigung_von", meldung_id: ID_A },
            ],
          }),
        ],
      ],
      // Fortschreibung durch eine andere Stelle
      ["andere_stelle", [datei("a.json", TH()), datei("b.json", { ...B(), absender: { ...TH().absender, stelle: "Landkreis Sonneberg, Stab" } })]],
      // Folgemeldung nach Abschluss
      [
        "nach_abschluss",
        [
          datei(
            "a.json",
            (() => {
              const a = TH();
              a.sachverhalte[0].bewertung.abschluss = { ende: "2026-10-14T10:00+02:00", offene_punkte: [], nachsorge: "keine" };
              return a;
            })(),
          ),
          datei("b.json", B()),
        ],
      ],
      // Sachverhalt in der Folgemeldung nicht mehr enthalten
      ["nicht_fortgeschrieben", [datei("a.json", TH()), datei("b.json", folge(ID_B, "fortschreibung_von", ID_A, "2026-10-14T14:00+02:00", "erheblich", K2))]],
      // Kreisbezug: A nennt B als Vorgänger, B nennt A
      ["kreis", [datei("a.json", { ...TH(), beziehungen: [{ art: "fortschreibung_von", meldung_id: ID_B }] }), datei("b.json", B())]],
    ];
    for (const [art, dateien] of fall) expect(arten(dateien), art).toContain(art);
    // Ohne Fehlbildung kein Kettenbefund
    expect(arten(VERLAUF())).toEqual([]);
  });

  it("KL-2026-W49-01: nicht fortgeschriebener Sachverhalt bleibt aktuell; Befund im Redaktionscheck (Abschnitt 3, zu klären)", () => {
    const e = lies([datei("a.json", TH()), datei("b.json", folge(ID_B, "fortschreibung_von", ID_A, "2026-10-14T14:00+02:00", "erheblich", K2))]);
    expect(aktuelleSachverhalte(e, p).map((s) => `${s.eintrag.name}:${s.sv.kennung}`)).toEqual([`a.json:${K2}`, `b.json:${K1}`]);
    const red = redaktionscheck(e, p, "2026-10-20", new Date("2026-10-14T16:00:00Z"));
    const zeilen = befundListe(red, p).filter((b) => b.schluessel.startsWith("3c|"));
    expect(zeilen).toEqual([expect.objectContaining({ abschnitt: 3, klasse: "warn", bezug: K2 })]);
    expect(zeilen[0]!.text).toMatch(/fehlt in der Folgemeldung/);
    // ID-Konflikt ist ein Fehler
    const k = redaktionscheck(lies([datei("a.json", TH()), datei("a2.json", { ...TH(), meldezeitpunkt: "2026-10-14T11:30+02:00" })]), p, "2026-10-20");
    expect(
      befundListe(k, p)
        .filter((b) => b.schluessel.startsWith("3c|id_konflikt"))
        .map((b) => b.klasse),
    ).toEqual(["alert"]);
  });

  it("KL-2026-W49-01: gleiche meldung_id, gleicher Inhalt bis auf entstehung.erstellt – kein Konflikt", () => {
    const a2 = TH();
    a2.entstehung = { ...(a2.entstehung ?? {}), erstellt: "2026-10-14T10:31+02:00" };
    expect(arten([datei("a.json", TH()), datei("a2.json", a2)])).toEqual([]);
  });

  it("KL-2026-W49-01: Übergabe an die KI-Verdichtung wählt ganz überholte Fassungen nicht vor und nennt den Grund", async () => {
    const e = lies(VERLAUF());
    const stand = fassungsstand(e, p);
    await einhaengen(
      React.createElement(LagebildUebergabe, {
        profil: p,
        eintraege: e,
        eigen: () => false,
        ueberholt: (x) => (stand.meldungen.has(x.id) ? "überholt" : undefined),
        dateiZu: (x) => ({ name: x.id, text: "{}" }),
        uebergeben: () => {},
        abbrechen: () => {},
      }),
    );
    const kaesten = [...document.querySelectorAll<HTMLInputElement>('.lb-auswahl input[type="checkbox"]')];
    expect(kaesten.map((k) => k.checked)).toEqual(e.map((x) => !stand.meldungen.has(x.id)));
    expect(kaesten.filter((k) => k.checked)).toHaveLength(1);
    expect(document.querySelector(".lb-auswahl")?.textContent).toMatch(/überholt; nicht vorausgewählt/);
  });
});
