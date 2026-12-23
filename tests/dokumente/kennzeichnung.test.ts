// Maschinenlesbare KI-Kennzeichnung der Ausgaben (KI-Verordnung Art. 50 Abs. 2; docs/KI-VERORDNUNG.md, 6.1), seit 0.5.4.
import { describe, expect, it } from "vitest";
import { profil, V1_PROFIL } from "../support/dateien";
import { ilkaMeldung, ilkaMeldungV2 } from "../support/fixtures";
import { lagebildAlsPdf, meldungAlsPdf } from "../../src/dokumente/pdf";
import { IPTC_KI_TEILWEISE, kurzfassungMitKopf, pdfSchluesselwoerter, textMitVermerk, xmpPaket } from "../../src/dokumente/kennzeichnung";
import { herkunftAusMeldung, herkunftMehrerer, kiVermerk, kiVermerkMehrerer } from "../../src/kern/kiherkunft";

const roh = async (b: Blob) => new TextDecoder("latin1").decode(new Uint8Array(await b.arrayBuffer()));
const IPTC = "http://cv.iptc.org/newscodes/digitalsourcetype/compositeWithTrainedAlgorithmicMedia";

describe("Herkunft aus dem Entstehungsfeld", () => {
  it("liest KI-Entwurf, manuelle Angabe und fehlende Angabe", async () => {
    const p = (await profil(V1_PROFIL)).profil!;
    const th = ilkaMeldung("TH");
    expect(th._entstehung.verfahren).toBe("KI-Entwurf");
    expect(herkunftAusMeldung(th, p)).toMatchObject({ herkunft: "ki", modell: "Claude Opus 5.5" });
    expect(herkunftAusMeldung({ ...th, _entstehung: { verfahren: "manuell" } }, p).herkunft).toBe("manuell");
    const { _entstehung, ...ohne } = th;
    expect(herkunftAusMeldung(ohne, p).herkunft).toBe("unbekannt");
    expect(herkunftAusMeldung({ ...th, _entstehung: { verfahren: "" } }, p).herkunft).toBe("unbekannt");
  });
  it("fasst mehrere Meldungen zusammen: KI, sobald eine KI-erzeugt ist", () => {
    expect(herkunftMehrerer([{ herkunft: "manuell" }, { herkunft: "ki" }])).toBe("ki");
    expect(herkunftMehrerer([{ herkunft: "manuell" }, { herkunft: "manuell" }])).toBe("manuell");
    expect(herkunftMehrerer([{ herkunft: "manuell" }, { herkunft: "unbekannt" }])).toBe("unbekannt");
    expect(herkunftMehrerer([])).toBe("unbekannt");
  });
});

describe("XMP-Paket", () => {
  it("nennt den IPTC Digital Source Type nur bei KI-Herkunft", () => {
    expect(IPTC_KI_TEILWEISE).toBe(IPTC);
    expect(xmpPaket({ titel: "T", herkunft: "ki", modell: "m" })).toContain(`<Iptc4xmpExt:DigitalSourceType>${IPTC}</Iptc4xmpExt:DigitalSourceType>`);
    expect(xmpPaket({ titel: "T", herkunft: "manuell" })).not.toContain("DigitalSourceType");
    expect(xmpPaket({ titel: "T", herkunft: "unbekannt" })).toContain("<kilead:herkunft>unbekannt</kilead:herkunft>");
  });
  it("maskiert Titel und Modell als XML", () => {
    const x = xmpPaket({ titel: 'A & B <C> "D"', herkunft: "ki", modell: "<m>" });
    expect(x).toContain("A &amp; B &lt;C&gt; &quot;D&quot;");
    expect(x).toContain("<kilead:modell>&lt;m&gt;</kilead:modell>");
    expect(x).not.toContain("<C>");
  });
  it("Schlüsselwörter je Herkunft", () => {
    expect(pdfSchluesselwoerter("ki")).toBe("KI-LEAD, KI-generiert");
    expect(pdfSchluesselwoerter("manuell")).toBe("KI-LEAD, manuell");
    expect(pdfSchluesselwoerter("unbekannt")).toBe("KI-LEAD, Herkunft unbekannt");
  });
});

