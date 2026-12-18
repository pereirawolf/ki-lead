// Sicherung des ganzen Repositorys auf einem Server des Herausgebers (Entscheidung des Herausgebers vom 18.12.2026).
// Ein Lauf baut ein Archiv `<name>.tar.gz` mit
//   - `<name>.bundle`: Git-Bundle aus einem Mirror-Klon mit allen Zweigen, Tags und Pull-Request-Ständen,
//     wiederherstellbar mit `git clone <name>.bundle`,
//   - `metadaten/*.json`: Issues, Pull Requests, Kommentare, Reviews und Releases aus der GitHub-API
//     (nicht Teil von Git),
//   - `STAND.txt` (Zeitpunkt, Repository, Stand von main, Zahl der Refs) und `SHA256SUMS`,
// und überträgt es per FTPS (FTP mit explizitem TLS, nie unverschlüsselt) mit curl unter zwei Namen:
//   taeglich/<Wochentag>_<name>.tar.gz   sieben Dateien, die sich wöchentlich überschreiben
//   monatlich/<JJJJ-MM>_<name>.tar.gz    je Monat eine Datei; sie behält den letzten Stand des Monats
// Gelöscht wird nichts. Jede Datei wird erst unter `.part` vollständig übertragen und dann umbenannt.
//
//   node scripts/sicherung.mjs              baut, prüft und überträgt
//   node scripts/sicherung.mjs --probelauf  baut und prüft, testet nur die Anmeldung, überträgt nichts
//
// Zugang aus der Umgebung: FTP_HOST (Name, optional mit :Port), FTP_USER, FTP_PASSWORD, FTP_DIR (optional,
// Zielordner relativ zum Startordner des Zugangs). In der CI kommen sie aus Secrets und erscheinen nicht im Log.
// Aufruf in der CI: .github/workflows/sicherung.yml. Tests: tests/ci/sicherung.test.ts.

import { execFileSync } from "node:child_process";
import { appendFileSync, chmodSync, createReadStream, mkdirSync, mkdtempSync, readdirSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const WOCHENTAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

/** Kalenderdatum und Wochentag in Berlin, auch wenn der Runner in UTC läuft */
export function berlin(zeitpunkt) {
  const teile = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" })
      .formatToParts(zeitpunkt)
      .map((t) => [t.type, t.value]),
  );
  const nr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(teile.weekday);
  return { jahr: teile.year, monat: teile.month, tag: teile.day, wochentag: WOCHENTAGE[nr] };
}

/** Zielnamen auf dem Server: Tagesdatei (rollierend) und Monatsdatei */
export function zielnamen(name, zeitpunkt) {
  const b = berlin(zeitpunkt);
  return [`taeglich/${b.wochentag}_${name}.tar.gz`, `monatlich/${b.jahr}-${b.monat}_${name}.tar.gz`];
}

