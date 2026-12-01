import { describe, expect, it } from "vitest";
import { profil, profilPflicht, V1_PROFIL } from "../support/dateien";
import { ilkaMeldung } from "../support/fixtures";
import { STANDARD } from "../../src/pipeline/einstellungen";
import {
  abschnitte,
  bereinigeAbsatz,
  fingerabdruck,
  kurzfassungAnweisung,
  kurzfassungErstellen,
  kurzfassungSchema,
  kurzfassungsFingerabdruck,
  meldungFuerKurzfassung,
  fruehesteFrist,
  fristen,
  fristenText,
  GRENZEN,
  herkunftsliste,
  STANDARD_ANWEISUNG,
  entwurfsVermerk,
  kurzfassungText,
  woerter,
} from "../../src/pipeline/kurzfassung";
import type { Meldung } from "../../src/kern/typen";
import { leereNutzung } from "../../src/anbieter/typen";
import { llmAntwort, skriptAnbieter } from "../support/anbieter";

const th = ilkaMeldung("TH"); // zwei Sachverhalte

/** Anbieter mit genau einer Antwort (Kosten 0,02 USD); ein zweiter Aufruf schlägt fehl */
const attrappe = (text: string) => skriptAnbieter([llmAntwort(text, { inhalt: [], nutzung: leereNutzung(), kostenUsd: 0.02, dauerMs: 1 })]);

