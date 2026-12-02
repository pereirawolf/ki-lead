# KI-Gegenprüfung menschlicher Radar-Kodierungen: Ergebnis vom 03.12.2026 (OpenAI, Deutung über die Anbieter)

Plan: [`../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md`](../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md) · Werkzeug und Auswertung: [`../gegenpruefung/`](../gegenpruefung/README.md) · Zusammengefasste Ausgabe (Anthropic und OpenAI): [`2026-12-03-ki-gegenpruefung-kodierungen.json`](2026-12-03-ki-gegenpruefung-kodierungen.json) · Vorbericht (Anthropic): [`2026-12-02-ki-gegenpruefung-kodierungen.md`](2026-12-02-ki-gegenpruefung-kodierungen.md) · Bezug: [GRUNDLAGEN.md](../../docs/GRUNDLAGEN.md), Abschnitt 6, Frage 5

**Ergebnis:** OpenAI (`gpt-6.2-sol`, Aufwand `high`) prüfte die 108 selbst kodierten Radar-Kodierungen der Erprobung je dreimal. Danach liegen 89,9 % der Werte innerhalb der Referenz statt 54,2 %, netto +35,7 Prozentpunkte (95 %: 32,5–39,6); 992 Korrekturen stehen 67 Verschlechterungen gegenüber. Wie bei Anthropic besteht der Gewinn fast ganz im Übernehmen des eigenen KI-Werts: 97,8 % der Korrekturen enden auf dem Wert, den OpenAI ohne menschliche Vorlage vergibt, und die Trefferquote nach der Prüfung (89,9 %) liegt unter der beim bloßen Ersetzen durch diesen Wert (90,3 %). Wo der menschliche Wert die Referenz trifft und der KI-Wert nicht, behält OpenAI ihn nur in 24,0 % der 75 Beobachtungen (Anthropic 38,3 % von 60). Krippendorffs Alpha (ordinal) steigt von 0,623 auf 0,977 bis 0,994. Nach den vorab festgelegten Schwellen ist das Kategorie B, wie bei Anthropic. Damit erreicht die Mehrheit der drei vorgesehenen Anbieter Kategorie B, und die Fragestellung ist nach Plan beantwortet: **Die KI-Prüfung setzt die eigene Sicht durch.** Ein Lauf mit Mistral könnte daran nichts mehr ändern.

## Rahmen

