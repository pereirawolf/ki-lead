// Sicherung des Repositorys auf einem Server des Herausgebers (scripts/sicherung.mjs, .github/workflows/sicherung.yml).
// Grundlage: Entscheidung des Herausgebers vom 18.12.2026 (täglich; Git-Bundle mit allen Refs und Metadaten als JSON;
// nur FTPS; sieben Tagesdateien und je Monat eine Datei, nichts wird gelöscht; Zugang nur über Secrets).
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { basisUrl, berlin, curlKonfig, lauf, paket, uebertragungsArgs, zielnamen } from "../../scripts/sicherung.mjs";
import { repoPfad } from "../support/dateien";

describe("Sicherung: Namen und Zugang", () => {
  it("Zielnamen nach Berliner Datum: Wochentag rollierend, Monat bleibend, auch über Jahreswechsel und Sommerzeit", () => {
    expect(zielnamen("ki-lead", new Date("2026-12-18T01:43:00Z"))).toEqual(["taeglich/Fr_ki-lead.tar.gz", "monatlich/2026-12_ki-lead.tar.gz"]);
    expect(zielnamen("ki-lead", new Date("2026-12-31T23:30:00Z"))).toEqual(["taeglich/Fr_ki-lead.tar.gz", "monatlich/2027-01_ki-lead.tar.gz"]);
    expect(berlin(new Date("2026-07-31T22:30:00Z"))).toEqual({ jahr: "2026", monat: "08", tag: "01", wochentag: "Sa" });
    const tage = new Set(Array.from({ length: 7 }, (_, i) => zielnamen("x", new Date(Date.UTC(2026, 11, 14 + i, 1, 43)))[0]));
    expect(tage.size).toBe(7);
  });

  it("Basisadresse nur mit ftp:// und relativem Zielordner; Schema, Schrägstriche und Port werden bereinigt", () => {
    expect(basisUrl("server.example.org")).toBe("ftp://server.example.org/");
    expect(basisUrl("ftps://server.example.org/", "/sicherung/ki-lead/")).toBe("ftp://server.example.org/sicherung/ki-lead/");
    expect(basisUrl("server.example.org:2121", "mit leer")).toBe("ftp://server.example.org:2121/mit%20leer/");
    expect(() => basisUrl("")).toThrow(/FTP_HOST/);
    expect(() => basisUrl("nutzer@server.example.org")).toThrow(/FTP_HOST/);
    expect(() => basisUrl("server.example.org", "a/../b")).toThrow(/FTP_DIR/);
  });

  it("Zugangsdaten nur in der Konfigurationsdatei für curl, mit maskierten Sonderzeichen", () => {
    expect(curlKonfig("sicher@example.org", 'p"a s\\s')).toBe('user = "sicher@example.org:p\\"a s\\\\s"\n');
    expect(() => curlKonfig("a", "b\nc")).toThrow(/Zeilenumbruch/);
  });

  it("Übertragung: TLS ist Pflicht, erst `.part`, dann alte Fassung löschen (darf fehlen) und umbenennen", () => {
    const args = uebertragungsArgs("ftp://server.example.org/sicherung/", "monatlich/2026-12_ki-lead.tar.gz", "/tmp/a.tar.gz", "/tmp/curl.conf");
    expect(args).toContain("--ssl-reqd");
    expect(args).toContain("--fail");
    expect(args).not.toContain("--insecure");
    expect(args).not.toContain("-k");
    expect(args.slice(-1)[0]).toBe("ftp://server.example.org/sicherung/monatlich/2026-12_ki-lead.tar.gz.part");
    expect(args.filter((_, i) => args[i - 1] === "-Q")).toEqual([
      "-*DELE 2026-12_ki-lead.tar.gz",
      "-RNFR 2026-12_ki-lead.tar.gz.part",
      "-RNTO 2026-12_ki-lead.tar.gz",
    ]);
    expect(args[args.indexOf("-K") + 1]).toBe("/tmp/curl.conf");
  });
});

