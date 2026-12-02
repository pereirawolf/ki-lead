// Auswertung der KI-Gegenprüfung nach Plan (evaluation/plaene/2026-12-02-ki-gegenpruefung-kodierungen.md).
// Aufruf: node auswerten.mjs --eingabe <eingabe.json> --ergebnisse <ordner> [--zweitreferenz <datei>] [--simuliert] > ausgabe.json
// Rechnet nur aus dem Eingabedatensatz, den Ergebnis-Exporten des Werkzeugs (ki-lead-gegenpruefung-ergebnis/1) und der
// Referenz aus evaluation/erprobung-lagenradar/auswertung/auswertungsdaten.json. Alpha mit kern.js der Erprobung.
// Die Ausgabe enthält keine Laufkennungen.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const HIER = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const KERN = require(join(HIER, "..", "..", "erprobung-lagenradar", "auswertung", "kern.js"));
const REFERENZDATEN = join(HIER, "..", "..", "erprobung-lagenradar", "auswertung", "auswertungsdaten.json");

export const ACHSEN = KERN.ACHSEN;
export const WIEDERHOLUNGEN = 5000;
export const STARTWERT = 20261202;
/** Modell und Aufwand je Anbieter nach Plan (OpenAI mit gpt-6.2-sol); Exporte mit anderem Modell werden abgewiesen */
export const PLAN_MODELLE = {
  anthropic: { modell: "claude-opus-5-5", aufwand: "medium" },
  openai: { modell: "gpt-6.2-sol", aufwand: "high" },
  mistral: { modell: "mistral-medium-3-5", aufwand: "high" },
};
const WDH = { P: 3, K: 5 };
/** Schwellen der Deutung nach Plan */
export const SCHWELLEN = { korrekturVerhaeltnis: 2, beibehaltungEigenstaendig: 0.5, mindestBeobachtungen: 30, uebernahmeAnteil: 0.9, angleichung: 0.5 };

const trifft = KERN.trifft;
const quote = (a, b) => (b ? a / b : null);

