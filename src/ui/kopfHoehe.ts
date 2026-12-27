// Höhe des mitlaufenden Kopfbereichs der App als CSS-Variable --kopf-hoehe (seit UX-2026-W45-03 aus Profile.tsx): Leisten,
// die unter dem Kopf stehen bleiben (Sprungleiste der Profile, Reiter der Auswertung, Schrittleiste, Lagenradar), richten
// sich danach. Seit 0.7.16 (Grunddesign 1.6, LD-R01) misst der Haken den Kopfbereich aus Kopfleiste, Identitätsband
// und Hinweisband; er bricht je nach Breite um und wird beim Scrollen kompakter (kopfKompakt.ts).
//
// Seit 0.9.22 (Grunddesign 1.19, LD-R01): Nähme der kompakte Kopfbereich mehr als 40 % der Fensterhöhe ein (sehr große
// Schrift, starker Zoom), bleibt er nicht stehen, sondern scrollt mit dem Inhalt; sonst verdeckte er das Formular ganz.

import { useEffect } from "react";

/** Der mitlaufende Kopfbereich der App (Kopfleiste, Identitätsband, Hinweisband) */
export const KOPFBEREICH = ".kopfbereich";
/** Klasse am Kopfbereich im kompakten Zustand (kopfKompakt.ts) */
export const KOMPAKT = "kompakt";
/** Klasse am Kopfbereich, wenn er mit dem Inhalt scrollt */
export const MITSCROLLEND = "mitscrollend";
/** Größter Anteil der Fensterhöhe, den ein stehender Kopfbereich einnehmen darf */
export const ANTEIL_MAX = 0.4;

/** Scrollt der Kopfbereich mit dem Inhalt? (rein, für Tests; ohne gemessene Fensterhöhe bleibt er stehen) */
export const scrolltMit = (kompaktHoehe: number, fensterHoehe: number): boolean => fensterHoehe > 0 && kompaktHoehe > fensterHoehe * ANTEIL_MAX;

/**
 * Höhe im kompakten Zustand, unabhängig vom gerade gezeigten: Sonst wechselte die Entscheidung beim Scrollen mit der Höhe.
 * Der Zustand kehrt vor dem nächsten Zeichnen zurück; der Übergang ist für die Messung aus.
 */
function kompakteHoehe(kopf: HTMLElement): number {
  const band = kopf.querySelector<HTMLElement>(".hinweisband");
  const vorher = kopf.classList.contains(KOMPAKT);
  if (band) band.style.transition = "none";
  kopf.classList.add(KOMPAKT);
  const hoehe = kopf.getBoundingClientRect().height;
  kopf.classList.toggle(KOMPAKT, vorher);
  if (band) {
    void band.offsetHeight; // Rückkehr ohne Übergang anwenden, erst dann wieder zulassen
    band.style.transition = "";
  }
  return hoehe;
}

export function useKopfHoehe(): void {
  useEffect(() => {
    const kopf = document.querySelector<HTMLElement>(KOPFBEREICH);
    if (!kopf || typeof ResizeObserver === "undefined") return;
    const wurzel = document.documentElement;
    let gemessen = "";
    const setzen = () => {
      // clientHeight statt innerHeight: ändert sich nicht, wenn das Handy beim Scrollen die Adressleiste ausblendet
      const fenster = wurzel.clientHeight;
      const leiste = kopf.firstElementChild?.getBoundingClientRect().height ?? 0;
      // Nur neu entscheiden, wenn sich Fenster, Schrift oder Kopfleiste ändern, nicht während der Kopf kompakt wird
      const stand = [wurzel.clientWidth, fenster, getComputedStyle(wurzel).fontSize, leiste].join("|");
      if (stand !== gemessen) {
        gemessen = stand;
        kopf.classList.toggle(MITSCROLLEND, scrolltMit(kompakteHoehe(kopf), fenster));
      }
      // Scrollt er mit, stehen die Leisten am oberen Rand, unter einer Aussparung des Geräts
      const hoehe = kopf.classList.contains(MITSCROLLEND) ? "env(safe-area-inset-top, 0px)" : `${kopf.getBoundingClientRect().height}px`;
      wurzel.style.setProperty("--kopf-hoehe", hoehe);
    };
    setzen();
    const beobachter = new ResizeObserver(setzen);
    beobachter.observe(kopf);
    window.addEventListener("resize", setzen);
    return () => {
      beobachter.disconnect();
      window.removeEventListener("resize", setzen);
    };
  }, []);
}
