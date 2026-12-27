// Gebietssuche (seit 0.9.8, Entscheidungen des Herausgebers vom 21.11.2026): Name tippen, Vorschlag aus dem amtlichen
// Gemeindeverzeichnis wählen, der Schlüssel wird gesetzt. Freie Einträge ohne Schlüssel bleiben möglich („Talsperre
// Leibis“, „Saale unterhalb Jena“). Zwei Formen:
// - GebietFeld für Gebiete mit Name und Schlüssel (Widget „gebiet“: Absender, Berichtsraum, Raum eines Sachverhalts);
// - GebietName für Textfelder, die ein Gebiet nur nennen (Widget „gebietsname“: Referenzraum, Raum einer Kennzahl);
//   dort setzt die Auswahl nur den Namen, das Schema bleibt unverändert.
// Bedienung nach dem Muster „Combobox mit Liste“ (WAI-ARIA): Pfeiltasten, Eingabe, Escape; die Liste schließt beim
// Verlassen des Felds. Ruhig und kontrastbasiert (Grunddesign): keine Farbmarken, die gewählte Zeile ist unterlegt.

import { useEffect, useMemo, useState } from "react";
import {
  kontext,
  nachName,
  normSchluessel,
  schluesselFormHinweis,
  suche,
  sucheVerbaende,
  verbandKontext,
  type GebietEintrag,
  type GebietVerzeichnis,
  type VerbandEintrag,
  type VerbandVerzeichnis,
} from "../kern/gebiete";
import { LAENDER } from "../kern/meldung-v2.js";
import { landDesProfils } from "../kern/ui";
import { GEBIETE_KERN, gebieteVermerk, gebieteVoll, verbaendeVoll } from "../pipeline/gebieteDaten";
import type { Profil } from "../kern/typen";

/** Ab so vielen Zeichen sucht die App auch in den Gemeinden (der Teil wird dann einmal geladen) */
const GEMEINDEN_AB = 3;

/** Gebiet, dessen Einträge zuerst kommen: das Land des Profils wie in der KI-Nachbearbeitung, etwa „16“ für Thüringen */
export function vorrangDesProfils(profil: Profil): string | undefined {
  const s = LAENDER[landDesProfils(profil)];
  return s && /^\d{2}$/.test(s) ? s : undefined;
}

/** Verzeichnis für die Suche: der Kern sofort, mit Gemeinden ab dem dritten Zeichen */
function useVerzeichnis(text: string): GebietVerzeichnis {
  const [voll, setVoll] = useState<GebietVerzeichnis | null>(null);
  const brauche = text.trim().length >= GEMEINDEN_AB;
  useEffect(() => {
    if (!brauche || voll) return;
    let aktiv = true;
    gebieteVoll()
      .then((v) => aktiv && setVoll(v))
      .catch(() => {});
    return () => {
      aktiv = false;
    };
  }, [brauche, voll]);
  return voll ?? GEBIETE_KERN;
}

/** Gemeindeverbände, wenn die Suche sie anbietet und ab dem dritten Zeichen (seit 0.9.14, KL-2026-W49-02) */
function useVerbaende(an: boolean): VerbandVerzeichnis | null {
  const [vv, setVv] = useState<VerbandVerzeichnis | null>(null);
  useEffect(() => {
    if (!an || vv) return;
    let aktiv = true;
    verbaendeVoll()
      .then((x) => aktiv && setVv(x))
      .catch(() => {});
    return () => {
      aktiv = false;
    };
  }, [an, vv]);
  return vv;
}

type Treffer = { art: "gebiet"; e: GebietEintrag } | { art: "verband"; v: VerbandEintrag };

interface SucheProps {
  id: string;
  wert: string;
  vorrang?: string;
  onText: (text: string) => void;
  onWahl: (e: GebietEintrag) => void;
  /**
   * Gemeindeverband gewählt (seit 0.9.14, KL-2026-W49-02): Nur wo die Wahl in Gemeinden aufgelöst werden kann (Liste von
   * Gebieten), bietet die Suche Verbände an; das Verzeichnis mit Gemeinden kommt für die Namen mit.
   */
  onVerband?: (v: VerbandEintrag, gv: GebietVerzeichnis) => void;
  /** aria-describedby der Eingabe */
  beschrieben?: string;
  ungueltig?: boolean;
  platzhalter?: string;
}

