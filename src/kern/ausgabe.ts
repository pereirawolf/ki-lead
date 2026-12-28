// Dateinamen, Datumsformate und die Textfassung „Management Summary“.

import { analysebereiche, analysebereichText, HANDLUNGSBEDARF } from "./analysebereiche";
import { kennsatz, kennsaetzeAlle } from "./kennsaetze";
import { holeWert } from "./pfad";
import { sachverhalte } from "./quellen";
import { istV2 } from "./referenzen";
import type { Meldung, Profil, UiKonfig } from "./typen";
import { bewertungTextV2 } from "./v2darstellung";
import { zoneOder } from "./zeit";

export function datumDE(s: unknown): string {
  const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
  if (!m) return String(s || "");
  return `${m[3]}.${m[2]}.${m[1]}${m[4] ? `, ${m[4]}:${m[5]} Uhr` : ""}`;
}

export function heuteDE(d = new Date()): string {
  return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

/** Lokaler Zeitstempel „JJJJ-MM-TTThh:mm“ in der angegebenen Zeitzone. */
export function jetztLokal(zeitzone = "Europe/Berlin", d = new Date()): string {
  const teile = new Intl.DateTimeFormat("sv-SE", {
    timeZone: zeitzone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
  return teile.replace(" ", "T").slice(0, 16);
}

function bereinige(s: string): string {
  return s
    .trim()
    .replace(/[\u0000-\u001f\u007f]+/g, "")
    .replace(/[\\/:*?"<>|]+/g, "-")
    .replace(/\s+/g, "_");
}

/** Höchstlänge des Namensrumpfs (ohne Datum und Endung), damit Dateisysteme den Namen sicher annehmen */
const MAX_RUMPF = 150;

// ── Dateinamen: Datum immer vorn ─────────────────────────────────────────────
// Alle Downloads beginnen mit „JJJJ-MM-TTThh-mm“ (bzw. „JJJJ-MM-TT“ bei Tagesausgaben), damit sie im Ordner
// chronologisch sortiert erscheinen. Lokale Wanduhrzeiten der Meldung bleiben unverändert; absolute Zeitpunkte
// (ISO mit Z oder Versatz) werden in die Zeitzone des Profils umgerechnet.

const LOKAL = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?$/;
const ABSOLUT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/;

/** Zeitstempel für Dateinamen aus einem gespeicherten Zeitwert; null, wenn der Wert unbrauchbar ist. */
export function dateistempel(wert: unknown, zeitzone?: string, praezision: "minute" | "tag" = "minute"): string | null {
  const s = String(wert ?? "").trim();
  if (ABSOLUT.test(s)) {
    const d = new Date(s);
    if (isNaN(d.getTime())) return null;
    const lokal = jetztLokal(zoneOder(zeitzone), d);
    return praezision === "tag" ? lokal.slice(0, 10) : lokal.replace(":", "-");
  }
  const m = s.match(LOKAL);
  if (!m) return null;
  const [j, mo, t] = [+m[1]!, +m[2]!, +m[3]!];
  const probe = new Date(Date.UTC(j, mo - 1, t));
  if (probe.getUTCMonth() !== mo - 1 || probe.getUTCDate() !== t) return null;
  if (m[4] === undefined || praezision === "tag") return `${m[1]}-${m[2]}-${m[3]}`;
  if (+m[4] > 23 || +m[5]! > 59) return null;
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}-${m[5]}`;
}

/** Zeitstempel des Exports (einmal je Aktion erfassen und weiterreichen) */
export function exportStempel(zeitzone?: string, jetzt = new Date(), praezision: "minute" | "tag" = "minute"): string {
  const lokal = jetztLokal(zoneOder(zeitzone), jetzt);
  return praezision === "tag" ? lokal.slice(0, 10) : lokal.replace(":", "-");
}

/** Dateiname „<Zeitstempel>_<Rumpf>.<Endung>“; der Rumpf wird nur von Pfad- und Sonderzeichen bereinigt. */
export function mitDatum(stempel: string, rumpf: string, endung?: string): string {
  const r = bereinige(rumpf)
    .slice(0, MAX_RUMPF)
    .replace(/^[_\-. ]+|[_\-. ]+$/g, "");
  return `${stempel}${r ? `_${r}` : ""}${endung ? `.${endung.replace(/^\./, "")}` : ""}`;
}

/** Entfernt Datumsplatzhalter samt einem angrenzenden Trenner aus einer Dateinamenvorlage. */
function ohneDatumsplatzhalter(vorlage: string, felder: string[]): string {
  let t = vorlage;
  const trenner = /[_\-. ]/;
  for (const f of felder) {
    const ph = `{${f}}`;
    for (let i = t.indexOf(ph); i >= 0; i = t.indexOf(ph)) {
      if (i > 0 && trenner.test(t[i - 1] ?? "")) t = t.slice(0, i - 1) + t.slice(i + ph.length);
      else if (trenner.test(t[i + ph.length] || "")) t = t.slice(0, i) + t.slice(i + ph.length + 1);
      else t = t.slice(0, i) + t.slice(i + ph.length);
    }
  }
  return t;
}

/**
 * Basisname einer Meldung ohne Endung: Meldezeitpunkt zuerst, dann die Vorlage des Profils ohne Datumsplatzhalter,
 * gegebenenfalls „_ENTWURF“. Auch ältere Vorlagen mit dem Datum am Ende oder in der Mitte ergeben so das Datum vorn.
 * Fehlt ein brauchbarer Meldezeitpunkt, gilt der (einmal erfasste) Exportzeitpunkt in der Profilzeitzone.
 */
export function dateiname(d: Meldung, profil: Profil, entwurf: boolean, jetzt = new Date()): string {
  const r = profil.ui.rollen;
  const zone = profil.manifest.variablen?.zeitzone;
  const datumsfelder = [...new Set(["meldezeitpunkt", r.meldezeitpunkt].filter((x): x is string => !!x))];
  const zeitwert = holeWert(d, r.meldezeitpunkt || "meldezeitpunkt");
  const stempel = dateistempel(zeitwert, zone) ?? exportStempel(zone, jetzt);
  const vorlage = ohneDatumsplatzhalter(profil.ui.dateiname || "{schema}", datumsfelder);
  // Platzhalter dürfen seit 0.7.3 Pfade nennen ({absender.stelle}, LEAD-Meldung-v2)
  const rumpf = vorlage.replace(/\{([a-z_.]+)\}/g, (_, feld: string) => {
    const wert = feld === "schema" ? holeWert(d, r.schema_feld) : holeWert(d, feld);
    return bereinige(String(wert || `ohne_${feld}`));
  });
  return mitDatum(stempel, rumpf || bereinige(String(holeWert(d, r.schema_feld) || "Meldung"))) + (entwurf ? "_ENTWURF" : "");
}

/**
 * Status der Ausgabe (seit 0.7.3, UP-2026-W45-03): Entwurf; final mit status_final; mit der Rolle status_freigegeben
 * und gezeichneter Freigabe („freigabe.freigegeben“ mit Name und Zeitpunkt, LEAD-Meldung-v2) deren Status.
 */
export function ausgabeStatus(d: Meldung, ui: UiKonfig, final: boolean): string {
  const r = ui.rollen;
  if (!final) return r.status_entwurf;
  if (r.status_freigegeben && r.freigabe) {
    const f = holeWert(d, `${r.freigabe}.freigegeben`);
    if (f && typeof f === "object" && String(f.name ?? "").trim() && f.zeitpunkt) return r.status_freigegeben;
  }
  return r.status_final;
}

/**
 * Stand der Freigabe einer Meldung nach ihrem Statusfeld: „freigegeben“ mit dem Status der Rolle status_freigegeben
 * (LEAD-Meldung-v2); ohne diese Rolle (v1) „final“ mit status_final, denn v1 kennt keinen eigenen Status der Freigabe;
 * sonst „nicht freigegeben“. Ohne Statusrollen leer.
 */
export function freigabeStand(d: Meldung, profil: Profil): "" | "freigegeben" | "final" | "nicht freigegeben" {
  const r = profil.ui.rollen;
  if (!r.status_feld || !r.status_final) return "";
  const status = holeWert(d, r.status_feld);
  if (r.status_freigegeben) return status === r.status_freigegeben ? "freigegeben" : "nicht freigegeben";
  return status === r.status_final ? "final" : "nicht freigegeben";
}

/** Klartext-Kurzfassung ohne Quellenverweise, zum Kopieren in Mail oder Vermerk. */
export function managementSummary(d: Meldung, profil: Profil): string {
  const ui = profil.ui;
  const r = ui.rollen;
  const kf = ui.kurzfassung;
  const ks = ui.kennsaetze || {};
  const ohneVerweise = (t: unknown) =>
    String(t || "")
      .replace(/\s*\[Q[^\]]*\]/g, "")
      .replace(/\s+([.,;:])/g, "$1")
      .trim();
  const ks_prefixe = Object.values(ks);
  const ohneKennsaetze = (t: string) =>
    t
      .split(/\r?\n/)
      .filter((l) => !ks_prefixe.some((p) => l.trim().toLowerCase().startsWith(p.toLowerCase())))
      .join("\n")
      .trim();

  const bloecke: string[] = [];
  sachverhalte(d, ui).forEach((sv) => {
    const zeilen: string[] = [];
    const titel = r.sv_bezeichnung ? holeWert(sv, r.sv_bezeichnung) : "";
    zeilen.push(`${titel || "(ohne Bezeichnung)"} – ${kf?.titel || "Management Summary"}`);
    const kopf = (kf?.kopf || "{meldende_stelle}, Stand {meldezeitpunkt_de}. Beurteilung: {beurteilung}.")
      .replace("{meldende_stelle}", String((r.meldende_stelle && holeWert(d, r.meldende_stelle)) || ""))
      .replace("{meldezeitpunkt_de}", datumDE(r.meldezeitpunkt ? holeWert(d, r.meldezeitpunkt) : ""))
      .replace("{beurteilung}", String((r.sv_beurteilung && holeWert(sv, r.sv_beurteilung)) || "keine Angabe"))
      .replace("{tendenz}", String((r.sv_tendenz && holeWert(sv, r.sv_tendenz)) || "keine Angabe"));
    zeilen.push(kopf);
    for (const feld of analysebereiche(profil)) {
      const label = ui.felder[`${r.sachverhalte}[].${feld}`]?.label || feld;
      const inhalt = ohneVerweise(feld === HANDLUNGSBEDARF ? analysebereichText(sv, feld, ui) : holeWert(sv, feld));
      if (inhalt) zeilen.push("", label, inhalt);
    }
    // LEAD-Meldung-v2 (seit 0.9.25): Bewertungstext aus den Feldern, in der Form der Kennsätze
    const v2 = !r.sv_bewertung_text && istV2(d, ui);
    if (r.sv_bewertung_text || v2) {
      const bt = v2 ? bewertungTextV2(sv) : String(holeWert(sv, r.sv_bewertung_text!) || "");
      const kern = ohneVerweise(ohneKennsaetze(bt));
      if (kern) zeilen.push("", ui.felder[`${r.sachverhalte}[].${r.sv_bewertung_text || "bewertung"}`]?.label || "Bewertung", kern);
      const gewuenscht = kf?.kennsaetze || Object.keys(ks);
      const kz = gewuenscht
        .flatMap((schluessel) => {
          const prefix = ks[schluessel];
          // v2 führt je Frist und abweichender Bewertung eine Zeile; v1 zeigt wie bisher die erste
          const einzeln = v2 && prefix ? kennsaetzeAlle(bt, prefix) : [kennsatz(bt, prefix)];
          return einzeln.map((wert) => (wert !== null ? `${prefix} ${ohneVerweise(wert)}` : null));
        })
        .filter(Boolean) as string[];
      if (kz.length) zeilen.push("", ...kz);
    }
    bloecke.push(zeilen.join("\n"));
  });
  const quellen = r.quellen ? String(holeWert(d, r.quellen) || "").trim() : "";
  const n = quellen ? quellen.split(/\r?\n/).filter((l) => /^\s*\[Q\d+\]/.test(l)).length : 0;
  const fuss = n ? `\n\nQuellen: ${n} Einträge; Einzelnachweise in der JSON-Meldung.` : "";
  return bloecke.join("\n\n――――――――――\n\n") + fuss + "\n";
}
