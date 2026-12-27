// Hinweisband der App-Familie (seit 0.7.16, Grunddesign 1.6, LD-R01, LD-R04) im echten Browser: Wortlaut mit natürlichem
// Umbruch, nie am Mittelpunkt; Kopfbereich mitlaufend, nach dem Scrollen schmaler ohne Flackern und ohne Abschneiden,
// stehende Leisten unter dem Kopfbereich, wie zuvor am Seitenanfang.
import { expect, test, type Page } from "@playwright/test";
import { bereich, oeffnen } from "./hilfen";

const WORTLAUT = "Forschungsdemonstrator · Nur fiktive oder offen zugängliche Inhalte verwenden – keine personenbezogenen und keine eingestuften Daten.";

async function ilka(page: Page) {
  await oeffnen(page);
  await bereich(page, "Auswertung");
  await page.getByRole("button", { name: /Beispiel laden:/ }).click();
  await expect(page.getByText("7 Meldungen · 8 Sachverhalte")).toBeVisible();
}

/** Oberkante der Zeile, in der die Kennung endet, und der Zeile, in der der Text beginnt */
const zeilen = (page: Page) =>
  page.locator(".kopfbereich > .hinweisband").evaluate((band) => {
    const kennung = band.querySelector("strong")!;
    const text = [...band.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim())!;
    const r = document.createRange();
    r.setStart(text, 0);
    r.setEnd(text, 3);
    const k = kennung.getClientRects();
    return { kennung: Math.round(k[k.length - 1]!.top), text: Math.round(r.getClientRects()[0]!.top) };
  });

test("natürlicher Umbruch im Satz, nie direkt vor oder nach dem Mittelpunkt (300 bis 1400 px)", async ({ page }) => {
  await oeffnen(page);
  const zeilenzahlen = new Set<number>();
  for (let breite = 300; breite <= 1400; breite += 20) {
    await page.setViewportSize({ width: breite, height: 800 });
    const z = await zeilen(page);
    expect(z.text, `${breite} px`).toBe(z.kennung);
    zeilenzahlen.add(
      await page.locator(".kopfbereich > .hinweisband").evaluate((b) => {
        const t = [...b.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim())!;
        const r = document.createRange();
        r.selectNodeContents(t);
        return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size;
      }),
    );
  }
  // schmal mehrzeilig, breit einzeilig: der Satz bricht nach Bedarf um
  expect(Math.max(...zeilenzahlen)).toBeGreaterThan(1);
  expect(Math.min(...zeilenzahlen)).toBe(1);
});

const kompakt = (page: Page) => page.locator(".kopfbereich").evaluate((b) => b.classList.contains("kompakt"));