describe("PDF einer Meldung", () => {
  it("trägt bei einem KI-Entwurf Metadaten, Schlüsselwörter, Sprache und Fußzeile", async () => {
    const p = (await profil(V1_PROFIL)).profil!;
    const pdf = await roh(meldungAlsPdf(ilkaMeldung("TH"), p, true));
    expect(pdf).toMatch(/\/Type \/Metadata \/Subtype \/XML/);
    expect(pdf).toContain(IPTC);
    expect(pdf).toContain("/Keywords (KI-LEAD, KI-generiert)");
    expect(pdf).toMatch(/\/Creator \(KI-LEAD \d+\.\d+\.\d+\)/);
    expect(pdf).toContain("/Lang (de-DE)");
    // seit 0.9.17 mit dem Stand der Freigabe statt „KI-generiert“
    expect(pdf).toContain("Erstellt mit KI-LEAD \xb7 KI-Entwurf, nicht freigegeben");
  });
  it("kennzeichnet eine manuelle Meldung nicht als KI-generiert", async () => {
    const p = (await profil(V1_PROFIL)).profil!;
    const d = { ...ilkaMeldung("TH"), _entstehung: { verfahren: "manuell" } };
    const pdf = await roh(meldungAlsPdf(d, p, false));
    expect(pdf).not.toContain(IPTC);
    expect(pdf).toContain("/Keywords (KI-LEAD, manuell)");
    expect(pdf).not.toContain("KI-generiert");
  });
});

describe("PDF des Lagebilds", () => {
  it("ist KI-generiert, sobald eine enthaltene Meldung ein KI-Entwurf ist", async () => {
    const p = (await profil(V1_PROFIL)).profil!;
    const manuell = { ...ilkaMeldung("HE"), _entstehung: { verfahren: "manuell" } };
    const kopf = [["Sachverhalt"], ["x"]];
    const gemischt = await roh(
      lagebildAlsPdf(
        p,
        "Lagebild",
        kopf,
        [
          { daten: manuell, titel: "HE", zusatz: [] },
          { daten: ilkaMeldung("TH"), titel: "TH", zusatz: [] },
        ],
        "24.10.2026",
      ),
    );
    expect(gemischt).toContain(IPTC);
    expect(gemischt).toContain("/Keywords (KI-LEAD, KI-generiert)");
    const nurManuell = await roh(lagebildAlsPdf(p, "Lagebild", kopf, [{ daten: manuell, titel: "HE", zusatz: [] }], "24.10.2026"));
    expect(nurManuell).not.toContain(IPTC);
    expect(nurManuell).toContain("/Keywords (KI-LEAD, manuell)");
  });
});

