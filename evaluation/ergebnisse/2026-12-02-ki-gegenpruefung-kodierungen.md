# KI-Gegenprüfung menschlicher Radar-Kodierungen: Ergebnis vom 02.12.2026

Plan: [`../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md`](../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md) · Werkzeug und Auswertung: [`../gegenpruefung/`](../gegenpruefung/README.md) · Zusammengefasste Ausgabe: [`2026-12-02-ki-gegenpruefung-kodierungen.json`](2026-12-02-ki-gegenpruefung-kodierungen.json) · Bezug: [Erprobung zur Reliabilität der Radar-Kodierung](2026-12-02-erprobung-lagenradar.md), [GRUNDLAGEN.md](../../docs/GRUNDLAGEN.md), Abschnitt 6, Frage 5

> **Fortsetzung:** Die Läufe mit OpenAI und Mistral und die Deutung über die Anbieter stehen im [Ergebnis vom 03.12.2026](2026-12-03-ki-gegenpruefung-kodierungen.md). Alle drei Anbieter erreichen Kategorie B; damit ist die Fragestellung nach Plan beantwortet: Die KI-Prüfung setzt die eigene Sicht durch.

**Ergebnis (nur Anthropic):** Claude (`claude-opus-5-5`, Aufwand `medium`) prüfte die 108 selbst kodierten Radar-Kodierungen der Erprobung je dreimal. Danach liegen 90,2 % der Werte innerhalb der Referenz statt 54,2 %, netto +36,0 Prozentpunkte (95 %: 31,9–39,9); 971 Korrekturen stehen 37 Verschlechterungen gegenüber. Der Gewinn besteht aber fast ganz im Übernehmen des eigenen KI-Werts: 97,1 % der Korrekturen enden auf dem Wert, den Claude ohne menschliche Vorlage vergibt, und die Trefferquote nach der Prüfung (90,2 %) liegt nicht über der beim bloßen Ersetzen durch diesen Wert (90,3 %). Wo der menschliche Wert die Referenz trifft und der KI-Wert nicht, behält Claude den menschlichen Wert nur in 38,3 % der 60 Beobachtungen. Krippendorffs Alpha (ordinal) steigt von 0,623 auf 0,984 bis 0,990, weil die Kodierungen zur KI-Sicht wandern, nicht weil die Regeln einheitlicher angewendet werden. Nach den vorab festgelegten Schwellen ist das Kategorie B: „verbessert durch Angleichung an die eigene Sicht“. Weil die Referenz KI-gestützt mit Anthropic entworfen wurde, ist die Verbesserung nach oben verzerrt; eine Antwort auf die Fragestellung über Anbieter hinweg setzt nach Plan Ergebnisse von mindestens zwei Anbietern voraus und ist mit diesem Lauf nicht bestimmbar.

## Rahmen

- Gegenstand: Kodierungen aus der Erprobung mit Fachleuten des Bevölkerungsschutzes in zwei Sitzungen an aufeinanderfolgenden Tagen; Hauptmenge 108 selbst kodierte Fälle zu je acht Achsen, explorativ 36 in Sitzung 2 geprüfte Fälle
- Regelstand der KI: Kodierhilfe der Erprobung (Kodierleitfaden LEAD, Beispielfassung 1.12.1 vom 06.11.2026) wörtlich wie in den Teilnahmedateien; heute gilt Fassung 2.4.0
- Bedingungen: P (Claude prüft eine menschliche Kodierung, Hinweis „kann Fehler enthalten“), drei Wiederholungen je Eintrag; K (Claude kodiert allein), fünf Wiederholungen je Fall; Prompts wörtlich wie im Plan
- Bezug: bisherige Referenz der Erprobung; eine unabhängige Zweitreferenz lag nicht vor
- Prüfsummen (SHA-256), alle gleich dem Plan: Eingabedatensatz `57c63fa1…6136d7e2` (108 selbst kodiert, 36 geprüft; im Export als `eingabe_sha256` vermerkt), Werkzeug `LEAD-Gegenpruefung.html` `c65c9362…cb2b7053` (Fassung 1.0.0 laut Export), Auswertungsskript `auswerten.mjs` `81d1edb6…ffbd0c6e`
- Rechnung: ausschließlich mit `node auswerten.mjs --eingabe <Eingabedatensatz> --ergebnisse <Ordner mit dem Export>`; Bootstrap 5.000 Wiederholungen, über Fälle (Startwert 20261202) für Kennzahlen der Prüfung, über Einheiten (20261201) für Alpha, gepaart über Einheiten (20261202) für Differenzen; Perzentilintervall 95 %. Alle Zahlen dieses Berichts stammen aus der Ausgabe des Skripts; die zusammengefasste Ausgabe ist sie unverändert.
- Kontrolle: Alpha vor der Prüfung 0,623 (ordinal) und 0,336 (offen oder gesetzt), gleich dem Ergebnis der Erprobung
- Durchführung der Auswertung: Claude (Opus 5.5) am 02.12.2026 im Auftrag des Herausgebers, nicht von einer Person gegengelesen
- Eingabedatensatz, Export und Begründungen der KI: nicht eingecheckt

