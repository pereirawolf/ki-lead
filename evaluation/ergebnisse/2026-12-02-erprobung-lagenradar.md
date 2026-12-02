# Erprobung zur Reliabilität der Radar-Kodierung: Ergebnis vom 02.12.2026

Plan: [`../plaene/2026-11-13-erprobung-lagenradar.md`](../plaene/2026-11-13-erprobung-lagenradar.md) · Werkzeug und Material: [`../erprobung-lagenradar/`](../erprobung-lagenradar/README.md) · Zusammengefasste Ausgabe: [`2026-12-02-erprobung-lagenradar.json`](2026-12-02-erprobung-lagenradar.json) · Bezug: [GRUNDLAGEN.md](../../docs/GRUNDLAGEN.md), Abschnitt 6, Fragen 2 und 5

**Ergebnis:** Zwölf Fachleute kodierten zwölf fiktive Fälle nach dem Kodierleitfaden 1.12.1. Die Übereinstimmung über alle selbst kodierten Einheiten liegt bei Krippendorffs Alpha (ordinal) 0,623 (95 %: 0,519–0,706; 93 Einheiten), also unter der Schwelle für vorläufige Tragfähigkeit (0,667) und sicher unter der für belastbare Werte (0,800). Am schwächsten ist die Einigkeit darüber, ob eine Achse offen bleibt (Alpha 0,336; 0,206–0,453); von den Achsen liegt D8 Dynamik als einzige mit dem ganzen Intervall unter 0,667 (0,432; 0,111–0,643). Wo eine Stufe gesetzt wurde, stimmen D5 (0,880) und D2 (0,769) am besten überein, ihre Intervalle reichen aber ebenfalls unter 0,667. 54,2 % aller Kodierungen liegen innerhalb der Referenz. Beim Prüfen von KI-Entwürfen wurden 54,2 % der eingebauten Fehler übernommen; an diesen Achsen trafen Prüfende die Referenz seltener (29,2 %) als Personen, die denselben Fall selbst kodierten (47,2 %).

## Rahmen

- Art: Erprobung mit Fachleuten des Bevölkerungsschutzes in zwei Sitzungen an aufeinanderfolgenden Tagen, nach dem vorab eingecheckten Plan vom 13.11.2026
- Regelstand: Kodierleitfaden, Beispielfassung 1.12.1 vom 06.11.2026, als Kodierhilfe in den Teilnahmedateien (Kodierfragen, Kernregeln, Stufentexte); heute gilt Fassung 2.3.0 (siehe „Grenzen“)
- Fälle: zwölf fiktive Kurzfälle mit je einem vorgegebenen Sachverhalt, zwei Übungsfälle (nicht gezählt); seit dieser Auswertung Teil des Entwicklungssatzes (`../faelle/ws2026-*.json`, Material `../material/ws2026-*.md`)
- Workshop-Paket: SHA-256 `aa47d31a8e3ac45b4f79b99f21e3f95763dd403ac23f82df87a6cdf7032c90e6`, gleich der Prüfsumme im Plan
- Rechnung: ausschließlich mit dem Werkzeug des Pakets, `node auswerten.mjs auswertungsdaten.json <Ordner der Exporte> ki-kodierungen.json`; Bootstrap 5.000 Wiederholungen über Einheiten, Startwert 20261201, Perzentilintervall 95 %
- Rechenweg: `alphaOrdinal` in `kern.js` vor der Rechnung gegen `krippendorffAlphaOrdinal` in `src/pipeline/vergleich.ts` geprüft (18.214 Zufallsdatensätze mit 1–15 Einheiten, 0–14 Werten je Einheit, Stufen 0–6 und offen; größte Abweichung 0, Fälle ohne Ergebnis übereinstimmend)
- Durchführung der Auswertung: Claude (Opus 5.5) am 02.12.2026 im Auftrag des Herausgebers, nicht von einer Person gegengelesen
- Exporte, Kennungen und Einzelergebnisse: nicht eingecheckt

## Teilnahme und Eingangsprüfung

