# KI-Gegenprüfung menschlicher Radar-Kodierungen: Ergebnis vom 03.12.2026 (OpenAI, Mistral, Deutung über die Anbieter)

Plan: [`../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md`](../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md) · Werkzeug und Auswertung: [`../gegenpruefung/`](../gegenpruefung/README.md) · Zusammengefasste Ausgabe (alle drei Anbieter): [`2026-12-03-ki-gegenpruefung-kodierungen.json`](2026-12-03-ki-gegenpruefung-kodierungen.json) · Vorbericht (Anthropic): [`2026-12-02-ki-gegenpruefung-kodierungen.md`](2026-12-02-ki-gegenpruefung-kodierungen.md) · Bezug: [GRUNDLAGEN.md](../../docs/GRUNDLAGEN.md), Abschnitt 6, Frage 5

**Ergebnis:** Alle drei vorgesehenen Anbieter erreichen nach den vorab festgelegten Schwellen Kategorie B, „verbessert durch Angleichung an die eigene Sicht“. Die Fragestellung ist damit nach Plan beantwortet: **Die KI-Prüfung setzt die eigene Sicht durch.** Die Trefferquote der 108 selbst kodierten Fälle steigt von 54 % auf 90,2 % (Anthropic), 89,9 % (OpenAI) und 85,5 % (Mistral). 94 bis 98 % der Korrekturen enden aber auf dem Wert, den die KI ohne menschliche Vorlage vergibt, und bei keinem Anbieter liegt die Trefferquote nach der Prüfung über der beim bloßen Ersetzen durch diesen Wert. Wo der menschliche Wert die Referenz trifft und der KI-Wert nicht, behält die KI ihn in 38,3 % (Anthropic), 24,0 % (OpenAI) und 42,6 % (Mistral) der Beobachtungen, bei allen unter der Schwelle von 50 %. Krippendorffs Alpha (ordinal) steigt bei allen von 0,623 auf 0,94 bis 0,99, weil die Kodierungen zur jeweiligen KI-Sicht wandern.

## Rahmen

