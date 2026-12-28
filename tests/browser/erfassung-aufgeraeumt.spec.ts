// Aufgeräumte Erfassung im echten Browser (seit 0.9.20, Grunddesign LD-A03, LD-E05 und LD-E06): Handy, iPad hoch und quer,
// Computer. Soll nach Entscheidung des Herausgebers vom 27.12.2026: Schritt 1 ohne langes Scrollen, alle Schritte sichtbar.
import { expect, test, type Locator, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { absenderOeffnen, allesAufklappen, bereich, netzVorbereiten, oeffnen } from "./hilfen";

/** wie in barrierefreiheit.spec.ts (LD-Z01) */
const AXE_REGELN = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];

const GROESSEN = [
  { name: "Handy", breite: 390, hoehe: 844, titel: false, spalten: 1, leisteLinks: false },
  { name: "iPad hoch", breite: 820, hoehe: 1180, titel: true, spalten: 2, leisteLinks: false },
  { name: "iPad quer", breite: 1180, hoehe: 820, titel: true, spalten: 2, leisteLinks: true },
  { name: "Computer", breite: 1440, hoehe: 900, titel: true, spalten: 2, leisteLinks: true },
];

/** Oben gemessen: Eine Schaltfläche, die gerade halb unter dem mitlaufenden Kopf liegt, gilt axe sonst als zu klein */
async function axe(page: Page): Promise<string[]> {
  await page.evaluate(() => window.scrollTo(0, 0));
  const { violations } = await new AxeBuilder({ page }).withTags(AXE_REGELN).analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`);
}

for (const g of GROESSEN) {
  test.describe(`${g.name} (${g.breite} px)`, () => {
    // Handy dunkel, sonst hell (LD-Z01)
    test.use({ viewport: { width: g.breite, height: g.hoehe }, colorScheme: g.name === "Handy" ? "dark" : "light" });

    test.beforeEach(async ({ page }) => {
      await netzVorbereiten(page, () => "haengen");
      await oeffnen(page);
      await expect(page.locator(".block").first()).toBeVisible();
    });

    test("alle Schritte im Bild, nichts läuft quer aus dem Bild", async ({ page }) => {
      const schritte = page.getByRole("navigation", { name: "Schritte" }).getByRole("button");
      await expect(schritte).toHaveCount(6);
      for (let i = 0; i < 6; i++) {
        await expect(schritte.nth(i).locator(".schritt-nr")).toBeInViewport({ ratio: 1 });
        const kasten = (await schritte.nth(i).boundingBox())!;
        expect(kasten.height).toBeGreaterThanOrEqual(44);
      }
      const titel = (await schritte.nth(1).locator(".schritt-titel").boundingBox())!;
      expect(titel.width > 10).toBe(g.titel);
      const leiste = (await schritte.first().boundingBox())!;
      const flaeche = (await page.locator(".meldung .schritt-inhalt").boundingBox())!;
      expect(leiste.x + leiste.width <= flaeche.x).toBe(g.leisteLinks);
      await expect(page.locator(".meldung .schritt-stand")).toBeVisible({ visible: !g.titel });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(g.breite);
      // Meldung öffnen, Beispiel öffnen und Neue Meldung in einer Zeile
      const oben = await page.locator(".meldung .werkzeugleiste-knoepfe .knopf").evaluateAll((k) => k.map((e) => Math.round(e.getBoundingClientRect().top)));
      expect(new Set(oben).size).toBe(1);
    });

    test("Schritt 1 ist höchstens eine Bildschirmhöhe lang, Blöcke stehen in der vorgesehenen Zahl von Spalten", async ({ page }) => {
      const flaeche = (await page.locator(".meldung .schritt-inhalt").boundingBox())!;
      expect(flaeche.height).toBeLessThanOrEqual(g.hoehe);
      const x = await page.locator(".bloecke-bedarf .block").evaluateAll((b) => b.map((e) => Math.round(e.getBoundingClientRect().left)));
      expect(new Set(x).size).toBe(g.spalten);
      // Aufgeklappt nimmt ein Block die ganze Breite ein; sein Kasten ragt etwas darüber hinaus, bleibt aber in der Karte (LD-E07)
      await page.getByRole("button", { name: /^Meldezeitraum/ }).click();
      const offen = (await page.locator(".block.offen").boundingBox())!;
      const rahmen = (await page.locator(".bloecke-bedarf").boundingBox())!;
      expect(offen.width).toBeGreaterThanOrEqual(rahmen.width);
      expect(offen.x).toBeGreaterThan(flaeche.x + 2);
      expect(offen.x + offen.width).toBeLessThan(flaeche.x + flaeche.width - 2);
    });

    test("LD-E07: aufgeklappte Bereiche sind einzelne Kästen mit eigener Fläche (seit 0.9.23)", async ({ page }) => {
      const farbe = (l: Locator) => l.evaluate((e) => getComputedStyle(e).backgroundColor);
      await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
      // Risiken & Auswirkungen und Maßnahmen & Handlungsempfehlungen; die Maßnahmen haben einen Block im Abschnitt
      const abschnitte = page.locator(".element .block-abschnitt");
      const titel = abschnitte.nth(3).locator(".block-titel").first();
      const vorher = (await titel.boundingBox())!.x;
      for (const i of [2, 3]) await abschnitte.nth(i).locator(".block-zeile").first().click();
      const [a, b] = [(await abschnitte.nth(2).boundingBox())!, (await abschnitte.nth(3).boundingBox())!];
      expect(b.y - (a.y + a.height)).toBeGreaterThanOrEqual(8);
      // Beim Aufklappen verschiebt sich der Text nicht seitlich (nur um die Rahmenbreite)
      expect(Math.abs((await titel.boundingBox())!.x - vorher)).toBeLessThanOrEqual(1.5);
      const karte = await farbe(page.locator(".element").first());
      const kasten = await farbe(abschnitte.nth(3));
      expect(kasten).not.toBe(karte);
      expect(await farbe(abschnitte.nth(2))).toBe(kasten);
      expect(await farbe(abschnitte.nth(4))).toBe("rgba(0, 0, 0, 0)");
      // Bereich im Bereich: wieder die Arbeitsfläche
      const innen = abschnitte.nth(3).locator(".block-bedarf");
      await innen.first().locator(".block-zeile").click();
      expect(await farbe(innen.first())).toBe(karte);
    });

    test("alle Blöcke offen: axe-core ohne Befund", async ({ page }) => {
      for (const titel of ["Absender ändern", "Meldezeitpunkt (t0) ändern"]) await page.getByRole("button", { name: titel }).click();
      for (const b of await page.locator(".block-zeile").all()) await b.click();
      await expect(page.locator(".block.offen")).toHaveCount(6);
      expect(await axe(page)).toEqual([]);
    });

    test("Schritt 2: Überblick statt aller Felder; Abschnitte, Fehlanzeige und Beispiel ohne axe-Befund", async ({ page }) => {
      await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
      const inhalt = page.locator(".meldung .schritt-inhalt");
      // Bis 0.9.20 auf dem Handy 11.893 px und 50 sichtbare Eingaben
      // Seit 0.9.25 mit zwei Abschnitten mehr (vier Analysebereiche einzeln): Handy 1.387 statt 1.168 px
      expect((await inhalt.boundingBox())!.height).toBeLessThanOrEqual(1400);
      await expect(inhalt.locator("input:not([type=radio]), select, textarea")).toHaveCount(1);
      await expect(page.locator(".element .block-abschnitt")).toHaveCount(8);
      const breit = () => page.evaluate(() => document.documentElement.scrollWidth);
      expect(await breit()).toBeLessThanOrEqual(g.breite);
      expect(await axe(page)).toEqual([]);
      await allesAufklappen(page);
      expect(await breit()).toBeLessThanOrEqual(g.breite);
      expect(await axe(page)).toEqual([]);
      await page.getByText("Nein, Fehlanzeige", { exact: true }).click();
      await expect(page.getByLabel("Geprüfter Umfang")).toHaveValue("Bund");
      await expect(page.locator(".element")).toHaveCount(0);
      expect(await axe(page)).toEqual([]);
    });
  });
}

// Rückmeldung einer externen KI-Prüfung zu Pull Request #219 (27.12.2026)
test.describe("Rückmeldung zu PR #219", () => {
  test.beforeEach(async ({ page }) => {
    await netzVorbereiten(page, () => "haengen");
    await oeffnen(page);
    await expect(page.locator(".block").first()).toBeVisible();
  });

  test("01: nach dem Neuladen fragt „Beispiel öffnen“ nach; Abbrechen erhält den gesicherten Stand", async ({ page }) => {
    await absenderOeffnen(page);
    await page.getByLabel("Meldende Stelle", { exact: true }).fill("Prüfstelle Nord");
    await expect(page.getByText(/Zwischenstand automatisch gesichert/)).toBeVisible();
    await page.reload();
    await expect(page.locator(".block").first()).toContainText("Prüfstelle Nord");
    await page.getByRole("button", { name: "Beispiel öffnen" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Abbrechen" }).click();
    await page.reload();
    await expect(page.locator(".block").first()).toContainText("Prüfstelle Nord");
  });

  test("05: KI-Erfassung nennt schmal den Schritt über der Überschrift, breit nicht", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await bereich(page, "KI-Erfassung");
    const stand = page.getByText("Schritt 1 von 4", { exact: true });
    await expect(stand).toBeVisible();
    const h2 = (await page.getByRole("heading", { level: 2, name: "Auftrag und Material" }).boundingBox())!;
    expect((await stand.boundingBox())!.y).toBeLessThan(h2.y);
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(stand).toBeHidden();
  });

  test("Fehlanzeige steht auf dem Handy am Anfang des zweiten Schritts", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
    await expect(page.getByText("Nein, Fehlanzeige", { exact: true })).toBeInViewport({ ratio: 1 });
  });

  test("Schritt 2 läuft bei 200 % Schriftgröße auf dem Handy nicht quer aus dem Bild (seit 0.9.21)", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
    await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
    await expect(page.locator(".element .block-abschnitt")).toHaveCount(8);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test("Die vier Analysebereiche stehen unter ihren Namen hintereinander; der Pflichtzusatz bleibt im offenen Abschnitt sichtbar", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Beispiel öffnen" }).click();
    await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
    const titel = await page.locator(".element h4 .block-titel").allInnerTexts();
    expect(titel.slice(1, 5)).toEqual(["Lage & Ereignis", "Risiken & Auswirkungen", "Maßnahmen & Handlungsempfehlungen", "Abhängigkeiten & Interdependenzen"]);
    await page.getByRole("button", { name: /^Lage & Ereignis/ }).click();
    const label = page.locator('[data-feld="sachverhalte/0/analyse/lage_ereignis"] .feld-label').first();
    expect((await label.boundingBox())!.width).toBeGreaterThan(50);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test("Zugeklappte Abschnitte schneiden die Zahl weiterer Angaben auf dem Handy nicht ab (Rückmeldung zu PR #220)", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Beispiel öffnen" }).click();
    await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
    const zeile = page.locator(".element .block-zeile", { hasText: "Bewertung" }).first();
    const rest = zeile.locator(".block-rest");
    await expect(rest).toHaveText(/^\d+ weitere Angaben$/);
    await rest.scrollIntoViewIfNeeded();
    expect(await rest.evaluate((e) => e.scrollWidth <= e.clientWidth + 1 || getComputedStyle(e).display === "inline")).toBe(true);
    const [text, zahl, kasten] = [await zeile.locator(".block-weitere").boundingBox(), await rest.boundingBox(), await zeile.boundingBox()];
    expect(zahl!.y).toBeGreaterThanOrEqual(text!.y + text!.height - 1);
    expect(zahl!.y + zahl!.height).toBeLessThanOrEqual(kasten!.y + kasten!.height + 0.5);
  });

  for (const prozent of [100, 150, 175, 200]) {
    test(`Schrittnummern überlappen bei ${prozent} % Schriftgröße nicht`, async ({ page }) => {
      for (const breite of [390, 820]) {
        await page.setViewportSize({ width: breite, height: 1000 });
        await page.addStyleTag({ content: `html { font-size: ${prozent}% !important; }` });
        const r = await page
          .locator('nav[aria-label="Schritte"] .schritt')
          .evaluateAll((k) => k.map((e) => e.getBoundingClientRect()).map((b) => ({ l: b.left, r: b.right, o: b.top, u: b.bottom })));
        expect(r).toHaveLength(6);
        for (const [i, a] of r.entries()) {
          expect(a.r, `Schritt ${i + 1} im Bild (${breite} px)`).toBeLessThanOrEqual(breite);
          for (const b of r.slice(i + 1)) expect(a.r <= b.l + 0.5 || a.u <= b.o + 0.5, `Schritt ${i + 1} (${breite} px)`).toBe(true);
        }
        const nr = await page.locator('nav[aria-label="Schritte"] .schritt-nr').evaluateAll((k) => k.map((e) => e.getBoundingClientRect().width));
        const zelle = r[0]!.r - r[0]!.l;
        expect(Math.max(...nr)).toBeLessThanOrEqual(zelle + 0.5);
      }
    });
  }
});
