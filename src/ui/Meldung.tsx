// Meldungsmaske: Schritte aus der Darstellungsdatei, Formular aus dem Schema. Seit 0.5.17 hängt die App für jedes Profil
// einen eigenen Schritt „Management Summary“ an (Titel aus kurzfassung.titel); bis 0.5.16 stand sie im Schritt
// „Prüfen und Exportieren“.

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { mitAngabe } from "../kern/angabe";
import { leererWert, unterSchema } from "../kern/schema";
import { holeWert, teilePfad, mitWert, mitFeld, setzeWert, type Segment } from "../kern/pfad";
import { migriere } from "../kern/migration";
import { pruefeGegenSchema } from "../kern/validierung";
import { pflichtHinweise } from "../kern/kennsaetze";
import { quellenHinweise } from "../kern/quellen";
import { istLeererWert, nurWennAnzeige } from "../kern/ui";
import { loseFelder, ordneBloecke } from "../kern/bloecke";
import {
  FEHLANZEIGE,
  bloeckeOhneEingangsfrage,
  fehlanzeigeBearbeitet,
  fehlanzeigeNachziehen,
  istFehlanzeige,
  mitEingangsfrage,
  neueFehlanzeige,
  schrittEntbehrlich,
} from "../kern/fehlanzeige";
import { UEBERGREIFEND } from "../kern/v2darstellung";
import { beispielMeldung } from "../lagebild/lagebild";
import { istAnders, istFreigegeben, istGezeichnet, istInhalt, neueFassung, ohneFreigabe, type FassungsArt } from "../kern/neuefassung";
import { istV2 } from "../kern/referenzen";
import type { Meldung as MeldungTyp, Profil, Schritt, SchrittBlock } from "../kern/typen";
import { Einleitung } from "./Einleitung";
import { automatischeKennungenVergessen, istAutomatischVergeben, kennungFuerNeu, neuerSachverhalt } from "../kern/neuerSachverhalt";
import { Feld } from "./Feld";
import { Bloecke } from "./Block";
import { Eingangsfrage } from "./Eingangsfrage";
import { MeldungWurzelKontext } from "./meldungWurzel";
import { MeldungZoneKontext } from "./meldungZone";
import { Pruefen } from "./Pruefen";
import { KurzfassungKasten, type KiZugang } from "./Kurzfassung";
import { EingabehilfeKontext, type EingabehilfeKontextWert } from "./eingabehilfeKontext";
import { eingabehilfeVerlauf } from "./eingabehilfeVerlauf";
import { befundeJeFeld, befundeUnter, feldSchluessel, FeldBefundeKontext, sichtbareBefunde, type FeldBefundeWert } from "./feldBefunde";
import { scrollVerhalten } from "./bewegung";
import { bestaetigen, waehlen } from "./bestaetigung";
import { springeZu, useSprung, zumSeitenanfang } from "./sprung";
import { useAktivImBild } from "./leiste";
import type { Herkunft } from "./app/useZwischenstand";
import { ProfilZeile } from "./ProfilZeile";

/** Kennung des Schritts, den die App für die Management Summary anfügt */
export const KURZFASSUNG_SCHRITT = "management-summary";

/**
 * Schritte des Profils und dahinter der Schritt der Management Summary (seit 0.5.17). Mit `meldung` entfällt ein Schritt,
 * dessen Felder alle wegen „nur_wenn“ ausgeblendet sind (seit 0.9.13, KL-2026-W46-02), statt leer zu erscheinen.
 */
export function meldungsSchritte(ui: Profil["ui"], meldung?: unknown): (Schritt & { kurzfassung?: boolean })[] {
  const leer = (s: Schritt) =>
    meldung !== undefined && s.felder.length > 0 && s.felder.every((f) => nurWennAnzeige(ui, f, meldung, holeWert(meldung, teilePfad(f))) === "ausblenden");
  return [
    ...ui.schritte.filter((s) => !leer(s)),
    { id: KURZFASSUNG_SCHRITT, titel: ui.kurzfassung?.titel || "Management Summary", felder: [], kurzfassung: true },
  ];
}