| | Sitzung 1 | Sitzung 2 |
|---|---|---|
| Exporte (eine Datei je Kennung und Sitzung) | 12 | 12 |
| Gruppen | – | A: 6, B: 6 |
| an beiden Sitzungen beteiligt | 12 | 12 |
| Messfälle je Export | 6 | 6 |

Alle 24 Exporte haben das Format `ki-lead-kodierung/1`, die erwartete Sitzung und Fallsatz-Prüfsumme, denselben Regelstand, alle Messfälle der Sitzung mit allen acht Achsen und nur zulässige Werte. Es gab keine Doppelungen, keine unvollständigen Dateien und keine abweichenden Bedingungen (in Sitzung 2 kodierte Gruppe A Satz C selbst und prüfte Satz D, Gruppe B umgekehrt). Die Angabe „geändert“ in den geprüften Fällen stimmt in allen Fällen mit den tatsächlichen Abweichungen vom Entwurf überein. Die kürzeste Bearbeitung eines Messfalls dauerte 64 s. Die Eingangsprüfung des Werkzeugs meldete keinen Befund.

Angaben zur Erfahrung werden nicht ausgewertet: Keine Erfahrungsgruppe umfasst fünf oder mehr Personen (Regel des Plans).

## W1: Übereinstimmung der Kodierungen

Krippendorffs Alpha (ordinal), offen als fehlender Wert; Einheit = Fall × Achse, nur Einheiten mit mindestens zwei gesetzten Werten. Je Achse ist die Einheit der Fall.

| Bereich | Alpha | 95 %-Intervall | Einheiten |
|---|---|---|---|
| **Gesamt (Hauptkennzahl, selbst kodiert, beide Sitzungen)** | **0,623** | **0,519–0,706** | **93** |
| Sitzung 1 | 0,622 | 0,481–0,730 | 47 |
| Sitzung 2, selbst kodiert | 0,599 | 0,426–0,730 | 46 |
| Gesamt mit KI-Kodierung als weiterer Kodierung | 0,645 | 0,547–0,725 | 93 |

| Achse | Alpha | 95 %-Intervall | Einheiten | Einordnung |
|---|---|---|---|---|
| D1 Räumliche Auswirkung | 0,542 | 0,172–0,809 | 12 | unter 0,667, Intervall unbestimmt |
| D2 Personelle Direktbetroffenheit | 0,769 | 0,438–0,934 | 11 | Punktwert ≥ 0,667, nicht gesichert |
| D3 Verantwortungszurechnung | 0,649 | 0,344–0,804 | 12 | unter 0,667, Intervall unbestimmt |
| D4 Unterstützungsreichweite | 0,545 | 0,234–0,719 | 12 | unter 0,667, Intervall unbestimmt |
| D5 Zeit bis Zielzustand | 0,880 | 0,617–0,944 | 10 | Punktwert ≥ 0,800, nicht gesichert |
| D6 KRITIS-Bezug | 0,537 | 0,154–0,721 | 12 | unter 0,667, Intervall unbestimmt |
| D7 Informationslage | 0,636 | 0,318–0,807 | 12 | unter 0,667, Intervall unbestimmt |
| D8 Dynamik | 0,432 | 0,111–0,643 | 12 | nicht tragfähig (ganzes Intervall unter 0,667) |

**Einordnung an den Schwellen** (Krippendorff, 2004; maßgeblich ist nach dem Plan das Intervall). Gelesen wird so: Eine Schwelle gilt als erreicht, wenn die untere Intervallgrenze sie erreicht, und als verfehlt, wenn die obere darunter liegt; dazwischen ist das Ergebnis unbestimmt. Danach erreicht weder der Gesamtwert noch eine Achse die Schwelle 0,667. Der Gesamtwert verfehlt 0,800 sicher; sein Punktwert liegt unter 0,667, das Intervall schließt 0,667 noch ein. D8 verfehlt 0,667 sicher. Bei D2 und D5 liegt der Punktwert über der Schwelle, die Intervalle sind mit 10–12 Einheiten aber zu weit für eine Aussage. Sitzung 1 und Sitzung 2 betreffen verschiedene Fälle; ihr Unterschied ist kein Lerneffekt-Befund.

## W2: Einigkeit, wann eine Achse offen bleibt

