// Nachzug der Dokumentation (Dokumentationsprüfung KW 49, DK-2026-W49-03 bis -06): Ist-Aussagen in docs/ gegen den
// Bestand. Soll unabhängig vom Code: die Befunde DK-2026-W49-03 bis -06 mit der Freigabe des Herausgebers vom 01.12.2026
// (Dokumentation folgt dem Verhalten); verglichen wird mit Profilen, Datenhüllen, Bausteinformaten und Einstellungsbereichen.
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { repoPfad } from "../support/dateien";
import { HUELLEN } from "../../src/pipeline/material";
import { BAUSTEIN_FORMATE } from "../../src/kern/baustein";
import { BEREICHE } from "../../src/ui/Einstellungen";

const doku = (datei: string) => readFileSync(repoPfad("docs", datei), "utf-8");

/** Text eines Abschnitts ab seiner Überschrift bis zur nächsten Überschrift derselben oder höheren Ebene */
function abschnitt(text: string, ueberschrift: string): string {
  const zeilen = text.split("\n");
  const start = zeilen.findIndex((z) => z.startsWith(ueberschrift));
  if (start < 0) throw new Error(`Abschnitt „${ueberschrift}“ fehlt`);
  const ebene = /^#+/.exec(ueberschrift)![0].length;
  const ende = zeilen.findIndex((z, i) => i > start && /^#+ /.test(z) && /^#+/.exec(z)![0].length <= ebene);
  return zeilen.slice(start, ende < 0 ? undefined : ende).join("\n");
}

/** Mitgelieferte Profile mit Manifest und Darstellungsdatei */
const profile = readdirSync(repoPfad("profile"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => ({
    ordner: d.name,
    manifest: JSON.parse(readFileSync(repoPfad("profile", d.name, "profil.json"), "utf-8")),
    ui: JSON.parse(readFileSync(repoPfad("profile", d.name, "meldung.ui.json"), "utf-8")),
  }));

describe("Nachzug der Dokumentation (DK-2026-W49)", () => {
  it("DK-2026-W49-03: KI-VERORDNUNG 6.1 nennt das Entstehungsfeld jedes mitgelieferten Profils", () => {
    const text = abschnitt(doku("KI-VERORDNUNG.md"), "### 6.1");
    expect(profile.length).toBeGreaterThanOrEqual(4);
    for (const p of profile) {
      const feld = p.ui.rollen?.entstehung_feld;
      expect(feld, p.ordner).toBeTruthy();
      expect(text, `${p.ordner}: ${feld}.verfahren`).toContain(`\`${feld}.verfahren`);
    }
  });

  it("DK-2026-W49-04: SICHERHEIT 3.1 nennt jede Datenhülle, DATENSCHUTZ 4 jede liefernde App der Kennzahlen-Bausteine", () => {
    const sicherheit = abschnitt(doku("SICHERHEIT.md"), "### 3.1");
    for (const h of HUELLEN) expect(sicherheit, h).toContain(`\`<${h}>\``);
    const datenschutz = abschnitt(doku("DATENSCHUTZ.md"), "## 4.");
    const apps = [...new Set(Object.values(BAUSTEIN_FORMATE).map((f) => f.app))];
    expect(apps).toEqual(expect.arrayContaining(["Thessa", "KSNV"]));
    const zeile = datenschutz.split("\n").find((z) => z.includes("Kennzahlen-Bausteine aus"));
    expect(zeile).toBeTruthy();
    for (const app of apps) expect(zeile, app).toMatch(new RegExp(`\\b${app}\\b`));
  });

  it("DK-2026-W49-05: Spezifikation (Profilverwaltung) nennt jedes mitgelieferte Profil mit Namen und Schemakennung", () => {
    const zeile = abschnitt(doku("SPEZIFIKATION.md"), "## 4.")
      .split("\n")
      .find((z) => z.startsWith("- Mitgeliefert werden"));
    expect(zeile).toBeTruthy();
    for (const p of profile) {
      expect(zeile, p.ordner).toContain(`„${p.manifest.name}“`);
      expect(zeile, `${p.ordner}: ${p.manifest.meldung.schema_id}`).toContain(`\`${p.manifest.meldung.schema_id}\``);
    }
  });

  it("DK-2026-W49-06: Menüpfade „Einstellungen → …“ in docs/ beginnen mit einem Bereich der Einstellungen", () => {
    const titel = new Set(BEREICHE.map((b) => b.titel));
    // Offen, nicht freigegeben (Weitere Beobachtung der Dokumentationsprüfung KW 49): NATIV.md nennt die Ablage ohne Bereich.
    // Wird die Stelle berichtigt, schlägt der Test fehl, bis die Ausnahme entfernt ist.
    const ausnahmen = new Set(["NATIV.md: Ablage der API-Schlüssel"]);
    const gefunden: string[] = [];
    // TESTZUORDNUNG.md nennt Testnamen der Form „Einstellungen › …“, keine Menüpfade
    for (const datei of readdirSync(repoPfad("docs")).filter((d) => d.endsWith(".md") && d !== "TESTZUORDNUNG.md")) {
      for (const m of doku(datei).matchAll(/Einstellungen\s*[→›]\s*([^→›“”,;.()\n|]+?)\s*(?=[→›“”,;.()\n|]|$)/g)) {
        const bereich = m[1]!.trim();
        if (ausnahmen.has(`${datei}: ${bereich}`)) {
          gefunden.push(`${datei}: ${bereich}`);
          continue;
        }
        expect(titel.has(bereich), `${datei}: „Einstellungen → ${bereich}“`).toBe(true);
      }
    }
    expect(new Set(gefunden)).toEqual(ausnahmen);
  });
});
