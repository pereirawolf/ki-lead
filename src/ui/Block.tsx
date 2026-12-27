// Block eines Schritts in der Maske (seit 0.9.20, Profilformat 1.42; Grunddesign LD-E05): zugeklappt eine Zeile mit den
// Angaben oder ihrem Zweck, aufgeklappt die Felder. Vorbelegtes wird so bestätigt statt ausgefüllt.

import { useContext, useEffect, useId, useState } from "react";
import { blockWerte, gebieteImBlock, liegtIn, pflichtFehlt } from "../kern/bloecke";
import { holeWert, teilePfad, type Segment } from "../kern/pfad";
import { unterSchema } from "../kern/schema";
import type { Meldung, Profil, SchrittBlock } from "../kern/typen";
import { Feld } from "./Feld";
import { gebietWiderspruch, useVerzeichnisFuer } from "./GebietSuche";
import { befundeUnter, feldSchluessel, FeldBefundeKontext } from "./feldBefunde";

interface Props {
  profil: Profil;
  block: SchrittBlock;
  meldung: Meldung;
  setze: (segs: Segment[], wert: unknown) => void;
}

/** Hinweis, wenn Name und amtlicher Schlüssel eines Gebiets nicht zusammenpassen */
function GebietHinweis({ name, schluessel }: { name: string; schluessel: string }) {
  const text = gebietWiderspruch(useVerzeichnisFuer(schluessel), name, schluessel);
  return text ? <span className="block-hinweis">Hinweis: {text}</span> : null;
}

export function Block({ profil, block, meldung, setze }: Props) {
  const id = useId();
  const kontext = useContext(FeldBefundeKontext);
  const nBefunde = kontext ? block.felder.reduce((n, f) => n + befundeUnter(kontext.befunde, feldSchluessel(f)), 0) : 0;
  const [auf, setAuf] = useState(() => block.art === "uebersicht" && pflichtFehlt(profil.ui, block, meldung));
  // Ein Sprung aus dem Prüfschritt öffnet den Block, in dem das Feld steht (wie bei eingeklappten Sachverhalten)
  const ziel = kontext?.ziel?.split("/").join(".");
  const istZiel = !!ziel && block.felder.some((f) => liegtIn(ziel, f) || liegtIn(f, ziel));
  useEffect(() => {
    if (istZiel) setAuf(true);
  }, [istZiel]);
  const offen = auf || istZiel;

  const werte = blockWerte(profil, block, meldung);
  const uebersicht = block.art === "uebersicht";
  // Aufgeklappt steht der Widerspruch am Feld selbst
  const befund = (
    <>
      {nBefunde > 0 && (
        <span className="block-befund">
          {nBefunde} {nBefunde === 1 ? "Feld" : "Felder"} mit Befund
        </span>
      )}
      {!offen && gebieteImBlock(profil, block, meldung).map((g, i) => <GebietHinweis key={i} {...g} />)}
    </>
  );
  const umschalten = () => setAuf(!offen);
  const klasse = `block block-${block.art}${offen ? " offen" : ""}`;

  return (
    <div className={klasse} role="group" aria-labelledby={`${id}-titel`}>
      {uebersicht ? (
        <div className="block-kopf">
          <div className="block-text">
            <span className="block-titel" id={`${id}-titel`}>
              {block.titel}
            </span>
            <strong className="block-wert">{werte[0] ?? "noch keine Angabe"}</strong>
            {werte.length > 1 && <span className="block-weitere">{werte.slice(1).join(" · ")}</span>}
            {befund}
          </div>
          <button
            type="button"
            className="knopf leise"
            aria-expanded={offen}
            aria-controls={`${id}-inhalt`}
            aria-label={`${block.titel} ${offen ? "einklappen" : "ändern"}`}
            onClick={umschalten}
          >
            {offen ? "Einklappen" : "Ändern"}
          </button>
        </div>
      ) : (
        <button type="button" className="block-zeile" aria-expanded={offen} aria-controls={`${id}-inhalt`} onClick={umschalten}>
          <span className="block-zeichen" aria-hidden="true" />
          <span className="block-text">
            <strong className="block-titel" id={`${id}-titel`}>
              {block.titel}
            </strong>
            {(werte.length > 0 || block.zweck) && <span className="block-weitere">{werte.length ? werte.join(" · ") : block.zweck}</span>}
            {befund}
          </span>
        </button>
      )}
      <div className="block-inhalt" id={`${id}-inhalt`} hidden={!offen || undefined}>
        {offen &&
          block.felder.map((f) => {
            const segs = teilePfad(f);
            return (
              <Feld
                key={f}
                profil={profil}
                knoten={unterSchema(profil.schema, segs)}
                segs={segs}
                wert={holeWert(meldung, segs)}
                setze={setze}
                // Steht nur ein Feld im Block, trägt der Block schon seinen Namen: kein Rahmen im Rahmen
                ohneRahmen={block.felder.length === 1}
              />
            );
          })}
      </div>
    </div>
  );
}