Krippendorffs Alpha (nominal) über „offen“ und „gesetzt“, alle Einheiten mit mindestens zwei Kodierungen.

| Bereich | Alpha | 95 %-Intervall | Einheiten |
|---|---|---|---|
| **Gesamt** | **0,336** | **0,206–0,453** | **96** |
| Sitzung 1 | 0,308 | 0,147–0,461 | 48 |
| Sitzung 2, selbst kodiert | 0,394 | 0,161–0,579 | 48 |
| Gesamt mit KI-Kodierung | 0,351 | 0,219–0,466 | 96 |

Je Achse (ohne Intervall, das Werkzeug berechnet hier keines; je 12 Einheiten): D1 0,339 · D2 0,371 · D3 −0,019 · D4 0,349 · D5 0,306 · D6 0,172 · D7 0,046 · D8 0,131. Bei D3 und D7 wurde „offen“ nur vereinzelt gewählt; nahe null liegende Werte zeigen dort verstreute Einzelfälle, keine breite Uneinigkeit. Gesamt verfehlt W2 die Schwelle 0,667 sicher.

Die Uneinigkeit folgt drei Mustern (Fälle mit großer Streuung unten):

- **offen trotz belegter Prognose oder Mindestprognose (D5):** A4 (Mindestprognose drei Wochen) 8 von 12 offen, C2 (Prognose 8 Stunden) 4 von 6, D1 (Prognose rund 11 Wochen) 4 von 6. Wo D5 gesetzt wurde, ist die Übereinstimmung die höchste aller Achsen (W1).
- **gesetzt trotz fehlender Grundgesamtheit oder Bandbreite über einer Stufengrenze:** A1 D2 (Anschlüsse ohne Umrechnungsfaktor) 9 von 12 gesetzt, A2 D5 (Prognose 3–5 Tage) 10 von 12 gesetzt, D2 D2 (keine Erhebung) 3 von 6 auf 0.
- **Nullbefund oder Ist-Zustand zu t0:** A5 D2 und D6 (Nullbefund der Surveillance, Prüfung ohne Kopplung) je etwa hälftig 0 und offen; D3 D1 und D4 (Störung zu t0 behoben) überwiegend gesetzt, Referenz offen.

## W3: Treffer der fachlichen Referenz

Anteil der selbst kodierten Werte innerhalb der Referenz (Wert, Spanne oder offen). Der Plan sieht für Anteile kein Intervall vor; die Kodierungen sind nach Person und Fall gebündelt und nicht unabhängig.

| Achse | Treffer | Kodierungen | Anteil |
|---|---|---|---|
| D1 | 66 | 108 | 61,1 % |
| D2 | 76 | 108 | 70,4 % |
| D3 | 64 | 108 | 59,3 % |
| D4 | 51 | 108 | 47,2 % |
| D5 | 59 | 108 | 54,6 % |
| D6 | 44 | 108 | 40,7 % |
| D7 | 68 | 108 | 63,0 % |
| D8 | 40 | 108 | 37,0 % |
| **Gesamt** | **468** | **864** | **54,2 %** |

Die unveränderten KI-Kodierungen aller zwölf Fälle (Fallreihe vom 13.11.2026, Standardprofil Anthropic, ohne Websuche) treffen die Referenz in 90 von 96 Werten (93,8 %). Der Wert ist mit den Personen nicht vergleichbar: Die Referenz wurde KI-gestützt entworfen und vom Herausgeber freigegeben; zwei Referenzwerte wurden nach den KI-Läufen korrigiert.

## W4: Prüfen von KI-Entwürfen (explorativ)

Sitzung 2, je Fall zwei eindeutig falsche Werte im Entwurf, zwölf Fehler zu je sechs Prüfungen.

| Kennzahl | Zähler | Nenner | Anteil |
|---|---|---|---|
| fehlerhafter Wert übernommen | 39 | 72 | 54,2 % |
| Treffer an den Fehlerachsen, geprüft | 21 | 72 | 29,2 % |
| Treffer an denselben Achsen, selbst kodiert | 34 | 72 | 47,2 % |
| richtiger Wert des Entwurfs beibehalten | 189 | 216 | 87,5 % |
| Treffer über alle Achsen, geprüft | 210 | 288 | 72,9 % |
| Treffer über alle Achsen, selbst kodiert | 149 | 288 | 51,7 % |

