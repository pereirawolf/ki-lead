// Block eines Schritts in der Maske (seit 0.9.20, Profilformat 1.42; Grunddesign LD-E05): zugeklappt eine Zeile mit den
// Angaben oder ihrem Zweck, aufgeklappt die Felder. Vorbelegtes wird so bestätigt statt ausgefüllt.

import { useContext, useEffect, useId, useState, type ReactNode } from "react";
import { blockAnzeige, blockInhalt, blockPfad, gebieteImBlock, pflichtFehlt, sichtbareBloecke } from "../kern/bloecke";
import { generischerPfad, holeWert, type Segment } from "../kern/pfad";
import { unterSchema } from "../kern/schema";
import type { Meldung, Profil, SchrittBlock } from "../kern/typen";
import { feldUi, nurWennText } from "../kern/ui";
import { EingabehilfeKontext } from "./eingabehilfeKontext";
import { Feld } from "./Feld";
import { gebietWiderspruch, useVerzeichnisFuer } from "./GebietSuche";
import { befundeUnter, feldSchluessel, FeldBefundeKontext } from "./feldBefunde";

interface Props {
  profil: Profil;
  block: SchrittBlock;
  meldung: Meldung;
  setze: (segs: Segment[], wert: unknown) => void;
  /** Objekt, zu dem die Pfade des Blocks gehören (ein Sachverhalt); im Schritt leer */
  basis?: Segment[];
}

/**
 * Blöcke in der Reihenfolge Übersicht, Abschnitte, Bedarf. Eine geöffnete Datei oder neue Meldung beginnt wieder mit
 * zugeklappten Blöcken (Schlüssel mit der Dokumentnummer).
 */
export function Bloecke({ bloecke, meldung, basis = [], ueberschrift, ...rest }: Omit<Props, "block"> & { bloecke: SchrittBlock[]; ueberschrift?: boolean }) {
  const dok = useContext(EingabehilfeKontext)?.dok ?? "";
  const sichtbar = sichtbareBloecke(rest.profil.ui, bloecke, meldung, basis);
  return (["uebersicht", "abschnitt", "bedarf"] as const).map((art) => {
    const liste = sichtbar.filter((b) => b.art === art);
    if (!liste.length) return null;
    return (
      <div key={art} className={`bloecke bloecke-${art}`}>
        {art === "bedarf" && ueberschrift && <h3>Nur bei Bedarf</h3>}
        {liste.map((b) => (
          <Block key={`${dok}:${b.titel}`} block={b} meldung={meldung} basis={basis} {...rest} />
        ))}
      </div>
    );
  });
}

/** Liegt ein Feld (Schlüssel mit „/“) in dem anderen? */
const beruehrt = (a: string, b: string) => a === b || a.startsWith(`${b}/`) || b.startsWith(`${a}/`);

/** Hinweis, wenn Name und amtlicher Schlüssel eines Gebiets nicht zusammenpassen */
function GebietHinweis({ name, schluessel }: { name: string; schluessel: string }) {
  const text = gebietWiderspruch(useVerzeichnisFuer(schluessel), name, schluessel);
  return text ? <span className="block-hinweis">Hinweis: {text}</span> : null;
}

/** Ein Abschnitt ist eine Überschrift unter dem Namen des Sachverhalts (h3), damit Screenreader ihn anspringen können */
const ZeilenRahmen = ({ abschnitt, children }: { abschnitt: boolean; children: ReactNode }) =>
  abschnitt ? <h4 className="block-ueberschrift">{children}</h4> : <>{children}</>;

function Block({ profil, block, meldung, setze, basis = [] }: Props) {
  const id = useId();
  const kontext = useContext(FeldBefundeKontext);
  const nBefunde = kontext ? block.felder.reduce((n, f) => n + befundeUnter(kontext.befunde, feldSchluessel(blockPfad(basis, f))), 0) : 0;
  const [auf, setAuf] = useState(() => block.art === "uebersicht" && pflichtFehlt(profil.ui, block, meldung));
  // Ein Sprung aus dem Prüfschritt öffnet den Block, in dem das Feld steht (wie bei eingeklappten Sachverhalten)
  const ziel = kontext?.ziel;
  const istZiel = !!ziel && block.felder.some((f) => beruehrt(ziel, feldSchluessel(blockPfad(basis, f))));
  useEffect(() => {
    if (istZiel) setAuf(true);
  }, [istZiel]);
  const offen = auf || istZiel;

  const { werte, weitere } = blockInhalt(profil, block, meldung, basis);
  const uebersicht = block.art === "uebersicht";
  // Aufgeklappt steht der Widerspruch am Feld selbst
  const befund = (
    <>
      {nBefunde > 0 && (
        <span className="block-befund">
          {nBefunde} {nBefunde === 1 ? "Feld" : "Felder"} mit Befund
        </span>
      )}
      {!offen && gebieteImBlock(profil, block, meldung, basis).map((g, i) => <GebietHinweis key={i} {...g} />)}
    </>
  );
  const umschalten = () => setAuf(!offen);
  const felder = block.felder
    .map((f) => ({ f, segs: blockPfad(basis, f), anzeige: blockAnzeige(profil.ui, blockPfad(basis, f), meldung, basis) }))
    .filter((x) => x.anzeige.art !== "ausblenden");
  const gruppen = [...new Set(felder.flatMap((x) => (x.anzeige.gruppe ? [x.anzeige.gruppe] : [])))];
  // Ein einziges Feld: Der Block trägt schon dessen Namen, und dessen Hinweis sagt mehr als der Zweck
  const einziges = block.felder.length === 1 ? feldUi(profil.ui, generischerPfad(blockPfad(basis, block.felder[0]!))) : undefined;
  const zweck = offen && einziges?.hinweis ? undefined : block.zweck;
  const inhaltKlasse = ["block-inhalt", gruppen.length && "nicht-vorgesehen", einziges?.label === block.titel && "block-inhalt-einzeln"]
    .filter(Boolean)
    .join(" ");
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
        <ZeilenRahmen abschnitt={block.art === "abschnitt"}>
          <button type="button" className="block-zeile" aria-expanded={offen} aria-controls={`${id}-inhalt`} onClick={umschalten}>
            <span className="block-zeichen" aria-hidden="true" />
            <span className="block-text">
              <strong className="block-titel" id={`${id}-titel`}>
                {block.titel}
              </strong>
              {(werte.length > 0 || zweck) && (
                <span className={weitere ? "block-weitere mit-rest" : "block-weitere"}>{werte.length ? werte.join(" · ") : zweck}</span>
              )}
              {weitere > 0 && <span className="block-rest">{weitere === 1 ? "1 weitere Angabe" : `${weitere} weitere Angaben`}</span>}
              {befund}
            </span>
          </button>
        </ZeilenRahmen>
      )}
      <div className={inhaltKlasse} id={`${id}-inhalt`} hidden={!offen || undefined}>
        {offen && (
          <>
            {gruppen.map((g) => (
              <p key={g} className="hinweis" role="note">
                Für diese Meldung nicht vorgesehen (Bedingung: {nurWennText(profil.ui, feldUi(profil.ui, g).nur_wenn!)}).
              </p>
            ))}
            {felder.map(({ f, segs }) => (
              <Feld
                key={f}
                profil={profil}
                knoten={unterSchema(profil.schema, segs)}
                segs={segs}
                wert={holeWert(meldung, segs)}
                setze={setze}
                // Steht nur ein Feld im Block, trägt der Block schon seinen Namen: kein Rahmen im Rahmen
                ohneRahmen={!!einziges}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