for (const breite of [390, 1280]) {
  test.describe(`${breite} px`, () => {
    test.use({ viewport: { width: breite, height: 844 } });

    test("Wortlaut als Hinweis, kein Umbruch am Mittelpunkt, Fläche in der tiefen Aktionsfarbe", async ({ page }) => {
      await oeffnen(page);
      const band = page.getByRole("note").filter({ hasText: "Forschungsdemonstrator" });
      await expect(band).toHaveCount(1);
      expect((await band.textContent())!.replace(/ /g, " ").replace(" · . ", " · ")).toBe(WORTLAUT);
      const z = await zeilen(page);
      expect(z.text).toBe(z.kennung);
      const farben = await band.evaluate((b) => {
        const s = getComputedStyle(b);
        const probe = document.createElement("div");
        probe.style.color = "var(--amt-tief)";
        document.body.append(probe);
        const tief = getComputedStyle(probe).color;
        probe.remove();
        return { flaeche: s.backgroundColor, tief };
      });
      expect(farben.flaeche).toBe(farben.tief);
    });

    test("nach dem Scrollen schmaler, ganzer Wortlaut sichtbar, Reiter darunter (ab 640 px), am Seitenanfang wieder wie zuvor", async ({ page }) => {
      await ilka(page);
      const band = page.locator(".kopfbereich > .hinweisband");
      const voll = (await band.boundingBox())!.height;
      await page.evaluate(() => window.scrollTo(0, 600));
      await expect.poll(() => kompakt(page)).toBe(true);
      await page.waitForTimeout(300);
      const eng = (await band.boundingBox())!.height;
      expect(eng).toBeLessThan(voll);
      // nichts abgeschnitten: kein Überlauf, alle Zeilen des Texts innerhalb des Bands (Klarstellung vom 10.11.2026)
      const sichtbar = await band.evaluate((b) => {
        const s = getComputedStyle(b);
        const r = document.createRange();
        r.selectNodeContents(b);
        const text = r.getBoundingClientRect();
        const box = b.getBoundingClientRect();
        return {
          umbruch: s.whiteSpace === "normal" && s.textOverflow !== "ellipsis",
          ueberlauf: b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1,
          innen: text.top >= box.top - 1 && text.bottom <= box.bottom + 1 && text.right <= box.right + 1,
        };
      });
      expect(sichtbar).toEqual({ umbruch: true, ueberlauf: false, innen: true });
      // Kopfbereich oben, Reiter der Auswertung direkt darunter; unter 640 px scrollen die Reiter mit (seit UX-2026-W46-02)
      const kopf = (await page.locator(".kopfbereich").boundingBox())!;
      expect(kopf.y).toBe(0);
      const leiste = (await page.locator("nav.lb-reiter").boundingBox())!;
      if (breite >= 640) expect(Math.abs(leiste.y - (kopf.y + kopf.height))).toBeLessThan(3);
      else expect(leiste.y + leiste.height).toBeLessThanOrEqual(kopf.y + kopf.height);
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect.poll(() => kompakt(page)).toBe(false);
    });

    test("kein Flackern knapp über der Schwelle", async ({ page }) => {
      await ilka(page);
      await page.evaluate(() => window.scrollTo(0, 0));
      const voll = (await page.locator(".kopfbereich > .hinweisband").boundingBox())!.height;
      const schwelle = Math.max(96, voll + 24) + 2;
      await page.evaluate((y) => window.scrollTo(0, y), schwelle);
      await expect.poll(() => kompakt(page)).toBe(true);
      // über mehrere Bilder stabil, Scrollposition über der Rückkehrschwelle
      const verlauf = await page.evaluate(
        () =>
          new Promise<{ kompakt: boolean; y: number }[]>((fertig) => {
            const v: { kompakt: boolean; y: number }[] = [];
            const bild = () => {
              v.push({ kompakt: document.querySelector(".kopfbereich")!.classList.contains("kompakt"), y: window.scrollY });
              if (v.length < 20) requestAnimationFrame(bild);
              else fertig(v);
            };
            requestAnimationFrame(bild);
          }),
      );
      expect(verlauf.every((b) => b.kompakt)).toBe(true);
      expect(Math.min(...verlauf.map((b) => b.y))).toBeGreaterThan(8);
    });
  });
}

test("Schrittleiste der Erfassung und Lagenradar stehen unter dem Kopfbereich (gemessene Höhe statt fester Werte)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await oeffnen(page);
  // Erst scrollen, wenn die Maske steht: Vorher ist die Seite in WebKit mitunter noch zu kurz, scrollTo bleibt bei 0 und
  // der Kopf wird nie kompakt (CI zu PR #175, 14.11.2026). Das Scrollen wiederholt sich deshalb, bis der Kopf kompakt ist.
  await expect(page.locator(".meldung .schritte ol")).toBeVisible();
  // Seit 0.9.20 ist erst der zweite Schritt länger als das Fenster
  await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
  await expect
    .poll(async () => {
      await page.evaluate(() => window.scrollTo(0, 400));
      return kompakt(page);
    })
    .toBe(true);
  await page.waitForTimeout(300);
  const kopf = (await page.locator(".kopfbereich").boundingBox())!.height;
  const oben = await page.locator(".meldung .schritte ol").evaluate((ol) => parseFloat(getComputedStyle(ol).top));
  expect(oben).toBeGreaterThanOrEqual(kopf);
  expect(oben).toBeLessThan(kopf + 20);
});