describe("Management Summary", () => {
  it("leitet die Abschnitte aus den Analysefeldern des Profils ab", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    expect(abschnitte(p!).map((a) => a.label)).toEqual([
      "Lage & Ereignis",
      "Risiken & Auswirkungen",
      "Maßnahmen & Handlungsempfehlungen",
      "Abhängigkeiten & Interdependenzen",
    ]);
    const s: any = kurzfassungSchema(p!);
    expect(s.required).toEqual(["kernaussage", "abschnitte", "kurztitel"]);
    expect(s.properties.abschnitte.required).toEqual(["lage_ereignis", "risiken_auswirkungen", "massnahmen_empfehlungen", "abhaengigkeiten_interdependenzen"]);
    expect(kurzfassungAnweisung(p!)).not.toMatch(/\{\{|\[nicht angegeben\]/);
    expect(kurzfassungAnweisung(p!)).toContain("einer einzigen, konsolidierten Gesamtfassung");
  });

  it("entfernt Quellenverweise und URLs", () => {
    expect(bereinigeAbsatz("Die Lage ist stabil [Q1, Q3]. Mehr unter https://x.de/a.").text).toBe("Die Lage ist stabil. Mehr unter");
    expect(bereinigeAbsatz("Ohne Verweis.").entfernt).toBe(false);
  });

  it("erkennt Änderungen am Inhalt, nicht an der Freigabe", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const a = fingerabdruck(meldungFuerKurzfassung(th, p!));
    const b = structuredClone(th);
    b.freigabe.freigabe.name = "Jemand";
    expect(fingerabdruck(meldungFuerKurzfassung(b, p!))).toBe(a);
    b.sachverhalte[0].analyse.lage_ereignis += " Neu.";
    expect(fingerabdruck(meldungFuerKurzfassung(b, p!))).not.toBe(a);
  });

  it("baut eine konsolidierte Leitungsfassung mit Beurteilungen und frühester Frist", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const antwortJson = {
      kernaussage: "Rund 10.000 Menschen sind ohne Strom; die Notstrompuffer reichen nur mit Nachbetankung [Q2].",
      abschnitte: {
        lage_ereignis: "Im Landkreis Sonneberg fehlt Strom. Die Wiederversorgung ist für den 16.10.2026 angekündigt.",
        risiken_auswirkungen: "Pflege und Wasser hängen am Notstrom.",
        massnahmen_empfehlungen: "Der Landkreis sollte die Nachbetankung bis 15.10.2026, 12:00 Uhr bestätigen.",
        abhaengigkeiten_interdependenzen: "Strom koppelt an Notruf, Pflege und Trinkwasser.",
      },
      kurztitel: ["Sturmschäden Thüringer Wald", "Stromausfall Sonneberg"],
    };
    const att = attrappe(JSON.stringify(antwortJson));
    const k = await kurzfassungErstellen(p!, th, att, STANDARD);
    expect(att.anfragen[0].jsonSchema).toBeTruthy();
    // Höchstzahl Ausgabetoken aus den Einstellungen wie für alle KI-Aufrufe (0.4.25)
    expect(att.anfragen[0].maxTokens).toBe(128000);
    expect(k.eintrag.anfrage?.maxTokens).toBe(128000);
    expect(att.anfragen[0].werkzeuge).toBeUndefined();
    expect(String(att.anfragen[0].nachrichten[0].content)).not.toContain('"quellen"');
    const zeilen = k.text.split("\n");
    expect(zeilen[0]).toMatch(/^Management Summary – Thüringer Ministerium/);
    expect(zeilen[2]).toBe("Rund 10.000 Menschen sind ohne Strom; die Notstrompuffer reichen nur mit Nachbetankung.");
    expect(k.text).toContain(`• Sturmschäden Thüringer Wald: ${th.sachverhalte[0].sofort.beurteilung}, ${th.sachverhalte[0].sofort.tendenz}`);
    expect(k.text).toContain(`• Stromausfall Sonneberg: ${th.sachverhalte[1].sofort.beurteilung}`);
    expect(k.text).toContain("Risiken & Auswirkungen: Pflege und Wasser hängen am Notstrom.");
    // Eigene Zeile „Bewertung & Tendenz“, Abschnitte durch Leerzeilen getrennt
    expect(k.text).toContain("\n\nBewertung & Tendenz:\n• Sturmschäden");
    expect(k.text).toMatch(/\n\nLage & Ereignis: .*\n\nRisiken & Auswirkungen: /);
    expect(k.text).toMatch(/\nHandlungsrelevant bis: \d{2}\.\d{2}\.\d{4}/);
    expect(k.text).not.toMatch(/\[Q/);
    expect(k.hinweise.join(" ")).toMatch(/Quellenverweise/);
    expect(woerter(k.text)).toBeLessThan(160);

    const lang = { ...antwortJson, kurztitel: ["A"], abschnitte: { ...antwortJson.abschnitte, lage_ereignis: "Eins. Zwei. Drei." } };
    const z = await kurzfassungErstellen(p!, th, attrappe(JSON.stringify(lang)), STANDARD);
    expect(z.hinweise.join(" ")).toMatch(/mehr als 2 Sätzen/);
    expect(z.hinweise.join(" ")).toMatch(/2 Sachverhalt/);
  });

  it("weist Bewertung & Tendenz bei einem Sachverhalt in einer eigenen Zeile aus", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const eins = { ...th, sachverhalte: [th.sachverhalte[1]] };
    const antwort = {
      kernaussage: "K.",
      abschnitte: { lage_ereignis: "L.", risiken_auswirkungen: "R.", massnahmen_empfehlungen: "M.", abhaengigkeiten_interdependenzen: "A." },
      kurztitel: ["Stromausfall Sonneberg"],
    };
    const k = await kurzfassungErstellen(p!, eins, attrappe(JSON.stringify(antwort)), STANDARD);
    const sv = th.sachverhalte[1].sofort;
    expect(k.text).toContain(`K.\n\nBewertung & Tendenz: ${sv.beurteilung}, ${sv.tendenz}\n\nLage & Ereignis: L.\n\nRisiken & Auswirkungen: R.\n\nMaßnahmen`);
    expect(k.text).not.toContain("•");
    expect(k.text).not.toContain("Stromausfall Sonneberg:");
  });

  it("übernimmt alle Fristen vollständig, früheste zuerst, und kennzeichnet überfällige", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const m = structuredClone(th);
    m.meldezeitpunkt = "2026-10-14T10:30";
    m.sachverhalte[0].sofort.bewertung_text =
      "Kernaussage.\nHandlungsrelevant bis: 16.10.2026 09:00 – Freigabe Landesstraßen, Straßenbauamt – nur falls Nachsturm ausbleibt; Grundlage: Lagemeldung [Q2]";
    m.sachverhalte[1].sofort.bewertung_text =
      "Kernaussage.\nHandlungsrelevant bis: 15.10.2026 12:00 – Nachbetankung Pflegeheime, Landkreis (Puffer bis 20:00 Uhr); Grundlage: Landratsamt [Q3]\nHandlungsrelevant bis: 14.10.2026 08:00 – Rückmeldung Notruf, Leitstelle\nHandlungsrelevant bis: 17.10.2026 – Abschlussbericht";
    const f = fristen(m, p!);
    expect(f.map((x) => x.text)).toEqual([
      "14.10.2026 08:00 – Rückmeldung Notruf, Leitstelle",
      "15.10.2026 12:00 – Nachbetankung Pflegeheime, Landkreis (Puffer bis 20:00 Uhr)",
      "16.10.2026 09:00 – Freigabe Landesstraßen, Straßenbauamt – nur falls Nachsturm ausbleibt",
      "17.10.2026 – Abschlussbericht",
    ]);
    expect(f.map((x) => x.ueberfaellig)).toEqual([true, false, false, false]);
    const text = fristenText(m, p!);
    expect(text.split("\n")[0]).toBe("Handlungsrelevant bis:");
    expect(text).toContain("• 14.10.2026 08:00 – Rückmeldung Notruf, Leitstelle – vor dem Meldestand abgelaufen; Erledigung prüfen");
    expect(text).toContain("(Puffer bis 20:00 Uhr)");
    expect(text).toContain("nur falls Nachsturm ausbleibt");
    expect(text).toContain(`• weitere 1 Frist(en) in der Meldung`);
    expect(text.split("\n").filter((z) => z.startsWith("• ")).length).toBe(GRENZEN.fristenMax + 1);
    expect(text).not.toMatch(/Grundlage|\[Q/);
  });

  // Soll: SOP-LEAD A.4 (je Frist eine eigene Zeile) und A.7.3 (keine unabhängige Aufgabe geht verloren); t0 14.10.2026 14:00
  it("GK-2026-W44-01: zwei Fristen in eigenen Zeilen bleiben mit eigenem Termin und Überfälligkeitsstatus erhalten", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const m = structuredClone(th);
    m.meldezeitpunkt = "2026-10-14T14:00";
    m.sachverhalte = [m.sachverhalte[0]];
    m.sachverhalte[0].sofort.bewertung_text =
      "Kernaussage.\nHandlungsrelevant bis: 14.10.2026 12:00 – Abstimmung Notstromversorgung, Landkreis; Grundlage: Lagemeldung [Q1]\nHandlungsrelevant bis: 16.10.2026 12:00 – Rückmeldung Kraftstoffbedarf, Gemeinden; Grundlage: Landratsamt [Q2]";
    const f = fristen(m, p!);
    expect(f.map((x) => [x.text, x.ueberfaellig])).toEqual([
      ["14.10.2026 12:00 – Abstimmung Notstromversorgung, Landkreis", true],
      ["16.10.2026 12:00 – Rückmeldung Kraftstoffbedarf, Gemeinden", false],
    ]);
    const text = fristenText(m, p!);
    expect(text).toContain("Abstimmung Notstromversorgung");
    expect(text).toContain("Rückmeldung Kraftstoffbedarf");
  });

  it("GK-2026-W44-01: zwei Fristen in einer Zeile (entgegen A.4) werden gekennzeichnet; der erste Grundlagenvermerk entfernt die zweite Aufgabe nicht", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const m = structuredClone(th);
    m.meldezeitpunkt = "2026-10-14T14:00";
    m.sachverhalte = [m.sachverhalte[0]];
    m.sachverhalte[0].sofort.bewertung_text =
      "Kernaussage.\nHandlungsrelevant bis: 14.10.2026 12:00 – Abstimmung Notstromversorgung, Landkreis; Grundlage: Lagemeldung [Q1]; 16.10.2026 12:00 – Rückmeldung Kraftstoffbedarf, Gemeinden; Grundlage: Landratsamt [Q2]";
    const f = fristen(m, p!);
    expect(f).toHaveLength(1);
    expect(f[0]!.text).toBe(
      "14.10.2026 12:00 – Abstimmung Notstromversorgung, Landkreis; 16.10.2026 12:00 – Rückmeldung Kraftstoffbedarf, Gemeinden (mehrere Fristen in einer Zeile, Berichtigung nötig)",
    );
    expect(fristenText(m, p!)).not.toMatch(/Grundlage|\[Q/);
  });

  it("kennzeichnet Entwürfe im Kopf und verschiebt Kurztitel bei falscher Anzahl nicht", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const m = structuredClone(th);
    m._status = "Entwurf";
    const k = { kernaussage: "K.", abschnitte: {}, kurztitel: ["Nur ein Titel"] };
    const text = kurzfassungText(m, p!, k);
    expect(text.split("\n")[0]).toMatch(/· ENTWURF – Meldung nicht freigegeben$/);
    expect(text).not.toContain("Nur ein Titel");
    expect(text).toContain(`• ${m.sachverhalte[1].bezeichnung.slice(0, 20)}`);
    expect(kurzfassungText(th, p!, k).split("\n")[0]).not.toMatch(/ENTWURF/);
  });

  it("DK-2026-W49-01: Vermerk nach LEAD-Meldung-v2 entfällt erst mit dem Status „freigegeben“", async () => {
    const p = await profilPflicht("lead-beispiel");
    expect(p.ui.rollen.status_final).toBe("zur_freigabe");
    expect(p.ui.rollen.status_freigegeben).toBe("freigegeben");
    const mit = (status: string) => ({ status }) as unknown as Meldung;
    expect(entwurfsVermerk(mit("entwurf"), p)).toBe("ENTWURF – Meldung nicht freigegeben");
    expect(entwurfsVermerk(mit("zur_freigabe"), p)).toBe("ENTWURF – Meldung nicht freigegeben");
    expect(entwurfsVermerk(mit("freigegeben"), p)).toBe("");
    // v1 ohne Rolle status_freigegeben: wie bisher der finale Status
    const v1 = await profilPflicht(V1_PROFIL);
    expect(v1.ui.rollen.status_freigegeben).toBeUndefined();
    expect(entwurfsVermerk({ _status: v1.ui.rollen.status_final } as unknown as Meldung, v1)).toBe("");
  });

  it("gibt der KI eine Herkunftsliste ohne URLs mit und hält die Richtwerte konsistent", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const ni = ilkaMeldung("NI");
    const h = herkunftsliste(ni, p!);
    expect(h).toContain("[Q4] B – Verteilnetzbetreiber Netzgebiet Harz");
    expect(h.join(" ")).not.toMatch(/https?:|Zugriff/);
    const att = attrappe(JSON.stringify({ kernaussage: "K.", abschnitte: {}, kurztitel: [] }));
    await kurzfassungErstellen(p!, ni, att, STANDARD);
    expect(String(att.anfragen[0].nachrichten[0].content)).toContain("Herkunft der Angaben");
    const a = kurzfassungAnweisung(p!);
    expect(a).toContain(`rund ${GRENZEN.woerterZiel} Wörter`);
    expect(a).toContain(`höchstens ${GRENZEN.woerterGesamt}`); // AV-2026-W43-36: Obergrenze statt Toleranz
    expect(STANDARD_ANWEISUNG).toContain(`höchstens ${GRENZEN.woerterGesamt}`);
    // AV-2026-W43-40: „Klärungsbedarf:“ nur bei Widersprüchen, in Arbeitsanweisung und Standardfassung
    expect(a).toContain("„Klärungsbedarf:“ steht nur bei einem solchen Widerspruch, nie für offene Prüfaufgaben oder Fristen");
    expect(STANDARD_ANWEISUNG).toContain("„Klärungsbedarf:“ nur bei einem wesentlichen Widerspruch der Meldung, nie für offene Prüfaufgaben oder Fristen");
    expect(a).toContain(`mehr als ${GRENZEN.woerterSatzHinweis} Wörtern`);
  });

  it("findet die früheste Frist", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    expect(fruehesteFrist(th, p!)).toMatch(/^Handlungsrelevant bis: /);
    expect(fruehesteFrist({ ...th, sachverhalte: [] }, p!)).toBe("");
  });
});