describe("Management Summary zum Kopieren und als Datei", () => {
  it("beginnt mit einer Kopfzeile mit Werkzeug und Modell, der Text folgt unverändert", () => {
    const datei = kurzfassungMitKopf("Kernaussage.\n\nBewertung & Tendenz: erheblich", "claude-sonnet-5-5");
    const [kopf, leer, ...rest] = datei.split("\n");
    expect(kopf).toMatch(/^\[KI-Entwurf mit KI-LEAD \d+\.\d+\.\d+, Modell claude-sonnet-5-5; eigene Prüfung nötig, auch bei freigegebener Meldung\]$/);
    expect(leer).toBe("");
    expect(rest.join("\n")).toBe("Kernaussage.\n\nBewertung & Tendenz: erheblich");
  });
  it("nennt ohne Modell nur das Werkzeug", () => {
    expect(kurzfassungMitKopf("x", undefined).split("\n")[0]).toMatch(/^\[KI-Entwurf mit KI-LEAD \d+\.\d+\.\d+; eigene Prüfung nötig/);
  });
});

// Seit 0.9.17 (EG-2026-W52-01 bis -04, Freigabe des Herausgebers vom 23.12.2026; Grunddesign 1.14, LD-M04)
describe("Sichtbarer Vermerk zur KI-Herkunft", () => {
  it("nennt nach LEAD-Meldung-v2 nur eine gezeichnete Freigabe „freigegeben“, nie „geprüft“", async () => {
    const p = (await profil("lead-beispiel")).profil!;
    const th = ilkaMeldungV2("TH");
    expect(th.entstehung.verfahren).toBe("KI-Entwurf");
    const mit = (status: string) => kiVermerk({ ...th, status }, p);
    expect(mit("freigegeben")).toBe("KI-Entwurf, freigegeben");
    for (const status of ["entwurf", "zur_freigabe", "zurueckgezogen"]) expect(mit(status), status).toBe("KI-Entwurf, nicht freigegeben");
    // Als Entwurf ausgegeben: nicht freigegeben, auch wenn das Statusfeld anderes sagt
    expect(kiVermerk({ ...th, status: "freigegeben" }, p, { entwurf: true })).toBe("KI-Entwurf, nicht freigegeben");
  });
  it("nennt nach v1 „final“, weil v1 keinen Status der Freigabe kennt", async () => {
    const p = (await profil(V1_PROFIL)).profil!;
    expect(kiVermerk({ ...ilkaMeldung("TH"), _status: "final" }, p)).toBe("KI-Entwurf, final");
    expect(kiVermerk({ ...ilkaMeldung("TH"), _status: "Entwurf" }, p)).toBe("KI-Entwurf, nicht freigegeben");
  });
  it("bleibt ohne KI-Herkunft leer und deutet den Status eines fremden Schemas nicht", async () => {
    const p = (await profil("lead-beispiel")).profil!;
    const th = ilkaMeldungV2("TH");
    expect(kiVermerk({ ...th, entstehung: { verfahren: "manuell" } }, p)).toBe("");
    expect(kiVermerk({ ...th, entstehung: undefined }, p)).toBe("");
    expect(kiVermerk(undefined, p)).toBe("");
    expect(kiVermerk(th, p, { fremd: true })).toBe("KI-Entwurf");
  });
  it("zählt in einer Zusammenstellung KI-Entwürfe und fehlende Angaben", () => {
    const n = (ki: number, manuell: number, unbekannt: number) =>
      kiVermerkMehrerer([
        ...Array(ki).fill({ herkunft: "ki" }),
        ...Array(manuell).fill({ herkunft: "manuell" }),
        ...Array(unbekannt).fill({ herkunft: "unbekannt" }),
      ]);
    expect(n(3, 4, 0)).toBe("Enthält KI-Entwürfe (3 von 7 Meldungen)");
    expect(n(7, 4, 1)).toBe("Enthält KI-Entwürfe (7 von 12 Meldungen, 1 ohne Herkunftsangabe)");
    expect(n(0, 4, 1)).toBe("");
  });
  it("steht im PDF der Meldung vor dem Inhalt, bei Freigabe mit dem neuen Stand", async () => {
    const p = (await profil("lead-beispiel")).profil!;
    const th = ilkaMeldungV2("TH");
    const vorInhalt = (pdf: string, vermerk: string) => {
      expect(pdf).toContain(vermerk);
      // „Kennung dieser Fassung“ ist die erste Zeile der Kopftabelle
      expect(pdf.indexOf(vermerk)).toBeLessThan(pdf.indexOf("(Kennung dieser Fassung)"));
    };
    vorInhalt(await roh(meldungAlsPdf({ ...th, status: "entwurf" }, p, true)), "(KI-Entwurf, nicht freigegeben \xb7 Einzelheiten unter");
    vorInhalt(await roh(meldungAlsPdf({ ...th, status: "freigegeben" }, p, false)), "(KI-Entwurf, freigegeben \xb7 Einzelheiten unter");
    const manuell = await roh(meldungAlsPdf({ ...th, status: "entwurf", entstehung: { verfahren: "manuell", erstellt: null } }, p, true));
    expect(manuell).not.toContain("KI-Entwurf");
  });
  it("steht im PDF des Lagebilds mit Zahlen unter der Kopfzeile", async () => {
    const p = (await profil("lead-beispiel")).profil!;
    const manuell = { ...ilkaMeldungV2("HE"), entstehung: { verfahren: "manuell", erstellt: null } };
    const kopf = [["Sachverhalt"], ["x"]];
    const teil = (daten: any) => ({ daten, titel: "Meldung", zusatz: [] });
    const gemischt = await roh(lagebildAlsPdf(p, "Lagebild", kopf, [teil(manuell), teil(ilkaMeldungV2("TH"))], "23.12.2026"));
    expect(gemischt).toContain("(Enth\xe4lt KI-Entw\xfcrfe \\(1 von 2 Meldungen\\))");
    expect(gemischt).toContain("erstellt mit KI-LEAD \xb7 enth\xe4lt KI-Entw\xfcrfe");
    const ohne = await roh(lagebildAlsPdf(p, "Lagebild", kopf, [teil(manuell)], "23.12.2026"));
    expect(ohne).not.toContain("KI-Entw");
  });
  it("steht im Meldungstext in der ersten Zeile, ohne KI-Herkunft bleibt der Text unverändert", () => {
    expect(textMitVermerk("Text", "KI-Entwurf, nicht freigegeben")).toBe("[KI-Entwurf, nicht freigegeben]\n\nText");
    expect(textMitVermerk("Text", "")).toBe("Text");
  });
});
