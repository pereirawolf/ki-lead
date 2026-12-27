// Eingangsfrage des Schritts mit den Sachverhalten (seit 0.9.21, Entscheidung des Herausgebers vom 21.11.2026)

import { useId } from "react";

interface Props {
  fehlanzeige: boolean;
  zurFehlanzeige: () => Promise<void>;
  zuSachverhalten: () => Promise<void>;
}

export function Eingangsfrage({ fehlanzeige, zurFehlanzeige, zuSachverhalten }: Props) {
  const name = useId();
  const wahl = (text: string, an: boolean, waehlen: () => Promise<void>) => (
    <label className={an ? "segment an" : "segment"}>
      <input type="radio" name={name} checked={an} onChange={() => void waehlen()} />
      {text}
    </label>
  );
  return (
    <fieldset className="feld eingangsfrage">
      <legend className="feld-label">Gibt es etwas zu melden?</legend>
      <div className="segmente">
        {wahl("Ja", !fehlanzeige, zuSachverhalten)}
        {wahl("Nein, Fehlanzeige", fehlanzeige, zurFehlanzeige)}
      </div>
    </fieldset>
  );
}
