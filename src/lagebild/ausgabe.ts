// Ausgaben des Lagebilds: Rohtabelle und CSV (generisch aus dem Schema), Kopiervorlage für Word.

import { fassungsstand, svSchluessel, ueberholungsArt } from "./fassungen";
import { handlungsbedarfTextV2, kennzahlenTextV2, quellenverzeichnisV2, zeitstrahlTextV2 } from "../kern/v2darstellung";
import { aufloesen } from "../kern/schema";
import { holeWert, generischerPfad, type Segment } from "../kern/pfad";
import { alsText as nurText, bezeichnung, rollenBezeichnung, feldUi, istAusgeblendet, radarFuer, radarWerte, radarZeilen } from "../kern/ui";
import { quellenFuerSachverhalt, sachverhalte } from "../kern/quellen";
import { datumDE } from "../kern/ausgabe";
import { kiVermerk } from "../kern/kiherkunft";
import { zeitDE } from "../kern/baustein";
import { listeAlsText } from "../kern/listen";
import { gliedereAnalyse, gliedereBewertung } from "../kern/kennsaetze";
import type { Profil, RadarDef } from "../kern/typen";
import { eintraegeFuer, zeitstrahlAnzeige, zeitstrahlText } from "../kern/zeitstrahl";
import {
  absender,
  farbeBeurteilung,
  farbeTendenz,
  herkunftsrolleAnzeige,
  herkunftsrolleKategorie,
  herkunftsrolleVon,
  stelleVon,
  zeitpunktVon,
  type Farbe,
  type LagebildEintrag,
  type SvEintrag,
} from "./lagebild";

export interface Spalte {
  titel: string;
  /** Wert für Meldung und (optional) Sachverhalt */
  wert: (e: LagebildEintrag, sv?: any) => string;
  /** Pfad des Felds relativ zur Meldung bzw. zum Sachverhalt (seit UX-2026-W45-26) */
  pfad?: string;
  /** Gruppe für die Auswahl der Spalten in der Rohtabelle (seit UX-2026-W45-26); CSV und PDF bleiben vollständig */
  gruppe?: SpaltenGruppe;
}

/**
 * Spaltengruppen der Rohtabelle (seit UX-2026-W45-26). „kern“ steht immer (Land/Bund, Stelle, Zeitpunkt, Kennung,
 * Bezeichnung, Art, Ort, Beurteilung, Tendenz), die übrigen sind zuschaltbar.
 */
export const SPALTENGRUPPEN = [
  { id: "meldung", titel: "Kopf, Status und Prüfung" },
  { id: "freigabe", titel: "Freigabe & Versand" },
  { id: "sachverhalt", titel: "Weitere Angaben zum Sachverhalt" },
  { id: "analyse", titel: "Analyse und Bewertungstext" },
  { id: "radar", titel: "Lagenradar" },
  { id: "quellen", titel: "Zeitstrahl und Quellen" },
] as const;
export type SpaltenGruppe = "kern" | (typeof SPALTENGRUPPEN)[number]["id"];