describe("F08: Fingerabdruck der Management Summary", () => {
  it("ändert sich mit der Herkunft der Angaben, nicht mit der Freigabe", async () => {
    const p = (await profil(V1_PROFIL)).profil!;
    const a = ilkaMeldung("Bund");
    a.quellen = "[Q1] A – Betreiber A (2026): Lage [Zugriff: 20.10.2026]";
    const b = structuredClone(a);
    b.quellen = "[Q1] A – Betreiber B (2026): Lage [Zugriff: 20.10.2026]";
    expect(herkunftsliste(a, p)).not.toEqual(herkunftsliste(b, p));
    expect(kurzfassungsFingerabdruck(b, p)).not.toBe(kurzfassungsFingerabdruck(a, p));

    const c = structuredClone(a);
    if (c.freigabe?.freigabe) c.freigabe.freigabe.name = "Jemand";
    expect(kurzfassungsFingerabdruck(c, p)).toBe(kurzfassungsFingerabdruck(a, p));
  });

  it("ändert sich mit der Arbeitsanweisung der Kurzfassung", async () => {
    const p = (await profil(V1_PROFIL)).profil!;
    const d = ilkaMeldung("Bund");
    const pfad = p.manifest.anweisungen?.kurzfassung;
    expect(pfad).toBeTruthy();
    const anders = { ...p, dateien: { ...p.dateien, [pfad!]: p.dateien[pfad!] + "\nZusatz." } };
    expect(kurzfassungsFingerabdruck(d, anders)).not.toBe(kurzfassungsFingerabdruck(d, p));
  });
});

