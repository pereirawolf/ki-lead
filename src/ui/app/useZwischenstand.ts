// Meldung in der Maske und automatischer Zwischenstand je Profil (seit 0.6.5, TP-2026-W44-17 aus App.tsx): Laden beim
// Profilwechsel, verzögertes Speichern (1,2 s), sofortiges Schreiben beim Verlassen der Seite, beim Profilwechsel und
// (seit 0.7.23) beim Aushängen der App.

import { useCallback, useEffect, useRef, useState } from "react";
import type { Meldung, Profil, ProfilEintrag } from "../../kern/typen";
import { zwischenstandLesen, zwischenstandSchreiben } from "../../speicher/speicher";

/**
 * Woher die Meldung in der Maske stammt (seit 0.9.20): neu angelegt, aus dem Gerätespeicher wiederhergestellt oder aus
 * einer Datei bzw. einer anderen Ansicht übernommen. Steht hier und nicht in der Maske, weil diese bei jedem Wechsel der
 * Ansicht neu aufgebaut wird.
 */
export type Herkunft = "neu" | "zwischenstand" | "datei";

export interface Zwischenstand {
  /** Meldung des aktiven Profils; null, solange sie lädt */
  meldung: Meldung | null;
  /** Ändert die Meldung und speichert sie verzögert */
  setMeldung: (m: Meldung) => void;
  /** Zählt Dokumentinstanzen der Meldungsmaske (neue Meldung, geöffnete Datei, Übernahme, Profilwechsel) */
  dokumentNr: number;
  /** Ersetzt die Meldung durch eine andere: neue Dokumentinstanz (neue Meldung, geöffnete Datei, Übernahme) */
  dokumentErsetzen: (m: Meldung, herkunft: Herkunft) => void;
  herkunft: Herkunft;
  /** Neu angelegt und seither unverändert: Nur dann geht beim Ersetzen nichts verloren */
  unberuehrt: boolean;
  /** Zeitpunkt des letzten gesicherten Zwischenstands, mit Hinweis auf eine andere Profilversion */
  gesichert?: string;
}

