import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ladeProfil } from "./profil/laden";
import { eingebauteProfile } from "./profil/eingebaut";
import { leererWert } from "./kern/schema";
import { jetztLokal } from "./kern/ausgabe";
import { holeWert, setzeWert } from "./kern/pfad";
import { automatischeKennungenVergessen, kennungFuerNeu } from "./ui/Feld";
import { v2KopfSetzen } from "./kern/referenzen";
import type { Meldung, Profil, ProfilEintrag } from "./kern/typen";
import { aktivesProfilLesen, dateiAnbieten, aktivesProfilSetzen, profileLaden, profilLoeschen, profilSpeichern, profilArchivieren } from "./speicher/speicher";
import { MeldungAnsicht } from "./ui/Meldung";
import { kurzfassungLeeren } from "./ui/Kurzfassung";
import { KiErfassung } from "./ui/KiErfassung";
import { KiSymbol, type KopfLauf } from "./ui/KiSymbol";
import type { EinstellungsBereich } from "./ui/Einstellungen";
import { nachladbar } from "./ui/nachladen";

// Lagebild, Profile und Einstellungen als eigene Teile des Builds (seit 0.6.5, TP-2026-W44-18), nach dem Start vorgeladen
const Lagebild = nachladbar(() => import("./ui/Lagebild").then((m) => m.LagebildAnsicht));
const Profile = nachladbar(() => import("./ui/Profile").then((m) => m.ProfileAnsicht));
const Einstellungen = nachladbar(() => import("./ui/Einstellungen").then((m) => m.EinstellungenAnsicht));
const LagebildAnsicht = Lagebild.Komponente;
const ProfileAnsicht = Profile.Komponente;
const EinstellungenAnsicht = Einstellungen.Komponente;
import { Fehlergrenze } from "./ui/Fehlergrenze";
import { STANDARD, type Einstellungen } from "./pipeline/einstellungen";
import { einstellungenLesen, einstellungenSchreiben } from "./speicher/einstellungsSpeicher";
import { LEERE_SCHLUESSEL, type AnbieterId, type Schluessel } from "./anbieter/verteiler";
import { profilFarbschemaFehler } from "./darstellung/thema";
import { exportStempel, mitDatum } from "./kern/ausgabe";
import { PwaHinweis } from "./ui/PwaHinweis";
import { ablageLesen, ablageWechseln, alleSchluesselLesen, schluesselSchreiben, type AblageId } from "./schluessel/ablage";
import { ExternerLink } from "./ui/Ueber";
import { HERAUSGEBER, VERWEISE } from "./kern/herausgeber";
import { APP_KENNUNG } from "./kern/version";
import { KiZugangContext, type KiZugangWert } from "./ui/kiZugang";
import { useFarbschema } from "./ui/app/useFarbschema";
import { useKopfHoehe } from "./ui/kopfHoehe";
import { useKopfKompakt } from "./ui/kopfKompakt";
import { HINWEIS_KENNUNG, HINWEIS_TEXT, HINWEIS_TRENNER } from "./ui/hinweisband";
import { useZwischenstand, type Herkunft } from "./ui/app/useZwischenstand";
import { useKiUebergabe } from "./ui/app/useKiUebergabe";
import { adresseLesen, adresseText, seitentitel, type Ansicht, type LagebildReiter } from "./ui/app/adresse";
import { bestaetigen } from "./ui/bestaetigung";
import { ausstehendenSprungAusfuehren, fensterScrollen, springeZu, zumSeitenanfang } from "./ui/sprung";

/**
 * Sprungziel beim Wechsel der Ansicht (seit 0.6.7): `ziel` wird unter dem Kopf ausgerichtet, `fokus` erhält den Fokus;
 * beides als Selektor, weil die Ansicht erst mit dem Wechsel eingehängt wird. Nur `fokus`: Seitenanfang mit Fokus.
 * Ohne beides: Seitenanfang, in der KI-Erfassung die zuletzt gesehene Stelle.
 */
interface AnsichtSprung {
  ziel?: string;
  fokus?: string;
}

/** Übernahme in die Meldungsmaske: Schritt 1, Fokus auf seine Überschrift (der auslösende Knopf verschwindet) */
const ZUR_MELDUNG: AnsichtSprung = { ziel: ".meldung .arbeitsbereich", fokus: "#schritt-titel" };