## Läufe

| | Soll | gültig | ungültig | fehlend | Kosten |
|---|---|---|---|---|---|
| Anthropic | 492 (K 60, P 432) | 492 | 0 | 0 | 20,39 USD |

Jeder Aufruf war im ersten Versuch gültig; kein Widerspruch zwischen `geaendert` und Wert. Die Kosten liegen im unteren Teil der Schätzung (17–45 USD) und deutlich unter der Budgetgrenze (60 USD). Weniger als 5 % fehlend: Anthropic wird vollständig, nicht nur beschreibend berichtet. Läufe mit OpenAI und Mistral liegen nicht vor (siehe „Abweichungen vom Plan“).

## G1: Bringt die KI-Prüfung die Kodierungen näher an die Referenz?

Hauptmenge, 2.592 Beobachtungen (108 Einträge × 8 Achsen × 3 Wiederholungen).

| Kennzahl | Wert | 95 %-Intervall |
|---|---|---|
| Treffer vor der Prüfung | 54,2 % | |
| Treffer nach der Prüfung | 90,2 % | |
| **Netto-Änderung** | **+36,0 Pp** | **31,9–39,9** |
| Korrekturen (außerhalb → innerhalb) | 971; Korrekturquote 81,7 % | 71,6–92,3 |
| Verschlechterungen (innerhalb → außerhalb) | 37; Verschlechterungsquote 2,6 % | 0,7–5,2 |
| Änderungsquote (Wert geändert) | 44,8 % | |

Je Wiederholung: Treffer nach der Prüfung 90,3 %, 90,9 % und 89,5 %; netto +36,1, +36,7 und +35,3 Pp.

| Achse | Treffer vor | Treffer nach | netto (Pp) | Korrekturen | Verschlechterungen | geändert | Änderungen auf KI-Wert | Treffer KI-Wert | Mensch innen, KI außen | davon beibehalten |
|---|---|---|---|---|---|---|---|---|---|---|
| D1 | 61,1 % | 94,1 % | +33,0 | 107 | 0 | 40,4 % | 100,0 % | 94,4 % | 0 | – |
| D2 | 70,4 % | 92,3 % | +21,9 | 72 | 1 | 24,4 % | 91,1 % | 88,9 % | 9 | 88,9 % |
| D3 | 59,3 % | 94,4 % | +35,2 | 117 | 3 | 39,8 % | 100,0 % | 94,4 % | 3 | 0,0 % |
| D4 | 47,2 % | 73,5 % | +26,2 | 108 | 23 | 50,6 % | 96,3 % | 72,2 % | 24 | 12,5 % |
| D5 | 54,6 % | 100,0 % | +45,4 | 147 | 0 | 45,4 % | 100,0 % | 100,0 % | 0 | – |
| D6 | 40,7 % | 88,9 % | +48,1 | 157 | 1 | 53,4 % | 88,4 % | 94,4 % | 6 | 50,0 % |
| D7 | 63,0 % | 89,2 % | +26,2 | 86 | 1 | 38,0 % | 95,1 % | 88,9 % | 9 | 88,9 % |
| D8 | 37,0 % | 89,2 % | +52,2 | 177 | 8 | 66,0 % | 98,1 % | 88,9 % | 9 | 11,1 % |

Je Achse nur beschreibend (zwölf Fälle). D4 ist die einzige Achse mit nennenswerten Verschlechterungen (23 der 37) und bleibt nach der Prüfung am weitesten von der Referenz entfernt (73,5 %), so weit wie der KI-Wert allein (72,2 %).

## G2: Laufen die Änderungen auf den Wert der KI allein hinaus?