describe("Sicherung: Archiv und Wiederherstellung", () => {
  let ordner = "";
  afterEach(() => {
    if (ordner) rmSync(ordner, { recursive: true, force: true });
    ordner = "";
  });
  const git = (cwd: string, ...args: string[]) => execFileSync("git", args, { cwd, encoding: "utf-8" }).trim();

  it("enthält alle Zweige und Tags, Prüfsummen und Stand; das Bundle stellt den Stand vollständig wieder her", async () => {
    ordner = mkdtempSync(join(tmpdir(), "sicherung-"));
    const quelle = join(ordner, "quelle");
    mkdirSync(quelle);
    git(quelle, "init", "-q", "-b", "main");
    git(quelle, "config", "user.name", "Test");
    git(quelle, "config", "user.email", "test@example.org");
    writeFileSync(join(quelle, "a.md"), "eins");
    git(quelle, "add", "-A");
    git(quelle, "commit", "-q", "-m", "eins");
    git(quelle, "tag", "-a", "sop/a/1.0.0", "-m", "Fassung 1.0.0");
    git(quelle, "checkout", "-q", "-b", "befunde/eingang");
    writeFileSync(join(quelle, "b.md"), "zwei");
    git(quelle, "add", "-A");
    git(quelle, "commit", "-q", "-m", "zwei");
    git(quelle, "checkout", "-q", "main");

    const arbeit = join(ordner, "arbeit");
    mkdirSync(arbeit);
    const p = await paket({ quelle, name: "probe", arbeitsordner: arbeit, zeitpunkt: new Date("2026-12-18T01:43:00Z") });
    expect(p.arten).toEqual({ "refs/heads": 2, "refs/tags": 1 });
    expect(p.zahlen).toBeNull();
    expect(p.sha256).toMatch(/^[0-9a-f]{64}$/);

    const aus = join(ordner, "aus");
    mkdirSync(aus);
    execFileSync("tar", ["-xzf", p.archiv, "-C", aus]);
    const inhalt = join(aus, "probe");
    execFileSync("sha256sum", ["-c", "--quiet", "SHA256SUMS"], { cwd: inhalt });
    expect(readFileSync(join(inhalt, "SHA256SUMS"), "utf-8")).toMatch(/ {2}probe\.bundle\n[\s\S]* {2}STAND\.txt\n/);
    const stand = readFileSync(join(inhalt, "STAND.txt"), "utf-8");
    expect(stand).toContain(`main: ${git(quelle, "rev-parse", "main")}`);
    expect(stand).toMatch(/git clone probe\/probe\.bundle probe/);

    execFileSync("git", ["clone", "-q", "--mirror", join(inhalt, "probe.bundle"), join(ordner, "wieder.git")]);
    const refs = (cwd: string) => git(cwd, "for-each-ref", "--format=%(objectname) %(refname)");
    expect(refs(join(ordner, "wieder.git"))).toBe(refs(quelle));
  });

  it("ohne Secrets: regulärer Lauf bricht vor dem Bauen ab, Probelauf baut und meldet die fehlenden Secrets", async () => {
    ordner = mkdtempSync(join(tmpdir(), "sicherung-"));
    git(ordner, "init", "-q", "-b", "main");
    git(ordner, "-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-q", "--allow-empty", "-m", "leer");
    const env = { RUNNER_TEMP: ordner, FTP_HOST: "", FTP_USER: "", FTP_PASSWORD: "" };
    await expect(lauf({ env, quelle: ordner, name: "probe" })).rejects.toThrow(/Secrets fehlen: FTP_HOST, FTP_USER, FTP_PASSWORD/);
    const uebersicht = await lauf({ env, probelauf: true, quelle: ordner, name: "probe" });
    expect(uebersicht).toMatch(/Probelauf/);
    expect(uebersicht).toMatch(/Zugang nicht geprüft, Secrets fehlen/);
  });
});

describe("Workflow „Repository sichern“", () => {
  // ohne Kommentarzeilen, die das Ausgeschlossene beim Namen nennen
  const text = readFileSync(repoPfad(".github", "workflows", "sicherung.yml"), "utf-8")
    .split(/\r?\n/)
    .filter((z) => !/^\s*#/.test(z))
    .join("\n");

  it("läuft täglich und von Hand, als Probelauf voreingestellt; nicht in Forks", () => {
    expect(text).toMatch(/^on:\n  schedule:\n    - cron: "\d+ \d+ \* \* \*"\n  workflow_dispatch:\n/m);
    expect(text).not.toMatch(/^\s+(push|pull_request|pull_request_target|release):/m);
    expect(text).toMatch(/probelauf:\n[\s\S]*?type: boolean\n\s+default: true/);
    expect(text).toMatch(/if: \$\{\{ !github\.event\.repository\.fork \}\}/);
  });

  it("liest nur: keine Schreibrechte, keine Tags, keine Releases, keine Stückliste, kein Zenodo", () => {
    expect(text).toMatch(/^permissions:\n  contents: read\n  issues: read\n  pull-requests: read\n/m);
    expect(text).not.toMatch(/: write/);
    expect(text).not.toMatch(/git push|git tag|gh release|softprops|zenodo|npm sbom|npm publish|deploy-pages/i);
    expect(text).toMatch(/persist-credentials: false/);
  });

  it("Zugang nur über Secrets in der Umgebung des Schritts, ohne Actions Dritter und ohne Ausgabe der Zugangsdaten", () => {
    for (const s of ["FTP_HOST", "FTP_USER", "FTP_PASSWORD", "FTP_DIR"]) expect(text).toContain(`${s}: \${{ secrets.${s} }}`);
    expect(text.match(/secrets\./g)).toHaveLength(4);
    expect(text).not.toMatch(/vars\.FTP|echo|curl/);
    for (const zeile of text.split("\n").filter((z) => /uses:/.test(z))) expect(zeile).toMatch(/uses: actions\/(checkout|setup-node)@/);
    expect(text).toMatch(/run: node scripts\/sicherung\.mjs \$PROBELAUF$/m);
  });
});