/** Wie oft (je ein Bild) die App auf eine nachgeladene Ansicht wartet, bevor sie an den Seitenanfang springt */
const SPRUNG_VERSUCHE = 20;

/** Profile laden mit der Prüfung des Farbschemas aus der Darstellung (seit 0.6.3, TP-2026-W44-24) */
const LADEN = { farbschemaFehler: profilFarbschemaFehler };

function neueMeldung(p: Profil): Meldung {
  const d = leererWert(p.schema, p.schema) as Meldung;
  const r = p.ui.rollen;
  // Rollen und Variablen als Pfade (seit 0.7.0, UP-2026-W45-02)
  setzeWert(d, r.status_feld, r.status_entwurf);
  for (const [k, v] of Object.entries(p.manifest.variablen)) if (holeWert(d, k) !== undefined) setzeWert(d, k, v);
  if (r.meldezeitpunkt && holeWert(d, r.meldezeitpunkt) !== undefined) setzeWert(d, r.meldezeitpunkt, jetztLokal(p.manifest.variablen.zeitzone));
  // LEAD-Meldung-v2 (seit 0.9.0): Formatfassung, meldung_id, Zeitzone und t0 mit UTC-Versatz
  v2KopfSetzen(d, p.manifest.variablen.zeitzone || undefined, r.meldezeitpunkt ? jetztLokal(p.manifest.variablen.zeitzone) : undefined);
  const liste = d[r.sachverhalte];
  if (Array.isArray(liste) && liste.length === 0) {
    const el = leererWert(p.schema.properties?.[r.sachverhalte]?.items, p.schema);
    // Kennung wie bei „hinzufügen“ schon beim Anlegen (seit 0.9.20; bis dahin fehlte sie nur dem ersten Sachverhalt)
    if (r.sv_kennung && el && typeof el === "object") setzeWert(el as Record<string, any>, r.sv_kennung, kennungFuerNeu(p, d));
    d[r.sachverhalte] = [el];
  }
  return d;
}

