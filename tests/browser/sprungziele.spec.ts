// Sprungziele im echten Browser (seit 0.6.7, Rückmeldung des Herausgebers vom 29.10.2026): Nach „Weiter: …“ und
// „Zurück: …“ am Ende eines langen Schritts steht der Anfang des neuen Schritts unter dem Kopf der App, nicht das
// Seitenende; der Fokus liegt auf der neuen Überschrift. Breit (Schrittleiste links, mitlaufend) und 390 px
// (Schrittleiste waagerecht über dem Inhalt). Dazu der Wechsel der Ansicht über die Hauptnavigation.
import { expect, test, type Page } from "@playwright/test";
import { allesAufklappen, bereich, netzVorbereiten, oeffnen } from "./hilfen";

/** Abstand des Elements vom unteren Rand des Kopfs der App (Pixel; negativ: unter dem Kopf verdeckt) */
async function abstandZumKopf(page: Page, selektor: string): Promise<number> {
  return page.evaluate((sel) => {
    // seit 0.7.16 (Grunddesign 1.6): Unterkante des Kopfbereichs aus Kopfleiste, Identitätsband und Hinweisband
    const kopf = document.querySelector(".kopfbereich")!.getBoundingClientRect().bottom;
    return document.querySelector(sel)!.getBoundingClientRect().top - kopf;
  }, selektor);
}

/** Ans Seitenende scrollen; liefert die erreichte Scrollhöhe (0, wenn die Seite nicht länger als das Fenster ist) */
async function ansEnde(page: Page): Promise<number> {
  return page.evaluate(() => {
    window.scrollTo(0, document.documentElement.scrollHeight);
    return window.scrollY;
  });
}

async function weiterOben(page: Page, knopf: RegExp, titel: string, ziel: string, { langerSchritt = true } = {}) {
  // Ausgangslage wie in der Rückmeldung: am Ende eines langen Schritts. Gewartet wird, bis der Schritt aufgebaut ist
  // und über das Fenster hinausreicht; ein einzelner Versuch scheiterte in WebKit in der CI (Pull Request #124,
  // 01.11.2026: Scrollhöhe 0 nach 0,7 s), obwohl derselbe Stand auf main bestand.
  if (langerSchritt) await expect.poll(() => ansEnde(page), { message: `Seitenende vor „${knopf.source}“`, timeout: 5000 }).toBeGreaterThan(200);
  else await ansEnde(page);
  await page.getByRole("button", { name: knopf }).click();
  const h2 = page.getByRole("heading", { level: 2, name: titel, exact: true });
  await expect(h2).toBeFocused();
  await expect(h2).toBeInViewport();
  const abstand = await abstandZumKopf(page, ziel);
  expect(abstand, `Anfang von ${ziel} nach „${titel}“`).toBeGreaterThanOrEqual(0);
  // Unter dem Kopf ausgerichtet; ein kurzer Schritt (etwa die Management Summary) lässt sich nicht so weit scrollen
  const amEnde = await page.evaluate(() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1);
  if (!amEnde) expect(abstand, `Anfang von ${ziel} nach „${titel}“`).toBeLessThan(40);
}

// Breit mit 720 px Höhe: Der erste Schritt ist seit 0.6.20 kürzer (Pflichtbefunde erst nach Bearbeitung,
// UX-2026-W44-05) und reichte bei 800 px nur knapp über das Fenster hinaus (in Chromium 247 px Scrollweg).
for (const breite of [
  { name: "breit", viewport: { width: 1280, height: 720 } },
  { name: "390 px", viewport: { width: 390, height: 780 } },
]) {
  test(`Meldung (${breite.name}): „Weiter“ und „Zurück“ zeigen den Anfang des neuen Schritts`, async ({ page }) => {
    await page.setViewportSize(breite.viewport);
    await netzVorbereiten(page, () => "haengen");
    await oeffnen(page);
    const ziel = ".meldung .arbeitsbereich";
    // Schritt 1 passt seit 0.9.20 auf einen Bildschirm; das lange Ende hat Schritt 2 mit geöffneten Abschnitten (seit 0.9.21)
    await weiterOben(page, /^Weiter: Ereignisse und Sachverhalte/, "Ereignisse und Sachverhalte", ziel, { langerSchritt: false });
    // Mit zwei Sachverhalten gehört die Übergreifende Lage zum Weg; sonst überspringen „Weiter“ und „Zurück“ sie
    await page.getByRole("button", { name: /Sachverhalt hinzufügen/ }).click();
    await allesAufklappen(page);
    await weiterOben(page, /^Weiter: Übergreifende Lage/, "Übergreifende Lage", ziel);
    await weiterOben(page, /^Weiter: Quellen und Referenzen/, "Quellen und Referenzen", ziel, { langerSchritt: false });
    await weiterOben(page, /^Zurück: Übergreifende Lage/, "Übergreifende Lage", ziel, { langerSchritt: false });
    await weiterOben(page, /^Zurück: Ereignisse und Sachverhalte/, "Ereignisse und Sachverhalte", ziel, { langerSchritt: false });
    await allesAufklappen(page);
    await weiterOben(page, /^Weiter: Übergreifende Lage/, "Übergreifende Lage", ziel);
    await weiterOben(page, /^Weiter: Quellen und Referenzen/, "Quellen und Referenzen", ziel, { langerSchritt: false });
    await weiterOben(page, /^Weiter: Prüfen und Exportieren/, "Prüfen und Exportieren", ziel, { langerSchritt: false });
    await weiterOben(page, /^Weiter: Management Summary/, "Management Summary", ziel);
    await weiterOben(page, /^Zurück: Prüfen und Exportieren/, "Prüfen und Exportieren", ziel, { langerSchritt: breite.name === "390 px" });
    if (breite.name === "390 px") {
      // Schmal steht die Schrittleiste über dem Inhalt und bleibt nach dem Sprung im Bild
      await expect(page.getByRole("navigation", { name: "Schritte" })).toBeInViewport();
    }
  });
}

test("Hauptnavigation: neue Ansicht beginnt oben; die KI-Erfassung kehrt an die zuletzt gesehene Stelle zurück", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await netzVorbereiten(page, () => "haengen");
  await oeffnen(page);
  await bereich(page, "KI-Erfassung");
  await ansEnde(page);
  // Seit 0.7.16 wird das Hinweisband nach dem Scrollen schmaler (Grunddesign 1.6, LD-R04); das Seitenende rückt dadurch
  // nach oben. Maßgeblich ist die Stelle, an der die Ansicht danach steht.
  await expect.poll(() => page.locator(".kopfbereich").evaluate((b) => b.classList.contains("kompakt"))).toBe(true);
  await page.waitForTimeout(300);
  const kiStelle = await page.evaluate(() => window.scrollY);
  expect(kiStelle).toBeGreaterThan(200);
  await bereich(page, "Einstellungen");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await ansEnde(page);
  await bereich(page, "KI-Erfassung");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(kiStelle);
  await bereich(page, "Erfassung");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