interface Props {
  profil: Profil;
  meldung: MeldungTyp;
  setMeldung: (m: MeldungTyp) => void;
  neu: () => void;
  /**
   * Ersetzt die Meldung in der Maske durch eine geöffnete Datei (neue Dokumentnummer, Management Summary leeren).
   * Ohne diese Angabe gilt `setMeldung`.
   */
  ersetzen?: (m: MeldungTyp) => void;
  zwischenstand?: string;
  ki?: KiZugang;
  /** Dokumentnummer der App (neue Meldung, geöffnete Datei, Übernahme, Profilwechsel); verwirft den Verlauf der Eingabehilfen */
  dokument?: number;
  /** Woher die Meldung stammt (seit 0.9.20); aus einer Datei zeigt die Maske ihre Pflichtbefunde sofort (LD-E02) */
  herkunft?: Herkunft;
  /** Neu angelegt und unverändert: „Beispiel öffnen“ fragt dann nicht nach. Ohne Angabe wird gefragt. */
  unberuehrt?: boolean;
}

const FEHLANZEIGE_FRAGE = "Eine Fehlanzeige steht ohne Sachverhalte. Die erfassten Sachverhalte und die übergreifende Lage werden entfernt.";

/** Prüft Sachverhalte auf den Leerwert; die Kennung zählt nicht, weil die App sie schon beim Anlegen vergibt (seit 0.9.20) */
function leererSachverhalt(profil: Profil): (el: unknown) => boolean {
  const { sachverhalte, sv_kennung } = profil.ui.rollen;
  const ohneKennung = (el: unknown) => JSON.stringify(sv_kennung && el && typeof el === "object" ? mitWert(el, teilePfad(sv_kennung), "") : el);
  const leer = ohneKennung(leererWert(unterSchema(profil.schema, [...teilePfad(sachverhalte), 0]), profil.schema));
  return (el) => ohneKennung(el) === leer;
}

/** Ob die Meldung schon Inhalt trägt: ein Element der Sachverhaltsliste weicht vom Leerwert ab (geöffnet, übernommen) */
function hatInhalt(meldung: MeldungTyp, profil: Profil): boolean {
  const liste = holeWert(meldung, profil.ui.rollen.sachverhalte);
  if (!Array.isArray(liste)) return false;
  const istLeer = leererSachverhalt(profil);
  return liste.some((el) => !istLeer(el));
}

/**
 * Kennungen, die nicht die App in dieser Sitzung vergeben hat: von Hand gesetzt, geladen oder wiederhergestellt. Sie können
 * schon weitergegeben sein und entfallen deshalb auch bei sonst leerem Sachverhalt nur nach Rückfrage (Rückmeldung zu #220).
 */
function eigeneKennungen(meldung: MeldungTyp, profil: Profil): string[] {
  const { sachverhalte, sv_kennung } = profil.ui.rollen;
  const liste = holeWert(meldung, sachverhalte);
  if (!sv_kennung || !Array.isArray(liste)) return [];
  return liste.map((el) => String(holeWert(el, sv_kennung) ?? "").trim()).filter((k) => k && !istAutomatischVergeben(k));
}

/**
 * Wechselt das Gebiet der meldenden Stelle, passt die Herkunft in der Kennung noch leerer Sachverhalte nicht mehr; sie
 * erhalten eine neue (seit 0.9.20). Das gilt nur für Kennungen, die die App selbst vergeben hat; von Hand gesetzte und
 * geladene bleiben, ebenso jede Kennung eines Sachverhalts mit Inhalt: Sie können schon weitergegeben sein.
 */
function kennungenNachziehen(vorher: MeldungTyp, m: MeldungTyp, profil: Profil): MeldungTyp {
  const r = profil.ui.rollen;
  const liste = holeWert(m, r.sachverhalte);
  if (!r.land || !r.sv_kennung || !Array.isArray(liste) || holeWert(vorher, r.land) === holeWert(m, r.land)) return m;
  const istLeer = leererSachverhalt(profil);
  return liste.reduce(
    (n: MeldungTyp, el, i) =>
      istLeer(el) && istAutomatischVergeben(holeWert(el, r.sv_kennung!))
        ? mitWert(n, [...teilePfad(r.sachverhalte), i, ...teilePfad(r.sv_kennung!)], kennungFuerNeu(profil, n))
        : n,
    m,
  );
}

/** Zahl der Felder mit Befund in den Feldern eines Schritts */
function befundeImSchritt(befunde: Map<string, string[]>, felder: string[]): number {
  return felder.reduce((n, f) => n + befundeUnter(befunde, feldSchluessel(f)), 0);
}