// LEAD-Eingabehilfen (Umsetzungsbeschreibung vom 21.10.2026, A11): keine offenen Stellen in der Fassung
describe("Management Summary: Fristen aus Vorlagen mit offenen Stellen", () => {
  it("offene Stellen samt Trennzeichen entfallen, die Frist ist als unvollständig gekennzeichnet", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const m = ilkaMeldung("HE");
    m.sachverhalte[0].sofort.bewertung_text =
      "Kernaussage: Z.\nHandlungsrelevant bis: 22.10.2026 12:00 – ⟦Aufgabe, Adressat⟧ – ⟦Bedingung, falls zutreffend⟧; Grundlage: ⟦Quellenverweis⟧";
    const f = fristen(m, p!);
    expect(f.map((x) => x.text)).toEqual(["22.10.2026 12:00 (Angaben unvollständig)"]);
  });

  it("eine Frist ohne lesbares Datum entfällt wie bisher", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const m = ilkaMeldung("HE");
    m.sachverhalte[0].sofort.bewertung_text = "Kernaussage: Z.\nHandlungsrelevant bis: ⟦TT.MM.JJJJ HH:MM⟧ – ⟦Aufgabe, Adressat⟧";
    expect(fristen(m, p!)).toEqual([]);
  });

  it("übernimmt aus der KI-Antwort keine offenen Stellen und weist darauf hin", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const eins = { ...th, sachverhalte: [th.sachverhalte[1]] };
    const antwort = {
      kernaussage: "Kernaussage: ⟦zentrale Aussage⟧.",
      abschnitte: { lage_ereignis: "L ⟦offen⟧.", risiken_auswirkungen: "R.", massnahmen_empfehlungen: "M.", abhaengigkeiten_interdependenzen: "A." },
      kurztitel: ["Stromausfall Sonneberg"],
    };
    const k = await kurzfassungErstellen(p!, eins, attrappe(JSON.stringify(antwort)), STANDARD);
    expect(k.text).not.toMatch(/⟦|⟧/);
    expect(k.struktur.abschnitte.lage_ereignis).toBe("L.");
    expect(k.hinweise.join(" ")).toMatch(/Offene Vorlagenstellen ⟦…⟧ aus der Meldung wurden nicht übernommen/);
  });

  it("verwendet eine abweichend eingestellte Höchstzahl Ausgabetoken (0.4.25)", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const eins = { ...th, sachverhalte: [th.sachverhalte[1]] };
    const antwort = {
      kernaussage: "K.",
      abschnitte: { lage_ereignis: "L.", risiken_auswirkungen: "R.", massnahmen_empfehlungen: "M.", abhaengigkeiten_interdependenzen: "A." },
      kurztitel: ["Stromausfall Sonneberg"],
    };
    const att = attrappe(JSON.stringify(antwort));
    await kurzfassungErstellen(p!, eins, att, { ...STANDARD, maxTokensErfassung: 24000 });
    expect(att.anfragen[0].maxTokens).toBe(24000);
  });
});