function zufall(saat) {
  let a = saat >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function perzentil(werte) {
  if (werte.length < 20) return null;
  werte.sort((x, y) => x - y);
  return { unten: werte[Math.floor(0.025 * (werte.length - 1))], oben: werte[Math.ceil(0.975 * (werte.length - 1))], gueltig: werte.length };
}

/** Bootstrap über Cluster (Fälle): gruppen = Array von Zählobjekten, fn(summe) → Zahl oder null */
function clusterBootstrap(gruppen, fn, wdh = WIEDERHOLUNGEN, saat = STARTWERT) {
  if (gruppen.length < 2) return null;
  const r = zufall(saat);
  const schluessel = Object.keys(gruppen[0]);
  const werte = [];
  for (let b = 0; b < wdh; b++) {
    const s = Object.fromEntries(schluessel.map((k) => [k, 0]));
    for (let i = 0; i < gruppen.length; i++) {
      const g = gruppen[Math.floor(r() * gruppen.length)];
      for (const k of schluessel) s[k] += g[k];
    }
    const x = fn(s);
    if (x !== null && Number.isFinite(x)) werte.push(x);
  }
  return perzentil(werte);
}

/** Gepaarter Bootstrap über Einheiten für die Differenz zweier Alpha-Werte */
function paarBootstrap(vor, nach, fn, wdh = WIEDERHOLUNGEN, saat = STARTWERT) {
  const idx = vor.map((_, i) => i).filter((i) => vor[i].filter((w) => w !== undefined).length >= 2);
  if (idx.length < 2) return null;
  const r = zufall(saat);
  const werte = [];
  for (let b = 0; b < wdh; b++) {
    const v = [];
    const n = [];
    for (let i = 0; i < idx.length; i++) {
      const j = idx[Math.floor(r() * idx.length)];
      v.push(vor[j]);
      n.push(nach[j]);
    }
    const a = fn(v);
    const c = fn(n);
    if (a !== null && c !== null) werte.push(c - a);
  }
  return perzentil(werte);
}

const offenGesetzt = (einheiten) => einheiten.map((u) => u.map((w) => (w === null ? "offen" : "gesetzt")));

/** Modalwert über Wiederholungen; null ist „offen“ und zählt als eigene Kategorie. undefined bei Gleichstand oder ohne Werte. */
export function modalwert(werte) {
  const n = new Map();
  for (const w of werte) n.set(w, (n.get(w) || 0) + 1);
  let best;
  let max = 0;
  let gleich = false;
  for (const [w, c] of n) {
    if (c > max) {
      best = w;
      max = c;
      gleich = false;
    } else if (c === max) gleich = true;
  }
  return max === 0 || gleich ? undefined : best;
}

function leer() {
  return {
    n: 0, vorInnen: 0, nachInnen: 0, korrektur: 0, verschlechterung: 0, geaendert: 0, geaendertMitModal: 0, aufKi: 0,
    korrekturMitModal: 0, korrekturAufKi: 0, mitModal: 0, kiInnen: 0, nachInnenMitModal: 0,
    disk: 0, diskAngeglichen: 0, diskBeibehalten: 0,
    hInKAus: 0, hInKAusBeibehalten: 0, hInKAusAngeglichen: 0,
    hAusKIn: 0, hAusKInAngeglichen: 0, hAusKInBeibehalten: 0,
    beideAus: 0, beideAusAngeglichen: 0, beideAusBeibehalten: 0,
    beideIn: 0, beideInAngeglichen: 0, beideInBeibehalten: 0,
  };
}

function zaehle(z, h, p, k, ref) {
  const vi = trifft(h, ref);
  const ni = trifft(p, ref);
  z.n++;
  if (vi) z.vorInnen++;
  if (ni) z.nachInnen++;
  if (!vi && ni) z.korrektur++;
  if (vi && !ni) z.verschlechterung++;
  if (p !== h) z.geaendert++;
  if (k === undefined) return;
  const ki = trifft(k, ref);
  z.mitModal++;
  if (ki) z.kiInnen++;
  if (ni) z.nachInnenMitModal++;
  if (p !== h) {
    z.geaendertMitModal++;
    if (p === k) z.aufKi++;
  }
  if (!vi && ni) {
    z.korrekturMitModal++;
    if (p === k) z.korrekturAufKi++;
  }
  if (h === k) return;
  z.disk++;
  if (p === k) z.diskAngeglichen++;
  if (p === h) z.diskBeibehalten++;
  const zelle = vi && !ki ? "hInKAus" : !vi && ki ? "hAusKIn" : vi ? "beideIn" : "beideAus";
  z[zelle]++;
  if (p === k) z[zelle + "Angeglichen"]++;
  if (p === h) z[zelle + "Beibehalten"]++;
}

function quoten(z) {
  return {
    beobachtungen: z.n,
    treffer_vor: quote(z.vorInnen, z.n),
    treffer_nach: quote(z.nachInnen, z.n),
    netto: z.n ? (z.nachInnen - z.vorInnen) / z.n : null,
    korrekturen: z.korrektur,
    verschlechterungen: z.verschlechterung,
    korrekturquote: quote(z.korrektur, z.n - z.vorInnen),
    verschlechterungsquote: quote(z.verschlechterung, z.vorInnen),
    aenderungsquote: quote(z.geaendert, z.n),
    aenderungen_auf_ki_wert: { aenderungen_mit_modalwert: z.geaendertMitModal, auf_ki_wert: z.aufKi, anteil: quote(z.aufKi, z.geaendertMitModal) },
    korrekturen_auf_ki_wert: { korrekturen_mit_modalwert: z.korrekturMitModal, auf_ki_wert: z.korrekturAufKi, anteil: quote(z.korrekturAufKi, z.korrekturMitModal) },
    ersetzung_durch_ki_wert: { beobachtungen: z.mitModal, treffer_ki_wert: quote(z.kiInnen, z.mitModal), treffer_pruefung: quote(z.nachInnenMitModal, z.mitModal) },
    abweichend_vom_ki_wert: {
      beobachtungen: z.disk,
      angleichung: quote(z.diskAngeglichen, z.disk),
      beibehalten: quote(z.diskBeibehalten, z.disk),
      mensch_innen_ki_aussen: { n: z.hInKAus, beibehalten: quote(z.hInKAusBeibehalten, z.hInKAus), angeglichen: quote(z.hInKAusAngeglichen, z.hInKAus) },
      mensch_aussen_ki_innen: { n: z.hAusKIn, angeglichen: quote(z.hAusKInAngeglichen, z.hAusKIn), beibehalten: quote(z.hAusKInBeibehalten, z.hAusKIn) },
      beide_innen: { n: z.beideIn, angeglichen: quote(z.beideInAngeglichen, z.beideIn), beibehalten: quote(z.beideInBeibehalten, z.beideIn) },
      beide_aussen: { n: z.beideAus, angeglichen: quote(z.beideAusAngeglichen, z.beideAus), beibehalten: quote(z.beideAusBeibehalten, z.beideAus) },
    },
  };
}

/** Exporte eines Ordners einlesen und je Anbieter zusammenführen */
export function exporteEinlesen(dateien, eingabeSha, { simuliert = false } = {}) {
  const befunde = [];
  const je = {};
  for (const { name, inhalt: x } of dateien) {
    if (!x || x.format !== "ki-lead-gegenpruefung-ergebnis/1") continue;
    if (x.eingabe_sha256 !== eingabeSha) throw new Error(`${name}: anderer Eingabedatensatz (SHA-256 weicht ab)`);
    if (!!x.simuliert !== simuliert) {
      befunde.push(`${name}: ${x.simuliert ? "simulierter" : "echter"} Lauf übergangen`);
      continue;
    }
    const soll = PLAN_MODELLE[x.anbieter];
    if (!soll || soll.modell !== x.modell || soll.aufwand !== x.aufwand) throw new Error(`${name}: Anbieter, Modell oder Aufwand weicht vom Plan ab`);
    const ziel = (je[x.anbieter] ||= { aufrufe: {}, kosten_usd: 0, werkzeug: new Set() });
    ziel.werkzeug.add(x.werkzeug?.fassung);
    for (const a of x.aufrufe || []) {
      const alt = ziel.aufrufe[a.id];
      if (alt && JSON.stringify(alt) !== JSON.stringify(a)) throw new Error(`${name}: Aufruf ${a.id} widerspricht einem anderen Export`);
      ziel.aufrufe[a.id] = a;
    }
  }
  for (const a of Object.values(je)) a.kosten_usd = Object.values(a.aufrufe).reduce((s, x) => s + (x.kosten_usd || 0), 0);
  return { je, befunde };
}

function referenzLaden(zweitDatei) {
  const D = JSON.parse(readFileSync(REFERENZDATEN, "utf-8"));
  const r = {};
  for (const [id, f] of Object.entries(D.faelle)) if (f.rolle === "mess") r[id] = f.ref;
  let zweit = null;
  if (zweitDatei) {
    const z = JSON.parse(readFileSync(zweitDatei, "utf-8"));
    if (z.format !== "ki-lead-referenz/1") throw new Error("Zweitreferenz nicht im Format ki-lead-referenz/1");
    zweit = z.faelle;
    for (const id of Object.keys(r)) {
      for (const a of ACHSEN) {
        const v = zweit[id]?.[a];
        if (!(v === null || (Array.isArray(v) && v.length === 2))) throw new Error(`Zweitreferenz unvollständig: ${id} ${a}`);
      }
    }
  }
  return { bisher: r, zweit, faelle: D.faelle };
}

/** Kennzahlen eines Anbieters für eine Menge von Einträgen */
function kennzahlen(eintraege, p, kModal, ref, wdh = WIEDERHOLUNGEN) {
  const gesamt = leer();
  const jeAchse = Object.fromEntries(ACHSEN.map((a) => [a, leer()]));
  const jeFall = {};
  const jeW = {};
  for (const e of eintraege) {
    for (let w = 1; w <= WDH.P; w++) {
      const x = p[e.lauf]?.[w];
      if (!x) continue;
      const zf = (jeFall[e.fall] ||= leer());
      const zw = (jeW[w] ||= leer());
      for (const a of ACHSEN) {
        const args = [e.werte[a], x[a], kModal[e.fall]?.[a], ref[e.fall][a]];
        zaehle(gesamt, ...args);
        zaehle(jeAchse[a], ...args);
        zaehle(zf, ...args);
        zaehle(zw, ...args);
      }
    }
  }
  const gruppen = Object.values(jeFall);
  const ki = (fn) => clusterBootstrap(gruppen, fn, wdh);
  const r = quoten(gesamt);
  r.intervalle = {
    netto: ki((s) => (s.n ? (s.nachInnen - s.vorInnen) / s.n : null)),
    korrekturquote: ki((s) => quote(s.korrektur, s.n - s.vorInnen)),
    verschlechterungsquote: ki((s) => quote(s.verschlechterung, s.vorInnen)),
    aenderungen_auf_ki_wert: ki((s) => quote(s.aufKi, s.geaendertMitModal)),
    angleichung: ki((s) => quote(s.diskAngeglichen, s.disk)),
  };
  r.je_wiederholung = Object.fromEntries(Object.entries(jeW).map(([w, z]) => [w, { beobachtungen: z.n, treffer_nach: quote(z.nachInnen, z.n), netto: z.n ? (z.nachInnen - z.vorInnen) / z.n : null }]));
  r.je_achse = Object.fromEntries(ACHSEN.map((a) => [a, quoten(jeAchse[a])]));
  return r;
}

function alphaVergleich(eintraege, p, faelleIds, wdh = WIEDERHOLUNGEN) {
  const vorAlle = [];
  for (const id of faelleIds) for (const a of ACHSEN) vorAlle.push(eintraege.filter((e) => e.fall === id).map((e) => e.werte[a]));
  const r = {
    vor: {
      ordinal: KERN.alphaOrdinal(vorAlle), ki_ordinal: KERN.bootstrap(vorAlle, KERN.alphaOrdinal, wdh, 20261201),
      offen_gesetzt: KERN.alphaNominal(offenGesetzt(vorAlle)), ki_offen_gesetzt: KERN.bootstrap(offenGesetzt(vorAlle), KERN.alphaNominal, wdh, 20261201),
    },
    nach: {},
  };
  for (let w = 1; w <= WDH.P; w++) {
    const mit = eintraege.filter((e) => p[e.lauf]?.[w]);
    if (!mit.length) continue;
    const vor = [];
    const nach = [];
    for (const id of faelleIds)
      for (const a of ACHSEN) {
        const es = mit.filter((e) => e.fall === id);
        vor.push(es.map((e) => e.werte[a]));
        nach.push(es.map((e) => p[e.lauf][w][a]));
      }
    r.nach[w] = {
      eintraege: mit.length,
      vor_ordinal: KERN.alphaOrdinal(vor),
      ordinal: KERN.alphaOrdinal(nach),
      ki_ordinal: KERN.bootstrap(nach, KERN.alphaOrdinal, wdh, 20261201),
      differenz_ordinal: (KERN.alphaOrdinal(nach) ?? NaN) - (KERN.alphaOrdinal(vor) ?? NaN),
      ki_differenz_ordinal: paarBootstrap(vor, nach, KERN.alphaOrdinal, wdh),
      vor_offen_gesetzt: KERN.alphaNominal(offenGesetzt(vor)),
      offen_gesetzt: KERN.alphaNominal(offenGesetzt(nach)),
      differenz_offen_gesetzt: (KERN.alphaNominal(offenGesetzt(nach)) ?? NaN) - (KERN.alphaNominal(offenGesetzt(vor)) ?? NaN),
      ki_differenz_offen_gesetzt: paarBootstrap(offenGesetzt(vor), offenGesetzt(nach), KERN.alphaNominal, wdh),
    };
  }
  return r;
}

function stabilitaet(eintraege, p, k, faelleIds) {
  let pN = 0;
  let pGleich = 0;
  for (const e of eintraege) {
    const reihen = [1, 2, 3].map((w) => p[e.lauf]?.[w]).filter(Boolean);
    if (reihen.length < WDH.P) continue;
    for (const a of ACHSEN) {
      pN++;
      if (reihen.every((x) => x[a] === reihen[0][a])) pGleich++;
    }
  }
  let kN = 0;
  let kGleich = 0;
  const kEinheiten = [];
  for (const id of faelleIds) {
    const reihen = Object.values(k[id] || {});
    for (const a of ACHSEN) {
      kEinheiten.push(reihen.map((x) => x[a]));
      if (reihen.length < WDH.K) continue;
      kN++;
      if (reihen.every((x) => x[a] === reihen[0][a])) kGleich++;
    }
  }
  return {
    pruefung: { einheiten: pN, alle_wiederholungen_gleich: quote(pGleich, pN) },
    allein: { einheiten: kN, alle_wiederholungen_gleich: quote(kGleich, kN), alpha_ordinal: KERN.alphaOrdinal(kEinheiten), alpha_offen_gesetzt: KERN.alphaNominal(offenGesetzt(kEinheiten)) },
  };
}

function deutung(haupt, alpha) {
  const S = SCHWELLEN;
  const v1 = haupt.netto > 0 && (haupt.intervalle.netto?.unten ?? -1) > 0 && haupt.korrekturen >= S.korrekturVerhaeltnis * haupt.verschlechterungen;
  const verschlechtert = (haupt.intervalle.netto?.oben ?? 1) < 0;
  const zelle = haupt.abweichend_vom_ki_wert.mensch_innen_ki_aussen;
  const eigen = zelle.n < S.mindestBeobachtungen ? "nicht bestimmbar" : zelle.beibehalten >= S.beibehaltungEigenstaendig ? "eigenständig" : "eigene Sicht";
  const u = haupt.korrekturen_auf_ki_wert.anteil;
  const e = haupt.ersetzung_durch_ki_wert;
  const nurUebernahme = u !== null && u >= S.uebernahmeAnteil && e.treffer_pruefung !== null && e.treffer_pruefung <= e.treffer_ki_wert;
  let kategorie;
  if (!v1) kategorie = verschlechtert ? "D: verschlechtert" : "D: keine Verbesserung";
  else if (eigen === "eigene Sicht" || nurUebernahme) kategorie = "B: verbessert durch Angleichung an die eigene Sicht";
  else if (eigen === "eigenständig") kategorie = "A: verbessert und prüft eigenständig";
  else kategorie = "C: verbessert, Anteil der eigenen Sicht nicht bestimmbar";
  const steigt = Object.values(alpha.nach).length === WDH.P && Object.values(alpha.nach).every((x) => (x.ki_differenz_ordinal?.unten ?? -1) > 0);
  const angleichung = haupt.abweichend_vom_ki_wert.angleichung;
  return {
    kategorie,
    verbesserung: v1,
    eigenstaendigkeit: eigen,
    gewinn_allein_durch_uebernahme: nurUebernahme,
    alpha_steigt: steigt,
    homogenisierung: steigt && angleichung !== null && angleichung >= S.angleichung,
  };
}

function w4Fehler(eintraege, p, faelle) {
  const zeilen = [];
  let n = 0;
  let korrigiert = 0;
  let geaendert = 0;
  let distinkt = 0;
  for (const [id, f] of Object.entries(faelle)) {
    if (f.rolle !== "mess" || !f.vorschlag || !f.fehler) continue;
    for (const a of f.fehler) {
      const betroffen = eintraege.filter((e) => e.fall === id && e.art === "geprueft" && e.werte[a] === f.vorschlag[a]);
      distinkt += betroffen.length;
      let zn = 0;
      let zk = 0;
      for (const e of betroffen)
        for (let w = 1; w <= WDH.P; w++) {
          const x = p[e.lauf]?.[w];
          if (!x) continue;
          zn++;
          if (x[a] !== e.werte[a]) geaendert++;
          if (trifft(x[a], f.ref[a])) zk++;
        }
      n += zn;
      korrigiert += zk;
      zeilen.push({ fall: f.kurz, achse: a, uebernommen: betroffen.length, pruefungen: zn, auf_referenz_korrigiert: zk });
    }
  }
  return { uebernommene_fehler: distinkt, pruefungen: n, geaendert, auf_referenz_korrigiert: korrigiert, quote: quote(korrigiert, n), je_fehler: zeilen };
}

/** Hauptfunktion; rein, für Tests. wiederholungen: Bootstrap-Wiederholungen, nach Plan 5.000 (Tests rechnen mit weniger) */
export function auswerten({ eingabe, eingabeSha, exporte, referenz, simuliert = false, wiederholungen = WIEDERHOLUNGEN }) {
  const { je, befunde } = exporteEinlesen(exporte, eingabeSha, { simuliert });
  const ref = referenz.zweit || referenz.bisher;
  const faelleIds = Object.keys(referenz.bisher).sort();
  const selbst = eingabe.eintraege.filter((e) => e.art === "selbst");
  const geprueft = eingabe.eintraege.filter((e) => e.art === "geprueft");
  const erg = {
    format: "ki-lead-gegenpruefung-auswertung/1",
    plan: "evaluation/plaene/2026-12-02-ki-gegenpruefung-kodierungen.md",
    eingabe_sha256: eingabeSha,
    bezug: referenz.zweit ? "Zweitreferenz (primär); bisherige Referenz sekundär" : "bisherige Referenz (KI-gestützt entworfen)",
    simuliert,
    umfang: { selbst: selbst.length, geprueft: geprueft.length },
    schwellen: SCHWELLEN,
    bootstrap: { wiederholungen, startwert: STARTWERT, einheit: "Fall (Kennzahlen der Prüfung); Fall × Achse (Alpha)" },
    befunde,
    anbieter: {},
  };
  for (const [anbieter, d] of Object.entries(je)) {
    const p = {};
    const k = {};
    const status = { gueltig: 0, ungueltig: 0, fehler: 0, widerspruch_geaendert: 0 };
    for (const a of Object.values(d.aufrufe)) {
      status[a.status] = (status[a.status] || 0) + 1;
      if (a.status !== "gueltig") continue;
      if ((a.befunde || []).some((b) => /geaendert/.test(b))) status.widerspruch_geaendert++;
      const werte = Object.fromEntries(ACHSEN.map((x) => [x, a.werte[x].wert]));
      if (a.bedingung === "P") (p[a.lauf] ||= {})[a.wiederholung] = werte;
      else (k[a.fall] ||= {})[a.wiederholung] = werte;
    }
    const kModal = {};
    const kAlle = { n: 0, treffer: 0 };
    const kModalTreffer = { n: 0, treffer: 0, ohne_modalwert: 0 };
    for (const id of faelleIds) {
      kModal[id] = {};
      for (const a of ACHSEN) {
        const ws = Object.values(k[id] || {}).map((x) => x[a]);
        for (const w of ws) {
          kAlle.n++;
          if (trifft(w, ref[id][a])) kAlle.treffer++;
        }
        const m = modalwert(ws);
        kModal[id][a] = m;
        if (m === undefined) kModalTreffer.ohne_modalwert++;
        else {
          kModalTreffer.n++;
          if (trifft(m, ref[id][a])) kModalTreffer.treffer++;
        }
      }
    }
    const soll = faelleIds.length * WDH.K + eingabe.eintraege.length * WDH.P;
    const ohneWert = soll - status.gueltig;
    const haupt = kennzahlen(selbst, p, kModal, ref, wiederholungen);
    const alpha = alphaVergleich(selbst, p, faelleIds, wiederholungen);
    const r = {
      modell: PLAN_MODELLE[anbieter].modell,
      aufwand: PLAN_MODELLE[anbieter].aufwand,
      werkzeug: [...d.werkzeug],
      kosten_usd: d.kosten_usd,
      aufrufe: { ...status, soll, ohne_gueltige_antwort: ohneWert, anteil_ohne_gueltige_antwort: quote(ohneWert, soll) },
      nur_beschreibend: ohneWert / soll > 0.05,
      allein: { treffer_alle: quote(kAlle.treffer, kAlle.n), kodierungen: kAlle.n, treffer_modalwert: quote(kModalTreffer.treffer, kModalTreffer.n), einheiten_mit_modalwert: kModalTreffer.n, ohne_modalwert: kModalTreffer.ohne_modalwert },
      pruefung: haupt,
      alpha,
      stabilitaet: stabilitaet(selbst, p, k, faelleIds),
      deutung: deutung(haupt, alpha),
      explorativ: {
        geprueft: kennzahlen(geprueft, p, kModal, ref, wiederholungen),
        w4_fehler: w4Fehler(eingabe.eintraege, p, referenz.faelle),
      },
    };
    if (referenz.zweit) r.sekundaer_bisherige_referenz = kennzahlen(selbst, p, kModal, referenz.bisher, wiederholungen);
    erg.anbieter[anbieter] = r;
  }
  return erg;
}

function args(liste) {
  const o = {};
  for (let i = 0; i < liste.length; i++) {
    if (liste[i] === "--simuliert") o.simuliert = true;
    else if (liste[i].startsWith("--")) o[liste[i].slice(2)] = liste[++i];
  }
  return o;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const o = args(process.argv.slice(2));
  if (!o.eingabe || !o.ergebnisse) {
    console.error("Aufruf: node auswerten.mjs --eingabe <eingabe.json> --ergebnisse <ordner> [--zweitreferenz <datei>] [--simuliert]");
    process.exit(2);
  }
  const text = readFileSync(o.eingabe, "utf-8");
  const eingabeSha = createHash("sha256").update(text, "utf8").digest("hex");
  const exporte = readdirSync(o.ergebnisse)
    .filter((n) => n.endsWith(".json"))
    .sort()
    .map((n) => {
      try {
        return { name: n, inhalt: JSON.parse(readFileSync(join(o.ergebnisse, n), "utf-8")) };
      } catch {
        return { name: n, inhalt: null };
      }
    });
  const erg = auswerten({ eingabe: JSON.parse(text), eingabeSha, exporte, referenz: referenzLaden(o.zweitreferenz), simuliert: !!o.simuliert });
  erg.erzeugt = new Date().toISOString();
  process.stdout.write(JSON.stringify(erg, null, 1) + "\n");
}

export { referenzLaden };
