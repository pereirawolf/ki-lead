// Sicherung der SOP-Fassungen als Git-Tags (scripts/sop-fassungen.mjs, .github/workflows/sop-fassungen.yml).
// Grundlage: Entscheidung des Herausgebers vom 17.12.2026 (nur Tags, keine ZIP-Dateien im Repository und keine
// Releases; bisherige Fassungen rückwirkend; ohne neue Fassung keine Sicherung).
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { fassungenImVerlauf, lauf, nachricht, obersteFassung, plane, tagName } from "../../scripts/sop-fassungen.mjs";
import { repoPfad } from "../support/dateien";

const stand = (commit: string, fassung: string | null, baum = `baum-${fassung}`) => ({
  commit: commit.padEnd(40, "0"),
  zeit: "2026-12-02T18:28:59+01:00",
  fassung,
  datum: fassung ? "02.12.2026" : null,
  baum,
});

describe("SOP-Fassungen: Verlauf lesen", () => {
  it("oberste Fassung mit Datum, auch zweistellig; „Unveröffentlicht“ zählt nicht", () => {
    const text = "# Verlauf\n\n## [Unveröffentlicht]\n\n## [3.29.0] – 02.12.2026\n\n## [3.0] – 19.10.2026\n";
    expect(obersteFassung(text)).toEqual({ fassung: "3.29.0", datum: "02.12.2026" });
    expect(fassungenImVerlauf(text).map((f) => f.fassung)).toEqual(["3.29.0", "3.0"]);
    expect(obersteFassung("## [2.0]\n")).toEqual({ fassung: "2.0", datum: null });
    expect(obersteFassung("kein Verlauf")).toBeNull();
  });

  it("Tagname und Nachricht", () => {
    expect(tagName("lead-beispiel", "3.29.0")).toBe("sop/lead-beispiel/3.29.0");
    expect(nachricht("lead-beispiel", { fassung: "3.29.0", datum: "02.12.2026", commit: "1738f7e0ba9e" })).toMatch(
      /^SOP-LEAD-Sammelmappe lead-beispiel, Fassung 3\.29\.0 vom 02\.12\.2026\n\n.*\(1738f7e\)/,
    );
  });
});

describe("SOP-Fassungen: Planung", () => {
  it("je Fassung ein Tag auf ihrem ersten Stand; Stände ohne Verlauf zählen nicht", () => {
    const { neu, hinweise } = plane({
      profil: "p",
      staende: [stand("a", null), stand("b", "1.0.0"), stand("c", "1.1.0"), stand("d", "1.1.0", "baum-1.1.0")],
      vorhanden: new Map(),
      imVerlauf: ["1.1.0", "1.0.0"],
    });
    expect(neu.map((n) => [n.tag, n.commit[0]])).toEqual([
      ["sop/p/1.0.0", "b"],
      ["sop/p/1.1.0", "c"],
    ]);
    expect(hinweise).toEqual([]);
  });

  it("ohne neue Fassung kein Tag; bestehende Tags bleiben, Abweichung als Hinweis", () => {
    const vorhanden = new Map([
      ["sop/p/1.0.0", "b".padEnd(40, "0")],
      ["sop/p/1.1.0", "x".padEnd(40, "0")],
    ]);
    const { neu, hinweise } = plane({ profil: "p", staende: [stand("b", "1.0.0"), stand("c", "1.1.0")], vorhanden, imVerlauf: ["1.1.0", "1.0.0"] });
    expect(neu).toEqual([]);
    expect(hinweise).toEqual(["sop/p/1.1.0: besteht bereits auf x000000 statt c000000; unverändert gelassen"]);
  });

  it("Fassungen vor der ältesten gesicherten bleiben ohne Tag, Lücken danach und neue Fassungen erhalten einen (seit 28.12.2026)", () => {
    const { neu, hinweise } = plane({
      profil: "p",
      staende: [stand("a", "1.0"), stand("b", "1.1.0"), stand("c", "2.0.0"), stand("d", "2.1.0"), stand("e", "2.2.0"), stand("f", "2.3.0")],
      vorhanden: new Map([
        ["sop/p/2.0.0", "c".padEnd(40, "0")],
        ["sop/p/2.2.0", "e".padEnd(40, "0")],
      ]),
      imVerlauf: ["2.3.0", "2.2.0", "2.1.0", "2.0.0", "1.1.0", "1.0"],
    });
    expect(neu.map((n) => n.tag)).toEqual(["sop/p/2.1.0", "sop/p/2.3.0"]);
    expect(hinweise).toEqual(["2 Fassungen vor der ältesten gesicherten (sop/p/2.0.0) ohne Tag: 1.0, 1.1.0"]);
  });

  it("Hinweise: Änderung am Ordner ohne neue Fassung, Rückkehr zu einer Fassung, Fassungen ohne eigenen Stand", () => {
    const { neu, hinweise } = plane({
      profil: "p",
      staende: [stand("b", "2.0"), stand("c", "2.0", "anders"), stand("d", "2.1.0"), stand("e", "2.0")],
      vorhanden: new Map(),
      imVerlauf: ["2.1.0", "2.0.1", "2.0", "1.0"],
    });
    expect(neu.map((n) => n.tag)).toEqual(["sop/p/2.0", "sop/p/2.1.0"]);
    expect(hinweise).toEqual([
      "sop/p/2.0: Ordner in c000000 geändert, ohne neue Fassung; der Tag bleibt beim ersten Stand der Fassung",
      "sop/p/2.0: erscheint in e000000 erneut oben im Verlauf; der Tag bleibt beim ersten Erscheinen",
      "Ohne eigenen Stand auf main, daher ohne Tag: sop/p/2.0.1, sop/p/1.0",
    ]);
  });
});