export function MeldungAnsicht({ profil, meldung, setMeldung, neu, ersetzen, zwischenstand, ki, dokument = 0, herkunft = "neu", unberuehrt = false }: Props) {
  const ui = profil.ui;
  const schritte = useMemo(() => meldungsSchritte(ui, meldung), [ui, meldung]);
  const [schritt, setSchritt] = useState(0);
  const [meldungen, setMeldungen] = useState<{ art: "ok" | "hinweis" | "fehler"; zeilen: string[] } | null>(null);
  const dateiRef = useRef<HTMLInputElement>(null);
  // Sprungziele (seit 0.6.7): Anfang des Arbeitsbereichs mit Schrittleiste und Überschrift, Statuskasten nach dem Öffnen
  const arbeitsbereichRef = useRef<HTMLDivElement>(null);
  const titelRef = useRef<HTMLHeadingElement>(null);
  useAktivImBild(arbeitsbereichRef, schritt);
  const statusRef = useRef<HTMLDivElement>(null);
  const sprung = useSprung();
  /** „Weiter“ und „Zurück“: der Knopf steht im neuen Schritt am Ende, daher Fokus auf die neue Überschrift */
  const schrittBlaettern = (i: number) => {
    setSchritt(i);
    sprung(() => springeZu(arbeitsbereichRef.current, titelRef.current, { fokus: true }));
  };
  /** Statuskasten nach „Meldung öffnen“: er steht unter der Werkzeugleiste, meist schon im Bild */
  const statusZeigen = () => springeZu(statusRef.current, null, { nurWennNoetig: true });
  /** Schrittleiste: der Knopf bleibt stehen und behält den Fokus; scrollen nur, wenn der Anfang nicht zu sehen ist */
  const schrittWaehlen = (i: number) => {
    setSchritt(i);
    sprung(() => springeZu(arbeitsbereichRef.current, null, { nurWennNoetig: true }));
  };
  // meldungsSchritte liefert immer mindestens einen Schritt
  const aktuell = schritte[Math.min(schritt, schritte.length - 1)]!;

  // Änderungen immer auf dem neuesten Stand, auch wenn zwei Änderungen vor dem nächsten Zeichnen folgen
  const stand = useRef(meldung);
  useLayoutEffect(() => {
    stand.current = meldung;
  });
  const uebernehmen = (m: MeldungTyp) => {
    stand.current = m;
    setMeldung(m);
  };
  /** Änderungen, die auf die Antwort zur neuen Fassung warten; null, solange keine Rückfrage offen ist */
  const wartend = useRef<[Segment[], unknown][] | null>(null);
  /** Zählt abgebrochene Änderungen; die Felder zeigen danach wieder den Stand der Meldung */
  const [verworfen, setVerworfen] = useState(0);
  /**
   * Änderung aus einem Feld. Eine freigegebene Fassung bleibt unverändert (seit 0.9.18, EG-2026-W52-11): Die erste
   * Änderung fragt nach und legt eine neue Fassung an. Ist die Freigabe nur eingetragen und noch nicht ausgegeben,
   * entfernt eine inhaltliche Änderung sie; die Kennung bleibt.
   */
  const setze = (segs: Segment[], wert: unknown) => {
    if (wartend.current) {
      wartend.current.push([segs, wert]);
      return;
    }
    const alt = stand.current;
    const anders = istAnders(holeWert(alt, segs), wert);
    if (istFreigegeben(alt, profil)) {
      if (!anders) return;
      wartend.current = [[segs, wert]];
      void neueFassungFragen();
      return;
    }
    const entfernen = anders && istInhalt(segs, profil) && istGezeichnet(alt, profil);
    const neu = mitAngabe(entfernen ? ohneFreigabe(alt, profil) : alt, segs, wert, profil.schema);
    uebernehmen(fehlanzeigeNachziehen(alt, kennungenNachziehen(alt, neu, profil), profil));
    if (entfernen)
      setMeldungen({ art: "hinweis", zeilen: ["Der Inhalt wurde geändert. Die eingetragene Freigabe ist entfernt und muss neu gezeichnet werden."] });
  };
  const neueFassungFragen = async () => {
    const feld = document.activeElement;
    const eingabe = feld instanceof HTMLTextAreaElement || (feld instanceof HTMLInputElement && feld.selectionStart !== null) ? feld : null;
    const cursor = eingabe?.selectionStart ?? null;
    const v2 = istV2(stand.current);
    let art: FassungsArt | null;
    if (v2)
      art = await waehlen<FassungsArt>(
        "Diese Meldung ist freigegeben. Änderungen ergeben eine neue Fassung ohne Freigabe.\n\nBerichtigen: gleicher Stand, ein Fehler wird korrigiert.\nFortschreiben: neuer Stand, Meldezeitpunkt jetzt.",
        [
          { wert: "berichtigung_von", text: "Berichtigen" },
          { wert: "fortschreibung_von", text: "Fortschreiben" },
        ],
      );
    else
      art = (await bestaetigen("Diese Meldung ist freigegeben. Eine Änderung hebt die Freigabe auf.", { ja: "Freigabe aufheben" })) ? "berichtigung_von" : null;
    const aenderungen = wartend.current ?? [];
    wartend.current = null;
    if (!art) {
      eingabehilfeVerlauf.verwerfen("");
      // Eingabefelder mit eigenem Zwischenstand neu aufbauen und den Fokus dorthin zurückgeben
      if (feld instanceof HTMLElement && feld.matches("input, textarea, select") && aenderungen[0]) {
        setVerworfen((n) => n + 1);
        sprungZiel.current = feldSchluessel(aenderungen[0][0]);
        setOffenesZiel(sprungZiel.current);
        setSprungNr((n) => n + 1);
      }
      return;
    }
    uebernehmen(aenderungen.reduce((m, [segs, wert]) => mitAngabe(m, segs, wert, profil.schema), neueFassung(stand.current, profil, art)));
    const unveraendert = "Status Entwurf. Die freigegebene Fassung bleibt in ihrer Datei unverändert.";
    setMeldungen({
      art: "ok",
      zeilen: !v2
        ? ["Freigabe aufgehoben, Status Entwurf."]
        : art === "berichtigung_von"
          ? [`Neue Fassung angelegt (Berichtigung), ${unveraendert}`]
          : [
              `Neue Fassung angelegt (Fortschreibung), ${unveraendert}`,
              "Der Meldezeitpunkt steht auf jetzt. Bitte Meldezeitraum und Änderung zur Vormeldung prüfen.",
            ],
    });
    if (eingabe && cursor !== null)
      requestAnimationFrame(() => {
        if (eingabe.isConnected && document.activeElement === eingabe) eingabe.setSelectionRange(cursor, cursor);
      });
  };
  /** Nach einer finalen Ausgabe mit gezeichneter Freigabe ist die Fassung in der Maske die freigegebene */
  const ausgegeben = (m: MeldungTyp) => {
    if (istFreigegeben(m, profil)) uebernehmen(m);
  };
  const dok = `${profil.hash}:${dokument}`;
  useLayoutEffect(() => eingabehilfeVerlauf.dokument(dok), [dok]);
  const eingabehilfe = useMemo<EingabehilfeKontextWert>(
    () => ({ dok, aktuell: () => stand.current, setze }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dok],
  );

  const oeffnen = async (datei: { name: string; text: () => Promise<string> }, vorspann: string[] = []) => {
    let roh: unknown;
    try {
      roh = JSON.parse(await datei.text());
    } catch {
      setMeldungen({ art: "fehler", zeilen: [`${datei.name} ist keine gültige JSON-Datei.`] });
      sprung(statusZeigen);
      return;
    }
    if (!roh || typeof roh !== "object" || Array.isArray(roh)) {
      setMeldungen({ art: "fehler", zeilen: [`${datei.name} enthält keine Meldung (erwartet ein JSON-Objekt).`] });
      sprung(statusZeigen);
      return;
    }
    const mig = migriere(roh, profil);
    const d = mig.daten;
    if (!holeWert(d, ui.rollen.status_feld)) setzeWert(d, ui.rollen.status_feld, ui.rollen.status_entwurf);
    const schema = pruefeGegenSchema(profil.schema, d, ui);
    // Falsche Datentypen (Objekt statt Text, Text statt Liste …) erst nach Rückfrage in die Maske übernehmen. Ein leerer Wert
    // (null) ist kein falscher Datentyp: In LEAD-Meldung-v2 heißt null „unbekannt“, die Maske zeigt das Feld leer; der
    // Befund bleibt im Prüfschritt (seit 0.9.0, sonst fragte schon ein frisch gespeicherter v2-Entwurf nach)
    const typfehler = schema.filter((b) => b.keyword === "type" && !b.leer);
    if (typfehler.length) {
      const beispiele = typfehler
        .slice(0, 5)
        .map((b) => `• ${b.text}`)
        .join("\n");
      if (
        !(await bestaetigen(
          `${datei.name} enthält ${typfehler.length} Feld(er) mit falschem Datentyp:\n${beispiele}${typfehler.length > 5 ? "\n…" : ""}\n\nTrotzdem in die Maske übernehmen? Betroffene Felder werden leer angezeigt; die Meldung muss korrigiert werden.`,
          { ja: "Trotzdem übernehmen" },
        ))
      )
        return;
    }
    const quellen = quellenHinweise(d, ui).filter((b) => b.stufe === "warnung");
    stand.current = d;
    if (!ersetzen) automatischeKennungenVergessen();
    setAlleZeigen(true);
    if (ersetzen) ersetzen(d);
    else setMeldung(d);
    setSchritt(0);
    sprung(statusZeigen);
    const zeilen = [...vorspann, `${datei.name} geladen (Schema: ${mig.herkunft}, Status: ${holeWert(d, ui.rollen.status_feld)}).`, ...mig.hinweise];
    const pruefschritt = ui.schritte.find((s) => s.pruefung) ?? ui.schritte[ui.schritte.length - 1];
    if (schema.length) zeilen.push(`Schemaprüfung: ${schema.length} Abweichung(en) – Einzelheiten im Schritt „${pruefschritt?.titel ?? ""}“.`);
    else zeilen.push("Schemaprüfung ohne Befund.");
    if (quellen.length) zeilen.push(`Quellen: ${quellen.length} Hinweis(e).`);
    setMeldungen({ art: !mig.bekannt || schema.length ? "hinweis" : "ok", zeilen });
  };

  // Schema- und Pflichtbefunde einmal je Stand der Meldung, für die Felder und den Prüfschritt (seit 0.6.5, TP-2026-W44-15);
  // geprüft wird wie im Prüfschritt als finale Meldung
  const r = ui.rollen;
  const schemaBefunde = useMemo(
    () => pruefeGegenSchema(profil.schema, mitFeld(meldung, r.status_feld, r.status_final), ui),
    [profil.schema, meldung, r.status_feld, r.status_final, ui],
  );
  const pflicht = useMemo(() => pflichtHinweise(meldung, ui), [meldung, ui]);
  /** Ziel eines Sprungs aus dem Prüfschritt, bis ein eingeklapptes Listenelement darum geöffnet ist (UX-2026-W44-08) */
  const [offenesZiel, setOffenesZiel] = useState<string | null>(null);
  useEffect(() => {
    if (offenesZiel !== null) setOffenesZiel(null);
  }, [offenesZiel]);
  const alleBefunde = useMemo(() => befundeJeFeld(schemaBefunde, pflicht, ui), [schemaBefunde, pflicht, ui]);
  // Fehlende Pflichtangaben erst, wenn eine vorhandene Angabe entfernt wurde, nach dem Prüfschritt oder bei geladener Meldung
  // (UX-2026-W44-05; seit 0.9.24 nicht mehr nach bloßem Hineinklicken oder wenn ein anfangs leeres Feld wieder geleert wird)
  const [beruehrt, setBeruehrt] = useState<ReadonlySet<string>>(() => new Set());
  /** Bearbeitete Felder: Waren sie vor der ersten Eingabe leer? */
  const anfangsLeer = useRef(new Map<string, boolean>());
  const [alleZeigen, setAlleZeigen] = useState(() => herkunft === "datei" || hatInhalt(meldung, profil));
  useLayoutEffect(() => {
    setBeruehrt(new Set());
    anfangsLeer.current.clear();
    setAlleZeigen(herkunft === "datei" || hatInhalt(stand.current, profil));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dok]);
  if (aktuell.pruefung && !alleZeigen) setAlleZeigen(true);
  const feldVon = (e: { target: EventTarget }) => (e.target as HTMLElement).closest<HTMLElement>("[data-feld]")?.dataset.feld;
  /** Vor der ersten Eingabe in ein Feld (Capture: noch mit dem alten Stand) */
  const feldGeaendert = (e: FormEvent<HTMLElement>) => {
    const k = feldVon(e);
    if (k && !anfangsLeer.current.has(k)) anfangsLeer.current.set(k, istLeererWert(holeWert(stand.current, teilePfad(`/${k}`))));
  };
  const feldVerlassen = (e: FocusEvent<HTMLElement>) => {
    const k = feldVon(e);
    if (k && anfangsLeer.current.get(k) === false && !beruehrt.has(k)) setBeruehrt((alt) => new Set(alt).add(k));
  };
  const feldBefunde = useMemo<FeldBefundeWert>(
    () => ({ befunde: alleZeigen ? alleBefunde : sichtbareBefunde(alleBefunde, (k) => beruehrt.has(k)), ziel: offenesZiel }),
    [alleBefunde, alleZeigen, beruehrt, offenesZiel],
  );

  /** Vom Befund im Prüfschritt zum Feld: Schritt wechseln, dann das Feld (oder das nächste umfassende) fokussieren */
  const sprungZiel = useRef<string | null>(null);
  const [sprungNr, setSprungNr] = useState(0);
  const zumFeld = (pfad: string) => {
    const segs = teilePfad(pfad);
    const i = schritte.findIndex((st) => st.felder.some((f) => teilePfad(f)[0] === segs[0]));
    if (i < 0) return;
    sprungZiel.current = feldSchluessel(segs);
    setOffenesZiel(sprungZiel.current);
    setSchritt(i);
    setSprungNr((n) => n + 1);
  };
  useLayoutEffect(() => {
    const ziel = sprungZiel.current;
    if (ziel === null) return;
    sprungZiel.current = null;
    let teile = ziel.split("/");
    while (teile.length) {
      const k = teile.join("/");
      const rahmen = [...document.querySelectorAll<HTMLElement>("[data-feld]")].find((el) => el.dataset.feld === k);
      const eingabe = rahmen?.querySelector<HTMLElement>("input:not([type=hidden]), select, textarea, button");
      if (eingabe) {
        eingabe.focus();
        eingabe.scrollIntoView?.({ block: "center", behavior: scrollVerhalten() });
        return;
      }
      teile = teile.slice(0, -1);
    }
    document.getElementById("schritt-titel")?.focus();
  }, [sprungNr]);

  // Beispielmeldung des Profils zum Ausprobieren (seit 0.9.20); eine begonnene Meldung wird erst nach Rückfrage ersetzt
  const beispiel = useMemo(() => beispielMeldung(profil), [profil]);
  const beispielOeffnen = async () => {
    if (!beispiel) return;
    if (
      !unberuehrt &&
      !(await bestaetigen("Beispielmeldung öffnen? Der aktuelle Stand wird verworfen, sofern er nicht gespeichert ist.", { ja: "Beispiel öffnen" }))
    )
      return;
    await oeffnen({ name: beispiel.datei.name, text: async () => beispiel.datei.text }, [
      `Beispiel: ${beispiel.titel}.${beispiel.hinweis ? ` ${beispiel.hinweis}` : ""}`,
    ]);
  };

  const anzahlSv = (holeWert(meldung, ui.rollen.sachverhalte) || []).length;
  // Hinzufügen oder Entfernen von Sachverhalten verschiebt die Pfade: Verlauf der Eingabehilfen dieser Liste verwerfen
  const vorherSv = useRef(anzahlSv);
  useLayoutEffect(() => {
    if (vorherSv.current !== anzahlSv) eingabehilfeVerlauf.verwerfen(`${teilePfad(ui.rollen.sachverhalte).join(".")}.`);
    vorherSv.current = anzahlSv;
  }, [anzahlSv, ui.rollen.sachverhalte]);

  // Stellt der Schritt die Eingangsfrage, entscheidet sie über Fehlanzeige und Sachverhalte, auch wenn ein Profil sie in
  // einen Block gelegt hat
  const frage = mitEingangsfrage(profil, aktuell);
  const schrittBloecke = frage ? bloeckeOhneEingangsfrage(profil, aktuell.bloecke) : aktuell.bloecke;
  // Blöcke stehen vor oder nach den Feldern ohne Block, je nach Reihenfolge in „felder“ des Schritts
  const { vor, nach } = ordneBloecke({ ...aktuell, bloecke: schrittBloecke }, schrittBloecke ?? []);
  const bloeckeZeigen = (liste: SchrittBlock[], lage: "vor" | "nach") => (
    <Bloecke
      key={`${aktuell.id}:${lage}:${verworfen}`}
      profil={profil}
      bloecke={liste}
      meldung={meldung}
      setze={setze}
      ueberschrift={schrittBloecke?.some((b) => b.art === "uebersicht")}
    />
  );

  // Eingangsfrage und die davon abhängigen Felder: ohne Fehlanzeige die Sachverhalte, mit ihr nur sie. Enthält eine geladene
  // Datei beides, bleibt beides sichtbar; der Prüfschritt nennt den Widerspruch.
  const fehlanzeige = istFehlanzeige(meldung);
  const zeigeFeld = (feld: string) => !frage || (feld === FEHLANZEIGE ? fehlanzeige : feld === ui.rollen.sachverhalte ? !fehlanzeige || anzahlSv > 0 : true);
  const zurFehlanzeige = async () => {
    const m = stand.current;
    const lage = !istLeererWert(holeWert(m, UEBERGREIFEND));
    const inhalt = hatInhalt(m, profil) || lage;
    const kennungen = eigeneKennungen(m, profil);
    const text = inhalt ? FEHLANZEIGE_FRAGE : `Eine Fehlanzeige steht ohne Sachverhalte. Damit entfällt auch die Kennung ${kennungen.join(", ")}.`;
    if ((inhalt || kennungen.length) && !(await bestaetigen(text, { ja: inhalt ? "Sachverhalte entfernen" : "Kennung entfernen" }))) return;
    setze(teilePfad(ui.rollen.sachverhalte), []);
    if (holeWert(m, UEBERGREIFEND) !== undefined) setze([UEBERGREIFEND], undefined);
    setze([FEHLANZEIGE], neueFehlanzeige(profil, m));
  };
  const zuSachverhalten = async () => {
    const m = stand.current;
    if (
      fehlanzeigeBearbeitet(profil, m) &&
      !(await bestaetigen("Die Angaben zur Fehlanzeige entfernen und Sachverhalte erfassen?", { ja: "Fehlanzeige entfernen" }))
    )
      return;
    setze([FEHLANZEIGE], undefined);
    if (!anzahlSv)
      setze(teilePfad(ui.rollen.sachverhalte), [neuerSachverhalt(profil, unterSchema(profil.schema, [...teilePfad(ui.rollen.sachverhalte), 0]), m)]);
  };

  /** Nächster Schritt in Leserichtung; einen Schritt, den diese Meldung nicht braucht, überspringen „Weiter“ und „Zurück“ */
  const nachbar = (richtung: 1 | -1): number | undefined => {
    for (let i = schritt + richtung; i >= 0 && i < schritte.length; i += richtung) if (!schrittEntbehrlich(profil, schritte[i]!, meldung)) return i;
    return undefined;
  };
  const [davor, danach] = [nachbar(-1), nachbar(1)];

  return (
    <FeldBefundeKontext.Provider value={feldBefunde}>
      <EingabehilfeKontext.Provider value={eingabehilfe}>
        <div className="meldung">
          <div className="werkzeugleiste">
            <div className="werkzeugleiste-text">
              <h1 tabIndex={-1}>Erfassung</h1>
              <p>Erfassung einer Meldung nach LEAD-Systematik</p>
              {ui.untertitel && <p>{ui.untertitel}</p>}
            </div>
            <div className="werkzeugleiste-knoepfe">
              <button type="button" className="knopf" onClick={() => dateiRef.current?.click()}>
                Meldung öffnen
              </button>
              {beispiel && (
                <button type="button" className="knopf leise" title={beispiel.titel} onClick={() => void beispielOeffnen()}>
                  Beispiel öffnen
                </button>
              )}
              <button
                type="button"
                className="knopf leise"
                onClick={async () => {
                  if (
                    await bestaetigen("Neue, leere Meldung beginnen? Der aktuelle Stand wird verworfen, sofern er nicht gespeichert ist.", {
                      ja: "Neu beginnen",
                    })
                  ) {
                    neu();
                    setSchritt(0);
                    setMeldungen(null);
                    sprung(() => zumSeitenanfang());
                  }
                }}
              >
                Neue Meldung
              </button>
              <input
                ref={dateiRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void oeffnen(f);
                  e.target.value = "";
                }}
              />
            </div>
          </div>
          <ProfilZeile profil={profil} />
          {zwischenstand && <p className="zwischenstand">Zwischenstand automatisch gesichert: {zwischenstand}</p>}
          {meldungen && (
            <div ref={statusRef} className={`kasten kasten-${meldungen.art}`} role={meldungen.art === "fehler" ? "alert" : "status"}>
              <ul>
                {meldungen.zeilen.map((z, i) => (
                  <li key={i}>{z}</li>
                ))}
              </ul>
              <button type="button" className="knopf leise klein" onClick={() => setMeldungen(null)}>
                Ausblenden
              </button>
            </div>
          )}

          <div className="arbeitsbereich" ref={arbeitsbereichRef}>
            <nav className="schritte schrittfolge" aria-label="Schritte">
              <ol>
                {schritte.map((s, i) => {
                  // Zustand aus den Befunden statt aus der Position (seit 0.6.20, UX-2026-W44-06; bis 0.6.19 „erledigt“ vor dem aktiven)
                  const nBefunde = befundeImSchritt(feldBefunde.befunde, s.felder);
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        className={[i === schritt ? "schritt aktiv" : "schritt", nBefunde ? "mit-befund" : ""].filter(Boolean).join(" ")}
                        aria-current={i === schritt ? "step" : undefined}
                        onClick={() => schrittWaehlen(i)}
                      >
                        <span className="schritt-nr">
                          {i + 1}
                          {nBefunde > 0 && <span className="schritt-befund" aria-hidden="true" />}
                        </span>
                        <span className="schritt-titel">{s.titel}</span>
                        {s.felder.includes(ui.rollen.sachverhalte) && <span className="schritt-zahl">{anzahlSv}</span>}
                        {nBefunde > 0 && (
                          <span className="sr-only schritt-befund-text">
                            , {nBefunde} {nBefunde === 1 ? "Feld" : "Felder"} mit Befund
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <section className="schritt-inhalt" aria-labelledby="schritt-titel" onChangeCapture={feldGeaendert} onBlur={feldVerlassen}>
              {/* Nur auf schmalen Bildschirmen sichtbar: Dort nennt die Schrittleiste bloß die Nummern */}
              <p className="schritt-stand">
                Schritt {Math.min(schritt, schritte.length - 1) + 1} von {schritte.length}
              </p>
              <h2 id="schritt-titel" ref={titelRef} tabIndex={-1}>
                {aktuell.titel}
              </h2>
              {aktuell.einleitung && <Einleitung text={aktuell.einleitung} profil={profil} />}
              {aktuell.pruefung && <Pruefen profil={profil} meldung={meldung} teil="pruefung" befunde={{ schema: schemaBefunde, pflicht }} zumFeld={zumFeld} />}
              <MeldungZoneKontext.Provider value={typeof meldung?.zeitzone === "string" && meldung.zeitzone ? meldung.zeitzone : undefined}>
                <MeldungWurzelKontext.Provider value={meldung}>
                  {bloeckeZeigen(vor, "vor")}
                  {frage && <Eingangsfrage fehlanzeige={fehlanzeige} zurFehlanzeige={zurFehlanzeige} zuSachverhalten={zuSachverhalten} />}
                  {loseFelder(aktuell.felder, schrittBloecke)
                    .filter(zeigeFeld)
                    .map((feld) => {
                      const segs = teilePfad(feld);
                      return (
                        <Feld
                          key={`${feld}:${verworfen}`}
                          profil={profil}
                          knoten={unterSchema(profil.schema, segs)}
                          segs={segs}
                          wert={holeWert(meldung, segs)}
                          setze={setze}
                          ohneRahmen={feld === FEHLANZEIGE}
                        />
                      );
                    })}
                  {bloeckeZeigen(nach, "nach")}
                </MeldungWurzelKontext.Provider>
              </MeldungZoneKontext.Provider>
              {aktuell.pruefung && <Pruefen profil={profil} meldung={meldung} teil="ausgabe" ausgegeben={ausgegeben} />}
              {aktuell.kurzfassung && <KurzfassungKasten profil={profil} meldung={meldung} ki={ki} eigenerSchritt />}
              <div className="schritt-nav">
                {davor !== undefined ? (
                  <button type="button" className="knopf leise" onClick={() => schrittBlaettern(davor)}>
                    Zurück: {schritte[davor]?.titel}
                  </button>
                ) : (
                  <span />
                )}
                {danach !== undefined && (
                  <button type="button" className="knopf primaer" onClick={() => schrittBlaettern(danach)}>
                    Weiter: {schritte[danach]?.titel}
                  </button>
                )}
              </div>
            </section>
          </div>
        </div>
      </EingabehilfeKontext.Provider>
    </FeldBefundeKontext.Provider>
  );
}
