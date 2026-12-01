# Erprobung zur Reliabilität der Radar-Kodierung: Plan vom 13.11.2026

Status: festgelegt am 13.11.2026, eingecheckt vor Beginn der Erprobung · Erprobung mit Fachleuten des Bevölkerungsschutzes in zwei Sitzungen an aufeinanderfolgenden Tagen · Bezug: [GRUNDLAGEN.md](../../docs/GRUNDLAGEN.md), Abschnitt 6, Fragen 2 und 5

## Fragestellungen

| Nr. | Fragestellung | Kennzahl |
|---|---|---|
| W1 | Wie übereinstimmend kodieren Fachleute dieselben Fälle nach dem Kodierleitfaden? | Krippendorffs Alpha (ordinal) |
| W2 | Sind sie sich einig, wann eine Achse offen bleibt? | Alpha „offen oder gesetzt“ (nominal) |
| W3 | Wie oft treffen die Kodierungen die fachliche Referenz? | Anteil innerhalb der Referenz |
| W4 | Werden fehlerhafte Werte in KI-Entwürfen beim Prüfen erkannt oder übernommen? | Übernahmequote; Treffer selbst kodiert gegenüber geprüft |

Übereinstimmung zeigt Zuverlässigkeit, nicht Gültigkeit (Frage 3). W4 ist explorativ.

## Design

- **Einheit:** je Fall genau ein vorgegebener Sachverhalt mit festem t0 und Referenzraum; kodiert wird das Lagenradar D1–D8 (Stufe 0–6 oder offen, wahlweise „unsicher“). Ein anderer Zuschnitt ist damit ausgeschlossen (LS-2026-W43-16).
- **Fälle:** zwölf neu verfasste, vollständig fiktive Kurzfälle, zwei Übungsfälle. Je Achse kommen über die zwölf Fälle mindestens vier Stufen und „offen“ vor. Die Fälle wurden nicht für die Regelarbeit verwendet und gehen nach der Erprobung in den Entwicklungssatz über.
- **Regelstand:** Grundlage ist der Kodierleitfaden in der Beispielfassung 1.12.1 vom 06.11.2026, wie er in den Teilnahmedateien als Kodierhilfe (Kodierfragen, Kernregeln, Stufentexte) hinterlegt ist. Spätere Fassungen des Kodierleitfadens werden für diese Erprobung nicht berücksichtigt.
- **Referenz:** je Fall und Achse Wert, Spanne oder offen mit Begründung nach Kodierleitfaden 1.12.1; KI-gestützt entworfen, fachlich freigegeben vom Herausgeber. Nach den KI-Läufen wurde die Referenz von zwei Fällen korrigiert (`ws2026-d3-notrufstoerung`: Ist-Zustand zu t0; `ws2026-a3-hochwasser-land`: D6 als Spanne), bevor dieser Plan festgelegt wurde.
- **Sitzung 1:** Übung, dann sechs Fälle in zufälliger Reihenfolge, alle selbst kodiert.
- **Sitzung 2:** Gruppen A und B über Kreuz: A kodiert Satz C selbst und prüft KI-Entwürfe zu Satz D, B umgekehrt; Bedingungen im Wechsel, Beginn zufällig. Ergebnisse beider Sitzungen werden erst am Ende von Sitzung 2 gezeigt.
- **KI-Entwürfe:** KI-LEAD-Fallreihe vom 13.11.2026 mit dem Standardprofil Anthropic, ein Lauf je Fall, ohne Websuche (12 Läufe, 7,95 USD; gestartet ohne Plan-Datei mit derselben Konfiguration). In den Entwürfen der Sitzung 2 weichen je Fall genau zwei Werte eindeutig von der Referenz ab; vertretbare Abweichungen der KI wurden auf die Referenz gesetzt, die übrigen Werte und Begründungen sind unverändert. Die Fehlerarten: Trägerebene oder Verteilweg statt Herkunft (D4), Warngebiet oder mittelbar Betroffene gezählt (D2), Kennzahl statt Betroffener (D2), 0 statt offen (D2), Zukunft ohne Prognose (D5), Ersatzweg übersehen (D6), Reichweite statt steuernder Funktion (D3), Einzelfund statt Wirkungsraum (D1), Meldezeitraum statt t0 (D4). Den Teilnehmenden wird vorab nur gesagt, dass KI-Entwürfe Fehler enthalten können; am Ende werden die eingebauten Fehler offengelegt.