/** Name der Notfallsicherung: bewusst ohne Profilvorlage, damit eine defekte Meldung die Sicherung nicht verhindert */
function sicherungsName(zone?: string): string {
  try {
    return mitDatum(exportStempel(zone), "KI-LEAD_Meldung_Sicherung", "json");
  } catch {
    return "KI-LEAD_Meldung_Sicherung.json";
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfilEintrag[]>([]);
  const [aktiv, setAktiv] = useState<string>();
  // Ansicht, Bereich der Einstellungen und Reiter des Lagebilds stehen seit 0.6.5 in der Adresse (TP-2026-W44-20)
  const [start] = useState(() => adresseLesen(window.location.hash));
  const [ansicht, setAnsicht] = useState<Ansicht>(start.ansicht);
  /** Bereich der Einstellungen; bleibt beim Wechsel der Ansicht erhalten */
  const [einstellungsBereich, setEinstellungsBereich] = useState<EinstellungsBereich>(start.bereich ?? "uebersicht");
  const [lagebildReiter, setLagebildReiter] = useState<LagebildReiter>(start.reiter ?? "uebersicht");
  // Nachladbare Ansichten gleich nach dem ersten Zeichnen holen; ein Fehler zeigt sich erst beim Öffnen der Ansicht
  useEffect(() => {
    for (const n of [Lagebild, Profile, Einstellungen]) n.vorladen().catch(() => undefined);
  }, []);
  // Zurück und Vor im Browser, eingegebene Adresse
  useEffect(() => {
    const folgen = () => {
      const a = adresseLesen(window.location.hash);
      setAnsicht(a.ansicht);
      if (a.bereich) setEinstellungsBereich(a.bereich);
      if (a.reiter) setLagebildReiter(a.reiter);
    };
    window.addEventListener("hashchange", folgen);
    window.addEventListener("popstate", folgen);
    return () => {
      window.removeEventListener("hashchange", folgen);
      window.removeEventListener("popstate", folgen);
    };
  }, []);
  // Wechsel der Ansicht als neuer Eintrag im Verlauf; der Start ohne Adresse bleibt ohne Hash
  useEffect(() => {
    const text = adresseText({ ansicht, bereich: einstellungsBereich, reiter: lagebildReiter });
    if (window.location.hash === text || (!window.location.hash && text === "#/meldung")) return;
    // Eine frühere Schreibweise derselben Stelle (etwa „#/lagebild/…“, UX-2026-W45-05) wird ersetzt, nicht neu eingetragen
    if (adresseText(adresseLesen(window.location.hash)) === text) window.history.replaceState(null, "", text);
    else window.history.pushState(null, "", text);
  }, [ansicht, einstellungsBereich, lagebildReiter]);
  // Seitentitel je Ansicht (seit 0.7.18, Grunddesign 1.8, LD-N07): Tabs, Lesezeichen und Screenreader nennen die Ansicht zuerst
  useEffect(() => {
    document.title = seitentitel(ansicht);
  }, [ansicht]);
  // Sprungziele beim Wechsel der Ansicht (seit 0.6.7): bis 0.6.6 blieb die Scrollhöhe der vorigen Ansicht stehen.
  // Die KI-Erfassung bleibt im Hintergrund eingehängt (ein Lauf geht weiter); für sie merkt sich die App die Stelle.
  const ansichtSprung = useRef<AnsichtSprung | null>(null);
  const [ansichtSprungNr, setAnsichtSprungNr] = useState(0);
  const kiRahmen = useRef<HTMLDivElement>(null);
  const kiPosition = useRef(0);
  const ansichtJetzt = useRef(ansicht);
  /** Ansicht zeigen und danach an `sprung` (oder nach der Vorgabe) springen, auch wenn die Ansicht schon gezeigt wird */
  const zeigeAnsicht = useCallback((a: Ansicht, sprung?: AnsichtSprung) => {
    ansichtSprung.current = sprung ?? null;
    setAnsicht(a);
    setAnsichtSprungNr((n) => n + 1);
  }, []);
  useEffect(() => {
    const merken = () => {
      if (ansichtJetzt.current === "ki") kiPosition.current = window.scrollY;
    };
    window.addEventListener("scroll", merken, { passive: true });
    return () => window.removeEventListener("scroll", merken);
  }, []);
  const ersteAnsicht = useRef(true);
  useLayoutEffect(() => {
    ansichtJetzt.current = ansicht;
    const sprung = ansichtSprung.current;
    ansichtSprung.current = null;
    if (ersteAnsicht.current) {
      ersteAnsicht.current = false;
      return;
    }
    if (!sprung?.ziel && !sprung?.fokus) {
      if (ansicht === "ki") {
        if (!ausstehendenSprungAusfuehren(kiRahmen.current)) fensterScrollen(kiPosition.current);
      } else zumSeitenanfang();
      return;
    }
    // Nachgeladene Ansichten (Einstellungen, Lagebild, Profile) stehen beim ersten Zeichnen eventuell noch nicht im Dokument
    let versuche = 0;
    let bild = 0;
    const versuchen = () => {
      const ziel = sprung.ziel ? document.querySelector<HTMLElement>(sprung.ziel) : null;
      const fokus = sprung.fokus ? document.querySelector<HTMLElement>(sprung.fokus) : null;
      if (ziel) {
        if (ansicht === "ki") ausstehendenSprungAusfuehren(kiRahmen.current);
        springeZu(ziel, fokus, { fokus: !!fokus });
      } else if (!sprung.ziel && fokus) zumSeitenanfang(fokus);
      else if (++versuche < SPRUNG_VERSUCHE && typeof requestAnimationFrame === "function") bild = requestAnimationFrame(versuchen);
      else zumSeitenanfang();
    };
    versuchen();
    return () => {
      if (bild && typeof cancelAnimationFrame === "function") cancelAnimationFrame(bild);
    };
  }, [ansicht, ansichtSprungNr]);
  const [speicherFehler, setSpeicherFehler] = useState<string | null>(null);
  const [einstellungen, setEinstellungenRoh] = useState<Einstellungen>(STANDARD);
  const [schluessel, setSchluesselRoh] = useState<Schluessel>(LEERE_SCHLUESSEL);
  const [ablageId, setAblageId] = useState<AblageId>("geraet");

  const profil = profile.find((p) => p.schluessel === aktiv)?.profil || null;

  /** Meldet einen Fehler des Gerätespeichers sichtbar (IndexedDB gesperrt, voll oder defekt). */
  const speicherProblem = useCallback((was: string, e: unknown) => {
    setSpeicherFehler(`${was} (${(e as Error)?.message || "Speicherfehler"}).`);
  }, []);

  // Farbschema, Zwischenstand und Übergabe an die KI (seit 0.6.5, TP-2026-W44-17 als eigene Hooks)
  const farben = useFarbschema(aktiv, profil, speicherProblem);
  // Kopfbereich: Höhe als --kopf-hoehe für stehende Leisten, kompakt beim Scrollen (seit 0.7.16, Grunddesign 1.6)
  useKopfHoehe();
  useKopfKompakt();
  const { meldung, setMeldung, dokumentNr, dokumentErsetzen, herkunft, unberuehrt, gesichert } = useZwischenstand(
    profil,
    profile,
    neueMeldung,
    setSpeicherFehler,
    speicherProblem,
  );
  const ki = useKiUebergabe(profil, () => zeigeAnsicht("ki", { ziel: ".ki .arbeitsbereich", fokus: ".ki .schritt-inhalt h2" }));

  useEffect(() => {
    einstellungenLesen()
      .then(setEinstellungenRoh)
      .catch((e) => speicherProblem("Die gespeicherten Einstellungen konnten nicht gelesen werden; es gelten die Vorgaben", e));
    alleSchluesselLesen()
      .then(setSchluesselRoh)
      .catch((e) => speicherProblem("Die gespeicherten API-Schlüssel konnten nicht gelesen werden", e));
    ablageLesen()
      .then(setAblageId)
      .catch(() => undefined);
  }, [speicherProblem]);

  /** Ablage der API-Schlüssel wechseln; die Schlüssel ziehen mit um und werden neu gelesen. */
  const setAblage = async (id: AblageId) => {
    await ablageWechseln(id);
    setAblageId(id);
    setSchluesselRoh(await alleSchluesselLesen());
  };

  const setEinstellungen = (e: Einstellungen) => {
    setEinstellungenRoh(e);
    einstellungenSchreiben(e).catch((x) => speicherProblem("Die Einstellungen gelten nur bis zum Neuladen; sie konnten nicht im Gerät gespeichert werden", x));
  };

  const setSchluessel = (id: AnbieterId, wert: string) => {
    setSchluesselRoh((alt) => ({ ...alt, [id]: wert }));
    schluesselSchreiben(wert, id).catch((x) => speicherProblem("Der API-Schlüssel gilt nur bis zum Neuladen; er konnte nicht im Gerät gespeichert werden", x));
  };

  /** Meldung in der Maske durch eine andere ersetzen; die Management Summary der alten Meldung wird geleert. */
  const meldungErsetzen = (m: Meldung, woher: Herkunft = "datei") => {
    if (woher === "datei") automatischeKennungenVergessen();
    dokumentErsetzen(m, woher);
    if (profil) void kurzfassungLeeren(profil.manifest.id);
  };

  const kiUebernehmen = async (m: Meldung) => {
    if (!(await bestaetigen("Den KI-Entwurf in die Erfassung übernehmen? Die dort geöffnete Meldung wird ersetzt.", { ja: "Übernehmen" }))) return;
    meldungErsetzen(m);
    zeigeAnsicht("meldung", ZUR_MELDUNG);
  };

  const lagebildOeffnen = async (m: Meldung) => {
    if (!(await bestaetigen("Diese Meldung in die Erfassung übernehmen? Die dort geöffnete Meldung wird ersetzt.", { ja: "Übernehmen" }))) return;
    meldungErsetzen(m);
    zeigeAnsicht("meldung", ZUR_MELDUNG);
  };

  useEffect(() => {
    void (async () => {
      // Ein einzelnes defektes Profil oder ein nicht lesbarer Gerätespeicher darf die übrigen Profile nicht verdecken.
      const sicherLaden = async (dateien: Record<string, string>) => {
        try {
          return await ladeProfil(dateien, LADEN);
        } catch (e) {
          return {
            profil: null,
            befunde: [{ stufe: "fehler" as const, text: `Das Profil konnte nicht geladen werden: ${(e as Error)?.message || String(e)}` }],
          };
        }
      };
      const eintraege: ProfilEintrag[] = [];
      for (const e of eingebauteProfile()) {
        const erg = await sicherLaden(e.dateien);
        eintraege.push({ schluessel: e.ordner, quelle: "eingebaut", dateien: e.dateien, profil: erg.profil, befunde: erg.befunde });
      }
      let gespeichert: Awaited<ReturnType<typeof profileLaden>> = [];
      try {
        gespeichert = await profileLaden();
      } catch (e) {
        speicherProblem("Importierte Profile konnten nicht aus dem Gerätespeicher gelesen werden; verfügbar sind nur die mitgelieferten Profile", e);
      }
      for (const g of gespeichert) {
        const erg = await sicherLaden(g.dateien);
        eintraege.push({
          schluessel: g.schluessel,
          quelle: "importiert",
          dateien: g.dateien,
          importiertAm: g.importiertAm,
          profil: erg.profil,
          befunde: erg.befunde,
        });
      }
      setProfile(eintraege);
      const gemerkt = await aktivesProfilLesen().catch((e) => {
        speicherProblem("Das zuletzt gewählte Profil konnte nicht gelesen werden; aktiv ist das erste verfügbare", e);
        return undefined;
      });
      const start = eintraege.find((e) => e.schluessel === gemerkt && e.profil) || eintraege.find((e) => e.profil);
      if (start) setAktiv(start.schluessel);
    })();
  }, []);

  // Läuft in der KI-Erfassung ein Auftrag, bricht ein Profilwechsel ihn ab (die Erfassung entsteht je Profil neu).
  const kiLaeuft = useRef(false);
  /** Gemeldeter Lauf der KI-Erfassung: Stufe für den KI-Chip (online zeigt der zentrale Zähler, seit 0.6.12) */
  const [kopfLauf, setKopfLauf] = useState<KopfLauf | null>(null);
  // Laufende Management Summary (seit 0.6.6): getrennt von der KI-Erfassung, damit das Ende der einen die andere nicht verdeckt
  const [msLauf, setMsLauf] = useState<KopfLauf | null>(null);
  const msLaeuft = useRef(false);
  const msMelden = useCallback((l: KopfLauf | null) => {
    msLaeuft.current = !!l;
    setMsLauf(l);
  }, []);
  const chipLauf = kopfLauf ?? msLauf;
  // Schließen oder Neuladen der Seite während eines KI-Laufs: Rückfrage des Browsers (seit 0.6.5, TP-2026-W44-20)
  useEffect(() => {
    const warnen = (e: BeforeUnloadEvent) => {
      if (!kiLaeuft.current && !msLaeuft.current) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warnen);
    return () => window.removeEventListener("beforeunload", warnen);
  }, []);

  // Seit UX-2026-W45-29 bleibt die Profilansicht nach dem Wechsel stehen; sie bietet „Zur Erfassung“ an. Ergebnis:
  // false, wenn der Wechsel abgelehnt wurde
  const aktivieren = async (schluessel: string): Promise<boolean> => {
    if (
      schluessel !== aktiv &&
      (kiLaeuft.current || msLaeuft.current) &&
      !(await bestaetigen(
        kiLaeuft.current
          ? "Ein KI-Lauf ist aktiv und wird beim Profilwechsel abgebrochen (im Laufprotokoll als abgebrochen vermerkt). Trotzdem wechseln?"
          : `${msLauf?.titel || "Management Summary"} wird gerade erstellt und beim Profilwechsel abgebrochen. Trotzdem wechseln?`,
        { ja: "Trotzdem wechseln" },
      ))
    )
      return false;
    setAktiv(schluessel);
    // Eine noch nicht verarbeitete Übergabe gehört zum bisherigen Profil; das Lagebild beginnt wieder mit der Übersicht
    if (schluessel !== aktiv) {
      ki.verwerfen();
      setLagebildReiter("uebersicht");
    }
    await aktivesProfilSetzen(schluessel).catch((e) => speicherProblem("Das gewählte Profil konnte nicht als Startprofil gespeichert werden", e));
    return true;
  };

  const importieren = async (dateien: Record<string, string>, ersetzen = false) => {
    const erg = await ladeProfil(dateien, LADEN);
    if (!erg.profil) return { ok: false, befunde: erg.befunde };
    const schluessel = `${erg.profil.manifest.id}@${erg.profil.manifest.version}`;
    // Gleiche ID und Version mit anderem Inhalt: Konflikt melden, beim Ersetzen den alten Stand archivieren
    const vorhanden = profile.find((p) => p.schluessel === schluessel || (p.profil && `${p.profil.manifest.id}@${p.profil.manifest.version}` === schluessel));
    if (vorhanden?.profil && vorhanden.profil.hash !== erg.profil.hash) {
      if (!ersetzen || vorhanden.quelle === "eingebaut")
        return {
          ok: false,
          konflikt: vorhanden.quelle !== "eingebaut",
          befunde: [
            {
              stufe: "fehler" as const,
              text: `Profil ${erg.profil.manifest.id} in Version ${erg.profil.manifest.version} ist bereits mit anderem Inhalt vorhanden. Für geänderte Inhalte bitte die Versionsnummer im Manifest erhöhen.`,
            },
          ],
        };
      await profilArchivieren(vorhanden.schluessel, vorhanden.profil.hash, vorhanden.dateien);
    }
    const importiertAm = new Date().toISOString();
    await profilSpeichern({ schluessel, quelle: "importiert", dateien: erg.profil.dateien, importiertAm });
    setProfile((alt) => [
      ...alt.filter((p) => p.schluessel !== schluessel),
      { schluessel, quelle: "importiert", dateien: erg.profil!.dateien, importiertAm, profil: erg.profil, befunde: erg.befunde },
    ]);
    return { ok: true, befunde: erg.befunde, schluessel, name: erg.profil.manifest.name, version: erg.profil.manifest.version };
  };

  const loeschen = async (schluessel: string) => {
    await profilLoeschen(schluessel);
    setProfile((alt) => alt.filter((p) => p.schluessel !== schluessel));
    if (aktiv === schluessel) setAktiv(profile.find((p) => p.profil && p.schluessel !== schluessel)?.schluessel);
  };

  const zuEinstellungen = useCallback(
    (bereich?: EinstellungsBereich) => {
      setEinstellungsBereich(bereich ?? "anbieter");
      zeigeAnsicht("einstellungen", { ziel: ".einstellungen .arbeitsbereich", fokus: ".einstellungen .bereich-inhalt h2" });
    },
    [zeigeAnsicht],
  );
  const kiZugang = useMemo<KiZugangWert>(
    () => ({ profil, einstellungen, schluessel, zuEinstellungen, laufMelden: msMelden }),
    [profil, einstellungen, schluessel, zuEinstellungen, msMelden],
  );

  return (
    <KiZugangContext.Provider value={kiZugang}>
      <div className="app">
        {/* Kopfbereich (seit 0.7.16, Grunddesign 1.6, LD-R01): Kopfleiste mit Identitätsband und Hinweisband laufen gemeinsam mit */}
        <div className="kopfbereich">
          <header className="kopf">
            <div className="marke">
              <span className="marke-name">KI-LEAD</span>
              <span className="marke-zusatz">Lagemeldungen mit KI-Unterstützung</span>
            </div>
            <nav className="hauptnav" aria-label="Bereiche">
              <button
                type="button"
                className={ansicht === "meldung" ? "nav aktiv" : "nav"}
                aria-current={ansicht === "meldung" ? "page" : undefined}
                onClick={() => zeigeAnsicht("meldung")}
              >
                Erfassung
              </button>
              <button
                type="button"
                className={ansicht === "ki" ? "nav aktiv" : "nav"}
                aria-current={ansicht === "ki" ? "page" : undefined}
                onClick={() => zeigeAnsicht("ki")}
              >
                KI-Erfassung
              </button>
              <button
                type="button"
                className={ansicht === "lagebild" ? "nav aktiv" : "nav"}
                aria-current={ansicht === "lagebild" ? "page" : undefined}
                onClick={() => zeigeAnsicht("lagebild")}
              >
                Auswertung
              </button>
              <button
                type="button"
                className={ansicht === "profile" ? "nav aktiv" : "nav"}
                aria-current={ansicht === "profile" ? "page" : undefined}
                onClick={() => zeigeAnsicht("profile")}
              >
                Profile
              </button>
              <button
                type="button"
                className={ansicht === "einstellungen" ? "nav aktiv" : "nav"}
                aria-current={ansicht === "einstellungen" ? "page" : undefined}
                onClick={() => zeigeAnsicht("einstellungen")}
              >
                Einstellungen
              </button>
            </nav>
            {profil && (
              <div className="kopf-rechts" data-profil={profil.manifest.name}>
                <KiSymbol lauf={chipLauf} />
              </div>
            )}
          </header>

          <p className="hinweisband" role="note">
            <strong>{HINWEIS_KENNUNG}</strong>
            <span aria-hidden="true">{HINWEIS_TRENNER}</span>
            <span className="sr-only">. </span>
            {HINWEIS_TEXT}
          </p>
        </div>
        <PwaHinweis />

        {speicherFehler && (
          <div className="kasten kasten-fehler speicherfehler" role="alert">
            <p>{speicherFehler}</p>
          </div>
        )}

        <main className="inhalt">
          {ansicht === "profile" && (
            <ProfileAnsicht
              profile={profile}
              aktiv={aktiv}
              aktivieren={aktivieren}
              importieren={importieren}
              loeschen={loeschen}
              zurErfassung={() => zeigeAnsicht("meldung", { fokus: ".meldung h1" })}
            />
          )}
          {ansicht === "meldung" && profil && meldung && (
            <Fehlergrenze
              schluessel={profil.hash}
              sichern={() => dateiAnbieten(JSON.stringify(meldung, null, 2) + "\n", sicherungsName(profil.manifest.variablen?.zeitzone), "application/json")}
              zuruecksetzen={() => meldungErsetzen(neueMeldung(profil), "neu")}
              zuruecksetzenText="Neue Meldung beginnen"
            >
              <MeldungAnsicht
                key={profil.hash}
                profil={profil}
                meldung={meldung}
                setMeldung={setMeldung}
                neu={() => meldungErsetzen(neueMeldung(profil), "neu")}
                ersetzen={meldungErsetzen}
                herkunft={herkunft}
                unberuehrt={unberuehrt}
                zwischenstand={gesichert}
                dokument={dokumentNr}
              />
            </Fehlergrenze>
          )}
          {profil && (
            <div hidden={ansicht !== "ki"} ref={kiRahmen}>
              <KiErfassung
                key={profil.hash}
                uebernehmen={kiUebernehmen}
                uebergabe={ki.uebergabe}
                uebergabeQuittieren={ki.quittieren}
                laufMelden={(l) => {
                  kiLaeuft.current = l;
                }}
                laufStand={setKopfLauf}
              />
            </div>
          )}
          {ansicht === "lagebild" && profil && (
            <Fehlergrenze schluessel={profil.hash}>
              <LagebildAnsicht
                key={profil.hash}
                profil={profil}
                uebergeben={ki.uebergeben}
                oeffnen={lagebildOeffnen}
                reiter={lagebildReiter}
                setReiter={setLagebildReiter}
              />
            </Fehlergrenze>
          )}
          {ansicht === "einstellungen" && (
            <Fehlergrenze schluessel={profil?.hash || "einstellungen"}>
              <EinstellungenAnsicht
                profil={profil}
                einstellungen={einstellungen}
                setEinstellungen={setEinstellungen}
                schluessel={schluessel}
                setSchluessel={setSchluessel}
                ablage={ablageId}
                setAblage={setAblage}
                farben={farben}
                bereich={einstellungsBereich}
                setBereich={setEinstellungsBereich}
              />
            </Fehlergrenze>
          )}
          {(ansicht === "meldung" || ansicht === "ki" || ansicht === "lagebild") && !profil && profile.length > 0 && (
            <p className="leer">Kein verwendbares Profil. Bitte unter „Profile“ ein Profilpaket importieren.</p>
          )}
        </main>
        <footer className="fuss">
          {APP_KENNUNG}. Daten bleiben auf diesem Gerät; nur die KI-Funktionen senden Inhalte an den gewählten Anbieter (Anthropic, OpenAI oder Mistral; über
          Ollama bleiben sie auf dem Gerät). Code unter EUPL-1.2, mitgelieferte Beispielprofile unter CC BY 4.0 ({HERAUSGEBER}), andere Profile unter der Lizenz
          ihres Herausgebers. <ExternerLink href={VERWEISE.inhaltslizenz}>Lizenzen</ExternerLink> ·{" "}
          <ExternerLink href={VERWEISE.impressum}>Impressum</ExternerLink> · <ExternerLink href={VERWEISE.datenschutz}>Datenschutz</ExternerLink>
        </footer>
      </div>
    </KiZugangContext.Provider>
  );
}