describe("Offene Platzhalter der Kurzfassung (TP-2026-W44-33)", () => {
  it("TP-2026-W44-33: ein offener Platzhalter steht im Protokolleintrag und als Hinweis der Management Summary", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    const pfad = p!.manifest.anweisungen!.kurzfassung!;
    const q = { ...p!, dateien: { ...p!.dateien, [pfad]: `${p!.dateien[pfad]}\n\nStelle: {{profil.stelle}}` } };
    const json = {
      kernaussage: "Lage ruhig.",
      abschnitte: { lage_ereignis: "a", risiken_auswirkungen: "b", massnahmen_empfehlungen: "c", abhaengigkeiten_interdependenzen: "d" },
      kurztitel: ["A", "B"],
    };
    const k = await kurzfassungErstellen(q, th, attrappe(JSON.stringify(json)), STANDARD);
    expect(k.eintrag.offenePlatzhalter).toEqual(["{{profil.stelle}}"]);
    expect(k.hinweise.join(" ")).toContain("Arbeitsanweisung Kurzfassung mit offenem Platzhalter: {{profil.stelle}}");
  });
});

describe("Sprachliche Treue der Kurzfassung (TP-2026-W44-34)", () => {
  const struktur = (kernaussage: string, lage = "Sachstand.") => ({
    kernaussage,
    abschnitte: { lage_ereignis: lage, risiken_auswirkungen: "", massnahmen_empfehlungen: "", abhaengigkeiten_interdependenzen: "" },
    kurztitel: ["A", "B"],
  });

  it("TP-2026-W44-34: Kurzfassung mit „kritisch“ bei Meldung ohne kritischen Sachverhalt erzeugt Hinweis", async () => {
    const { kurzfassungTreue } = await import("../../src/pipeline/kurzfassung");
    const { profil: p } = await profil(V1_PROFIL);
    // TH: geringfügig/Stabilisierung und erheblich/Verschärfung, keine abweichende Bewertung „kritisch“
    const m = structuredClone(th);
    for (const sv of m.sachverhalte) sv.sofort.bewertung_text = sv.sofort.bewertung_text.replace(/kritisch/gi, "");
    const h = kurzfassungTreue(struktur("Kritische Versorgungslücken in Sonneberg."), m, p!);
    expect(h.filter((x) => x.includes("„kritisch“"))).toHaveLength(1);
    expect(h.join(" ")).toContain("kein Sachverhalt der Meldung trägt diese Beurteilung");
    // getragene Werte ergeben keinen Hinweis
    expect(kurzfassungTreue(struktur("Erhebliche Lage mit Verschärfung in Sonneberg."), m, p!)).toEqual([]);
  });

  it("TP-2026-W44-34: eine abweichende Bewertung in der Meldung trägt das Wort", async () => {
    const { kurzfassungTreue } = await import("../../src/pipeline/kurzfassung");
    const { profil: p } = await profil(V1_PROFIL);
    const m = structuredClone(th);
    m.sachverhalte[1].sofort.bewertung_text += "\nAbweichende Bewertung: Land X ‚kritisch‘ (landesweiter Bezugsraum)";
    expect(kurzfassungTreue(struktur("Land X bewertet kritisch, bezogen auf seinen Landesraum."), m, p!)).toEqual([]);
  });

  it("TP-2026-W44-34: eine Zahl, die die Meldung nur mit Modalwort führt, ergibt ohne Modalwort einen Hinweis", async () => {
    const { kurzfassungTreue } = await import("../../src/pipeline/kurzfassung");
    const { profil: p } = await profil(V1_PROFIL);
    const m = structuredClone(th);
    m.sachverhalte[0].analyse.lage_ereignis = "Die Sperrungen dauern voraussichtlich bis 21.10. an; mindestens 412 Einsätze.";
    const ohne = kurzfassungTreue(struktur("Lage stabil.", "Die Sperrungen dauern bis 21.10.2026 an; 412 Einsätze."), m, p!);
    expect(ohne.filter((x) => x.includes("nur mit Einschränkung"))).toHaveLength(2);
    expect(ohne.join(" ")).toContain("„21.10.2026“");
    expect(ohne.join(" ")).toContain("„412“");
    const mit = kurzfassungTreue(struktur("Lage stabil.", "Die Sperrungen dauern voraussichtlich bis 21.10.2026 an; mindestens 412 Einsätze."), m, p!);
    expect(mit.filter((x) => x.includes("nur mit Einschränkung"))).toEqual([]);
  });

  it("TP-2026-W44-34: Arbeitsanweisungen Kurzfassung und Verdichtung nennen je zwei Positiv-/Negativpaare", async () => {
    const { profil: p } = await profil(V1_PROFIL);
    for (const art of ["kurzfassung", "verdichtung"] as const) {
      const text = p!.dateien[p!.manifest.anweisungen![art]!]!;
      expect((text.match(/Nicht: „/g) || []).length, art).toBeGreaterThanOrEqual(2);
      expect((text.match(/Richtig[^:]*: „/g) || []).length, art).toBeGreaterThanOrEqual(2);
    }
    expect(p!.dateien[p!.manifest.anweisungen!.kurzfassung!]).toMatch(
      /Modalwörter \(voraussichtlich, mindestens, bis zu, nach ersten Angaben\) bleiben an der Zahl/,
    );
  });
});
