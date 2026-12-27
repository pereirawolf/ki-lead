// Sicherung der SOP-Fassungen als Git-Tags (Entscheidung des Herausgebers vom 17.12.2026): Jede Fassung einer
// SOP-Sammelmappe, die auf main erschienen ist, erhält einen Tag `sop/<profil>/<fassung>`, etwa
// `sop/lead-beispiel/3.29.0`. Der Tag zeigt auf den ersten Commit der ersten Elternlinie von main, in dem die Fassung
// oben in `profile/<profil>/sop/CHANGELOG.md` steht. Erfasst werden alle Profile mit einem solchen Verlauf.
//
//   node scripts/sop-fassungen.mjs              legt fehlende Tags lokal an und schreibt ihre Namen zeilenweise aus
//   node scripts/sop-fassungen.mjs --probelauf  zeigt nur, welche Tags angelegt würden
//
// Der Lauf geht immer die ganze Geschichte durch und ergänzt nur, was fehlt; bestehende Tags bleiben unverändert.
// Fassungen vor der ältesten gesicherten bleiben ohne Tag (seit 28.12.2026): GitHub weist dem Token des Workflows Tags auf
// ältere Stände ab, deren Workflow-Dateien abweichen; der Versuch ließ jeden Lauf scheitern, obwohl die neue Fassung
// gesichert war. Ihr Stand bleibt im Git-Verlauf.
// Ohne neue Fassung entsteht also kein Tag. Hinweise (Änderung am Ordner ohne neue Fassung, abweichender bestehender
// Tag, Fassungen ohne eigenen Stand auf main) gehen mit der Übersicht in GITHUB_STEP_SUMMARY, sonst auf stderr.
// Aufruf in der CI: .github/workflows/sop-fassungen.yml. Tests: tests/ci/sop-fassungen.test.ts.

import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, readdirSync, realpathSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const UEBERSCHRIFT = /^## \[(\d+\.\d+(?:\.\d+)?)\](?:\s*[–-]\s*(\d{2}\.\d{2}\.\d{4}))?/gm;

/** Alle Fassungen eines Änderungsverlaufs in ihrer Reihenfolge, die jüngste zuerst (ohne „Unveröffentlicht“) */
export function fassungenImVerlauf(text) {
  return [...text.matchAll(UEBERSCHRIFT)].map((m) => ({ fassung: m[1], datum: m[2] ?? null }));
}

/** Oberste Fassung eines Änderungsverlaufs oder null */
export function obersteFassung(text) {
  return fassungenImVerlauf(text)[0] ?? null;
}

export const tagName = (profil, fassung) => `sop/${profil}/${fassung}`;

/**
 * Plant die Tags eines Profils.
 * @param {object} p
 * @param {string} p.profil Ordnername unter profile/
 * @param {{commit: string, zeit: string, fassung: string|null, datum: string|null, baum: string}[]} p.staende
 *   Stände des SOP-Ordners auf der ersten Elternlinie von main, älteste zuerst
 * @param {Map<string, string>} p.vorhanden bestehende Tags dieses Profils → Commit
 * @param {string[]} p.imVerlauf Fassungen im heutigen Änderungsverlauf
 */
export function plane({ profil, staende, vorhanden, imVerlauf }) {
  const neu = [];
  const hinweise = [];
  const gesehen = new Set();
  // Ältester gesicherter Stand; ohne Tags (neues Profil) zählt jede Fassung
  const ab = staende.findIndex((s) => s.fassung && vorhanden.has(tagName(profil, s.fassung)));
  const aeltere = [];
  let vorher = null;
  for (const [i, stand] of staende.entries()) {
    if (!stand.fassung) {
      vorher = null;
      continue;
    }
    if (vorher && stand.fassung === vorher.fassung) {
      if (stand.baum !== vorher.baum)
        hinweise.push(
          `${tagName(profil, stand.fassung)}: Ordner in ${stand.commit.slice(0, 7)} geändert, ohne neue Fassung; der Tag bleibt beim ersten Stand der Fassung`,
        );
      vorher = stand;
      continue;
    }
    vorher = stand;
    const tag = tagName(profil, stand.fassung);
    if (gesehen.has(stand.fassung)) {
      hinweise.push(`${tag}: erscheint in ${stand.commit.slice(0, 7)} erneut oben im Verlauf; der Tag bleibt beim ersten Erscheinen`);
      continue;
    }
    gesehen.add(stand.fassung);
    const bestehend = vorhanden.get(tag);
    if (bestehend) {
      if (bestehend !== stand.commit)
        hinweise.push(`${tag}: besteht bereits auf ${bestehend.slice(0, 7)} statt ${stand.commit.slice(0, 7)}; unverändert gelassen`);
      continue;
    }
    if (i < ab) aeltere.push(stand.fassung);
    else neu.push({ tag, ...stand });
  }
  if (aeltere.length)
    hinweise.push(
      `${aeltere.length} ${aeltere.length === 1 ? "Fassung" : "Fassungen"} vor der ältesten gesicherten (${tagName(profil, staende[ab].fassung)}) ohne Tag: ${aeltere.join(", ")}`,
    );
  const ohneStand = imVerlauf.filter((f) => !gesehen.has(f));
  if (ohneStand.length) hinweise.push(`Ohne eigenen Stand auf main, daher ohne Tag: ${ohneStand.map((f) => tagName(profil, f)).join(", ")}`);
  return { neu, hinweise };
}