// KP-2026-W46-01 (Grunddesign LD-A03, seit 0.8.1): Die Leiste läuft auf breiten Bildschirmen tatsächlich mit. Der Test
// oben prüft nur den berechneten Wert von „top“; bis 0.8.0 war das Element nav im Raster nur so hoch wie die Liste und
// begrenzte sie, die Leiste rollte mit der Seite aus dem Bild (gemessen bei 1280 × 600 px: von 233 auf −221 px).
// Gemessen wird in der Mitte des Arbeitsbereichs: An seinem Ende schiebt dessen Ende die Liste regelgerecht nach oben.
for (const ansicht of ["Erfassung", "KI-Erfassung", "Einstellungen"] as const) {
  test(`KP-2026-W46-01: Leiste von „${ansicht}“ läuft unter dem Kopfbereich mit (LD-A03)`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 420 });
    await oeffnen(page);
    if (ansicht !== "Erfassung") await bereich(page, ansicht);
    // Seit 0.9.20 ist erst der zweite Schritt der Erfassung deutlich länger als das Fenster
    else await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
    const bereichSel = ".arbeitsbereich:visible";
    const liste = page.locator(`${bereichSel} > .schritte ol`).first();
    await expect(liste).toBeVisible();
    const weg = await page
      .locator(bereichSel)
      .first()
      .evaluate((a) => {
        const r = a.getBoundingClientRect();
        window.scrollTo(0, window.scrollY + r.top + r.height / 2 - window.innerHeight / 2);
        return window.scrollY;
      });
    expect(weg, "Arbeitsbereich reicht über das Fenster hinaus").toBeGreaterThan(150);
    // Nach dem Scrollen wird der Kopfbereich schmaler und setzt --kopf-hoehe neu; gewartet wird, bis die Lage steht
    await expect
      .poll(
        async () => {
          const kopf = await page.locator(".kopfbereich").evaluate((k) => k.getBoundingClientRect().bottom);
          const oben = await liste.evaluate((ol) => ol.getBoundingClientRect().top);
          return Math.round(oben - kopf);
        },
        { timeout: 5000 },
      )
      .toBeGreaterThanOrEqual(0);
    const kopf = await page.locator(".kopfbereich").evaluate((k) => k.getBoundingClientRect().bottom);
    const oben = await liste.evaluate((ol) => ol.getBoundingClientRect().top);
    expect(oben - kopf).toBeLessThan(24);
  });
}

// Seit 0.9.22 (Grunddesign 1.19, LD-R01; Rückmeldung zu PR #220, 05): Ein Kopfbereich über 40 % der Fensterhöhe verdeckte das
// Formular. Er scrollt dann mit; Eingaben sind mit Maus und Tastatur erreichbar und nach dem Fokussieren zu sehen.
for (const g of [
  { name: "200 % Schrift, 390 × 740", breite: 390, hoehe: 740, prozent: 200 },
  { name: "200 % Schrift, 390 × 844", breite: 390, hoehe: 844, prozent: 200 },
  { name: "400 % Zoom, 320 × 256", breite: 320, hoehe: 256, prozent: 100 },
]) {
  test(`LD-R01: Kopfbereich scrollt mit, Formular bedienbar (${g.name})`, async ({ page }) => {
    await page.setViewportSize({ width: g.breite, height: g.hoehe });
    await oeffnen(page);
    await page.addStyleTag({ content: `html { font-size: ${g.prozent}% !important; }` });
    await page.getByRole("button", { name: /^Weiter: Ereignisse und Sachverhalte/ }).click();
    await page.locator(".eingangsfrage").getByText("Nein, Fehlanzeige", { exact: true }).click();
    const umfang = page.locator('[data-feld="fehlanzeige/umfang"]').locator("input, textarea");
    await expect(umfang).toBeVisible();
    // Leer, wenn das fokussierte Element zu sehen ist, sonst Lage und verdeckendes Element (Diagnose für WebKit in der CI)
    const verdeckt = () =>
      page.evaluate(() => {
        const e = document.activeElement!;
        if (e === document.body) return "";
        const r = e.getBoundingClientRect();
        const oben = document.elementFromPoint(r.left + r.width / 2, Math.max(r.top, 0) + Math.min(r.height, 20) / 2);
        if (oben && (e === oben || e.contains(oben) || oben.closest("label")?.contains(e))) return "";
        return `${e.tagName} bei ${Math.round(r.top)} bis ${Math.round(r.bottom)} von ${window.innerHeight} px, darüber ${oben?.tagName}.${oben?.className}`;
      });
    await umfang.click();
    for (let i = 0; i < 5; i++) {
      // WebKit rückt das fokussierte Element erst mit dem nächsten Bild in die Ansicht
      await expect.poll(verdeckt, `Tabstopp ${i}`).toBe("");
      await page.keyboard.press("Tab");
    }
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(300);
    const kopf = (await page.locator(".kopfbereich").boundingBox())!;
    expect(kopf.y + kopf.height).toBeLessThanOrEqual(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(g.breite);
  });
}

test("LD-R01: bei üblicher Schrift bleibt der Kopfbereich stehen, auch nach einem Wechsel der Größe", async ({ page }) => {
  await oeffnen(page);
  const mitscrollend = () => page.locator(".kopfbereich").evaluate((k) => getComputedStyle(k).position !== "sticky");
  for (const [breite, hoehe] of [
    [375, 553],
    [390, 664],
    [844, 340],
    [820, 1180],
    [1440, 900],
  ] as const) {
    await page.setViewportSize({ width: breite, height: hoehe });
    await expect.poll(mitscrollend, `${breite} × ${hoehe}`).toBe(false);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const stil = await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
  await expect.poll(mitscrollend).toBe(true);
  await stil.evaluate((s) => (s as HTMLElement).remove());
  await expect.poll(mitscrollend).toBe(false);
});