/** Eingabe mit Vorschlagsliste */
export function GebietSuche({ id, wert, vorrang, onText, onWahl, onVerband, beschrieben, ungueltig, platzhalter }: SucheProps) {
  const [offen, setOffen] = useState(false);
  const [aktiv, setAktiv] = useState(-1);
  const listeId = `${id}-vorschlaege`;
  const v = useVerzeichnis(offen ? wert : "");
  const vv = useVerbaende(!!onVerband && offen && wert.trim().length >= GEMEINDEN_AB);
  const treffer = useMemo<Treffer[]>(() => {
    if (!offen) return [];
    const gebiete: Treffer[] = suche(v, wert, { vorrang, max: 10 }).map((e) => ({ art: "gebiet", e }));
    const verbaende: Treffer[] = onVerband && vv ? sucheVerbaende(vv, wert, { vorrang, max: 3 }).map((x) => ({ art: "verband", v: x })) : [];
    return [...gebiete, ...verbaende];
  }, [v, vv, wert, vorrang, offen, onVerband]);
  const zeigen = offen && treffer.length > 0;
  const waehle = (t: Treffer) => {
    if (t.art === "gebiet") onWahl(t.e);
    else onVerband?.(t.v, v);
    setOffen(false);
    setAktiv(-1);
  };
  return (
    <div className="gebiet-suche">
      <input
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={zeigen}
        aria-controls={listeId}
        aria-activedescendant={zeigen && aktiv >= 0 ? `${listeId}-${aktiv}` : undefined}
        aria-describedby={beschrieben}
        aria-invalid={ungueltig || undefined}
        placeholder={platzhalter}
        value={wert}
        onChange={(ev) => {
          onText(ev.target.value);
          setOffen(true);
          setAktiv(-1);
        }}
        onFocus={() => wert.trim() && setOffen(true)}
        onBlur={() => setOffen(false)}
        onKeyDown={(ev) => {
          if (ev.key === "ArrowDown") {
            ev.preventDefault();
            setOffen(true);
            setAktiv((i) => Math.min(i + 1, treffer.length - 1));
          } else if (ev.key === "ArrowUp") {
            ev.preventDefault();
            setAktiv((i) => Math.max(i - 1, -1));
          } else if (ev.key === "Enter" && zeigen && aktiv >= 0) {
            ev.preventDefault();
            waehle(treffer[aktiv]!);
          } else if (ev.key === "Escape" && zeigen) {
            ev.preventDefault();
            setOffen(false);
          }
        }}
      />
      <ul id={listeId} role="listbox" className="gebiet-vorschlaege" hidden={!zeigen} aria-label="Gebiete aus dem Gemeindeverzeichnis">
        {treffer.map((t, i) => {
          const name = t.art === "gebiet" ? t.e.name : t.v.name;
          const zusatz =
            t.art === "gebiet"
              ? `${kontext(v, t.e) ? `${kontext(v, t.e)} · ` : ""}${t.e.schluessel}`
              : // Verband: Zahl der Gemeinden, in die die Wahl aufgelöst wird
                `${t.v.art} · ${t.v.gemeinden.length} ${t.v.gemeinden.length === 1 ? "Gemeinde" : "Gemeinden"}${verbandKontext(v, t.v) ? ` · ${verbandKontext(v, t.v)}` : ""}`;
          return (
            <li
              key={t.art === "gebiet" ? t.e.schluessel : `vb-${t.v.schluessel}`}
              id={`${listeId}-${i}`}
              role="option"
              aria-selected={i === aktiv}
              className={i === aktiv ? "gebiet-vorschlag aktiv" : "gebiet-vorschlag"}
              // vor dem Blur der Eingabe wählen, sonst schließt die Liste zuerst
              onMouseDown={(ev) => {
                ev.preventDefault();
                waehle(t);
              }}
            >
              <span className="gebiet-vorschlag-name">{name}</span>
              <span className="gebiet-vorschlag-zusatz">{zusatz}</span>
            </li>
          );
        })}
        {/* Quellenangabe der Herausgeber (Vervielfältigung und Verbreitung nur mit Quellenangabe) */}
        <li role="presentation" className="gebiet-quelle">
          Quelle: {gebieteVermerk(v)}
        </li>
      </ul>
    </div>
  );
}

/** Steht der Schlüssel für ein anderes Gebiet als der Name? Unbekannte Schlüssel und fehlende Namen sind kein Widerspruch */
function weichtAb(v: GebietVerzeichnis, name: string, schluessel: string): boolean {
  const s = normSchluessel(schluessel);
  const e = v.nach.get(s);
  return !!e && !!name.trim() && nachName(v, name)?.schluessel !== s && e.name !== name.trim();
}

/** Widerspruch zwischen Name und Schlüssel in Worten, für die Zeile eines zugeklappten Blocks (seit 0.9.20); sonst leer */
export function gebietWiderspruch(v: GebietVerzeichnis, name: string, schluessel: string): string {
  return weichtAb(v, name, schluessel)
    ? `Schlüssel ${normSchluessel(schluessel)} steht für ${v.nach.get(normSchluessel(schluessel))!.name}, nicht für ${name.trim()}`
    : "";
}

/** Zuordnung eines Schlüssels in Worten, unter dem Feld (leer ohne Schlüssel) */
export function zuordnungText(v: GebietVerzeichnis, name: string, schluessel: string): string {
  const s = normSchluessel(schluessel);
  if (!s) return "";
  if (/^[A-Z]{2}$/.test(s)) return s === "DE" ? "Bundesrepublik Deutschland" : "Staat (ISO 3166-1)";
  const e = v.nach.get(s);
  // Schlüssel eines Gemeindeverbands (seit 0.9.14, KL-2026-W49-02)
  if (!e && schluesselFormHinweis(s)) return schluesselFormHinweis(s)!;
  if (!e) return /^\d+$/.test(s) ? `${s} steht nicht im Gemeindeverzeichnis (Stand ${standDE(v)}).` : "";
  const k = kontext(v, e);
  const anders = weichtAb(v, name, schluessel);
  return `${e.name}${k ? `, ${k}` : ""}${anders ? ` – der Name „${name.trim()}“ weicht ab` : ""} (Gemeindeverzeichnis, Stand ${standDE(v)})`;
}

const standDE = (v: GebietVerzeichnis) => v.stand.split("-").reverse().join(".");

/** Verzeichnis, das einen Schlüssel kennt: Kern sofort, für Gemeindeschlüssel (8 Stellen) mit Gemeinden */
export function useVerzeichnisFuer(schluessel: string): GebietVerzeichnis {
  return useVerzeichnis(normSchluessel(schluessel).length === 8 ? "xxx" : "");
}