/** Basisadresse; der Pfad ist relativ zum Startordner des Zugangs */
export function basisUrl(host, verzeichnis = "") {
  const h = String(host ?? "")
    .trim()
    .replace(/^[a-z]+:\/\//i, "")
    .replace(/\/+$/, "");
  if (!h || /[\s/@]/.test(h)) throw new Error("FTP_HOST: nur Servername, optional mit :Port");
  const v = String(verzeichnis ?? "")
    .trim()
    .replace(/^\/+|\/+$/g, "");
  if (v.split("/").some((t) => t === "..")) throw new Error("FTP_DIR: „..“ ist nicht zulässig");
  return `ftp://${h}/${v ? `${v.split("/").map(encodeURIComponent).join("/")}/` : ""}`;
}

/** Konfiguration für curl -K: Zugangsdaten stehen so weder in der Befehlszeile noch im Log */
export function curlKonfig(benutzer, passwort) {
  const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  if (/[\r\n]/.test(`${benutzer}${passwort}`)) throw new Error("Zugangsdaten dürfen keinen Zeilenumbruch enthalten");
  return `user = "${esc(benutzer)}:${esc(passwort)}"\n`;
}

/** Gemeinsame Schalter: TLS ist Pflicht, Zertifikat wird geprüft, keine Ausgabe des Verkehrs */
export const CURL_GRUNDLAGE = [
  "--ssl-reqd",
  "--tlsv1.2",
  "--silent",
  "--show-error",
  "--fail",
  "--connect-timeout",
  "30",
  "--retry",
  "3",
  "--retry-delay",
  "10",
];

function ausfuehren(befehl, args, optionen = {}) {
  return execFileSync(befehl, args, { encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 256 * 1024 * 1024, ...optionen });
}

function sha256(datei) {
  return new Promise((resolve, reject) => {
    const h = createHash("sha256");
    createReadStream(datei)
      .on("data", (d) => h.update(d))
      .on("end", () => resolve(h.digest("hex")))
      .on("error", reject);
  });
}

/** Issues, Pull Requests, Kommentare, Reviews und Releases als JSON (benötigt gh und GH_TOKEN) */
export function metadaten(repository, ziel) {
  mkdirSync(ziel, { recursive: true });
  const holen = (pfad) => {
    const seiten = JSON.parse(ausfuehren("gh", ["api", "--paginate", "--slurp", pfad]) || "[]");
    return seiten.flat();
  };
  const listen = {
    "issues.json": `repos/${repository}/issues?state=all&per_page=100`,
    "issue-kommentare.json": `repos/${repository}/issues/comments?per_page=100`,
    "pull-requests.json": `repos/${repository}/pulls?state=all&per_page=100`,
    "pr-kommentare.json": `repos/${repository}/pulls/comments?per_page=100`,
    "releases.json": `repos/${repository}/releases?per_page=100`,
  };
  const zahlen = {};
  let prs = [];
  for (const [datei, pfad] of Object.entries(listen)) {
    const daten = holen(pfad);
    if (datei === "pull-requests.json") prs = daten;
    writeFileSync(join(ziel, datei), `${JSON.stringify(daten, null, 1)}\n`);
    zahlen[datei] = daten.length;
  }
  const reviews = {};
  for (const pr of prs) {
    const liste = holen(`repos/${repository}/pulls/${pr.number}/reviews?per_page=100`);
    if (liste.length) reviews[pr.number] = liste;
  }
  writeFileSync(join(ziel, "pr-reviews.json"), `${JSON.stringify(reviews, null, 1)}\n`);
  zahlen["pr-reviews.json"] = Object.values(reviews).flat().length;
  return zahlen;
}

/**
 * Baut das Archiv.
 * @param {object} p
 * @param {string} p.quelle Klonadresse oder Pfad des zu sichernden Repositorys
 * @param {string} p.name Grundname der Dateien
 * @param {string} p.arbeitsordner leerer Arbeitsordner
 * @param {Date} [p.zeitpunkt]
 * @param {string} [p.repository] owner/name für den Export der Metadaten; ohne Angabe kein Export
 */
export async function paket({ quelle, name, arbeitsordner, zeitpunkt = new Date(), repository }) {
  const spiegel = join(arbeitsordner, "spiegel.git");
  const inhalt = join(arbeitsordner, name);
  mkdirSync(inhalt, { recursive: true });
  ausfuehren("git", ["clone", "--mirror", "--quiet", quelle, spiegel]);
  const refs = ausfuehren("git", ["-C", spiegel, "for-each-ref", "--format=%(refname)"]).split("\n").filter(Boolean);
  const arten = {};
  for (const r of refs) {
    const art = r.split("/").slice(0, 2).join("/");
    arten[art] = (arten[art] ?? 0) + 1;
  }
  let main = "";
  try {
    main = ausfuehren("git", ["-C", spiegel, "rev-parse", "--verify", "-q", "refs/heads/main"]).trim();
  } catch {
    main = "(kein Zweig main)";
  }
  const bundle = join(inhalt, `${name}.bundle`);
  ausfuehren("git", ["-C", spiegel, "bundle", "create", bundle, "--all"]);
  ausfuehren("git", ["-C", spiegel, "bundle", "verify", "--quiet", bundle]);

  const zahlen = repository ? metadaten(repository, join(inhalt, "metadaten")) : null;

  const stand = [
    `Sicherung: ${zeitpunkt.toISOString()}`,
    `Quelle: ${repository ?? name}`,
    `main: ${main}`,
    `Refs: ${Object.entries(arten)
      .map(([a, n]) => `${a} ${n}`)
      .join(", ")}`,
    zahlen
      ? `Metadaten: ${Object.entries(zahlen)
          .map(([d, n]) => `${d} ${n}`)
          .join(", ")}`
      : "Metadaten: nicht exportiert",
    "",
    "Wiederherstellen:",
    `  tar -xzf <archiv>.tar.gz && git clone ${name}/${name}.bundle ${name}`,
    "  Zweige und Tags in ein neues Repository übertragen (Pull-Request-Stände bleiben im Bundle lesbar):",
    `  git clone --mirror ${name}/${name}.bundle ${name}.git && git -C ${name}.git push <neue-adresse> "refs/heads/*:refs/heads/*" "refs/tags/*:refs/tags/*"`,
    "",
  ].join("\n");
  writeFileSync(join(inhalt, "STAND.txt"), stand);

  const dateien = [];
  const sammeln = (ordner, rel = "") => {
    for (const e of readdirSync(ordner, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (e.isDirectory()) sammeln(join(ordner, e.name), `${rel}${e.name}/`);
      else dateien.push(`${rel}${e.name}`);
    }
  };
  sammeln(inhalt);
  const summen = [];
  for (const d of dateien) summen.push(`${await sha256(join(inhalt, d))}  ${d}`);
  writeFileSync(join(inhalt, "SHA256SUMS"), `${summen.join("\n")}\n`);

  const archiv = join(arbeitsordner, `${name}.tar.gz`);
  ausfuehren("tar", ["-czf", archiv, "-C", arbeitsordner, name]);
  ausfuehren("tar", ["-tzf", archiv]);
  return { archiv, groesse: statSync(archiv).size, sha256: await sha256(archiv), main, arten, zahlen, stand };
}

/** curl-Aufrufe für eine Datei: erst `.part`, dann alte Fassung löschen (darf fehlen) und umbenennen */
export function uebertragungsArgs(basis, zielname, datei, konfig) {
  const teile = zielname.split("/");
  const datei0 = teile.pop();
  const ordner = teile.length ? `${teile.map(encodeURIComponent).join("/")}/` : "";
  return [
    ...CURL_GRUNDLAGE,
    "-K",
    konfig,
    "--ftp-create-dirs",
    "-T",
    datei,
    "-Q",
    `-*DELE ${datei0}`,
    "-Q",
    `-RNFR ${datei0}.part`,
    "-Q",
    `-RNTO ${datei0}`,
    `${basis}${ordner}${encodeURIComponent(datei0)}.part`,
  ];
}

function zugangAusUmgebung(env) {
  const fehlend = ["FTP_HOST", "FTP_USER", "FTP_PASSWORD"].filter((k) => !env[k]);
  return { fehlend, basis: fehlend.length ? null : basisUrl(env.FTP_HOST, env.FTP_DIR) };
}

/**
 * Baut, prüft und überträgt (oder im Probelauf: baut, prüft und testet nur die Anmeldung).
 * @param {object} p
 * @param {Record<string, string | undefined>} [p.env] Umgebung mit dem Zugang
 * @param {boolean} [p.probelauf]
 * @param {string} p.quelle Klonadresse oder Pfad
 * @param {string} p.name Grundname der Dateien
 * @param {string} [p.repository] owner/name für den Export der Metadaten; ohne Angabe kein Export
 * @param {Date} [p.zeitpunkt]
 */
export async function lauf({ env = process.env, probelauf = false, quelle, name, repository, zeitpunkt = new Date() }) {
  const teile = [`## Sicherung ${probelauf ? "(Probelauf)" : ""}`.trim(), ""];
  const { fehlend, basis } = zugangAusUmgebung(env);
  if (fehlend.length && !probelauf) throw new Error(`Secrets fehlen: ${fehlend.join(", ")} (Settings → Secrets and variables → Actions)`);

  const arbeitsordner = mkdtempSync(join(env.RUNNER_TEMP || tmpdir(), "sicherung-"));
  const geheim = mkdtempSync(join(tmpdir(), "sicherung-zugang-"));
  try {
    const p = await paket({ quelle, name, arbeitsordner, zeitpunkt, repository });
    const ziele = zielnamen(name, zeitpunkt);
    teile.push(`- Stand von main: \`${p.main.slice(0, 7)}\``);
    teile.push(
      `- Refs: ${Object.entries(p.arten)
        .map(([a, n]) => `${a} ${n}`)
        .join(", ")}`,
    );
    if (p.zahlen)
      teile.push(
        `- Metadaten: ${Object.entries(p.zahlen)
          .map(([d, n]) => `${d} ${n}`)
          .join(", ")}`,
      );
    teile.push(`- Archiv: ${(p.groesse / 1024 / 1024).toFixed(1)} MB, SHA-256 \`${p.sha256}\``);
    teile.push("- Bundle mit `git bundle verify` geprüft");

    if (fehlend.length) {
      teile.push(`- Zugang nicht geprüft, Secrets fehlen: ${fehlend.join(", ")}`);
    } else {
      const konfig = join(geheim, "curl.conf");
      writeFileSync(konfig, curlKonfig(env.FTP_USER, env.FTP_PASSWORD), { mode: 0o600 });
      chmodSync(konfig, 0o600);
      if (probelauf) {
        // Anmeldung im Startordner des Zugangs; der Zielordner entsteht erst bei der ersten Übertragung
        ausfuehren("curl", [...CURL_GRUNDLAGE, "-K", konfig, "--list-only", "--output", "/dev/null", basisUrl(env.FTP_HOST)]);
        teile.push("- Anmeldung per FTPS erfolgreich; nichts übertragen", `- würde übertragen: ${ziele.map((z) => `\`${z}\``).join(", ")}`);
      } else {
        for (const ziel of ziele) {
          ausfuehren("curl", uebertragungsArgs(basis, ziel, p.archiv, konfig));
          teile.push(`- übertragen: \`${ziel}\``);
        }
        const stand = join(arbeitsordner, "STAND.txt");
        writeFileSync(stand, `${p.stand}\nArchiv-SHA-256: ${p.sha256}\nDateien: ${ziele.join(", ")}\n`);
        ausfuehren("curl", uebertragungsArgs(basis, "STAND.txt", stand, konfig));
        teile.push("- übertragen: `STAND.txt`");
      }
    }
  } finally {
    rmSync(geheim, { recursive: true, force: true });
    rmSync(arbeitsordner, { recursive: true, force: true });
  }
  return teile.join("\n");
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
  const repository = process.env.GITHUB_REPOSITORY;
  if (!repository) throw new Error("GITHUB_REPOSITORY fehlt");
  const server = process.env.GITHUB_SERVER_URL || "https://github.com";
  try {
    const uebersicht = await lauf({
      probelauf: process.argv.includes("--probelauf"),
      quelle: `${server}/${repository}.git`,
      name: repository.split("/")[1],
      repository,
    });
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${uebersicht}\n`);
    else process.stderr.write(`${uebersicht}\n`);
  } catch (e) {
    // curl gibt bei --silent --show-error nur die Fehlerursache aus, nie die Zugangsdaten
    const meldung = (e.stderr || e.message || String(e)).toString().trim();
    process.stderr.write(`::error::Sicherung fehlgeschlagen: ${meldung}\n`);
    process.exit(1);
  }
}
