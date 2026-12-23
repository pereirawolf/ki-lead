// Bestätigungsdialog der App (seit 0.6.5, TP-2026-W44-20) anstelle von window.confirm(): bis 0.6.4 öffneten 17 Stellen
// den nativen Dialog, der sich nicht gestalten lässt und in Capacitor teils stumm bleibt. Der Dialog ist ein modales
// <dialog> (showModal: Hintergrund inert), hält den Fokus zwischen seinen Schaltflächen, schließt mit Escape als
// „Abbrechen“ und gibt den Fokus danach an das zuvor fokussierte Element zurück. Ohne React, damit auch Funktionen
// außerhalb von Komponenten ihn nutzen können.

export interface BestaetigungOptionen {
  /** Text der bestätigenden Schaltfläche (Vorgabe „Bestätigen“) */
  ja?: string;
  /** Text der ablehnenden Schaltfläche (Vorgabe „Abbrechen“) */
  nein?: string;
}

/** Einer von mehreren Wegen einer Rückfrage */
export interface Weg<T extends string> {
  wert: T;
  /** Beschriftung mit eigenem Verb */
  text: string;
}

let laufendeNummer = 0;

/** Zeigt die Frage und liefert true bei Bestätigung, false bei „Abbrechen“ oder Escape */
export async function bestaetigen(frage: string, optionen: BestaetigungOptionen = {}): Promise<boolean> {
  return (await waehlen(frage, [{ wert: "ja", text: optionen.ja ?? "Bestätigen" }], optionen.nein)) === "ja";
}

/**
 * Rückfrage mit einem oder mehreren Wegen (seit 0.9.18, Grunddesign LD-B04); liefert den gewählten Wert, null bei
 * „Abbrechen“ oder Escape. Der erste Weg ist der Hauptknopf.
 */
export function waehlen<T extends string>(frage: string, wege: Weg<T>[], neinText = "Abbrechen"): Promise<T | null> {
  return new Promise<T | null>((fertig) => {
    const vorher = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const nr = ++laufendeNummer;
    const dialog = document.createElement("dialog");
    dialog.className = "rueckfrage";
    dialog.setAttribute("aria-labelledby", `rueckfrage-${nr}-text`);
    const text = document.createElement("p");
    text.className = "rueckfrage-text";
    text.id = `rueckfrage-${nr}-text`;
    text.textContent = frage;
    const aktionen = document.createElement("div");
    aktionen.className = "aktionen";
    const knopf = (beschriftung: string, klasse: string, antwort: string) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = klasse;
      b.dataset.antwort = antwort;
      b.textContent = beschriftung;
      return b;
    };
    const nein = knopf(neinText, "knopf", "nein");
    // Hauptknopf rechts außen, weitere Wege davor
    const ja = wege.map((w, i) => ({ wert: w.wert, el: knopf(w.text, i ? "knopf" : "knopf primaer", i ? w.wert : "ja") }));
    const reihe = [nein, ...ja.map((w) => w.el).reverse()];
    aktionen.append(...reihe);
    dialog.append(text, aktionen);

    let erledigt = false;
    const schliessen = (antwort: T | null) => {
      if (erledigt) return;
      erledigt = true;
      if (dialog.open && typeof dialog.close === "function") dialog.close();
      dialog.remove();
      if (vorher?.isConnected) vorher.focus();
      fertig(antwort);
    };
    for (const w of ja) w.el.addEventListener("click", () => schliessen(w.wert));
    nein.addEventListener("click", () => schliessen(null));
    // Escape: bei showModal als „cancel“, sonst als Taste
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      schliessen(null);
    });
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        schliessen(null);
      } else if (e.key === "Tab") {
        // Fokus bleibt im Dialog (die Browser lassen sonst den Wechsel in die Adressleiste zu)
        e.preventDefault();
        const i = reihe.indexOf(document.activeElement as HTMLButtonElement);
        reihe[(i + (e.shiftKey ? -1 : 1) + reihe.length) % reihe.length]!.focus();
      }
    });

    document.body.appendChild(dialog);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    // Vorgabe ist die Schaltfläche, die nichts verändert
    if (!erledigt) nein.focus();
  });
}