/** Nachricht eines Tags */
export function nachricht(profil, { fassung, datum, commit }) {
  return [
    `SOP-LEAD-Sammelmappe ${profil}, Fassung ${fassung}${datum ? ` vom ${datum}` : ""}`,
    "",
    `Stand von profile/${profil}/sop/ beim ersten Erscheinen der Fassung auf main (${commit.slice(0, 7)}).`,
    "Angelegt von scripts/sop-fassungen.mjs.",
  ].join("\n");
}

function git(wurzel, args, env) {
  return execFileSync("git", args, { cwd: wurzel, encoding: "utf-8", env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] });
}

function gitOderNull(wurzel, args) {
  try {
    return git(wurzel, args);
  } catch {
    return null;
  }
}

/** Profile mit einem Änderungsverlauf der SOP im aktuellen Stand */
export function profileMitVerlauf(wurzel) {
  const ordner = join(wurzel, "profile");
  if (!existsSync(ordner)) return [];
  return readdirSync(ordner, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(ordner, e.name, "sop", "CHANGELOG.md")))
    .map((e) => e.name)
    .sort();
}

/** Stände des SOP-Ordners eines Profils auf der ersten Elternlinie von HEAD, älteste zuerst */
export function liesStaende(wurzel, profil) {
  const pfad = `profile/${profil}/sop`;
  const zeilen = git(wurzel, ["log", "--first-parent", "--reverse", "--format=%H%x09%cI", "HEAD", "--", pfad]).split("\n").filter(Boolean);
  return zeilen.map((zeile) => {
    const [commit, zeit] = zeile.split("\t");
    const text = gitOderNull(wurzel, ["show", `${commit}:${pfad}/CHANGELOG.md`]);
    const oben = text ? obersteFassung(text) : null;
    const baum = (gitOderNull(wurzel, ["rev-parse", `${commit}:${pfad}`]) ?? "").trim();
    return { commit, zeit, fassung: oben?.fassung ?? null, datum: oben?.datum ?? null, baum };
  });
}

/** Bestehende Tags eines Profils → Commit */
export function liesTags(wurzel, profil) {
  const aus = git(wurzel, ["for-each-ref", `refs/tags/sop/${profil}/`, "--format=%(refname:strip=2)\t%(*objectname)\t%(objectname)"]);
  return new Map(
    aus
      .split("\n")
      .filter(Boolean)
      .map((z) => {
        const [name, ziel, objekt] = z.split("\t");
        return [name, ziel || objekt];
      }),
  );
}

/** Führt den Lauf aus; liefert die angelegten (oder im Probelauf geplanten) Tags und die Übersicht in Markdown */
export function lauf(wurzel, { probelauf = false } = {}) {
  const angelegt = [];
  const teile = [`## SOP-Fassungen als Tags${probelauf ? " (Probelauf, nichts angelegt)" : ""}`, ""];
  const profile = profileMitVerlauf(wurzel);
  if (!profile.length) teile.push("Kein Profil mit `sop/CHANGELOG.md`.");
  for (const profil of profile) {
    const imVerlauf = fassungenImVerlauf(git(wurzel, ["show", `HEAD:profile/${profil}/sop/CHANGELOG.md`])).map((f) => f.fassung);
    const vorhanden = liesTags(wurzel, profil);
    const { neu, hinweise } = plane({ profil, staende: liesStaende(wurzel, profil), vorhanden, imVerlauf });
    for (const stand of neu) {
      if (!probelauf) git(wurzel, ["tag", "-a", stand.tag, stand.commit, "-m", nachricht(profil, stand)], { GIT_COMMITTER_DATE: stand.zeit });
      angelegt.push(stand.tag);
    }
    teile.push(`### ${profil}`, "");
    teile.push(`- bestehende Tags: ${vorhanden.size}`);
    teile.push(`- ${probelauf ? "würden angelegt" : "neu angelegt"}: ${neu.length}`);
    for (const stand of neu) teile.push(`  - \`${stand.tag}\` → \`${stand.commit.slice(0, 7)}\` (${stand.zeit.slice(0, 10)})`);
    for (const h of hinweise) teile.push(`- Hinweis: ${h}`);
    teile.push("");
  }
  return { angelegt, uebersicht: teile.join("\n") };
}

function istHauptmodul() {
  if (!process.argv[1]) return false;
  try {
    return import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href;
  } catch {
    return false;
  }
}

if (istHauptmodul()) {
  const probelauf = process.argv.includes("--probelauf");
  const { angelegt, uebersicht } = lauf(process.cwd(), { probelauf });
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${uebersicht}\n`);
  else process.stderr.write(`${uebersicht}\n`);
  if (!probelauf && angelegt.length) process.stdout.write(`${angelegt.join("\n")}\n`);
}