export function useZwischenstand(
  profil: Profil | null,
  profile: ProfilEintrag[],
  neueMeldung: (p: Profil) => Meldung,
  setSpeicherFehler: (text: string | null) => void,
  speicherProblem: (was: string, e: unknown) => void,
): Zwischenstand {
  /** Meldung und das Profil, zu dem sie gehört; gehört sie zu einem anderen, gilt sie als noch nicht geladen */
  const [stand, setStand] = useState<{ fuer: Profil; meldung: Meldung; herkunft: Herkunft; veraendert: boolean } | null>(null);
  const [dokumentNr, setDokumentNr] = useState(0);
  const [gesichert, setGesichert] = useState<string>();
  /** Ausstehende Speicherungen je Profil (Entprellung), damit ein Profilwechsel nichts verliert */
  const ausstehend = useRef(new Map<string, { daten: Meldung; timer: number }>());
  const aktivesProfilId = useRef<string>(undefined);
  const meldung = profil && stand?.fuer === profil ? stand.meldung : null;

  const schreiben = useCallback(
    async (id: string, p: Profil, daten: Meldung) => {
      const jetzt = new Date();
      try {
        await zwischenstandSchreiben(id, { gespeichertAm: jetzt.toISOString(), daten, profilVersion: p.manifest.version, profilHash: p.hash });
        if (aktivesProfilId.current === id) setGesichert(jetzt.toLocaleString("de-DE"));
        setSpeicherFehler(null);
      } catch (e) {
        setSpeicherFehler(
          `Der Zwischenstand konnte nicht im Gerät gespeichert werden (${(e as Error).message || "Speicherfehler"}). Bitte die Meldung als JSON sichern.`,
        );
      }
    },
    [setSpeicherFehler],
  );

  /** Alle ausstehenden Speicherungen sofort schreiben (Profilwechsel, Seite wird verlassen). */
  const ausstehendSchreiben = useCallback(() => {
    for (const [id, a] of ausstehend.current) {
      window.clearTimeout(a.timer);
      const p = profile.find((x) => x.profil?.manifest.id === id)?.profil;
      if (p) void schreiben(id, p, a.daten);
    }
    ausstehend.current.clear();
  }, [profile, schreiben]);

  // Beim Aushängen der App ausstehende Speicherungen sofort schreiben, statt einen Zeitgeber über das Ende der App
  // hinaus laufen zu lassen; sonst schreibt er später in einen Speicher, der schon einer anderen Sitzung gehört
  // (in den Tests: der nächsten). Seit 0.7.23.
  const zuletzt = useRef(ausstehendSchreiben);
  useEffect(() => {
    zuletzt.current = ausstehendSchreiben;
  }, [ausstehendSchreiben]);
  useEffect(() => () => zuletzt.current(), []);

  useEffect(() => {
    const weg = () => ausstehendSchreiben();
    const sichtbar = () => document.visibilityState === "hidden" && ausstehendSchreiben();
    window.addEventListener("pagehide", weg);
    document.addEventListener("visibilitychange", sichtbar);
    return () => {
      window.removeEventListener("pagehide", weg);
      document.removeEventListener("visibilitychange", sichtbar);
    };
  }, [ausstehendSchreiben]);

  // Beim Profilwechsel: ausstehende Speicherungen schreiben, dann Zwischenstand laden oder neue Meldung anlegen.
  // Verspätete Ergebnisse eines vorher aktiven Profils werden verworfen.
  useEffect(() => {
    if (!profil) return;
    ausstehendSchreiben();
    aktivesProfilId.current = profil.manifest.id;
    let gueltig = true;
    const laden = (m: Meldung, herkunft: Herkunft) => {
      setStand({ fuer: profil, meldung: m, herkunft, veraendert: false });
      setDokumentNr((n) => n + 1);
    };
    void (async () => {
      let z: Awaited<ReturnType<typeof zwischenstandLesen>>;
      try {
        z = await zwischenstandLesen(profil.manifest.id);
      } catch (e) {
        if (!gueltig) return;
        speicherProblem(
          "Der Zwischenstand konnte nicht aus dem Gerätespeicher gelesen werden. Angezeigt wird eine neue Meldung; Änderungen daran überschreiben einen vorhandenen Zwischenstand",
          e,
        );
        laden(neueMeldung(profil), "neu");
        setGesichert(undefined);
        return;
      }
      if (!gueltig) return;
      if (z?.daten) laden(z.daten, "zwischenstand");
      else laden(neueMeldung(profil), "neu");
      const anderer = z?.profilVersion && z.profilVersion !== profil.manifest.version ? ` (angelegt mit Profilversion ${z.profilVersion}, bitte prüfen)` : "";
      setGesichert(z ? new Date(z.gespeichertAm).toLocaleString("de-DE") + anderer : undefined);
    })();
    return () => {
      gueltig = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profil]);

  const setzen = useCallback(
    (m: Meldung, herkunft?: Herkunft) => {
      if (!profil) return;
      // Ohne Herkunft ist es eine Änderung an der Meldung, die schon in der Maske steht
      setStand((alt) => ({ fuer: profil, meldung: m, herkunft: herkunft ?? alt?.herkunft ?? "neu", veraendert: !herkunft }));
      const id = profil.manifest.id;
      const alt = ausstehend.current.get(id);
      if (alt) window.clearTimeout(alt.timer);
      const timer = window.setTimeout(() => {
        ausstehend.current.delete(id);
        void schreiben(id, profil, m);
      }, 1200);
      ausstehend.current.set(id, { daten: m, timer });
    },
    [profil, schreiben],
  );

  const setMeldung = useCallback((m: Meldung) => setzen(m), [setzen]);
  const dokumentErsetzen = useCallback(
    (m: Meldung, herkunft: Herkunft) => {
      setzen(m, herkunft);
      setDokumentNr((n) => n + 1);
    },
    [setzen],
  );

  const herkunft = stand?.herkunft ?? "neu";
  return { meldung, setMeldung, dokumentNr, dokumentErsetzen, herkunft, unberuehrt: herkunft === "neu" && !stand?.veraendert, gesichert };
}