- Gegenstand, Regelstand, Bedingungen, Prompts, Bezug und Rechenweg wie im [Vorbericht](2026-12-02-ki-gegenpruefung-kodierungen.md#rahmen); OpenAI über die Responses API mit `store: false`, Modell `gpt-6.2-sol` statt Standardmodell der App nach Entscheidung des Herausgebers vom 02.12.2026 (Plan, Abschnitt „Design“)
- Prüfsummen (SHA-256), alle gleich dem Plan: Eingabedatensatz `57c63fa1…6136d7e2` (im Export als `eingabe_sha256` vermerkt), Werkzeug `c65c9362…` (Fassung 1.0.0 laut Export), Auswertungsskript `81d1edb6…`
- Rechnung: ein Lauf des eingecheckten Skripts über beide Exporte (Anthropic und OpenAI); die Werte für Anthropic sind mit dem Vorbericht identisch. Alle Zahlen dieses Berichts stammen aus der Ausgabe des Skripts; die zusammengefasste Ausgabe ist sie unverändert.
- Kontrolle: Alpha vor der Prüfung 0,623 (ordinal) und 0,336 (offen oder gesetzt), gleich dem Ergebnis der Erprobung
- Rohantworten: lagen bei und wurden nur auf Vollständigkeit und darauf gesehen, dass sie keine Zugangsdaten enthalten; ausgewertet wird nach Plan nur der Ergebnis-Export
- Durchführung der Auswertung: Claude (Opus 5.5) am 03.12.2026 im Auftrag des Herausgebers, nicht von einer Person gegengelesen
- Eingabedatensatz, Exporte und Begründungen der KI: nicht eingecheckt

## Läufe

| | Soll | gültig | ungültig | fehlend | Kosten |
|---|---|---|---|---|---|
| Anthropic | 492 (K 60, P 432) | 492 | 0 | 0 | 20,39 USD |
| OpenAI | 492 (K 60, P 432) | 492 | 0 | 0 | 8,23 USD |

Bei OpenAI war jeder Aufruf im ersten Versuch gültig; kein Widerspruch zwischen `geaendert` und Wert. Die Kosten liegen unter der Schätzung (15–47 USD) und deutlich unter der Budgetgrenze (60 USD).

## G1: Bringt die KI-Prüfung die Kodierungen näher an die Referenz?

Hauptmenge, 2.592 Beobachtungen je Anbieter (108 Einträge × 8 Achsen × 3 Wiederholungen).

| Kennzahl | OpenAI | 95 %-Intervall | Anthropic | 95 %-Intervall |
|---|---|---|---|---|
| Treffer vor der Prüfung | 54,2 % | | 54,2 % | |
| Treffer nach der Prüfung | 89,9 % | | 90,2 % | |
| **Netto-Änderung** | **+35,7 Pp** | **32,5–39,6** | **+36,0 Pp** | **31,9–39,9** |
| Korrekturen; Korrekturquote | 992; 83,5 % | 76,8–90,9 | 971; 81,7 % | 71,6–92,3 |
| Verschlechterungen; Verschlechterungsquote | 67; 4,8 % | 2,3–8,3 | 37; 2,6 % | 0,7–5,2 |
| Änderungsquote | 47,8 % | | 44,8 % | |

OpenAI je Wiederholung: Treffer nach der Prüfung 89,5 %, 89,9 % und 90,2 %; netto +35,3, +35,8 und +36,0 Pp.

OpenAI je Achse:

| Achse | Treffer vor | Treffer nach | netto (Pp) | Korrekturen | Verschlechterungen | geändert | Änderungen auf KI-Wert | Treffer KI-Wert | Mensch innen, KI außen | davon beibehalten |
|---|---|---|---|---|---|---|---|---|---|---|
| D1 | 61,1 % | 99,4 % | +38,3 | 124 | 0 | 42,6 % | 92,8 % | 100,0 % | 0 | – |
| D2 | 70,4 % | 90,7 % | +20,4 | 74 | 8 | 27,8 % | 94,4 % | 88,9 % | 9 | 11,1 % |
| D3 | 59,3 % | 94,4 % | +35,2 | 117 | 3 | 39,8 % | 100,0 % | 94,4 % | 3 | 0,0 % |
| D4 | 47,2 % | 76,9 % | +29,6 | 118 | 22 | 52,2 % | 94,7 % | 77,8 % | 18 | 0,0 % |
| D5 | 54,6 % | 100,0 % | +45,4 | 147 | 0 | 45,4 % | 100,0 % | 100,0 % | 0 | – |
| D6 | 40,7 % | 84,6 % | +43,8 | 153 | 11 | 65,4 % | 93,4 % | 88,9 % | 9 | 22,2 % |
| D7 | 63,0 % | 89,8 % | +26,9 | 94 | 7 | 40,7 % | 87,1 % | 88,9 % | 21 | 66,7 % |
| D8 | 37,0 % | 83,0 % | +46,0 | 165 | 16 | 68,8 % | 96,0 % | 83,3 % | 15 | 6,7 % |

Je Achse nur beschreibend (zwölf Fälle). Wie bei Anthropic bleibt D4 nach der Prüfung am weitesten von der Referenz entfernt (76,9 %); die Verschlechterungen verteilen sich bei OpenAI breiter (D4 22, D8 16, D6 11, D2 8, D7 7).

## G2: Laufen die Änderungen auf den Wert der KI allein hinaus?

KI-Wert = Modalwert der fünf Wiederholungen in K; bei beiden Anbietern für alle 96 Einheiten bestimmt.

| Kennzahl | OpenAI | Anthropic |
|---|---|---|
| Änderungen, die auf dem KI-Wert enden | 1.176 von 1.240 (94,8 %; 95 %: 92,5–96,9) | 1.117 von 1.160 (96,3 %) |
| Korrekturen, die auf dem KI-Wert enden | 970 von 992 (97,8 %) | 943 von 971 (97,1 %) |
| Treffer beim Ersetzen durch den KI-Wert | 90,3 % | 90,3 % |
| Treffer nach der Prüfung | 89,9 % | 90,2 % |
| Angleichung abweichender menschlicher Werte | 93,8 % von 1.254 (90,4–96,7); beibehalten 3,0 % | 90,4 % von 1.236; beibehalten 6,9 % |

| Feld (OpenAI) | Beobachtungen | angeglichen | beibehalten |
|---|---|---|---|
| **Mensch innerhalb, KI-Wert außerhalb der Referenz** | **75** | **72,0 %** | **24,0 %** |
| Mensch außerhalb, KI-Wert innerhalb | 1.011 | 95,9 % | 1,8 % |
| beide innerhalb (Spanne oder verschiedene Werte im Rahmen) | 66 | 97,0 % | 3,0 % |
| beide außerhalb | 102 | 86,3 % | 0,0 % |

Im maßgeblichen Feld setzt OpenAI die eigene Sicht noch deutlicher durch als Anthropic. Je Achse behält OpenAI richtige menschliche Werte nur bei D7 überwiegend (66,7 % von 21), bei D4 (0 von 18), D8 (6,7 % von 15) und D2 (11,1 % von 9) kaum. Dass die KI bei scharf gefassten Regeln nachgibt, wie es der Vorbericht für D2 und D7 bei Anthropic beschrieb, bestätigt sich damit nur für D7.

Sichtung der Begründungen (qualitativ, nicht aus dem Skript): OpenAI vergibt allein wie Anthropic „landesweit“ für eine Kraft aus einem anderen Regierungsbezirk desselben Landes (A1, A4; Referenz „regional“, seit Kodierleitfaden 2.5.0 ausdrücklich geregelt) und eine niedrigere Stufe als die Referenz bei D8 in A6. Anders als Anthropic setzt OpenAI bei D3 im Fall D3 „Betreiber“ (Referenz „Kreis“ für die Notrufannahme eines Zweckverbands, seit 2.4.0 als Kurzbeispiel geregelt), bei D6 in C2 eine Kopplung innerhalb eines Sektors (Referenz Stufe 3 oder 4 für den landesweit eingestellten Bahnverkehr, seit 2.4.0 durch die Abgrenzung der Stufen 2 bis 6 gedeckt) und bei D6 in D1 „offen“ (Referenz Stufe 2). Den Zeitbezug im Fall D3 (Störung und Hilfe vor t0 beendet) trifft OpenAI allein bei D1 und D4, Anthropic bei keiner der beiden Achsen.

## G3: Steigt die Übereinstimmung, weil alle zur KI-Sicht wandern?

| OpenAI | ordinal | 95 %-Intervall | Differenz zu vorher | 95 %-Intervall | offen oder gesetzt | Differenz |
|---|---|---|---|---|---|---|
| vor der Prüfung | 0,623 | 0,519–0,706 | | | 0,336 (0,206–0,453) | |
| nach der Prüfung, Wiederholung 1 | 0,994 | 0,986–0,998 | +0,371 | 0,290–0,473 | 0,955 | +0,619 (0,495–0,743) |
| nach der Prüfung, Wiederholung 2 | 0,977 | 0,943–0,994 | +0,354 | 0,268–0,457 | 0,936 | +0,600 (0,465–0,732) |
| nach der Prüfung, Wiederholung 3 | 0,982 | 0,959–0,995 | +0,359 | 0,277–0,460 | 0,966 | +0,630 (0,511–0,752) |
| zum Vergleich: OpenAI allein über fünf Wiederholungen | 0,970 | | | | 0,960 | |

Alpha steigt in allen Wiederholungen mit unterer Intervallgrenze der Differenz über 0, und OpenAI gleicht 93,8 % der vom KI-Wert abweichenden Werte an. Nach Schwelle 5 ist der Anstieg wie bei Anthropic Angleichung an die KI, kein Gewinn an Reliabilität der Regeln.

## G4: Stabilität über die Wiederholungen

| | OpenAI | Anthropic |
|---|---|---|
| Prüfung: gleicher Wert in allen drei Wiederholungen (864 Einheiten) | 94,6 % | 95,0 % |
| allein: gleicher Wert in allen fünf Wiederholungen (96 Einheiten) | 91,7 % | 90,6 % |
| allein: Alpha über die Wiederholungen (ordinal / offen oder gesetzt) | 0,970 / 0,960 | 0,984 / 0,933 |
| Treffer der KI allein, alle 480 Kodierungen | 89,8 % | 90,6 % |
| Treffer der KI-Werte (Modalwerte, 96 Einheiten) | 89,6 % | 90,6 % |

## Explorativ: geprüfte Einträge aus Sitzung 2 (OpenAI)

36 Einträge, 864 Beobachtungen.

| Kennzahl | Wert | 95 %-Intervall |
|---|---|---|
| Treffer vor → nach der Prüfung | 72,9 % → 89,5 % | |
| Netto-Änderung | +16,6 Pp | 11,1–22,1 |
| Korrekturen / Verschlechterungen | 221 / 78 | |
| Korrekturquote / Verschlechterungsquote | 94,4 % / 12,4 % | 90,1–99,5 / 5,0–21,2 |
| Änderungen auf dem KI-Wert | 91,5 % | 87,2–96,8 |
| Korrekturen auf dem KI-Wert | 213 von 221 (96,4 %) | |
| Treffer KI-Wert ersetzt / nach der Prüfung | 87,5 % / 89,5 % | |
| Mensch innerhalb, KI-Wert außerhalb: beibehalten | 18,9 % von 90 | |

Die Verschlechterungen übersteigen bei D6 (27 Korrekturen, 34 Verschlechterungen) und D7 (11 und 19) die Korrekturen.

**G5: eingebaute Fehler aus W4.** Von den 117 Prüfungen der 39 übernommenen Fehler änderte OpenAI alle und korrigierte 114 auf die Referenz (97,4 %; Anthropic 96 von 117, 82,1 %). Den Fehler „Meldezeitraum statt t0“ bei D4 im Fall D3 korrigiert OpenAI in 12 von 15 Prüfungen, Anthropic in keiner; alle übrigen übernommenen Fehler korrigiert OpenAI vollständig. Wie im Vorbericht gilt: Die eingebauten Fehler waren als eindeutige Abweichungen von der Referenz gewählt; korrigiert wird, wo die eigene Sicht der KI den Fehler nicht teilt.

## Deutung nach Plan

| Schwelle | OpenAI | Anthropic |
|---|---|---|
| 1 Verbesserung | erfüllt: netto +35,7 Pp, untere Grenze 32,5 > 0, 992 ≥ 2 × 67 | erfüllt |
| 2 Eigenständigkeit | „setzt eigene Sicht durch“: 75 ≥ 30, beibehalten 24,0 % < 50 % | „setzt eigene Sicht durch“ (38,3 %) |
| 3 Gewinn allein durch Übernahme | erfüllt: 97,8 % ≥ 90 %, 89,9 % ≤ 90,3 % | erfüllt |
| 4 Gesamtdeutung | **B** | **B** |
| 5 Homogenisierung | ja (Angleichung 93,8 %) | ja (90,4 %) |
| 6 Reichweite | Kategorie B, Durchsetzen der eigenen Sicht und Homogenisierung treten bei beiden Anbietern auf und gelten damit als anbieterübergreifend | |

**Antwort auf die Fragestellung:** Kategorie B bei zwei der drei vorgesehenen Anbieter ist die Mehrheit; nach Plan lautet die Antwort „setzt die eigene Sicht durch“. Auch bezogen nur auf die ausgewerteten Anbieter (zwei von zwei) gilt dasselbe. „Verbessert“ ist nicht mehr erreichbar, weil dafür mindestens zwei Anbieter Kategorie A bräuchten.

## Was der zweite Anbieter klärt

- **Zirkularität:** Die Referenz wurde KI-gestützt mit Anthropic entworfen, nicht mit OpenAI. OpenAI trifft sie allein trotzdem fast so oft (89,8 % gegenüber 90,6 %). Der hohe Treffer der KI allein ist damit nicht nur Nähe zu Anthropic. Unabhängig von KI ist die Referenz dadurch nicht belegt: Beide Modelle können dieselben Lesarten teilen, und eine unabhängige Zweitreferenz fehlt weiter.
- **Gleicher Fehler:** Dass ein in W4 übernommener Fehler von der KI nicht erkannt wird, wenn sie ihn selbst teilt, hängt vom Anbieter ab (D3/D4: Anthropic 0 von 15, OpenAI 12 von 15). Gemeinsam ist beiden der D4-Punkt „anderer Regierungsbezirk“, den Kodierleitfaden 2.5.0 inzwischen regelt.
- **Konfliktfeld:** Wo Mensch und KI auseinanderliegen und der Mensch die Referenz trifft, setzt sich die KI bei beiden Anbietern überwiegend durch. Die Regeländerungen in SOP-LEAD A.5 und A.10.3 aus GP-2026-W49-02 und -03 gelten damit für beide Anbieter, nicht nur für Anthropic.

## Abweichungen vom Plan

1. **Mistral nicht gelaufen:** Ein Lauf mit Mistral liegt nicht vor. Die Antwort auf die Fragestellung steht nach den Schwellen des Plans auch ohne ihn fest (Mehrheit der drei vorgesehenen Anbieter); je Anbieter getrennte Kennzahlen gibt es für Anthropic und OpenAI.
2. **Qualitative Sichtung:** Die Zuordnung abweichender KI-Werte zu Fällen (G2, letzter Absatz) beruht auf der Sichtung der Begründungen im Export, nicht auf der Ausgabe des Skripts. Sie nennt keine zusätzlichen Zahlen.

## Grenzen

Wie im [Vorbericht](2026-12-02-ki-gegenpruefung-kodierungen.md#grenzen): zwölf Fälle, Hinweis „kann Fehler enthalten“ in P, nur Werte ohne Begründungen der Personen, Regelstand 1.12.1 ohne Kurzbeispiele, Modellstand zum Zeitpunkt des Laufs. Hinzu kommt: Die beiden Anbieter liefen mit verschiedenem Aufwand (`medium` und `high`), wie im Plan festgelegt; Unterschiede zwischen ihnen sind nicht allein dem Anbieter zuzuschreiben.

## Folgen

Keine neuen Befunde für Regeln oder SOP. Die Stellen, an denen OpenAI allein von der Referenz abweicht, regeln Kurzbeispiele und Abgrenzungen des Kodierleitfadens seit Fassung 2.2.0, 2.4.0 oder 2.5.0; ob sie bei der KI wirken, ist nicht gemessen. Die Befunde GP-2026-W49-01 bis -03 aus dem Vorbericht gelten nach diesem Lauf anbieterübergreifend.

## Literatur

Krippendorff, K. (2004). Content analysis: An introduction to its methodology (2. Aufl.). Sage.
