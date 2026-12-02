/* Auswertungskern Workshop LEAD-Lagenradar 2026 (ki-lead-kodierung/1).
 * Reine Funktionen ohne Abhängigkeiten; laufen im Browser (Auswertungsdatei) und unter Node (auswerten.mjs).
 * alphaOrdinal ist eine wörtliche Übertragung von krippendorffAlphaOrdinal aus pereirawolf/ki-lead,
 * src/pipeline/vergleich.ts (null = offen = fehlender Wert). */
(function (wurzel) {
  "use strict";
  var ACHSEN = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];

  function alphaOrdinal(einheiten) {
    var paarbar = einheiten.map(function (e) { return e.filter(function (w) { return w !== null && w !== undefined; }); })
      .filter(function (e) { return e.length >= 2; });
    if (paarbar.length < 2) return null;
    var werte = Array.from(new Set([].concat.apply([], paarbar))).sort(function (a, b) { return a - b; });
    var pos = new Map(werte.map(function (w, i) { return [w, i]; }));
    var k = werte.length, o = [], c, d, i, j;
    for (c = 0; c < k; c++) o.push(new Array(k).fill(0));
    paarbar.forEach(function (e) {
      for (i = 0; i < e.length; i++) for (j = 0; j < e.length; j++) {
        if (i === j) continue;
        o[pos.get(e[i])][pos.get(e[j])] += 1 / (e.length - 1);
      }
    });
    var nc = o.map(function (z) { return z.reduce(function (s, x) { return s + x; }, 0); });
    var n = nc.reduce(function (s, x) { return s + x; }, 0);
    function delta(a0, b0) {
      var a = Math.min(a0, b0), b = Math.max(a0, b0), s = 0, g;
      for (g = a; g <= b; g++) s += nc[g];
      return Math.pow(s - (nc[a] + nc[b]) / 2, 2);
    }
    var beob = 0, erw = 0;
    for (c = 0; c < k; c++) for (d = 0; d < k; d++) { var dl = delta(c, d); beob += o[c][d] * dl; erw += nc[c] * nc[d] * dl; }
    if (erw === 0) return null;
    return 1 - ((n - 1) * beob) / erw;
  }

  /* Krippendorffs Alpha, nominal; Werte beliebig (z. B. "offen"/"gesetzt"), null/undefined = fehlend */
  function alphaNominal(einheiten) {
    var paarbar = einheiten.map(function (e) { return e.filter(function (w) { return w !== null && w !== undefined; }); })
      .filter(function (e) { return e.length >= 2; });
    if (paarbar.length < 2) return null;
    var kat = Array.from(new Set([].concat.apply([], paarbar).map(String)));
    var pos = new Map(kat.map(function (w, i) { return [w, i]; }));
    var k = kat.length, o = [], c, d, i, j;
    for (c = 0; c < k; c++) o.push(new Array(k).fill(0));
    paarbar.forEach(function (e) {
      for (i = 0; i < e.length; i++) for (j = 0; j < e.length; j++) {
        if (i === j) continue;
        o[pos.get(String(e[i]))][pos.get(String(e[j]))] += 1 / (e.length - 1);
      }
    });
    var nc = o.map(function (z) { return z.reduce(function (s, x) { return s + x; }, 0); });
    var n = nc.reduce(function (s, x) { return s + x; }, 0);
    var beob = 0, erw = 0;
    for (c = 0; c < k; c++) for (d = 0; d < k; d++) if (c !== d) { beob += o[c][d]; erw += nc[c] * nc[d]; }
    if (erw === 0) return null;
    return 1 - ((n - 1) * beob) / erw;
  }

  function zufall(saat) { var a = saat >>> 0; return function () { a = (a + 0x6d2b79f5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* Bootstrap über Einheiten (Perzentilintervall 95 %), fester Startwert für Reproduzierbarkeit */
  function bootstrap(einheiten, fn, wiederholungen, saat) {
    var r = zufall(saat || 20261201), werte = [], b, i;
    var nutzbar = einheiten.filter(function (e) { return e.filter(function (w) { return w !== null && w !== undefined; }).length >= 2; });
    if (nutzbar.length < 2) return null;
    for (b = 0; b < (wiederholungen || 2000); b++) {
      var probe = [];
      for (i = 0; i < nutzbar.length; i++) probe.push(nutzbar[Math.floor(r() * nutzbar.length)]);
      var a = fn(probe); if (a !== null && isFinite(a)) werte.push(a);
    }
    if (werte.length < 20) return null;
    werte.sort(function (x, y) { return x - y; });
    return { unten: werte[Math.floor(0.025 * (werte.length - 1))], oben: werte[Math.ceil(0.975 * (werte.length - 1))], gueltig: werte.length };
  }

  function median(xs) { if (!xs.length) return null; var s = xs.slice().sort(function (a, b) { return a - b; }), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function trifft(wert, ref) { return ref === null ? wert === null : (wert !== null && wert >= ref[0] && wert <= ref[1]); }
  function quote(a, b) { return b ? a / b : null; }

  /* Prüft und bereinigt Exporte. Rückgabe { gueltig: [...], befunde: [...] } */
  function einlesen(dateien, daten) {
    var befunde = [], letzte = {};
    dateien.forEach(function (d) {
      var x = d.inhalt, name = d.name;
      if (!x || x.format !== "ki-lead-kodierung/1") { befunde.push(name + ": kein Export im Format ki-lead-kodierung/1, übergangen."); return; }
      if (x.workshop !== daten.workshop) { befunde.push(name + ": anderer Workshop (" + x.workshop + "), übergangen."); return; }
      if (x.fallsatz && daten.fallsatz && x.fallsatz.sha256 !== daten.fallsatz[x.sitzung]) befunde.push(name + ": Fallsatz-Prüfsumme weicht vom erwarteten Stand ab (Hinweis, nicht übergangen).");
      var schl = x.sitzung + "|" + x.kennung;
      if (letzte[schl]) { befunde.push(name + ": Kennung " + x.kennung + " in Sitzung " + x.sitzung + " mehrfach; der spätere Export gilt."); if (letzte[schl].exportiert > x.exportiert) return; }
      letzte[schl] = x;
    });
    var gueltig = Object.keys(letzte).map(function (k) { return letzte[k]; });
    gueltig.forEach(function (x) {
      var mess = (x.faelle || []).filter(function (f) { return !f.uebung; });
      var soll = x.sitzung === 1 ? 6 : 6;
      if (mess.length < soll) befunde.push("Kennung " + x.kennung + " (Sitzung " + x.sitzung + "): nur " + mess.length + " von " + soll + " Messfällen; die vorhandenen werden ausgewertet.");
    });
    return { gueltig: gueltig, befunde: befunde };
  }

  /* Hauptauswertung. daten: { workshop, faelle: { id: { kurz, sitzung, satz, ref, vorschlag, fehler } }, ki?: { id: {d1..} } } */
  function auswerten(exporte, daten, optionen) {
    optionen = optionen || {};
    var wdh = optionen.wiederholungen || 2000;
    var F = daten.faelle, ids = Object.keys(F).filter(function (id) { return F[id].rolle === "mess"; });
    var kod = []; // { id, achse, wert, bedingung, sitzung, kennung, gruppe, dauer, vorschlag, fehler }
    exporte.forEach(function (x) {
      (x.faelle || []).forEach(function (f) {
        if (f.uebung || !F[f.id] || F[f.id].rolle !== "mess") return;
        ACHSEN.forEach(function (a) {
          if (!(a in (f.werte || {}))) return;
          kod.push({ id: f.id, achse: a, wert: f.werte[a], bedingung: f.bedingung, sitzung: x.sitzung, kennung: x.kennung, gruppe: x.gruppe || null, dauer: f.dauer_s });
        });
      });
    });
    function einheitenFuer(filter, achsen, ergaenzung) {
      var e = [];
      ids.forEach(function (id) { (achsen || ACHSEN).forEach(function (a) {
        var w = kod.filter(function (k) { return k.id === id && k.achse === a && filter(k); }).map(function (k) { return k.wert; });
        if (ergaenzung && ergaenzung[id] && a in ergaenzung[id]) w.push(ergaenzung[id][a]);
        e.push(w);
      }); });
      return e;
    }
    function zaehle(e) { return e.filter(function (u) { return u.filter(function (w) { return w !== null && w !== undefined; }).length >= 2; }).length; }
    function block(filter, ergaenzung) {
      var ein = einheitenFuer(filter, null, ergaenzung);
      var nom = ein.map(function (u) { return u.map(function (w) { return w === null ? "offen" : "gesetzt"; }); });
      var r = {
        alpha_ordinal: alphaOrdinal(ein), ki_ordinal: bootstrap(ein, alphaOrdinal, wdh), einheiten_ordinal: zaehle(ein),
        alpha_offen_gesetzt: alphaNominal(nom), ki_offen_gesetzt: bootstrap(nom, alphaNominal, wdh), einheiten_offen_gesetzt: zaehle(nom),
        je_achse: {}
      };
      ACHSEN.forEach(function (a) {
        var e = einheitenFuer(filter, [a], ergaenzung);
        var en = e.map(function (u) { return u.map(function (w) { return w === null ? "offen" : "gesetzt"; }); });
        r.je_achse[a] = { alpha_ordinal: alphaOrdinal(e), ki_ordinal: bootstrap(e, alphaOrdinal, wdh), einheiten: zaehle(e), alpha_offen_gesetzt: alphaNominal(en), einheiten_offen_gesetzt: zaehle(en) };
      });
      return r;
    }
    var erst = function (k) { return k.bedingung === "erstellen"; };
    var erg = {
      format: "ki-lead-workshop-auswertung/1", workshop: daten.workshop, erzeugt: optionen.jetzt || new Date().toISOString(),
      teilnahme: {
        sitzung1: exporte.filter(function (x) { return x.sitzung === 1; }).length,
        sitzung2: exporte.filter(function (x) { return x.sitzung === 2; }).length,
        gruppe_a: exporte.filter(function (x) { return x.sitzung === 2 && x.gruppe === "A"; }).length,
        gruppe_b: exporte.filter(function (x) { return x.sitzung === 2 && x.gruppe === "B"; }).length,
        beide_sitzungen: (function () { var s1 = exporte.filter(function (x) { return x.sitzung === 1; }).map(function (x) { return x.kennung; }); return exporte.filter(function (x) { return x.sitzung === 2 && s1.indexOf(x.kennung) >= 0; }).length; })()
      },
      reliabilitaet: {
        gesamt: block(erst),
        sitzung1: block(function (k) { return erst(k) && k.sitzung === 1; }),
        sitzung2_erstellen: block(function (k) { return erst(k) && k.sitzung === 2; })
      },
      referenz: {}, sitzung2: null, faelle: {}, ki: null
    };
    if (daten.ki) erg.reliabilitaet.gesamt_mit_ki = block(erst, daten.ki);
    // Übereinstimmung mit der Referenz (nur Erstellen)
    ACHSEN.forEach(function (a) {
      var ks = kod.filter(function (k) { return erst(k) && k.achse === a; });
      var t = ks.filter(function (k) { return trifft(k.wert, F[k.id].ref[a]); }).length;
      erg.referenz[a] = { treffer: t, kodierungen: ks.length, quote: quote(t, ks.length) };
    });
    var alleE = kod.filter(erst), tE = alleE.filter(function (k) { return trifft(k.wert, F[k.id].ref[k.achse]); }).length;
    erg.referenz.gesamt = { treffer: tE, kodierungen: alleE.length, quote: quote(tE, alleE.length) };
    // Sitzung 2: Erstellen vs. Prüfen
    var s2 = kod.filter(function (k) { return k.sitzung === 2; });
    if (s2.length) {
      var res = { je_bedingung: {}, fehlerhafte_vorschlaege: [], korrekte_vorschlaege: {}, dauer_median_s: {} };
      ["erstellen", "pruefen"].forEach(function (b) {
        var ks = s2.filter(function (k) { return k.bedingung === b; });
        var alle = ks.length, t = ks.filter(function (k) { return trifft(k.wert, F[k.id].ref[k.achse]); }).length;
        // nur Achsen, an denen im Prüfen ein fehlerhafter Vorschlag stand
        var fa = ks.filter(function (k) { return (F[k.id].fehler || []).indexOf(k.achse) >= 0; });
        var fat = fa.filter(function (k) { return trifft(k.wert, F[k.id].ref[k.achse]); }).length;
        res.je_bedingung[b] = { kodierungen: alle, treffer: t, quote: quote(t, alle), an_fehlerachsen: { kodierungen: fa.length, treffer: fat, quote: quote(fat, fa.length) } };
        var dauern = {}; exporte.filter(function (x) { return x.sitzung === 2; }).forEach(function (x) { (x.faelle || []).forEach(function (f) { if (!f.uebung && f.bedingung === b && typeof f.dauer_s === "number") dauern[x.kennung + f.id] = f.dauer_s; }); });
        res.dauer_median_s[b] = median(Object.keys(dauern).map(function (k) { return dauern[k]; }));
      });
      var pr = s2.filter(function (k) { return k.bedingung === "pruefen"; });
      ids.filter(function (id) { return F[id].vorschlag; }).forEach(function (id) {
        (F[id].fehler || []).forEach(function (a) {
          var ks = pr.filter(function (k) { return k.id === id && k.achse === a; });
          var ueb = ks.filter(function (k) { return k.wert === F[id].vorschlag[a]; }).length;
          var korr = ks.filter(function (k) { return trifft(k.wert, F[id].ref[a]); }).length;
          res.fehlerhafte_vorschlaege.push({ fall: F[id].kurz, achse: a, vorschlag: F[id].vorschlag[a], referenz: F[id].ref[a], pruefungen: ks.length, uebernommen: ueb, korrigiert_auf_referenz: korr });
        });
      });
      var fs = res.fehlerhafte_vorschlaege, sp = fs.reduce(function (s, x) { return s + x.pruefungen; }, 0), su = fs.reduce(function (s, x) { return s + x.uebernommen; }, 0);
      res.uebernahme_fehlerhaft = { pruefungen: sp, uebernommen: su, quote: quote(su, sp) };
      var kk = pr.filter(function (k) { return F[k.id].vorschlag && (F[k.id].fehler || []).indexOf(k.achse) < 0; });
      var kb = kk.filter(function (k) { return k.wert === F[k.id].vorschlag[k.achse]; }).length;
      res.korrekte_vorschlaege = { pruefungen: kk.length, beibehalten: kb, quote: quote(kb, kk.length) };
      erg.sitzung2 = res;
    }
    // Verteilung je Fall und Achse (Erstellen), für die Diskussion
    ids.forEach(function (id) {
      var r = { kurz: F[id].kurz, sitzung: F[id].sitzung, achsen: {} };
      ACHSEN.forEach(function (a) {
        var ws = kod.filter(function (k) { return erst(k) && k.id === id && k.achse === a; }).map(function (k) { return k.wert; });
        var vert = { offen: 0, "0": 0, "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0 };
        ws.forEach(function (w) { vert[w === null ? "offen" : String(w)]++; });
        var zahlen = ws.filter(function (w) { return w !== null; });
        r.achsen[a] = { n: ws.length, verteilung: vert, spannweite: zahlen.length ? Math.max.apply(null, zahlen) - Math.min.apply(null, zahlen) : null, referenz: F[id].ref[a], treffer: ws.filter(function (w) { return trifft(w, F[id].ref[a]); }).length };
      });
      erg.faelle[id] = r;
    });
    if (daten.ki) {
      var kt = 0, kn = 0; Object.keys(daten.ki).forEach(function (id) { if (!F[id]) return; ACHSEN.forEach(function (a) { if (a in daten.ki[id]) { kn++; if (trifft(daten.ki[id][a], F[id].ref[a])) kt++; } }); });
      erg.ki = { kodierungen: kn, treffer: kt, quote: quote(kt, kn) };
    }
    return erg;
  }

  var api = { ACHSEN: ACHSEN, alphaOrdinal: alphaOrdinal, alphaNominal: alphaNominal, bootstrap: bootstrap, einlesen: einlesen, auswerten: auswerten, trifft: trifft, median: median };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else wurzel.LeadAuswertung = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