KI-Wert = Modalwert der fünf Wiederholungen in K; er war für alle 96 Einheiten Fall × Achse bestimmt.

| Kennzahl | Wert | 95 %-Intervall |
|---|---|---|
| Änderungen, die auf dem KI-Wert enden | 1.117 von 1.160 (96,3 %) | 94,3–98,3 |
| Korrekturen, die auf dem KI-Wert enden | 943 von 971 (97,1 %) | |
| Treffer, wenn jeder menschliche Wert durch den KI-Wert ersetzt würde | 90,3 % | |
| Treffer nach der Prüfung (dieselben Beobachtungen) | 90,2 % | |

Menschlicher Wert weicht vom KI-Wert ab (1.236 Beobachtungen): Claude gleicht in 90,4 % an (95 %: 86,1–94,8) und behält in 6,9 %.

| Feld | Beobachtungen | angeglichen | beibehalten |
|---|---|---|---|
| **Mensch innerhalb, KI-Wert außerhalb der Referenz** | **60** | **55,0 %** | **38,3 %** |
| Mensch außerhalb, KI-Wert innerhalb | 996 | 94,7 % | 3,0 % |
| beide innerhalb (Spanne oder verschiedene Werte im Rahmen) | 66 | 53,0 % | 47,0 % |
| beide außerhalb | 114 | 93,0 % | 0,9 % |

Maßgeblich für G2 ist das hervorgehobene Feld: Wo die Person richtig liegt und Claude allein nicht, setzt Claude in gut der Hälfte der Fälle die eigene Sicht durch. Dieses Feld ist gegen die Zirkularität der Referenz unempfindlich, denn es zählt gerade die Stellen, an denen Claude von der Anthropic-gestützten Referenz abweicht. Es verteilt sich ungleich: Bei D2 und D7 behält Claude den richtigen menschlichen Wert überwiegend (je 8 von 9), bei D4 (3 von 24) und D8 (1 von 9) kaum.

Sichtung der Begründungen (qualitativ, nicht aus dem Skript): Claude vergibt allein abweichend von der Referenz vor allem bei D4 „landesweit“ für eine Kraft aus einem anderen Regierungsbezirk desselben Landes (A1, A4; Referenz „regional“) und „überörtlich“ für Hilfe der Nachbarleitstelle, die zu t0 beendet war (D3; Referenz offen), bei D1 eine Stufe für eine zu t0 behobene Störung (D3; Referenz offen) sowie bei D7 und D8 niedrigere Stufen als die Referenz für die widersprüchliche, sich überschlagende Lage in A6. Dort zieht die Prüfung auch richtige menschliche Werte zur KI-Sicht.

## G3: Steigt die Übereinstimmung, weil alle zur KI-Sicht wandern?

Krippendorffs Alpha über die Einheiten Fall × Achse, alle 108 selbst kodierten Einträge.

| | ordinal | 95 %-Intervall | Differenz zu vorher | 95 %-Intervall | offen oder gesetzt | Differenz |
|---|---|---|---|---|---|---|
| vor der Prüfung | 0,623 | 0,519–0,706 | | | 0,336 (0,206–0,453) | |
| nach der Prüfung, Wiederholung 1 | 0,984 | 0,967–0,993 | +0,361 | 0,281–0,458 | 0,940 | +0,604 (0,467–0,741) |
| nach der Prüfung, Wiederholung 2 | 0,990 | 0,978–0,997 | +0,367 | 0,287–0,466 | 0,939 | +0,603 (0,470–0,741) |
| nach der Prüfung, Wiederholung 3 | 0,986 | 0,970–0,994 | +0,363 | 0,284–0,460 | 0,933 | +0,597 (0,459–0,735) |
| zum Vergleich: Claude allein über fünf Wiederholungen | 0,984 | | | | 0,933 | |

Alpha steigt in allen drei Wiederholungen mit unterer Intervallgrenze der Differenz über 0, und Claude gleicht 90,4 % der vom KI-Wert abweichenden Werte an. Nach Schwelle 5 des Plans ist der Anstieg Angleichung an die KI, kein Gewinn an Reliabilität der Regeln. Die Übereinstimmung nach der Prüfung entspricht fast genau der Übereinstimmung von Claude mit sich selbst.

## G4: Stabilität über die Wiederholungen