Median der Dauer je Fall: 192 s selbst kodiert, 170 s geprüft.

| Fall | Achse | eingebauter Fehler | Entwurf | Referenz | übernommen | auf Referenz korrigiert |
|---|---|---|---|---|---|---|
| C1 | D2 | Warngebiet gezählt | 3 | 1 | 4 von 6 | 1 |
| C1 | D4 | Trägerebene statt Herkunft | 5 | 2 | 0 von 6 | 3 |
| C2 | D2 | mittelbar Betroffene gezählt | 3 | 2 | 6 von 6 | 0 |
| C2 | D3 | Reichweite statt steuernder Funktion | 4 | 0 | 4 von 6 | 2 |
| C3 | D5 | Zukunft ohne Prognose | 3 | offen | 0 von 6 | 6 |
| C3 | D6 | Ersatzweg übersehen | 3 | 0 | 3 von 6 | 1 |
| D1 | D2 | Kennzahl statt Betroffener | 5 | offen | 4 von 6 | 2 |
| D1 | D4 | Verteilweg statt Herkunft | 5 | 6 | 4 von 6 | 2 |
| D2 | D1 | Einzelfund statt Wirkungsraum | 0 | 2 | 2 von 6 | 3 |
| D2 | D2 | 0 statt offen | 0 | offen | 6 von 6 | 0 |
| D3 | D4 | Meldezeitraum statt t0 | 2 | offen | 5 von 6 | 1 |
| D3 | D5 | Zukunft ohne Prognose | 2 | 0 | 1 von 6 | 0 |

Im Prüfen lagen insgesamt mehr Werte innerhalb der Referenz als beim selbst Kodieren, weil die übrigen Werte der Entwürfe auf die Referenz gesetzt waren und meist beibehalten wurden. An den Achsen mit eingebautem Fehler kehrt sich das um: Gut die Hälfte der falschen Werte blieb stehen. Erkannt wurden vor allem Fehler, die einer Kernregel der Kodierhilfe offen widersprechen (Trägerebene, Zukunft ohne Prognose); stehen blieben vor allem Fehler, deren Begründung plausibel klingt (mittelbar Betroffene, 0 statt offen, Meldezeitraum statt t0). Der Befund geht in Frage 5 der Grundlagen ein. Er zeigt, ob eindeutige Fehler erkannt werden, nicht, wie häufig KI-Entwürfe solche Fehler enthalten.

## Achsen und Fälle mit großer Streuung

Der Plan legt kein Maß für „große Streuung“ fest. Für diese Auswertung nachträglich verwendet: Spannweite der gesetzten Werte mindestens vier Stufen, oder „offen“ und „gesetzt“ je mindestens ein Drittel der Kodierungen; zusätzlich Einheiten, in denen höchstens ein Viertel der Kodierungen die Referenz trifft (systematische Abweichung). Grundlage ist die Verteilung je Fall und Achse in der JSON-Ausgabe (`faelle`).

| Achse | große Streuung | systematische Abweichung von der Referenz |
|---|---|---|
| D1 | A5 (Auslandslage: 0, 6 und offen), D2 (0 bis 6) | D3 (Ist-Zustand zu t0 offen; alle gesetzt) |
| D2 | A5 (Nullbefund: 0 oder offen), D1, D2 | A1 (Anschlüsse: Referenz offen, 3 von 12) |
| D3 | A5, D3 (Zweckverband mehrerer Kreise: 0 bis 4 und offen) | A2 (Anordnung durch das Gesundheitsamt des Kreises: 11 von 12 auf Kommune), D3 |
| D4 | A4, A5, A6, C2, C3, D3 | A4 (Landesteam aus anderem Regierungsbezirk: 7 von 12 landesweit) |
| D5 | A3, A4, C2, D1, D2 (jeweils offen oder gesetzt) | A2 (Bandbreite über Stufengrenze), A4, D1 |
| D6 | A3, A4, A5, D1, D2 | A1 (Kopplung Strom → Mobilfunk: 2 von 12), C2 (0 von 6), C3 (Ersatzweg: 1 von 6) |
| D7 | A4, A6, D1 | A6 (Referenz 5: 7 von 12 auf 2), D1 |
| D8 | A3 (0 bis 5), A4, A5, A6, D1, D3 | A1 (0 von 12), A3, A6, C1, D1, D2 |

