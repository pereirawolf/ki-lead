// Aufgeräumte Erfassung im echten Browser (seit 0.9.20, Grunddesign 1.17, LD-A03 und LD-E05): Handy, iPad hoch und quer,
// Computer. Soll nach Entscheidung des Herausgebers vom 27.12.2026: Schritt 1 ohne langes Scrollen, alle Schritte sichtbar.
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { netzVorbereiten, oeffnen } from "./hilfen";

/** wie in barrierefreiheit.spec.ts (LD-Z01) */
const AXE_REGELN = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];

const GROESSEN = [
  { name: "Handy", breite: 390, hoehe: 844, titel: false, spalten: 1, leisteLinks: false },
  { name: "iPad hoch", breite: 820, hoehe: 1180, titel: true, spalten: 2, leisteLinks: false },
  { name: "iPad quer", breite: 1180, hoehe: 820, titel: true, spalten: 2, leisteLinks: true },
  { name: "Computer", breite: 1440, hoehe: 900, titel: true, spalten: 2, leisteLinks: true },
];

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
      await expect(page.locator(".schritt-stand")).toBeVisible({ visible: !g.titel });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(g.breite);
      // Meldung öffnen, Beispiel ansehen und Neue Meldung in einer Zeile
      const oben = await page.locator(".meldung .werkzeugleiste-knoepfe .knopf").evaluateAll((k) => k.map((e) => Math.round(e.getBoundingClientRect().top)));
      expect(new Set(oben).size).toBe(1);
    });

    test("Schritt 1 ist höchstens eine Bildschirmhöhe lang, Blöcke stehen in der vorgesehenen Zahl von Spalten", async ({ page }) => {
      const flaeche = (await page.locator(".meldung .schritt-inhalt").boundingBox())!;
      expect(flaeche.height).toBeLessThanOrEqual(g.hoehe);
      const x = await page.locator(".bloecke-bedarf .block").evaluateAll((b) => b.map((e) => Math.round(e.getBoundingClientRect().left)));
      expect(new Set(x).size).toBe(g.spalten);
      // Aufgeklappt nimmt ein Block die ganze Breite ein
      await page.getByRole("button", { name: /^Meldezeitraum/ }).click();
      const offen = (await page.locator(".block.offen").boundingBox())!;
      const rahmen = (await page.locator(".bloecke-bedarf").boundingBox())!;
      expect(Math.abs(offen.width - rahmen.width)).toBeLessThan(2);
    });

    test("alle Blöcke offen: axe-core ohne Befund", async ({ page }) => {
      for (const titel of ["Absender ändern", "Meldezeitpunkt (t0) ändern"]) await page.getByRole("button", { name: titel }).click();
      for (const b of await page.locator(".block-zeile").all()) await b.click();
      await expect(page.locator(".block.offen")).toHaveCount(6);
      const { violations } = await new AxeBuilder({ page }).withTags(AXE_REGELN).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
    });
  });
}