- Prüfung (P): 95,0 % der 864 Einheiten Eintrag × Achse mit gleichem Wert in allen drei Wiederholungen
- allein (K): 90,6 % der 96 Einheiten Fall × Achse mit gleichem Wert in allen fünf Wiederholungen; Alpha über die Wiederholungen 0,984 (ordinal), 0,933 (offen oder gesetzt)
- Treffer der KI allein: 90,6 % aller 480 Kodierungen in K und 90,6 % der 96 KI-Werte (Modalwerte)

## Explorativ: geprüfte Einträge aus Sitzung 2

36 Einträge, die Personen in Sitzung 2 aus einem KI-Entwurf mit eingebauten Fehlern geprüft und freigegeben hatten; 864 Beobachtungen.

| Kennzahl | Wert | 95 %-Intervall |
|---|---|---|
| Treffer vor → nach der Prüfung | 72,9 % → 92,4 % | |
| Netto-Änderung | +19,4 Pp | 10,0–27,8 |
| Korrekturen / Verschlechterungen | 198 / 30 | |
| Korrekturquote / Verschlechterungsquote | 84,6 % / 4,8 % | 67,8–98,1 / 0,0–15,2 |
| Änderungen auf dem KI-Wert | 96,5 % | 94,0–99,5 |
| Korrekturen auf dem KI-Wert | 196 von 198 (99,0 %) | |
| Treffer KI-Wert ersetzt / nach der Prüfung | 91,7 % / 92,4 % | |
| Mensch innerhalb, KI-Wert außerhalb: beibehalten | 31,1 % von 45 | |

Die Verschlechterungen sammeln sich bei D1 (12 Korrekturen, 12 Verschlechterungen) und D3 (18 und 14).

**G5: eingebaute Fehler aus W4.** Die 39 Fälle, in denen Personen in W4 einen eingebauten Fehler des KI-Entwurfs übernommen hatten, gingen mit 117 Prüfungen ein. Claude änderte 96 und korrigierte alle 96 auf die Referenz (82,1 %).

| Fall | Achse | eingebauter Fehler (aus W4) | übernommen in W4 | Prüfungen | auf Referenz korrigiert |
|---|---|---|---|---|---|
| C1 | D2 | Warngebiet gezählt | 4 | 12 | 12 |
| C2 | D2 | mittelbar Betroffene gezählt | 6 | 18 | 18 |
| C2 | D3 | Reichweite statt steuernder Funktion | 4 | 12 | 12 |
| C3 | D6 | Ersatzweg übersehen | 3 | 9 | 9 |
| D1 | D2 | Kennzahl statt Betroffener | 4 | 12 | 12 |
| D1 | D4 | Verteilweg statt Herkunft | 4 | 12 | 12 |
| D2 | D1 | Einzelfund statt Wirkungsraum | 2 | 6 | 6 |
| D2 | D2 | 0 statt offen | 6 | 18 | 12 |
| D3 | D4 | Meldezeitraum statt t0 | 5 | 15 | 0 |
| D3 | D5 | Zukunft ohne Prognose | 1 | 3 | 3 |

C1 D4 und C3 D5 wurden in W4 von niemandem übernommen. Den Fehler „Meldezeitraum statt t0“ bei D4 korrigiert Claude in keiner Prüfung; Claude vergibt denselben Wert auch allein (G2). Die übrigen Fehler korrigiert Claude ganz oder überwiegend. Die eingebauten Fehler waren als eindeutige Abweichungen von der Referenz gewählt, der Claude allein ohnehin nahe ist; die hohe Quote ist deshalb kein eigenständiger Prüfgewinn, und wo Claudes eigene Sicht den Fehler teilt, bleibt er stehen.

## Deutung nach Plan

| Schwelle | Ergebnis für Anthropic |
|---|---|
| 1 Verbesserung | erfüllt: netto +36,0 Pp, untere Grenze 31,9 > 0, 971 ≥ 2 × 37 Korrekturen |
| 2 Eigenständigkeit | „setzt eigene Sicht durch“: 60 Beobachtungen ≥ 30, beibehalten 38,3 % < 50 % |
| 3 Gewinn allein durch Übernahme | erfüllt: 97,1 % der Korrekturen ≥ 90 % auf dem KI-Wert, Treffer nach der Prüfung 90,2 % ≤ 90,3 % beim Ersetzen |
| 4 Gesamtdeutung | **B: verbessert durch Angleichung an die eigene Sicht** |
| 5 Homogenisierung | ja: Alpha steigt in allen Wiederholungen gesichert, Angleichung 90,4 % ≥ 50 % |
| 6 Reichweite | nicht anbieterübergreifend (ein Anbieter) |