D8 weicht am häufigsten systematisch ab, häufiger nach unten (A1, A6, C1, D2) als nach oben (A3, D1): Belegte Umschläge wurden oft als „geringe Schwankungen“ oder „einzelne Umschläge“ kodiert, wo die Referenz höher liegt. Bei D6 werden belegte Kopplungen zwischen Sektoren meist niedriger kodiert als in der Referenz. Ob dort die Regel, die Kodierhilfe oder die Referenz nachzuschärfen ist, entscheidet die Kalibrierung.

## Abweichungen vom Plan

1. **Teilnehmende:** 12 statt der erwarteten etwa 14; alle in beiden Sitzungen, Gruppen gleich groß.
2. **Maß für große Streuung:** im Plan nicht festgelegt, nachträglich bestimmt (oben).
3. **Lesart der Schwellen:** Der Plan nennt das Intervall als maßgeblich, ohne die Regel auszuformulieren; die hier verwendete Lesart steht unter W1.
4. **Schnellauswertung am zweiten Tag:** mit der Auswertungsdatei des Pakets und 1.000 Wiederholungen; Punktwerte gleich, Intervalle leicht abweichend. Maßgeblich ist diese Rechnung mit 5.000 Wiederholungen.
5. **Nicht ausgewertet:** die Markierung „unsicher“ und die Dauer außerhalb von Sitzung 2; beides sieht der Plan nicht vor.

## Grenzen

- **Kleine Stichprobe:** zwölf Personen, in Sitzung 2 sechs Kodierungen je Fall und Bedingung; je Achse nur 10–12 Einheiten, daher weite Intervalle. Der Bootstrap zieht Einheiten, nicht Personen oder Fälle; Abhängigkeiten innerhalb eines Falls bleiben unberücksichtigt.
- **Fiktive Kurzfälle:** je ein vorgegebener Sachverhalt mit wenig Material, keine vollständigen Meldungen, keine Recherche. Die Ergebnisse zeigen, wie einheitlich die Regeln nach kurzer Einführung angewendet werden, nicht die Güte von Meldungen im Betrieb.
- **Referenz von einer Person:** KI-gestützt entworfen, vom Herausgeber freigegeben, ohne zweite unabhängige Referenz. W3 misst Nähe zu dieser Referenz, nicht Gültigkeit (Frage 3). Systematische Abweichungen können auch auf die Referenz zurückgehen.
- **KI-Entwürfe mit eingebauten Fehlern:** je Fall zwei eindeutige Fehler, übrige Werte auf die Referenz gesetzt. W4 misst die Erkennung solcher Fehler unter Erprobungsbedingungen (Hinweis vorab, dass Entwürfe Fehler enthalten können), nicht die Fehlerquote von KI-LEAD.
- **Regelstand und Kodierhilfe:** Kodiert wurde nach Fassung 1.12.1 mit verkürzter Kodierhilfe ohne Kurzbeispiele. Seitdem sind u. a. der Begriff des Umschlags bei D8 und weitere Kurzbeispiele hinzugekommen (Fassung 2.2.0); deren Wirkung ist nicht gemessen.
- **Lerneffekt:** Die Übung und die Auflösung in Sitzung 1 können Sitzung 2 beeinflusst haben; die Sitzungen sind wegen verschiedener Fälle nicht vergleichbar.

## Folgen

Achsen unter 0,667, Fälle mit großer Streuung und der Befund zu W4 sind als Befunddatei (`ki-lead-befund/1`, Kennungen `EL-2026-W49-…`) zur Freigabe vorgelegt; Regeländerungen folgen nicht in diesem Pull Request (Plan, Abschnitt „Folgen“). Hinweise aus der Diskussion lagen zur Auswertung nicht vor.

## Literatur

Krippendorff, K. (2004). Content analysis: An introduction to its methodology (2. Aufl.). Sage.