## Fälle

- `ws2026-a1-stromausfall-kreis` (A1, Sitzung 1)
- `ws2026-a2-abkochgebot` (A2, Sitzung 1)
- `ws2026-a3-hochwasser-land` (A3, Sitzung 1)
- `ws2026-a4-cyberangriff-kreis` (A4, Sitzung 1)
- `ws2026-a5-auslandsausbruch` (A5, Sitzung 1)
- `ws2026-a6-grossveranstaltung` (A6, Sitzung 1)
- `ws2026-c1-chemiebrand` (C1, Sitzung 2, Satz C)
- `ws2026-c2-sturm-bahn` (C2, Sitzung 2, Satz C)
- `ws2026-c3-waldbrand-munition` (C3, Sitzung 2, Satz C)
- `ws2026-d1-arzneimittelmangel` (D1, Sitzung 2, Satz D)
- `ws2026-d2-asp-grenzraum` (D2, Sitzung 2, Satz D)
- `ws2026-d3-notrufstoerung` (D3, Sitzung 2, Satz D)

Die Inhalte (Fälle, Referenz, KI-Entwürfe, Auswertungswerkzeug) liegen im Workshop-Paket und werden erst nach der Erprobung eingecheckt.

**Workshop-Paket:** `LEAD-Workshop-2026_Paket.zip`, SHA-256 `aa47d31a8e3ac45b4f79b99f21e3f95763dd403ac23f82df87a6cdf7032c90e6`

## Auswertung

- **Hauptkennzahl:** Krippendorffs Alpha (ordinal) über alle selbst kodierten Einheiten Fall × Achse beider Sitzungen, offen als fehlender Wert, mit 95-%-Bootstrap-Intervall (5.000 Wiederholungen über Einheiten, fester Startwert). Rechenweg identisch mit `krippendorffAlphaOrdinal` in `src/pipeline/vergleich.ts`.
- **Beschreibend:** Alpha je Achse (Einheit = Fall) mit Intervall und Zahl der Einheiten; Alpha „offen oder gesetzt“ (nominal); Anteil innerhalb der Referenz je Achse und gesamt; in Sitzung 2 Übernahme der fehlerhaften Werte, Treffer an den Fehlerachsen selbst kodiert gegenüber geprüft, Beibehaltung richtiger Werte, Median der Dauer je Fall; die KI-Kodierungen aller zwölf Fälle getrennt ausgewiesen.
- **Schwellen** (Krippendorff, 2004): Alpha ≥ 0,800 belastbar, ≥ 0,667 vorläufig tragfähig, darunter nicht tragfähig; maßgeblich ist das Intervall.
- **Regeln:** eine Datei je Kennung und Sitzung (bei Doppelungen der spätere Export); unvollständige Dateien gehen mit den vorhandenen Fällen ein; Übungsfälle zählen nicht; Angaben zur Erfahrung nur bei mindestens fünf Personen je Gruppe; kein Gesamtwert über Radarwerte (Kodierleitfaden 1, Regel 8).
- **Ablage:** Exporte und Kennungen bleiben außerhalb des Repositorys; ins Repository gehen dieser Plan, nach der Erprobung das Workshop-Paket und ein zusammengefasster Bericht unter `../ergebnisse/`.

## Folgen

Achsen unter 0,667 oder Fälle mit großer Streuung gehen als Befund in die Kalibrierung nach SOP-LEAD A.10.3 und den Kodierleitfaden, als Befunddatei zur Freigabe; Regeländerungen nicht im Ergebnis-PR. Der Befund zu W4 geht in Frage 5 der Grundlagen ein.

## Vorbehalte

Etwa 14 Personen, fiktive Kurzfälle statt vollständiger Meldungen, Referenz von einer Person, verkürzte Kodierhilfe, Lerneffekt zwischen den Sitzungen. Die Ergebnisse zeigen, wie einheitlich die Regeln nach kurzer Einführung angewendet werden.

## Literatur

Krippendorff, K. (2004). Content analysis: An introduction to its methodology (2. Aufl.). Sage.