function alsText(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (Array.isArray(v)) return v.map((x) => (x !== null && typeof x === "object" ? JSON.stringify(x) : String(x))).join("; ");
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

/** Blattfelder eines Schemaknotens als Spalten; Radare je Achse. */
function blaetter(profil: Profil, knoten: any, segs: Segment[], titel: string[], relativ: number, out: Spalte[]) {
  const k = aufloesen(knoten, profil.schema);
  const gen = generischerPfad(segs);
  const f = feldUi(profil.ui, gen);
  const pfad = segs.slice(relativ);
  if (f.widget === "radar") {
    const def = radarFuer(profil.ui, f);
    for (const a of def?.achsen || []) {
      out.push({
        titel: a.label,
        pfad: pfad.join("."),
        wert: (e, sv) => {
          const v = radarWerte(holeWert(relativ ? sv : e.daten, pfad))[a.key];
          return Number.isInteger(v) ? String(v) : "";
        },
      });
    }
    return;
  }
  if ((k?.type === "object" || k?.properties) && k?.properties) {
    for (const key of Object.keys(k.properties))
      blaetter(profil, k.properties[key], [...segs, key], [...titel, bezeichnung(profil.ui, generischerPfad([...segs, key]))], relativ, out);
    return;
  }
  // Listen von Objekten lesbar statt als JSON (seit 0.6.14, Issue #114, A2): je Element Kopfzeile und „Feld: Wert“
  const element = aufloesen(k?.items, profil.schema);
  if ((k?.type === "array" || (Array.isArray(k?.type) && k.type.includes("array")) || k?.items) && (element?.type === "object" || element?.properties)) {
    out.push({ titel: titel.join(" › "), pfad: pfad.join("."), wert: (e, sv) => listeAlsText(profil, knoten, holeWert(relativ ? sv : e.daten, pfad), segs) });
    return;
  }
  out.push({ titel: titel.join(" › "), pfad: pfad.join("."), wert: (e, sv) => alsText(holeWert(relativ ? sv : e.daten, pfad)) });
}

/**
 * Beigefügte SOPs und Bausteine aus der Entstehung, so wie gespeichert: v1 `sop` (Texte), LEAD-Meldung-v2
 * `regelwerk.sop` (Objekte mit Kennung, Bezeichnung und Fassung, Darstellung wie im PDF). Ohne Angabe: undefined.
 * Bis 0.9.11 las das Lagebild nur `sop`; v2-KI-Entwürfe standen daher als „nicht dokumentiert“ (DK-2026-W49-02).
 */
export function sopEintraege(entstehung: unknown): string[] | undefined {
  type Obj = Record<string, unknown>;
  const e = entstehung && typeof entstehung === "object" ? (entstehung as Obj) : undefined;
  if (!e) return undefined;
  if (Array.isArray(e.sop)) return e.sop.map(String);
  const v2 = e.regelwerk && typeof e.regelwerk === "object" ? (e.regelwerk as Obj).sop : undefined;
  if (Array.isArray(v2))
    return v2.map((s: unknown) => {
      if (!s || typeof s !== "object") return String(s);
      const o = s as Obj;
      return [o.kennung, o.bezeichnung, o.fassung].filter((x) => typeof x === "string" && x).join(" ");
    });
  return undefined;
}

/**
 * SOP-Angabe der Entstehung als Text, so wie gespeichert (historische Kennungen bleiben unverändert).
 * Leere Liste: „keine“; ohne Angabe bei einem KI-Entwurf: „nicht dokumentiert“; sonst leer.
 */
export function sopNachweis(entstehung: unknown): string {
  const e = entstehung && typeof entstehung === "object" ? (entstehung as Record<string, unknown>) : undefined;
  if (!e) return "";
  const liste = sopEintraege(e);
  if (liste) return liste.length ? liste.join("; ") : "keine";
  return e.verfahren === "KI-Entwurf" ? "nicht dokumentiert" : "";
}

/**
 * Entstehung als Zeilen für den Prüfschritt, immer als Text (seit 0.9.16): v1 mit Texten auf oberster Ebene,
 * LEAD-Meldung-v2 mit Werkzeug als Objekt, Modellen je Stufe und Kodierleitfaden unter `regelwerk`. Bis 0.9.15 gab der
 * Prüfschritt das Werkzeug unverändert aus und brach nach jeder KI-Erfassung nach v2 ab.
 */
export function entstehungZeilen(entstehung: unknown): { titel: string; text: string }[] {
  type Obj = Record<string, unknown>;
  const objekt = (v: unknown): Obj => (v && typeof v === "object" ? (v as Obj) : {});
  const verbinden = (...teile: unknown[]) => teile.map(nurText).filter(Boolean).join(" ");
  const e = objekt(entstehung);
  const werkzeug = objekt(e.werkzeug);
  const modelle = Array.isArray(e.modelle) ? e.modelle.map(objekt) : [];
  const erstellt = nurText(e.erstellt);
  const mitSop = sopEintraege(e) !== undefined;
  return [
    { titel: "Verfahren", text: nurText(e.verfahren) },
    { titel: "Werkzeug", text: nurText(e.werkzeug) || verbinden(werkzeug.name, werkzeug.version) },
    {
      titel: "Modell",
      text:
        nurText(e.modell) ||
        modelle
          .map((m) => verbinden(m.stufe, m.anbieter, m.modell))
          .filter(Boolean)
          .join("; "),
    },
    { titel: "Erstellt", text: zeitDE(erstellt) || erstellt },
    { titel: `Beigefügte SOP und Bausteine${mitSop ? " (KI-Kontext, Teil A gilt immer)" : ""}`, text: sopNachweis(e) },
    { titel: "Kodierleitfaden", text: nurText(e.kodierleitfaden) || nurText(objekt(e.regelwerk).kodierleitfaden) },
  ].filter((z) => z.text);
}

/** Spalten der Rohtabelle: Datei, Meldungsfelder, Status, Sachverhaltsfelder, Quellen, Schemaprüfung. */
export function spalten(profil: Profil): Spalte[] {
  const r = profil.ui.rollen;
  const wurzel = aufloesen(profil.schema, profil.schema);
  const kopf: Spalte[] = [];
  for (const key of Object.keys(wurzel?.properties || {})) {
    if (key === r.sachverhalte || key === r.quellen || key === r.zeitstrahl || key === r.entstehung_feld || istAusgeblendet(profil.ui, key)) continue;
    blaetter(profil, wurzel.properties[key], [key], [bezeichnung(profil.ui, key)], 0, kopf);
  }
  const sv: Spalte[] = [];
  const element = aufloesen(wurzel?.properties?.[r.sachverhalte]?.items, profil.schema);
  for (const key of Object.keys(element?.properties || {})) {
    blaetter(profil, element.properties[key], [r.sachverhalte, 0, key], [bezeichnung(profil.ui, `${r.sachverhalte}[].${key}`)], 2, sv);
  }
  // Herkunftsrolle der meldenden Stelle (seit 0.6.13, Issue #114, A1): mit „herkunft_standard“, ohne Rolle keine Spalte
  const herkunft: Spalte[] = r.herkunft
    ? [
        { titel: "Herkunft", wert: (e) => herkunftsrolleVon(e, profil) },
        ...(r.herkunft_kategorie
          ? [{ titel: "Herkunft: Quellenkategorie", wert: (e: LagebildEintrag) => herkunftsrolleKategorie(profil, herkunftsrolleVon(e, profil)) }]
          : []),
      ]
    : [];
  // Gruppen für die Rohtabelle (seit UX-2026-W45-26)
  const unter = (pfad: string | undefined, rolle: string | undefined) => !!pfad && !!rolle && (pfad === rolle || pfad.startsWith(rolle + "."));
  for (const k of kopf) k.gruppe = [r.land, r.meldende_stelle, r.meldezeitpunkt].includes(k.pfad) ? "kern" : unter(k.pfad, r.freigabe) ? "freigabe" : "meldung";
  for (const k of sv)
    k.gruppe = [r.sv_kennung, r.sv_bezeichnung, r.sv_art, r.sv_ort, r.sv_beurteilung, r.sv_tendenz].includes(k.pfad)
      ? "kern"
      : unter(k.pfad, r.sv_radar)
        ? "radar"
        : [...(r.sv_textfelder || []), ...(r.sv_analysefelder || []), r.sv_bewertung_text].some((f) => unter(k.pfad, f))
          ? "analyse"
          : "sachverhalt";
  for (const h of herkunft) h.gruppe = "meldung";
  return [
    { titel: "Datei", wert: (e) => e.name, gruppe: "meldung" },
    ...herkunft,
    ...kopf,
    { titel: "Status", wert: (e) => alsText(holeWert(e.daten, r.status_feld)), gruppe: "meldung" },
    ...(r.entstehung_feld
      ? [
          { titel: "Entstehung", wert: (e: LagebildEintrag) => alsText(holeWert(e.daten, [r.entstehung_feld!, "verfahren"])), gruppe: "meldung" as const },
          { titel: "SOP (Entstehung)", wert: (e: LagebildEintrag) => sopNachweis(holeWert(e.daten, r.entstehung_feld!)), gruppe: "meldung" as const },
        ]
      : []),
    ...sv,
    // Zeitstrahl je Sachverhalt über die Kennung (seit 0.6.9)
    ...(r.zeitstrahl && r.sv_kennung
      ? [
          {
            titel: bezeichnung(profil.ui, r.zeitstrahl) + " (Sachverhalt)",
            gruppe: "quellen" as const,
            wert: (e: LagebildEintrag, s?: any) =>
              s
                ? eintraegeFuer(zeitstrahlText(e.daten, profil.ui), String(holeWert(s, r.sv_kennung!) ?? ""))
                    .map(zeitstrahlAnzeige)
                    .join("\n")
                : "",
          },
        ]
      : []),
    ...(r.quellen
      ? [
          {
            titel: bezeichnung(profil.ui, r.quellen) + " (Meldung)",
            gruppe: "quellen" as const,
            // LEAD-Meldung-v2 (seit 0.7.3): Quellenobjekte als lesbares Verzeichnis
            wert: (e: LagebildEintrag) => {
              const q = holeWert(e.daten, r.quellen!);
              return Array.isArray(q) ? quellenverzeichnisV2(q) : alsText(q);
            },
          },
        ]
      : []),
    {
      titel: "Schemaprüfung",
      gruppe: "meldung",
      wert: (e) => (e.schema.length ? `${e.schema.length} Abweichung(en): ${e.schema.map((b) => b.text).join(" | ")}` : "ohne Befund"),
    },
  ];
}

/** Kopfzeile plus eine Zeile je Sachverhalt (Meldungen ohne Sachverhalt: eine Zeile). Fremde Schemata bleiben außen vor. */
export function rohtabelle(eintraege: LagebildEintrag[], profil: Profil): string[][] {
  const sp = spalten(profil);
  // Rohdaten mit allen Fassungen; gibt es überholte, kennzeichnet sie eine letzte Spalte (seit 0.9.14, KL-2026-W49-01)
  const stand = fassungsstand(eintraege, profil);
  const mitFassung = stand.sachverhalte.size > 0;
  const fassung = (e: LagebildEintrag, i: number) => {
    const u = stand.sachverhalte.get(svSchluessel(e.id, i));
    return u ? `überholt (${ueberholungsArt(u)})` : "aktuell";
  };
  const zeilen: string[][] = [[...sp.map((s) => s.titel), ...(mitFassung ? ["Fassung"] : [])]];
  for (const e of eintraege) {
    if (e.fremd) continue;
    const svs = sachverhalte(e.daten, profil.ui);
    if (!svs.length) zeilen.push([...sp.map((s) => s.wert(e, undefined)), ...(mitFassung ? [""] : [])]);
    svs.forEach((sv, i) => zeilen.push([...sp.map((s) => s.wert(e, sv)), ...(mitFassung ? [fassung(e, i)] : [])]));
  }
  return zeilen;
}

/** CSV mit Semikolon (Tabellenkalkulation in deutscher Einstellung), BOM und CRLF. */
export function alsCsv(zeilen: string[][]): string {
  // Schutz vor Formelinterpretation in Tabellenprogrammen: Textzellen, die mit =, +, -, @, Tab oder CR
  // beginnen, erhalten ein vorangestelltes Apostroph; reine Zahlen (auch negative) bleiben unverändert.
  const sicher = (s: string) => (/^[=+\-@\t\r]/.test(s) && !/^[+-]?\d+([.,]\d+)?$/.test(s) ? `'${s}` : s);
  const q = (roh: string) => {
    const s = sicher(roh);
    return /[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + zeilen.map((z) => z.map(q).join(";")).join("\r\n") + "\r\n";
}

// ---------- Kopiervorlage (Word-kompatibles HTML) ----------

export function html(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\r?\n/g, "<br>");
}

const FARBEN: Record<Farbe, string> = { rot: "#d00000", orange: "#e07000", gelb: "#c9b000", gruen: "#008a00", grau: "#9a9a9a" };

/** Farbiges Quadrat als Zeichen: Word übernimmt Hintergrundfarben an Inline-Elementen nicht zuverlässig. */
function quadrat(f: Farbe): string {
  return `<span style="color:${FARBEN[f]};font-size:12pt;vertical-align:middle;margin-right:3px;">&#9632;</span>`;
}

export type RadarBild = (def: RadarDef, wert: Record<string, number | null> | undefined) => string | null;

const PT = "font-family:Arial,sans-serif;font-size:10pt;mso-font-size:10pt;";
const S = {
  tabelle: `${PT}color:#000;width:100%;border-collapse:collapse;`,
  stelle: `${PT}background:#dbe6f3;color:#163b63;font-weight:bold;padding:4px 7px;border:1px solid #9db7d6;`,
  titel: `${PT}background:#1f4f82;color:#fff;font-weight:bold;padding:5px 7px;border:1px solid #163b63;`,
  label: `${PT}background:#f0f3f1;font-weight:bold;padding:4px 7px;border:1px solid #bbb;width:180px;vertical-align:top;`,
  wert: `${PT}padding:4px 7px;border:1px solid #bbb;vertical-align:top;line-height:1.45;`,
  fuss: "font-family:Arial,sans-serif;font-size:8pt;mso-font-size:8pt;color:#555;margin-top:3px;",
};

/** Ein Sachverhalt als Tabelle zum Einfügen in Word (Arial 10 pt). */
export function kopiervorlageHtml(s: SvEintrag, profil: Profil, radarBild?: RadarBild): string {
  const ui = profil.ui;
  const r = ui.rollen;
  const sv = `${r.sachverhalte}[]`;
  const zeilen: string[] = [];
  const zeile = (label: string, inhalt: string, extra = "") =>
    zeilen.push(`<tr><td style="${S.label}">${html(label)}:</td><td style="${S.wert}${extra}">${inhalt}</td></tr>`);

  const herkunft = r.herkunft ? ` · Herkunft: ${herkunftsrolleAnzeige(profil, s.herkunftsrolle)}` : "";
  zeilen.push(`<tr><td colspan="2" style="${S.stelle}">${html(absender(s.eintrag, profil) + herkunft)}</td></tr>`);
  const zusatz = [
    s.arten.length ? ` (${html(s.arten.join(", "))})` : "",
    s.ort ? ` in ${html(s.ort)}` : "",
    s.eintritt ? ` seit <span style="font-weight:normal;">${html(datumDE(s.eintritt))}</span>` : "",
  ].join("");
  zeilen.push(`<tr><td colspan="2" style="${S.titel}"><b>${html(s.bezeichnung || "(ohne Bezeichnung)")}</b>${zusatz}</td></tr>`);

  // Vermerk zur KI-Herkunft der Meldung, bleibt beim Einfügen in Word stehen (seit 0.9.17, EG-2026-W52-01)
  const ki = kiVermerk(s.eintrag.daten, profil, { fremd: !!s.eintrag.fremd });
  if (ki) zeilen.push(`<tr><td colspan="2" style="${S.stelle}"><b>${html(ki)}</b></td></tr>`);

  for (const feld of r.sv_analysefelder || []) zeile(bezeichnung(ui, `${sv}.${feld}`), html(gliedereAnalyse(holeWert(s.sv, feld), ui) || "–"));
  // LEAD-Meldung-v2 (seit 0.8.3, UP-2026-W45-06): Maßnahmen und Empfehlungen aus dem Block handlungsbedarf
  const hb = handlungsbedarfTextV2(s.sv?.handlungsbedarf);
  if (hb) zeile(bezeichnung(ui, `${sv}.handlungsbedarf`), html(hb));

  if (r.sv_beurteilung || r.sv_tendenz || r.sv_bewertung_text) {
    const teile: string[] = [];
    if (r.sv_beurteilung) teile.push(`${quadrat(farbeBeurteilung(profil, s.beurteilung))}<b>${html(s.beurteilung || "keine Angabe")}</b>`);
    if (r.sv_tendenz) teile.push(`${quadrat(farbeTendenz(profil, s.tendenz))}<b>${html(s.tendenz || "keine Angabe")}</b>`);
    const label = [r.sv_beurteilung, r.sv_tendenz]
      .filter(Boolean)
      .map((p) => rollenBezeichnung(ui, `${sv}.${p}`))
      .join(" & ");
    const text = s.bewertungText.trim() ? `${teile.length ? "<br><br>" : ""}${html(gliedereBewertung(s.bewertungText, ui))}` : "";
    zeile(label || bezeichnung(ui, `${sv}.${r.sv_bewertung_text}`), teile.join(" &nbsp;/&nbsp; ") + text);
  }

  if (r.sv_radar) {
    const f = feldUi(ui, `${sv}.${r.sv_radar}`);
    const def = radarFuer(ui, f);
    if (def) {
      const wert = holeWert(s.sv, r.sv_radar);
      const gesetzt = def.achsen.some((a) => Number.isInteger(radarWerte(wert)[a.key]));
      const legende = radarZeilen(def, wert, ui).map(html).join("<br>");
      const bild = gesetzt && radarBild ? radarBild(def, wert) : null;
      const inhalt = gesetzt
        ? `${bild ? `<img src="${bild}" width="170" height="170" style="display:block;margin-bottom:4px;" alt="${html(f.label || "Radar")}">` : ""}<span style="font-size:8.5pt;">${legende}</span>`
        : "keine Angaben";
      zeile(f.label || "Radar", inhalt);
    }
  }

  // Zeitstrahl des Sachverhalts (seit 0.6.9)
  const zs = zeitstrahlText(s.eintrag.daten, ui);
  if (r.zeitstrahl && r.sv_kennung) {
    const eintraege = eintraegeFuer(zs, String(holeWert(s.sv, r.sv_kennung) ?? ""));
    if (eintraege.length) zeile(bezeichnung(ui, r.zeitstrahl), html(eintraege.map(zeitstrahlAnzeige).join("\n")), "font-size:8.5pt;");
  }

  // LEAD-Meldung-v2 (seit 0.7.3, UP-2026-W45-03): Zeitstrahl und Kennzahlen im Sachverhalt, Quellen als Objekte
  if (Array.isArray(s.sv?.zeitstrahl) && s.sv.zeitstrahl.length)
    zeile(bezeichnung(ui, `${r.sachverhalte}[].zeitstrahl`), html(zeitstrahlTextV2(s.sv.zeitstrahl)), "font-size:8.5pt;");
  if (Array.isArray(s.sv?.kennzahlen) && s.sv.kennzahlen.length)
    zeile(bezeichnung(ui, `${r.sachverhalte}[].kennzahlen`), html(kennzahlenTextV2(s.sv.kennzahlen)), "font-size:8.5pt;white-space:pre-wrap;");
  const qRoh = r.quellen ? holeWert(s.eintrag.daten, r.quellen) : undefined;
  if (r.quellen && Array.isArray(qRoh)) {
    const zitiert = quellenFuerSachverhalt(qRoh, s.sv, ui);
    if (zitiert) zeile(bezeichnung(ui, r.quellen), html(zitiert.map((q) => q.text).join("\n")), "font-size:8.5pt;");
  } else if (r.quellen) {
    const qText = String(qRoh || "");
    if (qText.trim()) {
      const zitiert = quellenFuerSachverhalt(qText, s.sv, ui, zs);
      zeile(bezeichnung(ui, r.quellen), html(zitiert ? zitiert.map((q) => q.text).join("\n") : qText), "font-size:8.5pt;");
    }
  }

  const zp = zeitpunktVon(s.eintrag, profil);
  const meta = [`Meldung von: ${html(stelleVon(s.eintrag, profil) || s.eintrag.name)}`, zp ? `Meldezeitpunkt: ${html(datumDE(zp))}` : ""]
    .filter(Boolean)
    .join(" &nbsp;·&nbsp; ");
  return `<table style="${S.tabelle}">${zeilen.join("")}</table><div style="${S.fuss}">${meta}</div>`;
}

/** Klartextfassung derselben Inhalte (für die Zwischenablage neben HTML). */
export function kopiervorlageText(s: SvEintrag, profil: Profil): string {
  const ui = profil.ui;
  const r = ui.rollen;
  const herkunft = r.herkunft ? ` · Herkunft: ${herkunftsrolleAnzeige(profil, s.herkunftsrolle)}` : "";
  const ki = kiVermerk(s.eintrag.daten, profil, { fremd: !!s.eintrag.fremd });
  const z: string[] = [absender(s.eintrag, profil) + herkunft, s.bezeichnung || "(ohne Bezeichnung)", ...(ki ? [ki] : [])];
  for (const feld of r.sv_analysefelder || []) z.push("", bezeichnung(ui, `${r.sachverhalte}[].${feld}`), gliedereAnalyse(holeWert(s.sv, feld), ui) || "–");
  const hb = handlungsbedarfTextV2(s.sv?.handlungsbedarf);
  if (hb) z.push("", bezeichnung(ui, `${r.sachverhalte}[].handlungsbedarf`), hb);
  const bt = [s.beurteilung, s.tendenz].filter(Boolean).join(" / ");
  if (bt || s.bewertungText) z.push("", bt, gliedereBewertung(s.bewertungText, ui));
  return z.join("\n").trim();
}