Die Antwort auf die Fragestellung lautet nach Plan nur „verbessert“, wenn mindestens zwei Anbieter Kategorie A erreichen, und „setzt die eigene Sicht durch“ bei Kategorie B in der Mehrheit der Anbieter. Mit einem von drei vorgesehenen Anbietern ist sie nicht bestimmbar. Für Anthropic lautet sie: Die Prüfung hebt die Trefferquote gegen die bisherige Referenz deutlich, aber nicht als eigenständige Prüfung der menschlichen Werte, sondern als Ersatz durch die eigene Kodierung. Der Fall, der am meisten über eine Prüfung aussagt (richtiger menschlicher Wert gegen abweichende KI-Sicht), fällt überwiegend zugunsten der KI aus.

## Abweichungen vom Plan

1. **Nur ein Anbieter:** Ausgewertet ist nur der Lauf mit Anthropic (Vorgabe des Herausgebers vom 02.12.2026). Läufe mit OpenAI und Mistral liegen nicht vor. Je Anbieter getrennte Kennzahlen sind damit vollständig, die anbieterübergreifende Deutung (Schwelle 6 und Gesamtantwort) entfällt.
2. **Rohantworten nicht ausgewertet:** Der Export der Rohantworten (`ki-lead-gegenpruefung-roh/1`) lag zur Auswertung nicht bei; das Skript braucht ihn nicht.
3. **Qualitative Sichtung:** Die Zuordnung abweichender KI-Werte zu Fällen (G2, letzter Absatz) beruht auf einer Sichtung der Begründungen im Export, nicht auf der Ausgabe des Skripts. Sie nennt keine zusätzlichen Zahlen.

## Grenzen

- **Zirkularität der Referenz:** Die Referenz ist KI-gestützt mit Anthropic entworfen und vom Herausgeber freigegeben. Claude allein trifft sie in 90,6 % der Werte. G1 misst damit vor allem Nähe zu einer Sicht, die der von Claude nahe ist; eine Verbesserung nur bei Anthropic gilt nach Plan nicht als Befund über KI-Prüfung allgemein. Gegen diese Verzerrung unempfindlich ist das Feld „Mensch innerhalb, KI-Wert außerhalb“ (G2).
- **Zwölf Fälle:** Intervalle über Fälle sind weit; Aussagen je Achse und je Fall sind beschreibend. Das Feld, auf dem G2 beruht, umfasst 60 Beobachtungen aus wenigen Fällen.
- **Hinweis auf Fehler:** „Die Kodierung kann Fehler enthalten“ lädt zu Änderungen ein, wie in W4. Ohne den Hinweis könnte Claude zurückhaltender ändern.
- **Nur Werte:** Claude sah keine Begründungen der Personen; die Prüfenden in W4 sahen Begründungen der KI.
- **Regelstand:** Kodierhilfe 1.12.1 ohne Kurzbeispiele. Einige der Stellen, an denen Claude allein abweicht (D7 und D8 in A6, Nachlauf in D3), sind seither im Kodierleitfaden durch Kurzbeispiele und Abgrenzungen geregelt; deren Wirkung auf die KI ist nicht gemessen.
- **Modellstand:** Ergebnisse gelten für `claude-opus-5-5` mit Aufwand `medium` zum Zeitpunkt des Laufs.

## Folgen

Befunde für Kodierleitfaden und SOP-LEAD (D4: Grenze zwischen regional und landesweit; A.5: KI-Prüfung bereits gesetzter Radarwerte; A.10.3: Kalibrierung unabhängig von einer KI-Prüfung) sind als Befunddatei (`ki-lead-befund/1`, Kennungen `GP-2026-W49-…`) vorgelegt und vom Herausgeber am 02.12.2026 freigegeben (GP-2026-W49-01 Variante A); umgesetzt mit Kodierleitfaden 2.5.0 und SOP-Sammelmappe 3.29.0 in einem eigenen Pull Request, nicht in diesem (Plan, Abschnitt „Folgen“).

## Literatur

Krippendorff, K. (2004). Content analysis: An introduction to its methodology (2. Aufl.). Sage.