describe("SOP-Fassungen: Lauf in einem Repository", () => {
  let ordner = "";
  afterEach(() => ordner && rmSync(ordner, { recursive: true, force: true }));

  const git = (...args: string[]) => execFileSync("git", args, { cwd: ordner, encoding: "utf-8" }).trim();
  const schreibe = (pfad: string, text: string) => {
    mkdirSync(join(ordner, pfad, ".."), { recursive: true });
    writeFileSync(join(ordner, pfad), text);
  };
  const commit = (nachricht: string, datum: string) => {
    git("add", "-A");
    execFileSync("git", ["commit", "-q", "-m", nachricht], {
      cwd: ordner,
      env: { ...process.env, GIT_AUTHOR_DATE: datum, GIT_COMMITTER_DATE: datum },
    });
    return git("rev-parse", "HEAD");
  };

  it("legt fehlende Tags an, rückwirkend über die erste Elternlinie; zweiter Lauf ohne neue Fassung legt nichts an", () => {
    ordner = mkdtempSync(join(tmpdir(), "sop-fassungen-"));
    git("init", "-q", "-b", "main");
    git("config", "user.name", "Test");
    git("config", "user.email", "test@example.org");
    schreibe("profile/a/sop/A.md", "eins");
    schreibe("profile/a/sop/CHANGELOG.md", "## [1.0.0] – 01.12.2026\n");
    schreibe("profile/b/kodierleitfaden.md", "ohne SOP-Verlauf");
    const c1 = commit("1.0.0", "2026-12-01T10:00:00+01:00");
    schreibe("profile/a/sop/A.md", "zwei");
    schreibe("profile/a/sop/CHANGELOG.md", "## [1.1.0] – 02.12.2026\n\n## [1.0.0] – 01.12.2026\n");
    const c2 = commit("1.1.0", "2026-12-02T10:00:00+01:00");
    schreibe("README.md", "ohne SOP");
    commit("anderes", "2026-12-03T10:00:00+01:00");

    const probe = lauf(ordner, { probelauf: true });
    expect(probe.angelegt).toEqual(["sop/a/1.0.0", "sop/a/1.1.0"]);
    expect(probe.uebersicht).toMatch(/Probelauf/);
    expect(git("tag", "-l")).toBe("");

    expect(lauf(ordner).angelegt).toEqual(["sop/a/1.0.0", "sop/a/1.1.0"]);
    expect(git("rev-parse", "sop/a/1.0.0^{commit}")).toBe(c1);
    expect(git("rev-parse", "sop/a/1.1.0^{commit}")).toBe(c2);
    expect(git("cat-file", "-t", "sop/a/1.1.0")).toBe("tag");
    expect(git("for-each-ref", "refs/tags/sop/a/1.1.0", "--format=%(taggerdate:iso-strict)")).toBe("2026-12-02T10:00:00+01:00");
    expect(git("show", "sop/a/1.0.0:profile/a/sop/A.md")).toBe("eins");

    const zweiter = lauf(ordner);
    expect(zweiter.angelegt).toEqual([]);
    expect(zweiter.uebersicht).toMatch(/bestehende Tags: 2\n- neu angelegt: 0/);
  });
});

describe("Workflow „SOP-Fassungen sichern“", () => {
  // ohne Kommentarzeilen, die das Ausgeschlossene beim Namen nennen
  const text = readFileSync(repoPfad(".github", "workflows", "sop-fassungen.yml"), "utf-8")
    .split(/\r?\n/)
    .filter((z) => !/^\s*#/.test(z))
    .join("\n");

  it("startet nach Änderungen an SOP-Ordnern auf main oder von Hand, als Probelauf voreingestellt", () => {
    expect(text).toMatch(/^on:\n  push:\n    branches: \[main\]\n    paths:\n      - "profile\/\*\/sop\/\*\*"\n  workflow_dispatch:\n/m);
    expect(text).not.toMatch(/^\s+(pull_request|schedule|release):/m);
    expect(text).toMatch(/probelauf:\n[\s\S]*?type: boolean\n\s+default: true/);
  });

  it("legt nur Tags an: Schreibrecht nur im Job „tags“, keine Releases, keine Stückliste, kein Zenodo", () => {
    expect(text).toMatch(/^permissions:\n  contents: read\n/m);
    expect(text.match(/contents: write/g)).toHaveLength(1);
    expect(text).toMatch(/^ {2}tags:\n[\s\S]*?permissions:\n {6}contents: write\n/m);
    expect(text).not.toMatch(/gh release|softprops|zenodo|npm sbom|npm publish|deploy-pages/i);
    expect(text).toMatch(/node scripts\/sop-fassungen\.mjs \$PROBELAUF/);
  });

  it("stellt eine gesicherte Fassung nur aus einem bestehenden Tag und nach Prüfung der Angabe bereit", () => {
    expect(text).toMatch(/\^\[a-z0-9-\]\+\/\[0-9\]\+\\\.\[0-9\]\+\(\\\.\[0-9\]\+\)\?\$/);
    expect(text).toMatch(/git archive --format=tar "\$tag:profile\/\$profil\/sop"/);
  });
});
