// Nachzug der Dokumentation (Dokumentationsprüfung KW 49, DK-2026-W49-03 bis -06): Ist-Aussagen in docs/ gegen den
// Bestand. Soll unabhängig vom Code: die Befunde DK-2026-W49-03 bis -06 mit der Freigabe des Herausgebers vom 01.12.2026
// (Dokumentation folgt dem Verhalten); verglichen wird mit Profilen, Datenhüllen, Bausteinformaten und Einstellungsbereichen.
import { existsSync, readdirSync, readFileSync } from "node:fs";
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
    // Seit OB-2026-W49-04 nennt auch NATIV.md den Bereich („KI-Anbieter und API“); keine Ausnahme mehr
    const ausnahmen = new Set<string>();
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

describe("Nachzug der READMEs auf LEAD-Meldung-v2 (GK-2026-W51)", () => {
  const lies = (...pfad: string[]) => readFileSync(repoPfad(...pfad), "utf-8");

  it("GK-2026-W51-06: README und Profil-READMEs nennen die Schemakennung des Profils, v1 nur als früheren Stand", () => {
    const v2 = profile.filter((p) => p.manifest.meldung.schema_id === "LEAD-Meldung-v2");
    expect(v2.map((p) => p.ordner)).toContain("lead-thueringen");
    const quellen: [string, string][] = v2
      .filter((p) => existsSync(repoPfad("profile", p.ordner, "README.md")))
      .map((p) => [`profile/${p.ordner}/README.md`, lies("profile", p.ordner, "README.md")]);
    for (const p of v2) {
      const zeile = lies("README.md")
        .split("\n")
        .find((z) => z.startsWith(`- **\`profile/${p.ordner}\``));
      expect(zeile, p.ordner).toBeTruthy();
      quellen.push([`README.md, ${p.ordner}`, zeile!]);
    }
    for (const [name, text] of quellen)
      for (const m of text.matchAll(/LEAD-Meldung(?:-Land)?-v1/g)) expect(text.slice(Math.max(0, m.index - 40), m.index), name).toMatch(/\bbis\b/);
    expect(lies("profile", "lead-thueringen", "README.md")).toContain("Schema `LEAD-Meldung-v2`");
  });

  it("GK-2026-W51-07: Das Migrationsbeispiel im README des Formats nennt vorhandene Meldungen nach v1", () => {
    const readme = lies("formate", "lead-meldung-v2", "README.md");
    const ordner = /-- migriere (\S+)\/\*\.json/.exec(readme)?.[1];
    expect(ordner).toBeTruthy();
    const dateien = readdirSync(repoPfad(ordner!)).filter((d) => d.endsWith(".json"));
    expect(dateien.length).toBeGreaterThan(0);
    for (const d of dateien) expect(["LEAD-Meldung-v1", "LEAD-Meldung-Land-v1"], d).toContain(JSON.parse(lies(ordner!, d)).schema);
    expect(readme).not.toContain("bis zur Umstellung");
  });
});