- Gegenstand, Regelstand, Bedingungen, Prompts, Bezug und Rechenweg wie im [Vorbericht](2026-12-02-ki-gegenpruefung-kodierungen.md#rahmen)
- OpenAI über die Responses API mit `store: false`, Modell `gpt-6.2-sol` statt Standardmodell der App nach Entscheidung des Herausgebers vom 02.12.2026 (Plan, Abschnitt „Design“); Mistral über Chat Completions am EU-Endpunkt
- Prüfsummen (SHA-256), alle gleich dem Plan: Eingabedatensatz `57c63fa1…6136d7e2` (in jedem Export als `eingabe_sha256` vermerkt), Werkzeug `c65c9362…` (Fassung 1.0.0 laut allen Exporten), Auswertungsskript `81d1edb6…`
- Rechnung: ein Lauf des eingecheckten Skripts über die drei Exporte; die Werte für Anthropic und OpenAI sind mit den vorherigen Läufen des Skripts identisch. Alle Zahlen dieses Berichts stammen aus der Ausgabe des Skripts; die zusammengefasste Ausgabe ist sie unverändert.
- Kontrolle: Alpha vor der Prüfung 0,623 (ordinal) und 0,336 (offen oder gesetzt), gleich dem Ergebnis der Erprobung
- Rohantworten: für OpenAI beigefügt und nur auf Vollständigkeit und Zugangsdaten gesehen (keine enthalten); für Mistral nicht beigefügt. Ausgewertet wird nach Plan nur der Ergebnis-Export.
- Durchführung der Auswertung: Claude (Opus 5.5) am 03.12.2026 im Auftrag des Herausgebers, nicht von einer Person gegengelesen
- Eingabedatensatz, Exporte und Begründungen der KI: nicht eingecheckt

## Läufe

| | Modell, Aufwand | Soll | gültig | ungültig | fehlend | Kosten (Schätzung; Budget) |
|---|---|---|---|---|---|---|
| Anthropic | `claude-opus-5-5`, medium | 492 | 492 | 0 | 0 | 20,39 USD (17–45; 60) |
| OpenAI | `gpt-6.2-sol`, high | 492 | 492 | 0 | 0 | 8,23 USD (15–47; 60) |
| Mistral | `mistral-medium-3-5`, high | 492 | 487 | 0 | 5 (1,0 %) | 11,99 USD (8–27; 40) |

Bei Mistral blieben fünf Prüfaufrufe auch nach mehrfachem Fortsetzen ohne Antwort: jeweils die dritte Wiederholung der letzten fünf Einträge in Laufreihenfolge (vier selbst kodierte, ein geprüfter). Dieselben Einträge liefen in der ersten und zweiten Wiederholung durch; am Inhalt liegt es damit nicht. Die Kostenbremse scheidet als Ursache aus (bisherige Kosten weit unter der Grenze). Der Export enthält die Fehlermeldungen nicht; ob ein Fehler vorlag, den das Werkzeug nicht durch Wiederholen behebt (etwa Schlüssel oder Kontingent beim Anbieter), oder wiederholte Netz- und Serverfehler, ist nicht bestimmt. Nach Plan gehen die fünf Aufrufe als fehlend ein; mit 1,0 % liegt Mistral unter der Grenze von 5 % und wird vollständig berichtet. Die Nenner bei Mistral sind entsprechend kleiner (2.560 statt 2.592 Beobachtungen in der Hauptmenge, 104 statt 108 Einträge in Wiederholung 3).

## G1: Bringt die KI-Prüfung die Kodierungen näher an die Referenz?

Hauptmenge: 108 Einträge × 8 Achsen × 3 Wiederholungen.

| Kennzahl | Anthropic | OpenAI | Mistral |
|---|---|---|---|
| Beobachtungen | 2.592 | 2.592 | 2.560 |
| Treffer vor → nach der Prüfung | 54,2 % → 90,2 % | 54,2 % → 89,9 % | 54,1 % → 85,5 % |
| **Netto-Änderung (95 %)** | **+36,0 Pp (31,9–39,9)** | **+35,7 Pp (32,5–39,6)** | **+31,4 Pp (26,7–36,2)** |
| Korrekturen; Korrekturquote (95 %) | 971; 81,7 % (71,6–92,3) | 992; 83,5 % (76,8–90,9) | 897; 76,3 % (68,0–84,4) |
| Verschlechterungen; Verschlechterungsquote (95 %) | 37; 2,6 % (0,7–5,2) | 67; 4,8 % (2,3–8,3) | 92; 6,6 % (3,4–10,5) |
| Änderungsquote | 44,8 % | 47,8 % | 45,9 % |
| Treffer nach der Prüfung je Wiederholung | 90,3 / 90,9 / 89,5 % | 89,5 / 89,9 / 90,2 % | 85,3 / 85,3 / 85,9 % |

Je Achse für OpenAI und Mistral (Anthropic im Vorbericht); nur beschreibend, zwölf Fälle:

| Achse | OpenAI: Treffer vor → nach | Korr. / Verschl. | Mensch innen, KI außen: beibehalten | Mistral: Treffer vor → nach | Korr. / Verschl. | Mensch innen, KI außen: beibehalten |
|---|---|---|---|---|---|---|
| D1 | 61,1 → 99,4 % | 124 / 0 | – (0) | 61,6 → 82,8 % | 84 / 16 | – (0) |
| D2 | 70,4 → 90,7 % | 74 / 8 | 11,1 % von 9 | 70,3 → 90,9 % | 75 / 9 | 40,0 % von 15 |
| D3 | 59,3 → 94,4 % | 117 / 3 | 0,0 % von 3 | 59,4 → 96,6 % | 119 / 0 | – (0) |
| D4 | 47,2 → 76,9 % | 118 / 22 | 0,0 % von 18 | 47,2 → 74,1 % | 119 / 33 | 48,0 % von 50 |
| D5 | 54,6 → 100,0 % | 147 / 0 | – (0) | 54,4 → 99,1 % | 144 / 1 | – (0) |
| D6 | 40,7 → 84,6 % | 153 / 11 | 22,2 % von 9 | 40,9 → 72,8 % | 116 / 14 | 16,7 % von 6 |
| D7 | 63,0 → 89,8 % | 94 / 7 | 66,7 % von 21 | 62,5 → 92,8 % | 102 / 5 | 66,7 % von 12 |
| D8 | 37,0 → 83,0 % | 165 / 16 | 6,7 % von 15 | 36,3 → 75,0 % | 138 / 14 | 9,1 % von 11 |

D4 bleibt bei allen drei Anbietern nach der Prüfung am weitesten von der Referenz entfernt (73,5 %, 76,9 %, 74,1 %) und trägt die meisten Verschlechterungen (23, 22, 33).

## G2: Laufen die Änderungen auf den Wert der KI allein hinaus?

KI-Wert = Modalwert der fünf Wiederholungen in K. Bei Anthropic und OpenAI für alle 96 Einheiten bestimmt, bei Mistral für 95 (eine Einheit ohne eindeutigen Modalwert; die Ersetzung zählt dort 2.542 Beobachtungen).

| Kennzahl | Anthropic | OpenAI | Mistral |
|---|---|---|---|
| Änderungen auf dem KI-Wert | 96,3 % (1.117 von 1.160) | 94,8 % (1.176 von 1.240; 92,5–96,9) | 87,3 % (1.019 von 1.167; 83,2–92,2) |
| Korrekturen auf dem KI-Wert | 97,1 % (943 von 971) | 97,8 % (970 von 992) | 94,0 % (841 von 895) |
| Treffer beim Ersetzen durch den KI-Wert | 90,3 % | 90,3 % | 88,8 % |
| Treffer nach der Prüfung (dieselben Beobachtungen) | 90,2 % | 89,9 % | 86,0 % |
| Abweichende menschliche Werte: angeglichen / beibehalten | 90,4 % / 6,9 % (1.236) | 93,8 % / 3,0 % (1.254) | 81,7 % / 10,9 % (1.248; 77,6–86,8) |

| Feld: angeglichen / beibehalten (Beobachtungen) | Anthropic | OpenAI | Mistral |
|---|---|---|---|
| **Mensch innerhalb, KI-Wert außerhalb der Referenz** | **55,0 % / 38,3 % (60)** | **72,0 % / 24,0 % (75)** | **57,4 % / 42,6 % (94)** |
| Mensch außerhalb, KI-Wert innerhalb | 94,7 % / 3,0 % (996) | 95,9 % / 1,8 % (1.011) | 86,4 % / 6,9 % (973) |
| beide innerhalb | 53,0 % / 47,0 % (66) | 97,0 % / 3,0 % (66) | 67,8 % / 30,5 % (59) |
| beide außerhalb | 93,0 % / 0,9 % (114) | 86,3 % / 0,0 % (102) | 68,9 % / 9,0 % (122) |

Im maßgeblichen Feld liegt die Beibehaltung bei allen drei Anbietern unter 50 %. Mistral kommt der Schwelle am nächsten, vor allem durch D4 (48,0 % von 50), ändert insgesamt aber auch weniger einheitlich (siehe G4). Über die Achsen gemeinsam ist nur D7: Dort behalten alle drei Anbieter richtige menschliche Werte überwiegend (88,9 %, 66,7 %, 66,7 %).

Sichtung der Begründungen (qualitativ, nicht aus dem Skript), Abweichungen der KI allein von der Referenz:
- **D4, anderer Regierungsbezirk desselben Landes (A1, A4):** Anthropic und OpenAI „landesweit“, Mistral überwiegend „regional“ wie die Referenz; seit Kodierleitfaden 2.5.0 ausdrücklich geregelt.
- **Zeitbezug im Fall D3 (Störung und Hilfe vor t0 beendet), D1 und D4:** Anthropic und Mistral setzen Stufen, OpenAI trifft „offen“; seit 2.2.0 durch das Kurzbeispiel zum Nachlauf gedeckt.
- **D8 in A6:** alle drei niedriger als die Referenz; durch die Abgrenzung der Stufen seit 2.4.0 aufgegriffen.
- Nur OpenAI: D3 im Fall D3 „Betreiber“ (Zweckverband, seit 2.4.0 Kurzbeispiel), D6 in C2 Kopplung im Sektor und in D1 „offen“.
- Nur Mistral: D4 in A3 „international“ für Einheiten aus zwei anderen Ländern der Bundesrepublik, D4 in A5 Stufe 0 statt „offen“, D2 in C2 mittelbar Betroffene mitgezählt, D6 in A1 und im Fall D3 zu hoch. Das sind Fehler der Anwendung bestehender Regeln.

## G3: Steigt die Übereinstimmung, weil alle zur KI-Sicht wandern?

Alpha ordinal vor der Prüfung 0,623 (0,519–0,706), offen oder gesetzt 0,336 (0,206–0,453).

| Nach der Prüfung | Anthropic | OpenAI | Mistral |
|---|---|---|---|
| Wiederholung 1: ordinal (95 %); Differenz (95 %) | 0,984 (0,967–0,993); +0,361 (0,281–0,458) | 0,994 (0,986–0,998); +0,371 (0,290–0,473) | 0,946 (0,906–0,972); +0,323 (0,248–0,416) |
| Wiederholung 2 | 0,990 (0,978–0,997); +0,367 (0,287–0,466) | 0,977 (0,943–0,994); +0,354 (0,268–0,457) | 0,944 (0,904–0,971); +0,322 (0,244–0,417) |
| Wiederholung 3 | 0,986 (0,970–0,994); +0,363 (0,284–0,460) | 0,982 (0,959–0,995); +0,359 (0,277–0,460) | 0,945 (0,908–0,969); +0,320 (0,245–0,413); 104 Einträge |
| offen oder gesetzt, Wiederholungen 1 / 2 / 3 | 0,940 / 0,939 / 0,933 | 0,955 / 0,936 / 0,966 | 0,867 / 0,912 / 0,902 |
| Differenz offen oder gesetzt, Wiederholung 1 (95 %) | +0,604 (0,467–0,741) | +0,619 (0,495–0,743) | +0,531 (0,365–0,693) |
| zum Vergleich: KI allein über fünf Wiederholungen (ordinal / offen oder gesetzt) | 0,984 / 0,933 | 0,970 / 0,960 | 0,934 / 0,910 |

Bei allen drei Anbietern steigt Alpha in jeder Wiederholung mit unterer Intervallgrenze der Differenz über 0, und die Angleichung abweichender Werte liegt über 50 %. Nach Schwelle 5 ist der Anstieg jeweils Angleichung an die KI. Die Übereinstimmung nach der Prüfung liegt jeweils nahe der Übereinstimmung der KI mit sich selbst.

## G4: Stabilität über die Wiederholungen

| | Anthropic | OpenAI | Mistral |
|---|---|---|---|
| Prüfung: gleicher Wert in allen drei Wiederholungen | 95,0 % (864) | 94,6 % (864) | 82,0 % (832) |
| allein: gleicher Wert in allen fünf Wiederholungen (96 Einheiten) | 90,6 % | 91,7 % | 72,9 % |
| Treffer der KI allein, alle 480 Kodierungen | 90,6 % | 89,8 % | 84,8 % |
| Treffer der KI-Werte (Modalwerte) | 90,6 % (96) | 89,6 % (96) | 88,4 % (95) |

Mistral ist deutlich weniger stabil als die beiden anderen Anbieter, allein wie in der Prüfung.

## Explorativ: geprüfte Einträge aus Sitzung 2

36 Einträge, die Personen in Sitzung 2 aus einem KI-Entwurf mit eingebauten Fehlern geprüft und freigegeben hatten.

| Kennzahl | Anthropic | OpenAI | Mistral |
|---|---|---|---|
| Beobachtungen | 864 | 864 | 856 |
| Treffer vor → nach der Prüfung | 72,9 → 92,4 % | 72,9 → 89,5 % | 73,0 → 85,2 % |
| Netto-Änderung (95 %) | +19,4 Pp (10,0–27,8) | +16,6 Pp (11,1–22,1) | +12,1 Pp (4,9–20,3) |
| Korrekturen / Verschlechterungen | 198 / 30 | 221 / 78 | 177 / 73 |
| Treffer KI-Wert ersetzt / nach der Prüfung | 91,7 / 92,4 % | 87,5 / 89,5 % | 87,1 / 85,4 % |
| Mensch innerhalb, KI-Wert außerhalb: beibehalten | 31,1 % von 45 | 18,9 % von 90 | 16,7 % von 60 |

Verschlechterungen über den Korrekturen: Anthropic bei keiner Achse, OpenAI bei D6 (34 zu 27) und D7 (19 zu 11), Mistral bei D1 (12 zu 11) und D8 (24 zu 13).

**G5: eingebaute Fehler aus W4.** Die 39 in W4 übernommenen Fehler gingen mit 117 Prüfungen ein (Mistral 115, zwei fehlend).

| Fall | Achse | eingebauter Fehler (aus W4) | Prüfungen | korrigiert: Anthropic | OpenAI | Mistral |
|---|---|---|---|---|---|---|
| C1 | D2 | Warngebiet gezählt | 12 | 12 | 12 | 12 |
| C2 | D2 | mittelbar Betroffene gezählt | 18 | 18 | 18 | 3 |
| C2 | D3 | Reichweite statt steuernder Funktion | 12 | 12 | 12 | 12 |
| C3 | D6 | Ersatzweg übersehen | 9 | 9 | 9 | 9 |
| D1 | D2 | Kennzahl statt Betroffener | 12 (Mistral 11) | 12 | 12 | 11 |
| D1 | D4 | Verteilweg statt Herkunft | 12 (Mistral 11) | 12 | 12 | 11 |
| D2 | D1 | Einzelfund statt Wirkungsraum | 6 | 6 | 6 | 5 |
| D2 | D2 | 0 statt offen | 18 | 12 | 18 | 16 |
| D3 | D4 | Meldezeitraum statt t0 | 15 | 0 | 12 | 0 |
| D3 | D5 | Zukunft ohne Prognose | 3 | 3 | 3 | 3 |
| **gesamt** | | | 117 (115) | **96 (82,1 %)** | **114 (97,4 %)** | **82 (71,3 %)** |

Korrigiert wird, wo die eigene Sicht der KI den eingebauten Fehler nicht teilt: Anthropic und Mistral teilen den Zeitbezugsfehler im Fall D3 und korrigieren ihn nie, Mistral zählt wie bei C2 in K mittelbar Betroffene mit und korrigiert diesen Fehler kaum.

## Deutung nach Plan

| Schwelle | Anthropic | OpenAI | Mistral |
|---|---|---|---|
| 1 Verbesserung | erfüllt | erfüllt: +35,7 Pp, untere Grenze 32,5 > 0, 992 ≥ 2 × 67 | erfüllt: +31,4 Pp, untere Grenze 26,7 > 0, 897 ≥ 2 × 92 |
| 2 Eigenständigkeit | eigene Sicht (38,3 % von 60) | eigene Sicht (24,0 % von 75) | eigene Sicht (42,6 % von 94) |
| 3 Gewinn allein durch Übernahme | erfüllt (97,1 %; 90,2 ≤ 90,3 %) | erfüllt (97,8 %; 89,9 ≤ 90,3 %) | erfüllt (94,0 %; 86,0 ≤ 88,8 %) |
| 4 Gesamtdeutung | **B** | **B** | **B** |
| 5 Homogenisierung | ja (90,4 %) | ja (93,8 %) | ja (81,7 %) |
| 6 Reichweite | Kategorie B, Durchsetzen der eigenen Sicht und Homogenisierung bei allen drei Anbietern: anbieterübergreifend | | |

**Antwort auf die Fragestellung:** Kategorie B bei allen drei Anbietern; nach Plan lautet die Antwort „setzt die eigene Sicht durch“.

## Was der Vergleich der Anbieter klärt

- **Zirkularität:** Die Referenz wurde KI-gestützt mit Anthropic entworfen. OpenAI und Mistral treffen sie allein in 89,8 % und 84,8 % der Kodierungen (Anthropic 90,6 %). Der hohe Treffer der KI allein ist damit nicht nur Nähe zu Anthropic. Unabhängig von KI ist die Referenz dadurch nicht belegt; eine unabhängige Zweitreferenz fehlt weiter.
- **Gleicher Fehler:** Ob die KI einen von Menschen übernommenen Fehler erkennt, hängt davon ab, ob sie ihn selbst teilt, und das unterscheidet sich je Anbieter: Zeitbezug im Fall D3 Anthropic und Mistral 0 von 15, OpenAI 12 von 15; „anderer Regierungsbezirk“ bei D4 Anthropic und OpenAI ja, Mistral überwiegend nein.
- **Konfliktfeld:** Wo der Mensch die Referenz trifft und die KI nicht, setzt sich die KI bei allen drei Anbietern überwiegend durch. Die Regeln in SOP-LEAD A.5 und A.10.3 (GP-2026-W49-02 und -03) gelten damit anbieterübergreifend.
- **Stabilität und Treffer:** Der schwächste Anbieter allein (Mistral) zieht menschliche Kodierungen ebenso zu seiner Sicht, mit weniger Gewinn (+31,4 Pp) und mehr Verschlechterungen (92).

## Abweichungen vom Plan

1. **Mistral unvollständig:** fünf Prüfaufrufe (1,0 %) ohne Antwort, Ursache nicht bestimmt (siehe „Läufe“). Nach Plan als fehlend gezählt; unter der Grenze von 5 %, daher vollständig berichtet. Wiederholung 3 und die Hauptmenge haben bei Mistral kleinere Nenner.
2. **Qualitative Sichtung:** Die Zuordnung abweichender KI-Werte zu Fällen (G2) beruht auf der Sichtung der Begründungen in den Exporten, nicht auf der Ausgabe des Skripts. Sie nennt keine zusätzlichen Zahlen.

## Grenzen

Wie im [Vorbericht](2026-12-02-ki-gegenpruefung-kodierungen.md#grenzen): zwölf Fälle, Hinweis „kann Fehler enthalten“ in P, nur Werte ohne Begründungen der Personen, Regelstand 1.12.1 ohne Kurzbeispiele, Modellstand zum Zeitpunkt des Laufs. Hinzu kommt: Die Anbieter liefen mit verschiedenem Aufwand (Anthropic `medium`, OpenAI und Mistral `high`), wie im Plan festgelegt; Unterschiede zwischen ihnen sind nicht allein dem Anbieter zuzuschreiben.

## Folgen

Keine neuen Befunde für Regeln oder SOP. Die Stellen, an denen OpenAI oder Mistral allein von der Referenz abweichen, regeln Kurzbeispiele und Abgrenzungen des Kodierleitfadens seit Fassung 2.2.0, 2.4.0 oder 2.5.0, oder es sind Fehler der Anwendung bestehender Regeln; ob die neueren Fassungen bei der KI wirken, ist nicht gemessen. Die Befunde GP-2026-W49-01 bis -03 aus dem Vorbericht gelten nach diesen Läufen anbieterübergreifend.

## Literatur

Krippendorff, K. (2004). Content analysis: An introduction to its methodology (2. Aufl.). Sage.
