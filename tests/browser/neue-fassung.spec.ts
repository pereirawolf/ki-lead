// Freigegebene Meldung im echten Browser ändern (EG-2026-W52-11, seit 0.9.18): Die Rückfrage unterbricht das Tippen
// mitten im Text; danach stehen Fokus und Schreibmarke an derselben Stelle, und kein Zeichen geht verloren.
import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { absenderOeffnen, downloadText, netzVorbereiten, oeffnen } from "./hilfen";

const DATEI = "profile/lead-beispiel/beispiele/orkantief-ilka/LEAD-Meldung_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json";
const ALT = JSON.parse(readFileSync(DATEI, "utf-8"));

async function freigegebeneOeffnen(page: Page) {
  await netzVorbereiten(page, () => "haengen");
  await oeffnen(page);
  const daten = { ...ALT, status: "freigegeben", freigabe: { freigegeben: { name: "Leitung (FIKTIV)", zeitpunkt: "2026-10-14T10:40+02:00" } } };
  await page
    .locator('.werkzeugleiste input[type="file"]')
    .setInputFiles({ name: "freigegeben.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(daten)) });
  await expect(page.getByText("freigegeben.json geladen")).toBeVisible();
  await absenderOeffnen(page);
  const feld = page.getByLabel("Meldende Stelle", { exact: true });
  await expect(feld).toHaveValue(ALT.absender.stelle);
  await feld.focus();
  await feld.evaluate((el: HTMLInputElement) => el.setSelectionRange(3, 3));
  return feld;
}

test("Berichtigen: Tippen geht an derselben Stelle weiter, die Ausgabe ist eine neue Fassung", async ({ page }) => {
  const feld = await freigegebeneOeffnen(page);
  await page.keyboard.press("X");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Diese Meldung ist freigegeben.");
  await expect(dialog.getByRole("button", { name: "Abbrechen" })).toBeFocused();
  await dialog.getByRole("button", { name: "Berichtigen" }).click();
  await expect(feld).toBeFocused();
  await expect.poll(() => feld.evaluate((el: HTMLInputElement) => el.selectionStart)).toBe(4);
  await page.keyboard.press("Y");
  await expect(feld).toHaveValue(`${ALT.absender.stelle.slice(0, 3)}XY${ALT.absender.stelle.slice(3)}`);
  await expect(page.getByText("Neue Fassung angelegt (Berichtigung)")).toBeVisible();

  await page
    .getByRole("button", { name: /Prüfen und Exportieren/ })
    .first()
    .click();
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Entwurf als JSON speichern" }).click()]);
  const neu = JSON.parse(await downloadText(download));
  expect(neu.meldung_id).not.toBe(ALT.meldung_id);
  expect(neu.beziehungen).toEqual([{ art: "berichtigung_von", meldung_id: ALT.meldung_id }]);
  expect(neu.freigabe).toEqual({});
});

test("Escape: Meldung unverändert, Fokus zurück im Feld", async ({ page }) => {
  const feld = await freigegebeneOeffnen(page);
  await page.keyboard.press("X");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(feld).toHaveValue(ALT.absender.stelle);
  await expect(feld).toBeFocused();
});
