# Änderungsverlauf Profil „LEAD-Beispiel – Koordinierungsstelle“

Profil-ID `lead.beispiel.koordinierungsstelle`, Inhalte unter CC BY 4.0. Die jüngsten Änderungen stehen zuerst.

**Versionierung:** Die Profilversion in `profil.json` folgt Semantic Versioning. Die erste Stelle ändert sich bei inkompatiblen Schemaänderungen (Meldungen müssen migriert werden), die zweite bei neuen Inhalten oder geänderten Regeln, die dritte bei sprachlichen Korrekturen ohne fachliche Wirkung. Jedes Dokument trägt im Kopf zusätzlich seine eigene Fassung. Jede Profilversion hat außerdem eine Prüfsumme (SHA-256 über alle Dateien), die die App mit jedem KI-Lauf protokolliert; sie unterscheidet auch Stände, die versehentlich ohne neue Versionsnummer veröffentlicht wurden.

**SOP-Änderungen:** Ab Profilversion 1.4.0 stehen Änderungen an der SOP-Sammelmappe ausschließlich im eigenen Verlauf [`sop/CHANGELOG.md`](sop/CHANGELOG.md). Dieser Verlauf nennt dann nur, welche Fassung der Sammelmappe das Profil einbindet.

**Hinweis zur Nachvollziehbarkeit:** Zwischen dem 17. und 18.10.2026 wurden Inhalte geändert, ohne die Profilversion 1.0.0 anzuheben. Diese Änderungen sind in Version 1.1.0 mit Datum und Commit zusammengefasst. Läufe aus diesem Zeitraum lassen sich über die protokollierte Prüfsumme dem genauen Stand im Git-Verlauf zuordnen.

## 2.17.0 – 29.12.2026

Grundlage: Abgleich des Profils mit der LEAD-Systematik; Entscheidungen des Herausgebers vom 28. und 29.12.2026 (Wortlaut freigegeben). Zweite Stelle: neue Regeln; Schema unverändert, bestehende Meldungen bleiben gültig.

- **Kodierleitfaden 2.6.0:** Abschnitt 4, neue Regel „Skalendivergenz“. Bedeutsam ist ein Unterschied zwischen Achsen nur, wenn er etwas über Befassung, Koordination oder Beobachtungsbedarf aussagt; der Abstand der Stufenzahlen wird nicht berechnet.
- **SOP-Sammelmappe 3.33.0:** A.1 Nr. 3 (Prüfanlass), A.5 (vierte Prüffrage, KRITIS-Prüfung im Abschlusscheck), A.4 (Begriff). Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Arbeitsanweisung Erfassung 2.3.0:** 4.4 und Abschnitt 5 verweisen auf die vierte Prüffrage.
- **Darstellungsdatei:** „Skalendivergenz und Einordnung“ statt „Einordnung des Radarbilds“, mit der Frage „Wo fallen die Dimensionen auseinander, und was folgt daraus?“; „Skalendivergenz:“ beginnt in Ausgaben einen eigenen Absatz.
- **Beispiel Orkantief „Ilka“:** Die Meldung der Koordinierungsstelle erläutert die Skalendivergenz; Radarwerte, Beurteilung und Tendenz unverändert.
- Verdichtung 3.1.0 und Kurzfassung 2.5.0 geprüft: kein Anpassungsbedarf. Die Verdichtung übernimmt 4.4 der Erfassung, die Kurzfassung nennt keine Radarachsen. Schema, Kontakte und Bewertungsfälle sind unverändert.

## 2.16.0 – 28.12.2026

Grundlage: Rückmeldung des Herausgebers vom 28.12.2026 zu den vier Analysebereichen, Umfang am selben Tag freigegeben. Zweite Stelle: geänderte Darstellungsdatei; Schema und Regeln unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei, Abschnitte je Sachverhalt:** „Lage & Ereignis“, „Risiken & Auswirkungen“, „Maßnahmen & Handlungsempfehlungen“ und „Abhängigkeiten & Interdependenzen“ stehen als eigene Abschnitte hintereinander, danach Ereignisart und Lagenradar, Bewertung, Kennzahlen und Zeitstrahl. „Lage und Auswirkungen“ entfällt.
- **Darstellungsdatei, Rolle `sv_analysefelder`:** nennt den Block `handlungsbedarf` an dritter Stelle (Profilformat 1.44). Damit enthält die Management Summary wieder den Abschnitt, den die Arbeitsanweisung Kurzfassung verlangt; er fehlte seit 2.0.0.
- **SOP-Sammelmappe 3.32.3:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.16.0).
- Arbeitsanweisungen geprüft (Erfassung 2.2.0, Verdichtung 3.1.0, Kurzfassung 2.5.0): kein Anpassungsbedarf, die Kurzfassung nennt die vier Abschnitte bereits. Kodierleitfaden, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.15.0 – 27.12.2026

Grundlage: Entscheidungen des Herausgebers vom 21.11. und 27.12.2026 zur aufgeräumten Erfassung, zweiter Teil. Zweite Stelle: geänderte Darstellungsdatei; Schema und Regeln unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei, Sachverhalt in Abschnitten:** Offen steht nur die Bezeichnung. Grunddaten, Lage und Auswirkungen, Ereignisart und Lagenradar, Bewertung, Maßnahmen und Empfehlungen sowie Kennzahlen und Zeitstrahl öffnen sich einzeln und nennen zugeklappt ihren Inhalt; Kennung, Bezug und Modulfassung stehen unter „Technische Angaben“. Freiwillige Felder in Analyse, Bewertung und Handlungsbedarf öffnen sich bei Bedarf (Blöcke nach Profilformat 1.43).
- **Darstellungsdatei, Hinweise:** Am Feld steht eine kurze Frage (`hinweis`), der übrige bisherige Text unverändert unter „Mehr dazu“ (`schreibhilfe`).
- **Darstellungsdatei, Fehlanzeige:** Sie folgt aus der Eingangsfrage „Gibt es etwas zu melden?“ statt aus einer eigenen Zeile; ihr Hinweis nennt deshalb nicht mehr, wann sie gilt.
- **SOP-Sammelmappe 3.32.2:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.15.0).
- Arbeitsanweisungen geprüft (Erfassung 2.2.0, Verdichtung 3.1.0, Kurzfassung 2.5.0): kein Anpassungsbedarf, sie nennen keine Schritte der Maske. Kodierleitfaden, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.14.0 – 27.12.2026

Grundlage: Entscheidungen des Herausgebers vom 27.12.2026 zur aufgeräumten Erfassung. Zweite Stelle: geänderte Darstellungsdatei; Schema und Regeln unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei, Schritt 1 „Absender und Zeitpunkt“** (bisher „Meldungsmetadaten“): Blöcke nach Profilformat 1.42. Absender und Meldezeitpunkt stehen vorbelegt als Text mit „Ändern“; Meldezeitraum, Berichtsraum, Bezug zu einer früheren Meldung und Technische Angaben (Zeitzone, Stellenkennung, Kennung der Fassung) öffnen sich bei Bedarf.
- **Darstellungsdatei, Fehlanzeige:** steht im Schritt „Ereignisse und Sachverhalte“ über der Liste statt in Schritt 1.
- **SOP-Sammelmappe 3.32.1:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.14.0).
- Arbeitsanweisungen geprüft (Erfassung 2.2.0, Verdichtung 3.1.0, Kurzfassung 2.5.0): kein Anpassungsbedarf, sie nennen keine Schritte der Maske. Kodierleitfaden, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.13.0 – 25.12.2026

Grundlage: Erfassungstest KW 52 mit Nachtest, Befunddateien `ki-lead-befund_erfassungstest_2026-W52.json` und `ki-lead-befund_erfassungstest_2026-W52-b.json` (Commit `90472f3`), vom Herausgeber am 25.12.2026 freigegeben: zehn Befunde umgesetzt, ET-2026-W52-01 angepasst. Zweite Stelle: geänderte Regeln; Schema und Darstellungsdatei unverändert, bestehende Meldungen bleiben gültig.

- **SOP-LEAD-Sammelmappe 3.32.0:** A.1 Nr. 3 „Kein Sachverhalt“, B04, B07, B09, C07 und C10. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Arbeitsanweisung Erfassung 2.2.0:** 4.3, `eintritt`: Beispiel passt zum Beginn der Wirkung, ein früherer Ursprung steht in `lage_ereignis` und im Zeitstrahl (ET-2026-W52-08, Variante A); Abschnitt 5, „Kein tragfähiger Gegenstand“: Verweis auf A.1 Nr. 3 (ET-2026-W52-01).
- Arbeitsanweisungen Verdichtung und Kurzfassung geprüft: kein Anpassungsbedarf. Kodierleitfaden, Darstellungsdatei, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.12.1 – 25.12.2026

Grundlage: Befunddatei `ki-lead-befund_offen_2026-W52.json` (Sammellauf offener Befunde KW 52/2026, Commit `90472f3`), vom Herausgeber am 25.12.2026 freigegeben: GK-2026-W51-03 und -04. Dritte Stelle: berichtigte Feldhinweise; Schema und Regeln unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei, Kennung:** Der Hinweis nennt sechs Zufallszeichen (bestehende vierstellige bleiben gültig) statt vier; der Satz zur Zuordnung der Zeitstrahlzeilen über die Kennung entfällt, weil der Zeitstrahl im Sachverhalt steht (GK-2026-W51-03).
- **Darstellungsdatei, Pflichtzeiten:** „leer = unbekannt“ entfällt an der Zeit einer Zeitstrahlzeile und am Termin „bis“ einer Frist, auch in der übergreifenden Lage; das Schema verlangt dort eine Angabe (GK-2026-W51-04).
- **SOP-Sammelmappe 3.31.1:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.12.1).
- Arbeitsanweisungen geprüft (Erfassung 2.1.0, Verdichtung 3.1.0, Kurzfassung 2.5.0): kein Anpassungsbedarf (Teil A nur im Gültigkeitsstand geändert, die Feldhinweise wiederholen sie nicht). Kodierleitfaden, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.12.0 – 18.12.2026

Grundlage: Befunddatei `ki-lead-befund_externes-gutachten_2026-W51-inhaltsgerueste.json` (Konsolidierung von sechs externen KI-Gutachten zu den Inhaltsgerüsten der SOP-Sammelmappe, Commit `749b610`), vom Herausgeber am 18.12.2026 freigegeben: 17 Befunde umgesetzt, 3 abgelehnt, 3 zurückgestellt. Zweite Stelle: neue fachliche Inhalte und Statuswechsel in der Sammelmappe; Schema und Darstellungsdatei unverändert, bestehende Meldungen bleiben gültig.

- **SOP-LEAD-Sammelmappe 3.31.0:** 14 Bausteine (C02, C04, C06–C11, C13–C18) mit geprüften Fachgrundlagen, Prüfpfaden und Prüfpunkten zu allen Achsen als Beispielfassung; C03 und C05 ausgebaut, aber weiter Inhaltsgerüst; A.1 Nr. 7 und README verweisen auf den Status im Dateikopf; Quellenregister fortgeschrieben. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf (sie nennen keine Beispielfassungen und wiederholen A.1 Nr. 7 nicht). Kodierleitfaden, Darstellungsdatei, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.11.0 – 17.12.2026

Grundlage: Befunddatei `ki-lead-befund_externes-gutachten_2026-W51.json` (Konsolidierung dreier externer KI-Gutachten zur SOP-Sammelmappe, Commit `749b610`), vom Herausgeber am 17.12.2026 freigegeben: 31 Befunde umgesetzt, EG-2026-W51-30 und -33 abgelehnt. Zweite Stelle: berichtigte Rechtsvoraussetzungen und neue fachliche Inhalte in der Sammelmappe; Schema und Darstellungsdatei unverändert, bestehende Meldungen bleiben gültig.

- **SOP-LEAD-Sammelmappe 3.30.0:** Rechtsvoraussetzungen in B07, B09, B11, B15, C07, C10 und C17 berichtigt; Teil A (A.1 Nr. 2, A.2, A.3, A.4, A.5, A.8.3) klargestellt; C16, B12, B02, C18, C11 und C08 erweitert; Saisonprüfung B09 mit Prüfvermerk; Quellenregister fortgeschrieben. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf (sie verweisen auf Teil A und den Kodierleitfaden und wiederholen die geänderten Regeln nicht). Kodierleitfaden, Darstellungsdatei, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.10.0 – 02.12.2026

Grundlage: Befunddatei `ki-lead-befund_ki-gegenpruefung_2026-W49.json` (Auswertung der KI-Gegenprüfung menschlicher Radar-Kodierungen, Commit `fe03ec9`), vom Herausgeber am 02.12.2026 freigegeben: alle drei Befunde, GP-2026-W49-01 Variante A. Zweite Stelle: geänderte Kodierregel und SOP-Regeln; Schema und Darstellungsdatei unverändert, bestehende Meldungen bleiben gültig.

- **Kodierleitfaden 2.5.0:** D4, Herkunftsort: Hilfe aus einem nicht angrenzenden Kreis oder einem anderen Regierungsbezirk desselben Landes ist regional (Stufe 3), landesweit (Stufe 4) erst bei Kräften aus mehreren Regionen des Landes (GP-2026-W49-01). Die Regel entspricht dem bestehenden Kurzbeispiel zur Landesfachstelle und den Referenzen der Fälle A1 und A4.
- **SOP-LEAD-Sammelmappe 3.29.0:** A.5, KI-Prüfung bereits gesetzter Radarwerte (GP-2026-W49-02); A.10.3, Kalibrierung ohne vorherige KI-Prüfung (GP-2026-W49-03); Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf (sie verweisen auf Kodierleitfaden und Teil A und wiederholen deren Regeln nicht). Darstellungsdatei, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.9.0 – 02.12.2026

Grundlage: Befunddatei `ki-lead-befund_erprobung-lagenradar_2026-W49.json` (Auswertung der Erprobung zur Reliabilität der Radar-Kodierung, Commit `ce146bf`), vom Herausgeber am 02.12.2026 freigegeben: alle sieben Befunde, EL-2026-W49-01 Variante C, EL-2026-W49-02 Variante A ohne Änderung der Referenzen, die übrigen Variante A. Zweite Stelle: geänderte Kodierregeln und neuer Feldhinweis; Schema unverändert, bestehende Meldungen bleiben gültig.

- **Kodierleitfaden 2.4.0:** D3 Anordnung vor Bewältigung und gemeinsame Einrichtungen (EL-2026-W49-05); D5 Bandbreite vor Mindestprognose (EL-2026-W49-04); D6 Abgrenzung der Stufen 2 bis 6 (EL-2026-W49-03); D8 Bezugszeitraum und Abgrenzung der Stufen (EL-2026-W49-02); Kurzbeispiele zu D3, D5, D6 und D7 (EL-2026-W49-03 bis -06).
- **Darstellungsdatei:** Hinweis am Feld „Grund (offen)“ der Radarachsen: offen nur ohne Bezugsgegenstand, ohne Beleg oder bei einer Schätzbandbreite über einer Stufengrenze; Unsicherheit in die Begründung, nicht in den Status (EL-2026-W49-01); gleichlautend in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json`.
- **SOP-LEAD-Sammelmappe 3.28.0:** A.5, Prüfung der Radarwerte eines KI-Entwurfs je Achse (EL-2026-W49-07), und Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf (sie verweisen auf den Kodierleitfaden und wiederholen dessen Regeln nicht). Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert; die Referenzen der Fälle `evaluation/faelle/ws2026-*.json` bleiben auf dem Stand des Kodierleitfadens 1.12.1.

## 2.8.0 – 01.12.2026

Grundlage: Befunddatei `ki-lead-befund_offen_2026-W48.json` (Sammellauf offener Befunde KW 48/2026, Commit `404d1a8`; umgesetzt auf dem Stand nach Profil 2.7.0 und Sammelmappe 3.27.0), vom Herausgeber am 01.12.2026 freigegeben: alle sechs Befunde, KL-2026-W47-02 Variante B, OB-2026-W48-01 und -02 Variante A (App 0.9.13, Profilformat 1.40). Zweite Stelle: geänderte Kodierregeln im Kodierleitfaden; Schema und Darstellungsdatei unverändert, bestehende Meldungen bleiben gültig.

- **Kodierleitfaden 2.3.0:** Kurzbeispiel Nachlauf mit Tendenz „keine Angabe“ (OB-2026-W48-01); Typ „Warnung“ im Zeitstrahl auch für amtliche Risikoeinschätzungen einer Fachbehörde (OB-2026-W48-02).
- **SOP-LEAD-Sammelmappe 3.27.1:** nur Gültigkeitsstand in Teil A (Kodierleitfaden 2.3.0).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf (sie verweisen auf den Kodierleitfaden und wiederholen dessen Regeln nicht). Darstellungsdatei, Schema, Kontakte, Beispiele und Bewertungsfälle sind unverändert; `nur_wenn` (Profilformat 1.40) nutzt dieses Profil nicht.

## 2.7.0 – 01.12.2026

Grundlage: Befunddatei `ki-lead-befund_fristen_2026-W49.json` (Fristenwächter KW 49), FW-2026-W49-01, vom Herausgeber am 01.12.2026 freigegeben (Variante B). Zweite Stelle: neuer Stolperstellenhinweis in einem Baustein.

- **SOP-LEAD-Sammelmappe 3.27.0:** C12 1.3.0 (R10, Prüfvermerk zur Freigabe der Erdölreserve) und Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf (Teil A nur im Gültigkeitsstand geändert). Darstellungsdatei, Schema, Kodierleitfaden, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.6.0 – 22.11.2026

Grundlage: Entscheidungen des Herausgebers vom 21.11.2026 zu Nummern und Verweisen (App 0.9.11, Profilformat 1.39). Zweite Stelle: neue Eingabehilfen; Schema und Regeln unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei, Verweise:** `verweis: "quellen"` an allen Belegfeldern, am Ursprung einer Quelle und an der Quelle eines Kennzahlen-Bausteins; „Zugehörige Empfehlung“ auf die Empfehlungen, „Teilmenge von“ und die Kennzahl eines Bausteins auf die Kennzahlen, „Berichtigt Zeile“ auf den Zeitstrahl, jeweils desselben Sachverhalts bzw. der übergreifenden Lage.
- **Darstellungsdatei, Nummern:** `nummern: "meldung"` am Zeitstrahl (Kodierleitfaden Abschnitt 8.3: Zeilennummern eindeutig in der Meldung); Hinweise der Nummernfelder „Vergibt die App beim Anlegen …“, Belege „über „Hinzufügen …“ gewählt“.
- **SOP-Sammelmappe 3.26.5:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.6.0).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf. Schema, Kodierleitfaden, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.5.0 – 21.11.2026

Grundlage: Rückmeldung und Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“ (App 0.9.10, Profilformat 1.38). Zweite Stelle: geänderte Darstellung; Schema und Regeln unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei, Reihenfolge im Sachverhalt** (`sachverhalte[]`, `reihenfolge`): Bezeichnung, Kennung, Bezug, Eintritt, Bekannt seit, Raum, Analyse, **Fachmodule (Ereignisart, Lagenradar)**, Bewertung, Maßnahmen und Handlungsempfehlungen, Kennzahlen, Zeitstrahl. Das Lagenradar steht damit vor der Beurteilung, wie in der Arbeitsanweisung Erfassung (Abschnitt 4.4); die Regel „nicht aus dem höchsten Radarwert“ bleibt im Hinweis zur Begründung.
- **Darstellungsdatei, Einleitung des Schritts „Ereignisse und Sachverhalte“:** „Kodierleitfaden des Profils“ als Link auf `kodierleitfaden.md`; die Maske öffnet ihn unter der Einleitung.
- **SOP-Sammelmappe 3.26.4:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.5.0).
- Arbeitsanweisungen geprüft: kein Anpassungsbedarf. Schema, Kodierleitfaden, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.4.0 – 21.11.2026

Grundlage: Beratung und Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“, erster von drei Schritten (App 0.9.9). Zweite Stelle: neue und geänderte Eingabehilfen; Schema und Regeln unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei, Leitfragen statt Feldnamen:** Feldhinweise als Fragen, etwa „Was ist nicht bekannt, aber für die Bewertung wichtig?“ (Lücken), „Was sagen die Quellen jeweils?“ (Widersprüche), „Wer verantwortet oder führt die Maßnahme durch?“ (Maßnahmen), „Was wäre hilfreich, das die meldende Stelle allein nicht klären oder lösen kann?“ (Empfehlungen), „Bis wann muss etwas geschehen, damit es noch wirkt?“ (Fristen). Beispiele als Platzhalter (Tendenz, Indikator, Nummern M1, E1, F1, K1, Z1).
- **Darstellungsdatei, Beschriftungen:** „Empfehlung“ statt „Auftrag“ (Feld `auftrag` unverändert), „Fristen“ statt „Handlungsrelevant bis“, „Gilt für“ statt „Bezugsraum und Zeitfenster“, „Einordnung des Radarbilds“ statt „Erläuterung“ in der Bewertung, „Zusammenhang“ statt „Erläuterung“ im Handlungsbedarf, „Nähere Eingrenzung“ statt „Beschreibung“ im Raum und im Berichtsraum, „Verantwortliche Stelle“, „Entwicklung seit Vormeldung“, „Strittiger Punkt“ und „Angaben der Quellen“, „Nachsorge bei“, „Zeitraum des Werts“ statt „Beobachtungszeitraum“, „Geprüfter Umfang“, „Geprüfter Zeitraum“ und „Grundlage“ bei der Fehlanzeige. Die Beschriftungen erscheinen auch in PDF, Rohtabelle und Lagebild.
- **Darstellungsdatei, technische Reste:** Lücken mit eigener Beschriftung (bisher „luecken“ und „Eintrag 1“), Modul `lead-baustein` beschriftet und als von der App gefüllt gekennzeichnet, Spannen einer Kennzahl beschriftet, Hinweis zur Bezugsgröße ohne „verhaeltnis“. Neu `werte`: „Fortschreibung (neuer Stand)“, „Berichtigung (Fehler korrigiert)“, „Verdichtung“, „Teilung“, „Zusammenführung“, „Bestand“, „Kumuliert“, „Kapazität“, „Bedarf“, „Verhältnis“, „Mindestwert“.
- **Darstellungsdatei, Verweise:** Feldhinweise eines Sachverhalts und die übergreifende Kernaussage ohne Abschnitte von Kodierleitfaden und SOP; die Kernregel steht als kurze Frage („Aus der Lage begründen, nicht aus dem höchsten Radarwert“). Den verbindlichen Verweis nach SOP-LEAD A.10.2 trägt die neue Einleitung des Schritts „Ereignisse und Sachverhalte“. Kategorienamen, Stufentexte und der Hinweis zur Quellenrangfolge bleiben.
- **SOP-Sammelmappe 3.26.3:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.4.0).
- Arbeitsanweisungen geprüft (Erfassung 2.1.0, Verdichtung, Kurzfassung): kein Anpassungsbedarf; sie verwenden die Feldnamen, nicht die Beschriftungen. Schema, Kodierleitfaden, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.3.0 – 21.11.2026

Grundlage: Entscheidungen des Herausgebers vom 21.11.2026 zur Gebietssuche: amtliche Ziffernschlüssel für Gebiete in Deutschland (Land 16, Kreis 16072, Gemeinde 16072018), Verzeichnis aus dem Gemeindeverzeichnis GV-ISys (Kern mit Ländern, Regierungsbezirken und Kreisen, Gemeinden nachgeladen), Vorschläge auch für Referenzraum und Raum einer Kennzahl, keine Schlüssel im Fließtext (App 0.9.8). Zweite Stelle: neue Eingabehilfen und eine geänderte Regel der Erfassung; bestehende Meldungen bleiben gültig.

- **Darstellungsdatei:** Gebiete des Absenders, des Berichtsraums und des Raums eines Sachverhalts mit Widget `gebiet` (Gebietssuche, Schlüssel wird gesetzt); Referenzraum und Raum einer Kennzahl mit Widget `gebietsname` (Vorschläge, nur der Name); Hinweise zu Schlüssel und Gebietsliste nach der neuen Regel statt „ISO 3166-2 für Länder (DE-TH)“.
- **Arbeitsanweisung Erfassung 2.1.0:** Gebiete stehen mit ihrem amtlichen Namen in `raum.gebiete`; den Schlüssel lässt die KI weg, die App ergänzt ihn aus dem Gemeindeverzeichnis.
- **Beispiele:** Schlüssel der Länder in Ziffern („16“ statt „DE-TH“), sonst unverändert.
- **SOP-Sammelmappe 3.26.2:** nur Gültigkeitsstand in Teil A (Darstellungsdatei 2.3.0, Arbeitsanweisung Erfassung 2.1.0).
- Schema, Kodierleitfaden, übrige Arbeitsanweisungen, Kontakte und Bewertungsfälle sind unverändert.

## 2.2.2 – 21.11.2026

Grundlage: Entscheidung des Herausgebers vom 21.11.2026 (neue Radarachsen offen, Grund leer; App 0.9.7). Dritte Stelle: technische Vorgabe im Schema ohne fachliche Wirkung; bestehende Meldungen bleiben gültig.

- **Schema:** neu zusammengestellt mit Modul `lead-bevoelkerungsschutz` und der Vorgabe `"default": "offen"` für den Status einer Radarachse (LEAD-Meldung-v2, Nachtrag 15). Eine neu angelegte Achse ist damit offen statt „belegt“ ohne Stufe.
- Darstellungsdatei, Kodierleitfaden, Arbeitsanweisungen, SOP-Sammelmappe, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.2.1 – 20.11.2026

Grundlage: Befunddatei `ki-lead-befund_quellen_2026-W47.json` (Quellenprüfung KW 47), QW-2026-W47-01 bis -07, vom Herausgeber am 20.11.2026 freigegeben. Dritte Stelle: nur Rechercheeinstiege der SOPs und Quellenregister.

- **SOP-LEAD-Sammelmappe 3.26.1:** Rechercheeinstiege in B04, B14, B16, C03 und C10, Quellenregister und Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Darstellungsdatei, Schema, Kodierleitfaden, Arbeitsanweisungen, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 2.2.0 – 20.11.2026

Grundlage: Erfassungstest KW 47/2026 (Befunddatei `ki-lead-befund_erfassungstest_2026-W47.json`, Befunde ET-2026-W47-01 bis -07), vom Herausgeber am 20.11.2026 entschieden; ET-2026-W47-03 in angepasster Fassung (Maßstab ist der Wechsel des Lagezustands, nicht die Planmäßigkeit). Zweite Stelle: geänderte Regeln; bestehende Meldungen bleiben gültig und werden nicht umkodiert.

- **Kodierleitfaden 2.2.0:** Abschnitt 3, D8: „Umschlag“ als belegter Wechsel des Lagezustands im Referenzraum (Gefahr, Betroffenheit oder Versorgung), auch angekündigt oder planmäßig; Schritte des Vorgehens ohne solchen Wechsel zählen nicht; angekündigte und so vollzogene Wechsel tragen allein keine Stufe ab 4 (ET-2026-W47-03). Abschnitt 7: Kurzbeispiel Nachlauf um D3, D4 und D7 ergänzt (ET-2026-W47-02, Variante A).
- **SOP-Sammelmappe 3.26.0:** B04 2.2.0 (ET-2026-W47-06, -07), C08 1.2.0 (ET-2026-W47-04, -05), Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Teil A ändert nur den Gültigkeitsstand. Erfassung (2.0.0), Verdichtung (3.1.0) und Kurzfassung (2.5.0) auf Grundlage von Kodierleitfaden 2.2.0 geprüft, kein Anpassungsbedarf (sie verweisen für Achsenregeln und Kurzbeispiele auf den Kodierleitfaden).
- **Prüfsteine:** Ab KW 47/2026 werden Prüfsteine im gültigen Schema `LEAD-Meldung-v2` erfasst und gekennzeichnet (ET-2026-W47-01; `evaluation/pruefsteine/README.md`); drei Prüfsteine `2026-W47_*` aufgenommen.
- Schema, Darstellungsdatei (Stufentexte unverändert), Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 2.1.1 – 16.11.2026

Grundlage: Entscheidung des Herausgebers vom 16.11.2026: Zeitangaben werden als Wanduhrzeit eingegeben und gelesen, den UTC-Versatz ergänzt die App (App 0.9.5, Grunddesign 1.12, LD-T04). Dritte Stelle: Hinweistexte ohne fachliche Wirkung; Schema und Meldungen unverändert.

- **Darstellungsdatei (Profilversion 2.1.1):** Hinweise der Zeitfelder ohne „UTC-Versatz“, „RFC 3339“ und Beispielwerte im Austauschformat („Tag, Uhrzeit nur, wenn sie belegt ist; leer = unbekannt.“; Meldezeitpunkt „Tag und Uhrzeit in Ortszeit der Meldung“); Hinweis der Zeitzone „Alle Uhrzeiten und Kalendertage dieser Meldung gelten in dieser Zone.“; Platzhalter der Zeitfelder und der Zeitzone entfallen, weil die App dort Datums- und Uhrzeitfelder bzw. eine Auswahl zeigt.
- **SOP-Sammelmappe 3.25.1:** Gültigkeitsstand in Teil A; Einzelheiten im Verlauf `sop/CHANGELOG.md`.

## 2.1.0 – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_schwesterrepos_2026-W46.json`, SR-2026-W46-01 bis -06 (Vorschlag aus STATIS-LEAD, das amtliche Statistik als Kennzahlen-Baustein liefert; App 0.9.3). Entscheidungen des Herausgebers vom 14.11.2026: Prognosen dürfen einen Beobachtungszeitraum nach t0 haben; Bezugsgröße mit optionaler Einheit und Hinweis außerhalb von Verhältniswerten; allgemeine Zählregel in SOP-LEAD A.3; Ausnahme von der Ausschnittregel je Format (`raum_vollstaendig`). SR-2026-W46-07 (Format STATIS-LEAD) ist bis 28.11.2026 zurückgestellt. Zweite Stelle: neue Felder und Regeln, bestehende Meldungen bleiben gültig.

- **Schema:** neu erzeugt aus der Zusammenstellung (Kernschema Nachtrag 14): `kennzahlen[].art` „verhaeltnis“, `kennzahlen[].erhebung` „berechnet“, optional `beobachtungszeitraum`, `bezug` und `vorlaeufig`; ebenso das Eingangsschema.
- **Darstellungsdatei (Profilversion 2.1.0):** Bezeichnungen und Hinweise für Beobachtungszeitraum, Bezugsgröße und Vorläufigkeit; Hinweis der Kennzahlen nennt Beobachtungszeitraum, Verhältniswerte und berechnete Werte.
- **Kodierleitfaden 2.1.0:** Abschnitt 6, Tabelle „Wertzustände und Leerwerte“, Zeile `kennzahlen` mit den neuen Werten und Feldern; „Kennzahlen aus Kennzahlen-Bausteinen“ Regel 1 (Erhebung, Beobachtungszeitraum, Bezugsgröße, Vorläufigkeit unverändert übernehmen), Regel 2 (keine Summen über Beobachtungszeiträume, nie über Verhältniswerte und berechnete Werte), Regel 5 (kein Ausschnitt bei Formaten, die den Raum vollständig abdecken); Schlussabsatz zur Rechenhilfe.
- **Arbeitsanweisung Verdichtung 3.1.0:** Regel 4 mit derselben Zeitbasis einschließlich Beobachtungszeitraum (Prüffrage 3) und neuer Prüffrage 7 (Mengen, keine Verhältniswerte und keine berechneten Werte). Erfassung 2.0.0 und Kurzfassung 2.5.0 geprüft, ohne Anpassungsbedarf (sie verweisen für Kennzahlen auf den Kodierleitfaden).
- **SOP-Sammelmappe 3.25.0:** Teil A, A.3 und Gültigkeitsstand; Einzelheiten im Verlauf `sop/CHANGELOG.md`.

## 2.0.0 – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-06 (Paket 6 des Umstellungsplans: Umstellung der Profile auf LEAD-Meldung-v2 nach `docs/LEAD-MELDUNG-V2.md` Abschnitt 10, App 0.9.0), dazu KL-2026-W45-03 und KL-2026-W45-04 aus `ki-lead-befund_kritis_2026-W45-b.json`. Die Zurückstellung hat der Herausgeber am 14.11.2026 aufgehoben; Entscheidungen vom 14.11.2026: Beispiele pflichtnah überführen, gemeinsame Frist 15.10., 12:00 Uhr für Pflegeheime und Trinkwasser. Erste Stelle, weil Meldungen nach LEAD-Meldung-v1 überführt werden müssen (die App überführt sie beim Einlesen, Migration `lead-meldung-v2`).

- **Schema:** `LEAD-Meldung-v2` (Formatfassung 2.0) aus der Zusammenstellung `formate/lead-meldung-v2/zusammenstellungen/lead-beispiel.json` (Kernschema mit den Modulen `lead-bevoelkerungsschutz` 1.0, Pflicht, und `lead-baustein` 1.0, optional; Ebenen Bund und Land); `meldung.schema.json` ist eine Kopie von `formate/lead-meldung-v2/beispiel/meldung.schema.json`. Eingänge prüft das Profil mit dem Eingangsschema ohne Absendergrenzen (`eingang/meldung.schema.json`, eigene Schemakennung, Profilformat 1.33); das abgeleitete Eingangsschema `LEAD-Meldung-Land-v1` entfällt. `migrationen` nennt LEAD-Meldung-v1 und LEAD-Meldung-Land-v1; Variablen des Absenders als Pfade (`absender.stelle`, `absender.gebiet.name`, `absender.ebene`).
- **Darstellungsdatei (Profilversion 2.0.0):** Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json` mit Schritt „Übergreifende Lage“, ergänzt um die Rolle `sv_bezug`, die Beschriftungen der bisherigen Kennsätze (`kennsaetze`, nur Anzeige und Kopiervorlage), `bewertung_gliederung`, `kurzfassung` und Eingabehilfen für die drei Analysefelder.
- **Kodierleitfaden 2.0.0:** Felder statt Kennsätze in Grundregeln, Abschnitt 4 (Beurteilung und Tendenz mit Begründung in eigenen Feldern) und Abschnitt 5 (Quellen als Einträge mit `zugang`); Abschnitt 6 „Wertzustände und Leerwerte“ mit den Kennzahlregeln aus Fassung 1.14.0; Abschnitt 8 mit Kennung (neue mit sechs Zeichen), Bezug als Objekt mit Art und `meldung_id`, Zeitstrahl je Sachverhalt mit `erstmals_gemeldet`.
- **Arbeitsanweisungen:** Erfassung 2.0.0, Verdichtung 3.0.0 (neue Regel 16 „Übergreifende Lage“) und Kurzfassung 2.5.0 nennen nur noch Felder von LEAD-Meldung-v2; die App fügt deshalb keine Zuordnung der Kennsätze mehr bei. „Von der App beigefügt“ nennt das Ausgabeschema.
- **Kontakte:** Feld `absender.gebiet.name` statt `land`.
- **SOP-Sammelmappe 3.24.0:** Teil A, A.4 auf Felder umgestellt (Tabelle „Kennsätze als Felder“, übergreifende Lage, Grundlage von Fristen anderer Stellen); Einzelheiten im Verlauf `sop/CHANGELOG.md`.
- **Beispiel „Orkantief „Ilka““:** sieben Meldungen mit `scripts/lead-meldung-v2.mjs` überführt und pflichtnah ergänzt: feste `meldung_id`, Zugang jeder Quelle, Ländermeldungen als Eingangsmeldungen mit `meldung_id` in der Meldung der Koordinierungsstelle, Gebiete mit Länderschlüssel, Maßnahmen mit Status (nur wo der Text ihn nennt), Fristen mit Adressat, Grundlage und Empfehlung, Empfehlungen mit Adressat, Bezug mit Art und `meldung_id`, Gründe offener Achsen nach der Prüfreihenfolge. Die Thüringer Meldung trägt Zugang, Gebiete und Handlungsbedarf wie die vervollständigte Formatbeispieldatei. Sachverhaltskennungen und Dateinamen unverändert; erledigte Migrationshinweise entfernt, die Migrationsangabe bleibt.
- **Musterfassung Ilka:** v2-Fassung `evaluation/material/ilka-musterfassung.v2.json` für Management Summary und Prüffall Reparatur (Pläne in neuer Fassung mit neuer Prüfsumme); die v1-Fassung bleibt.

## 1.44.0 – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-05 (Paket 5 des Umstellungsplans: Lagebild und Verdichtung mit Kennzahlen-Bausteinen, App 0.8.2). Die Zurückstellung bis 20.11.2026 hat der Herausgeber am 14.11.2026 aufgehoben; vorab entschieden am 06.11.2026: Regeln im Kodierleitfaden Abschnitt 6, profilneutral; Bausteine mit einem Land als Raum gelten als erfasster Ausschnitt, Vollständigkeit nicht angegeben. Entscheidung vom 14.11.2026: Gegenstände mit Meldequote bleiben je Raum. Zweite Stelle: neue Regeln. Das Profil bleibt auf LEAD-Meldung-v1 (Umstellung mit Paket 6).

- **Kodierleitfaden 1.14.0:** Abschnitt 6 „Kennzahlen aus Kennzahlen-Bausteinen“ ergänzt um überlappende Räume und Summe nur über überschneidungsfreie Räume (Regel 2), Mindestwert in einer Summe (Regel 3), übergeordnete Erhebung mit Meldequote je Raum (Regel 4), Ausschnitt kennzeichnen (Regel 5), Einsatzmeldung je Kennung einmal (Regel 6), Kennzahl als Beleg, keine Kodierung (Regel 7); Schlussabsatz mit Rechenhilfe und Prüfungen der App.
- **Arbeitsanweisung Erfassung 1.12.0:** in 4.3 Absatz „Kennzahlen aus Kennzahlen-Bausteinen“ mit Verweis auf Abschnitt 6 und der Rechenhilfe der App; Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.14.0“.
- **Arbeitsanweisung Verdichtung 2.4.0:** „Material und Rollen“: Kennzahlen-Bausteine sind Material, keine Eingangsmeldungen; Verweis auf Abschnitt 6 und die Rechenhilfe; Kopf auf Kodierleitfaden ab 1.14.0.
- **SOP-LEAD-Sammelmappe 3.23.7:** Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Arbeitsanweisung Kurzfassung 2.4.1 geprüft, kein Anpassungsbedarf (Kennzahlen-Bausteine gehen nicht an die Management Summary).
- Darstellungsdatei, Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.43.0 – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-04 (Paket 4 des Umstellungsplans: KI-Pipeline nach LEAD-Meldung-v2, App 0.8.0), freigegeben vom Herausgeber am 06.11.2026; Entscheidungen vom 03.11.2026 (Kennzahlregeln an einer Stelle, Kodierleitfaden Abschnitt 6) und vom 14.11.2026 (Verschieben schon mit diesem Paket). Zweite Stelle: Regeln stehen jetzt im Profil statt in der App. Das Profil bleibt auf LEAD-Meldung-v1 (Umstellung mit Paket 6).

- **Kodierleitfaden 1.13.0:** Abschnitt 6 mit den Regeln für Kennzahlen aus Kennzahlen-Bausteinen (Thessa, KSNV): unverändert übernehmen, keine Summen über Einheit, Art oder Datenstand (im Übrigen SOP-LEAD A.3), Mindestwert und Teilmenge, Zählort, Beleg; dazu, wie die App abgleicht. Bisher stand der Kern dieser Regeln als Übergangsregel h im Steuerungsblock der App; dort steht jetzt nur der Verweis und die Mechanik. Einleitung und Pflege (Abschnitt 9) nennen den neuen Gegenstand.
- **Arbeitsanweisung Erfassung 1.11.5:** Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.13.0“; Regeln unverändert.
- **SOP-LEAD-Sammelmappe 3.23.6:** Verweis in A.3 und Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Arbeitsanweisung Verdichtung 2.3.0 (Nr. 4 „Zählen und Addieren“ verweist auf A.3) und Kurzfassung 2.4.1 geprüft, kein Anpassungsbedarf.
- Darstellungsdatei, Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.42.2 – 11.11.2026

Grundlage: Entscheidung des Herausgebers vom 11.11.2026 zur Darstellung der Schrittleiste (Grunddesign 1.7, Regel LD-T05; App 0.7.17). Dritte Stelle: nur Beschriftung der Oberfläche, Feldnamen, Schema, Arbeitsanweisungen, Kodierleitfaden und SOP-Texte unverändert.

- **Darstellungsdatei** (`meldung.ui.json`): Schrittnamen „Ereignisse und Sachverhalte“, „Quellen und Referenzen“ und „Prüfen und Exportieren“ (bisher „Ereignisse/Sachverhalte“, „Quellen & Referenzen“, „Prüfen & Exportieren“); Ausfüllhinweis zu „Lage & Ereignis“ nennt den Schritt „Quellen und Referenzen“. Die Feldnamen „Ereignisse/Sachverhalte“ und „Quellen & Referenzen“ bleiben, wie sie in Meldevorlage, SOPs und Kodierleitfaden heißen.
- **SOP-LEAD-Sammelmappe 3.23.5:** Gültigkeitsstand in Teil A (Darstellungsdatei). Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).

## 1.42.1 – 06.11.2026

Grundlage: Sammelbefunddatei `ki-lead-befund_offen_2026-W45.json` (Sammellauf offener Befunde KW 45, Commit `fd452dc`), OB-2026-W45-07, freigegeben vom Herausgeber am 06.11.2026 als Variante A. Anlass: Prüfstein `2026-W43_ebola-kenia-nigeria` (Auslegung der Nullregel (b) ungeklärt), vorgelegt im Erfassungstest KW 43 und in der Konsistenzprüfung KW 44. Dritte Stelle: Präzisierung ohne neue Kodierregel; Schema und Darstellungsdatei unverändert.

- **Kodierleitfaden 1.12.1:** Kurzbeispiel in Abschnitt 7: Bekannte Fälle eines meldepflichtigen Erregers sind entlassen, eine ausdrückliche Fehlanzeige der Surveillance liegt nicht vor – D2 offen; die Entlassung belegt keinen Nullbefund der Erhebung nach Nullregel (b).
- **Arbeitsanweisung Erfassung 1.11.4:** Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.12.1“.
- **SOP-LEAD-Sammelmappe 3.23.4:** Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Verdichtung 2.3.0 und Kurzfassung 2.4.1 geprüft, kein Anpassungsbedarf (sie verweisen für die Achsen auf den Kodierleitfaden).
- Darstellungsdatei, Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.42.0 – 05.11.2026

Grundlage: Befunddatei `ki-lead-befund_lernschleife_2026-W45-b.json` (Nachtrag zur Lernschleife KW 45: vier interne Erfassungsläufe vom 04.11.2026 mit demselben Material, Commit `1395a76`), LS-2026-W45-08, freigegeben vom Herausgeber am 05.11.2026 als Option A. Material, Protokolle und Meldungen der Läufe bleiben intern. Zweite Stelle: neue Regel im Kodierleitfaden.

- **Kodierleitfaden 1.12.0:** Abschnitt 4 nennt die Grundlage der Tendenz: erwartete Entwicklung im Zeitfenster ab t0, getragen von belegtem Verlauf bis t0 oder einer Prognose einer zuständigen Stelle oder Fachbehörde, bei belegter Kopplung auch für Folgesachverhalte; ein Szenario der meldenden Stelle allein trägt keine Tendenz; der Bewertungstext nennt die Grundlage. Ein Kurzbeispiel in Abschnitt 7.
- **Arbeitsanweisung Erfassung 1.11.3:** Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.12.0“; Regeln unverändert.
- **SOP-LEAD-Sammelmappe 3.23.3:** Gültigkeitsstand in Teil A; B05 geprüft und unverändert. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Erfassung (4.4) und Verdichtung 2.3.0 verweisen für Beurteilung und Tendenz auf den Kodierleitfaden und wiederholen die Regel nicht; kein Anpassungsbedarf. Kurzfassung 2.4.1 übernimmt die Tendenz nur.
- Darstellungsdatei, Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.41.0 – 05.11.2026

Grundlage: Entscheidung des Herausgebers vom 05.11.2026 nach dem Anbietervergleich vom 04.11.2026 (AV-2026-W45-01 bis -03) und seiner Folgereihe vom 05.11.2026 (drei interne Erfassungsläufe mit demselben Material, sechs Sachverhalte, ohne Recherche: Läufe 20261105-141838-pyor, -143746-5iuf, -150440-l8af). Material, Laufprotokolle und Inhalte der Läufe bleiben intern; hier stehen nur Kenndaten. Zweite Stelle, weil sich die Modellvorgabe des Profils ändert; Regeln, Schema, Darstellungsdatei und Inhalte bleiben unverändert.

- **Modellvorgabe:** `modelle.vorverarbeitung` jetzt `claude-sonnet-5-5` (bisher `claude-haiku-5-5`), wie Standard-Profil und Vorgabe der App seit App 0.7.13; Aufwand nach der Vorgabe der App „mittel“. Erfassung und Verdichtung unverändert. Einzelheiten im [App-Verlauf](../../CHANGELOG.md).

## 1.40.0 – 05.11.2026

Grundlage: Befunddatei `ki-lead-befund_kritis_2026-W45-b.json` (Umstellung von KRITIS-LEAD auf LEAD-Meldung-v2, Commit `8faa547`), KL-2026-W45-05, freigegeben vom Herausgeber am 05.11.2026. Zweite Stelle: neue Regel im Kodierleitfaden.

- **Kodierleitfaden 1.11.0:** Abschnitt 8.1 nennt die Kennungen der Betreiber (`KRITIS-<Kürzel>-JJJJMMTT-<Zufall>` mit sechsstelligem Zufallsteil, Regel in `docs/AUSTAUSCH.md`, Abschnitt 9): nie als eigene geführt; im Bezug einer Meldung nach LEAD-Meldevorlage 1.2 lässt das Schema nur vierstellige Zufallsteile zu, deshalb steht eine Betreibermeldung bis zur Umstellung auf LEAD-Meldung-v2 nur im Quellenverzeichnis.
- **Arbeitsanweisung Erfassung 1.11.2:** Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.11.0“; Regeln unverändert.
- **SOP-LEAD-Sammelmappe 3.23.2:** Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Verdichtung 2.3.0 und Kurzfassung 2.4.1 auf Grundlage von Kodierleitfaden 1.11.0 geprüft, kein Anpassungsbedarf (die Regeln zu Kennung und Bezug gelten über den Verweis auf Abschnitt 8).
- Darstellungsdatei, Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.39.0 – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_anbietervergleich_2026-W45.json` (Anbietervergleich vom 04.11.2026: je ein interner Erfassungslauf der Standard-Profile von Anthropic, OpenAI und Mistral mit demselben Material, ohne Recherche; Commit `6302c14`), freigegeben vom Herausgeber am 04.11.2026: AV-2026-W45-04 bis -08 angenommen, -09 nicht freigegeben. Material, Laufprotokolle und Inhalte der Läufe bleiben intern. Zweite Stelle, weil der Kodierleitfaden neue Regeln erhält; Schema, Stufentexte und Darstellungsdatei unverändert, bestehende Meldungen werden nicht umkodiert.

Befund aus dem Vergleich: Beurteilung und Zuschnitt der sechs Sachverhalte stimmten bei allen drei Anbietern überein, das Lagenradar streute stark (Anteil offener Achsen 29 bis 73 %, D3 desselben Sachverhalts 0, 2 und 5). Ein Anbieter führte ein Sammeldokument als einzige Quelle; ein anderer setzte D1, D3 und D5 ohne die verlangten Bezugsgegenstände.

- **Kodierleitfaden 1.10.0:** Abschnitt 5: Sammel- und Auswertungsdokumente mit eigenem Eintrag je verwendetem Ursprungsdokument, Kategorie nach Herkunft und „(Eingangsmaterial, enthalten in [Qn])“ (AV-2026-W45-04). D3: Auswahl der Funktion bei mehreren Ebenen (Kernaussage und Beurteilung, sonst staatliche Steuerung vor Betrieb) und Kennzeichnung „D3 Funktion:“, „D3 strukturell:“ oder „D3 Vorsorge:“ (AV-2026-W45-05). Abschnitt 7: drei Kurzbeispiele für Sachverhalte ohne eigenen Schadensraum zu D1, D3 und D5 (AV-2026-W45-06).
- **Arbeitsanweisung Erfassung 1.11.1:** Kopf nennt den Kodierleitfaden ab 1.10.0; Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.10.0“.
- **SOP-LEAD-Sammelmappe 3.23.1:** Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Verdichtung 2.3.0 und Kurzfassung 2.4.1 auf Grundlage von Kodierleitfaden 1.10.0 geprüft, kein Anpassungsbedarf (Verweise „ab Kodierleitfaden 1.8.0“ bleiben zutreffend; die neuen Regeln gelten über den Verweis). Die Prüfmuster der Fallreihe (App 0.7.10, AV-2026-W45-08) setzen die Kennzeichnung nach D3 voraus.
- Darstellungsdatei, Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.38.0 – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_lernschleife_2026-W45.json` (Lernschleife KW 45 zu einem internen Erfassungslauf vom 04.11.2026 mit vorstrukturiertem Analysematerial, Commit `b4d35be`), Entscheidungen des Herausgebers vom 04.11.2026: LS-2026-W45-01, -02, -04, -05 angenommen; -03 und -06 angepasst; -07 abgelehnt. Zweite Stelle, weil sich Regeln der Arbeitsanweisung Erfassung und eine Kodierregel ändern; Schema, Stufentexte und Darstellungsdatei unverändert, bestehende Meldungen werden nicht umkodiert. Material, Laufprotokoll und Rückmeldungen des Laufs bleiben intern.

- **Arbeitsanweisung Erfassung 1.11.0:** 4.3 Redaktionsmaßstab: Der Richtwert ist keine Obergrenze; bei Material mit ausgearbeiteten Maßnahmen und Empfehlungen gehen deren Vollständigkeit und Zuordnung vor, gekürzt wird zuerst die Lagebeschreibung (LS-2026-W45-01). 4.3 Zuschnitt: sachverhaltsübergreifende Teile des Materials (übergreifende Maßnahmen, Entscheidungsbedarfe, Szenarien, offene Fragen) werden den Sachverhalten zugeordnet (LS-2026-W45-03). 5 Kurzantwort: „Nicht übernommen“ nennt auch gekürzte, zusammengefasste oder nicht zugeordnete Materialteile, bei Kennungen im Material nur die Kennungen (LS-2026-W45-02). Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.9.0“.
- **Kodierleitfaden 1.9.0 (LS-2026-W45-04, Option A):** Grundregel 6 und Prüfreihenfolge Schritt 3: Gerundete amtliche Zählangaben („rund“, „etwa“) an einer Stufengrenze tragen die niedrigere, sicher getragene Stufe als Mindestwert; modellierte Schätzungen und Hochrechnungen bleiben unter der Bandbreitenregel. Ein Kurzbeispiel in Abschnitt 7.
- **SOP-LEAD-Sammelmappe 3.23.0:** B05 2.3.0 mit Prüfpunkt zum Zielkonflikt der Teilprofile 5a und 5b (LS-2026-W45-05) und ergänzten Ansprechstellen für 5a (LS-2026-W45-06); Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **LEAD-Meldung-v2 (Folgeaufgabe zu LS-2026-W45-03):** optionales Feld für die sachverhaltsübergreifende Lage in `docs/LEAD-MELDUNG-V2.md`, Abschnitt 13 Nr. 10, für die Umstellung der Profile vorgemerkt.
- **Nicht übernommen:** LS-2026-W45-07 (Zeitmodus „Übungslage“); Übungsläufe bleiben außerhalb des Regelwerks.
- **Prüfvermerk nach A.10.2:** Verdichtung 2.3.0 und Kurzfassung 2.4.1 auf Grundlage von Teil A 3.23.0 und Kodierleitfaden 1.9.0 geprüft, kein Anpassungsbedarf (Verweise „ab Kodierleitfaden 1.8.0“ bleiben zutreffend; die Kodierregel gilt über den Verweis auf Grundregel 6).
- Darstellungsdatei, Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.37.0 – 04.11.2026

Grundlage: Konzeptvorschlag „Querschnittsbaustein C18 – Besondere Belange und Schutzbedarfe von Menschen“, Entscheidungen des Herausgebers vom 04.11.2026 (BB-2026-W45-01 bis -06). Zweite Stelle: neuer Baustein und geänderte Querschnittsprüfung A.9.2; Schema, Darstellungsdatei und Kodierleitfaden unverändert, bestehende Meldungen werden nicht umkodiert.

- **SOP-LEAD-Sammelmappe 3.22.0:** neuer Querschnittsbaustein C18, Neufassung A.9.2, Anschlüsse in A.1 Nr. 2, B05, B06, B08, B10, C09, C11 und C16. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md). `profil.json` bindet `sop/teil-c/C18_besondere-belange-schutzbedarfe.md` ein.
- **Arbeitsanweisung Erfassung 1.10.2:** Bausteine „C01 … C18“; Kopf nennt die Sammelmappe ab 3.22.0.
- **Prüfvermerk nach A.10.2:** Erfassung auf Grundlage von Teil A 3.22.0 geprüft und angepasst (Kennungsbereich). Verdichtung 2.3.0 und Kurzfassung 2.4.1 geprüft, kein Anpassungsbedarf: Sie nennen keine Bausteinliste und keine Querschnittsprüfung im Einzelnen. Kodierleitfaden 1.8.1 unverändert; C18 verweist für D2, D6 und D7 auf ihn.
- **Bewertungsfälle (BB-2026-W45-06):** drei fiktive Prüffälle `sop-belange-stromausfall-heimbeatmung`, `sop-belange-kaeltewelle-wohnungslos` und `sop-belange-evakuierung-assistenz` unter `evaluation/`, Soll-Abdeckung fortgeschrieben (Stand 04.11.2026). Keine KI-Läufe.
- Darstellungsdatei, Schema, Kontakte, Quellenregister und Beispiele sind unverändert.

## 1.36.1 – 02.11.2026

Grundlage: Befunddateien `ki-lead-befund_gesamtkonsistenz_2026-W44-b.json` und `-c.json` (Gesamtkonsistenz nach PR #126, Commit `c5a3205`), freigegeben vom Herausgeber am 01.11.2026. Dritte Stelle: Präzisierung ohne neue Kodierregel; Schema und Darstellungsdatei unverändert.

- **Kodierleitfaden 1.8.1 (GK-2026-W44-09, Option A):** Abschnitt 8.3, Regel 8, nennt, was „dieselbe Quelle“ ist; Kategorie, Zugriff, Datenstand und Zugangsvermerke darf die Fortschreibung nachführen.
- **Arbeitsanweisung Erfassung 1.10.1:** Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.8.1“.
- **SOP-LEAD-Sammelmappe 3.21.1:** Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Verdichtung 2.3.0 und Kurzfassung 2.4.1 geprüft, kein Anpassungsbedarf (Verweise „ab Kodierleitfaden 1.8.0“ bleiben zutreffend).
- Die übrigen Befunde dieser Dateien betreffen Texte der App (0.6.23) und das Profil Lagebild Justiz; Darstellungsdatei, Schema, Kontakte, Quellenregister und Beispiele bleiben unverändert.

## 1.36.0 – 01.11.2026

Grundlage: Befunddatei `ki-lead-befund_gesamtkonsistenz_2026-W44.json` (Gesamtkonsistenzprüfung KW 44, Commit `02a6bd5`), freigegeben vom Herausgeber am 01.11.2026: GK-2026-W44-01 (Option A), -02 (Option A), -05. Zweite Stelle, weil sich die Regeln zum Fristenkennsatz und zur Quellennummerierung bei Fortschreibungen ändern; Schema unverändert, bestehende Meldungen werden nicht umkodiert.

- **Darstellungsdatei, Eingabehilfe „Handlungsrelevant bis:“ (GK-2026-W44-01):** Hinweis „Je Frist eine eigene Zeile, die früheste zuerst.“ statt „Mehrere Fristen in derselben Zeile …“.
- **Kodierleitfaden 1.8.0 (GK-2026-W44-02):** Abschnitt 5 Nummerierung nach erster Nennung nur für die Erstmeldung, bei Fortschreibungen stabile Nummern der eigenen Vormeldung und nächste freie Nummer für neue Quellen; Abschnitt 8.3, Regeln 5 und 8.
- **Arbeitsanweisung Erfassung 1.10.0:** 4.4 je Frist eine eigene Zeile (GK-2026-W44-01); 4.3 Einträge des Quellenverzeichnisses der Vormeldung behalten ihre Nummern (GK-2026-W44-02); Beispielwert `_entstehung.kodierleitfaden` „Kodierleitfaden LEAD 1.8.0“; Kopf nennt Sammelmappe ab 3.21.0, Kodierleitfaden ab 1.8.0 und Verdichtung ab 2.3.0.
- **Arbeitsanweisung Verdichtung 2.3.0:** Regel 8 je Frist eine eigene Zeile (GK-2026-W44-01); Kopf nennt Sammelmappe ab 3.21.0, Kodierleitfaden ab 1.8.0 und Erfassung ab 1.10.0.
- **SOP-LEAD-Sammelmappe 3.21.0:** Teil A, A.4, und Gültigkeitsstand (GK-2026-W44-01, -05). Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Erfassung und Verdichtung auf Grundlage von Teil A 3.21.0 und Kodierleitfaden 1.8.0 geprüft und angepasst; für die Quellennummern verweist die Verdichtung über Regel 15 auf die Erfassung (4.3), kein weiterer Anpassungsbedarf. Kurzfassung 2.4.1 geprüft, kein Anpassungsbedarf: Den Fristenblock setzt die App aus den Kennsätzen.
- Schema, Kontakte, Quellenregister, Beispiele und Bewertungsfälle sind unverändert; der Beispieldatensatz „Ilka“ führt je Frist bereits eine eigene Zeile.

## 1.35.1 – 01.11.2026

Grundlage: Beratung zu den Erklärtexten im Schritt „Ereignisse/Sachverhalte“, Entscheidungen des Herausgebers vom 01.11.2026 (Leitfrage und Arbeitshinweise wie in der KI-Erfassung, keine Platzhalter in den Analysefeldern, Hinweis auf die LEAD-Eingabehilfen). Dritte Stelle, weil nur die Hilfetexte der Darstellungsdatei sprachlich überarbeitet sind; keine neue Regel, die Arbeitsanweisungen bleiben maßgeblich. Die App zeigt die Texte seit 0.6.21 zwischen Beschriftung und Eingabe.

- **Darstellungsdatei, Analysebereich:** Gruppenhinweis neu („Vier Blickwinkel auf denselben Sachverhalt …“, mit Verweis auf die LEAD-Eingabehilfen). Hilfetexte von „Lage & Ereignis“, „Risiken & Auswirkungen“, „Maßnahmen & Handlungsempfehlungen“ und „Abhängigkeiten & Interdependenzen“ beginnen mit einer Leitfrage; „Lage & Ereignis“ nennt das Kennzeichnen vorläufiger oder widersprüchlicher Angaben (wie der Baustein „Bestätigt ist“), „Risiken & Auswirkungen“ die Bedingung möglicher Folgen und den Zeithorizont „soweit bekannt“ (wie der Baustein „Mögliche Entwicklungen:“). Bei den Maßnahmen entfällt die Liste der Status im Hilfetext, sie steht im Baustein „Bestehende Maßnahmen:“; der Hinweis auf D6 steht am Ende.
- **Darstellungsdatei, weitere Felder:** „Bewertung & Tendenz“ mit Leitfrage, Kennsätze unverändert; Kennung (mit „Kennung vergeben“), Bezug (mit Leitfrage) und Lagenradar (Verweis auf den Kodierleitfaden) sprachlich angeglichen.
- Schema, Arbeitsanweisungen, Kodierleitfaden, SOP-Sammelmappe, Eingabehilfen, Kontakte, Beispiele und Bewertungsfälle sind unverändert.

## 1.35.0 – 31.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A6.json` (Arbeitspaket A6 „Austauschvertrag“, TP-2026-W44-60), freigegeben vom Herausgeber am 31.10.2026.

- **Eingangsschema `LEAD-Meldung-Land-v1`:** `meldung.eingang_schemata` nennt das Schema des Landesprofils (`eingang/LEAD-Meldung-Land-v1.schema.json`, von `npm run profil:land` aus dem Landesprofil geschrieben) mit dem Gebiet im Feld `kreis`. Das Lagebild prüft Landes- und Kreismeldungen dieses Schemas und zeigt ihr Gebiet; sie bleiben fremde Meldungen für die KI-Verdichtung.
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden, SOP-Sammelmappe, Kontakte und Beispiele sind unverändert.

## 1.34.0 – 30.10.2026

Grundlage: Sammelbefunddatei `ki-lead-befund_offen_2026-W44.json` (Freitagslauf KW 44: offene Befunde der Konsistenzprüfung, des KI-Chip-Befunds und der Zeitstrahl-Beratung, dazu „Weitere Beobachtungen“ aus Erfassungstest KW 43 und Konsistenzprüfung KW 44), Entscheidungen des Herausgebers vom 26. und 30.10.2026. Zweite Stelle, weil neue Kodier- und Erfassungsregeln hinzukommen; Schema und Darstellungsdatei bleiben unverändert, bestehende Meldungen werden nicht umkodiert.

- **Kodierleitfaden 1.7.0:** D2 Verwaltungsleistungen allein keine Direktbetroffenheit (KP-2026-W44-02); D4 Standortregel für den Herkunftsort, Nachbarschaftshilfe überörtlich auch über Landesgrenzen, regulär beauftragte Dienstleister keine externe Unterstützung, fünf Kurzbeispiele (KP-2026-W44-03); D6 Abgrenzung Stufe 0/1 nach Verzögerung trotz Ersatzweg, zwei Kurzbeispiele (OB-2026-W44-02); Abschnitt 4 „Beurteilung und Tendenz“ (KP-2026-W44-04); Abschnitt 5 Sprachfassung zitierter Quellen (OB-2026-W44-03). Stufentexte und Quellenkategorien unverändert.
- **Arbeitsanweisung Erfassung 1.9.0:** `eintritt` bei nur eingegrenztem oder widersprüchlichem Beginn: Bezugspunkt Beginn der Wirkung, frühester noch angegebener Tag ohne Uhrzeit, Spanne in `lage_ereignis` (KP-2026-W44-07); Beispielwerte in `_entstehung.sop` mit „vX.Y.Z“ (OB-2026-W44-04), `kodierleitfaden` in der Form der App „Kodierleitfaden LEAD 1.7.0“; Kopf nennt Kodierleitfaden ab 1.7.0.
- **Arbeitsanweisung Kurzfassung 2.4.1:** gilt für die LEAD-Meldevorlage ab 1.2 statt ab 1.0 (OB-2026-W44-05), redaktionell.
- **SOP-Sammelmappe 3.20.2:** B09 2.2.1 (Prüftermin 31.12.2026 ohne sachliche Prüfung, OB-2026-W44-01), B15 2.5.1 (Verweis auf Kodierleitfaden D2), Teil A Verweis und Gültigkeitsstand. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Erfassung auf Grundlage von Kodierleitfaden 1.7.0 und Teil A 3.20.2 geprüft und angepasst (1.9.0; verweist für D2, D4, D6, Beurteilung und Quellen auf den Kodierleitfaden, kein weiterer Anpassungsbedarf). Verdichtung 2.2.0 geprüft, kein Anpassungsbedarf (verweist auf den Kodierleitfaden). Kurzfassung 2.4.1 geprüft, nur Mindestfassung der Meldevorlage angepasst. Darstellungsdatei geprüft, unverändert: die Beschriftung „Bewertung“ bleibt nach Entscheidung zu KP-2026-W44-04.
- Schema, Darstellungsdatei, Arbeitsanweisung Verdichtung, Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Erwartungswerte D4 der Bewertungsfälle nach der neuen Standortregel geprüft: `sop-grossunfall-bahn-ursache-offen` und `sop-waldbrand-nachlauf-rueckkehr` (Kräfte aus Nachbarkreisen, erwartet 2–3) schließen den neuen Wert 2 ein, die übrigen erwarten D4 offen; kein Anpassungsbedarf, eine Einengung auf 2 bleibt der fachlichen Abnahme vorbehalten.

## 1.33.1 – 30.10.2026

Grundlage: Entscheidung des Herausgebers vom 30.10.2026 nach Beratung: die Bereiche der App einheitlich nach den Arbeitsschritten der LEAD-Systematik benennen (Erfassung, KI-Erfassung, Auswertung; die Darstellung ist das erzeugte Ergebnis), die Kennsätze parallel bauen und die Oberfläche neutral formulieren, ohne „du“ und ohne „Sie“. Die Arbeitsanweisungen an die KI-Modelle bleiben beim „du“. Anlasskennungen OF-2026-W44-01 (Bereichsnamen), -02 (Kennsätze), -03 (Produkttitel aus dem Profil, Bereichsnamen aus der App), -04 (neutrale Ansprache). Dritte Stelle, weil sich nur Bezeichnungen der Darstellungsdatei ändern; Regeln, Schema und Meldungen bleiben unverändert.

- **Darstellungsdatei (Profilversion 1.33.1):** `titel` „Meldung“ statt „LEAD-Meldevorlage“; er steht seit App 0.6.10 nur noch über der Meldung im PDF und in dessen Metadaten. `untertitel` („Meldung von Ereignissen/Sachverhalten (keine gesonderte Maßnahmenmeldung)“) entfällt; Überschrift und Kennsatz der Erfassung setzt die App. `lagebild.titel` bleibt „Lagebild“ und benennt das Produkt.
- **SOP-Sammelmappe 3.20.1:** nur Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Kodierleitfaden und Arbeitsanweisungen nicht betroffen; sie nennen die Darstellungsdatei nicht mit Titel. Der Name des Schemas („LEAD-Meldevorlage 1.2“, Schemakennung `LEAD-Meldung-v1`) bleibt unverändert.
- Schema, Kodierleitfaden, Arbeitsanweisungen, Quellenregister, Beispiele und Bewertungsfälle sind unverändert.

## 1.33.0 – 29.10.2026

Grundlage: Entscheidung des Herausgebers vom 29.10.2026, je Sachverhalt einen Zeitstrahl relevanter Ereignisse zu führen und bei Erfassung, Verdichtung und Fortschreibung fortzuschreiben, auf der Seite „Quellen & Referenzen“ als eigener Bereich in standardisierter Form, mit eindeutiger Sachverhaltskennung und Bezug (Anlasskennungen ZS-2026-W44-01 Zeitstrahl, -02 Sachverhaltskennung, -03 Bezug, -04 Bewertungszeilen der App, -05 Kenntniszeit je Zeile; -05 nach Beratung am 30.10.2026 zur Umsetzung freigegeben). Zweite Stelle, weil neue Felder und Regeln hinzukommen; die Schemaänderung ist abwärtskompatibel, bestehende Meldungen bleiben gültig und werden nicht migriert.

- **Meldungsschema (LEAD-Meldevorlage 1.2, Schemakennung unverändert `LEAD-Meldung-v1`):** optionales Feld `zeitstrahl` (Text) auf Meldungsebene nach `quellen`; je Sachverhalt optional `kennung` (Muster `Präfix-JJJJMMTT-XXXX` oder leer) und `bezug` (Liste gültiger Kennungen, ohne Doppelungen); gemeinsame Definition `$defs.kennung`.
- **Darstellungsdatei (Profilversion 1.33.0):** Rollen `zeitstrahl`, `sv_kennung`, `sv_bezug`; Schritt „Quellen & Referenzen“ mit dem Zeitstrahl als zweitem Feld und ergänzter Einleitung; Felder `zeitstrahl` (Widget `zeitstrahl`), `sachverhalte[].kennung` (Widget `kennung`), `sachverhalte[].bezug` (Widget `kennungen`); neue Abschnitte `kennung` (Präfixe nach ISO 3166: `DE` für den Bund, `DE-BW` bis `DE-TH` für die Länder) und `zeitstrahl` (sieben Typen, `typ_bewertung`, `typ_berichtigung`, Richtwert zwölf Zeilen je Sachverhalt). Stufentexte, Kennsätze und Quellenkategorien unverändert.
- **Kodierleitfaden 1.6.0:** neuer Abschnitt 8 „Zeitstrahl, Sachverhaltskennung und Bezug“ (Form mit Kenntniszeit „aufgenommen“, Vergabe, Typen, acht Regeln mit getrennter Ereignis- und Kenntniszeit, Beispiel aus dem Datensatz „Ilka“); Abschnitt 6 mit den Leerwerten der neuen Felder; Pflege jetzt Abschnitt 9; Titel und Einleitung ergänzt. Achsenregeln, Stufentexte und Quellenkategorien unverändert.
- **Arbeitsanweisung Erfassung 1.8.0:** Absatz „Zeitstrahl, Kennung und Bezug“ in 4.3 (Platzhalter `NEU-n`, Zeilen der Vormeldung wortgleich, Berichtigung statt Änderung, keine Bewertungszeilen und keine Kenntniszeit, Ereigniszeit); Prüfpunkt „Zeitstrahl“ in Abschnitt 5; Zeitstrahl zählt nicht zum Redaktionsmaßstab.
- **Arbeitsanweisung Verdichtung 2.2.0:** Regel 15 „Bezug und Zeitstrahl“ (eigene Platzhalter, Bezug auf alle eingehenden Sachverhalte, Zeitstrahl für den eigenen Referenzraum mit Wendepunkten, dasselbe Ereignis einmal, Kenntniszeit setzt die App).
- **SOP-Sammelmappe 3.20.0:** Teil A, A.4, A.7.1, A.8.1, A.8.3 und A.10.2. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Beispieldatensatz Orkantief „Ilka“:** Kennungen für alle acht Sachverhalte; die verdichtete Meldung nennt im Bezug die sieben Sachverhalte der Länder und führt einen Zeitstrahl mit acht Zeilen, jeweils mit der Kenntniszeit 14.10.2026 14:00 (Meldezeitpunkt der verdichteten Meldung); `LIESMICH.md` ergänzt. Übrige Inhalte und Entstehungsangaben unverändert.
- **Prüfvermerk nach A.10.2:** Erfassung (1.8.0) und Verdichtung (2.2.0) auf Grundlage von Teil A 3.20.0 und Kodierleitfaden 1.6.0 geprüft und angepasst. Kurzfassung 2.4.0 geprüft, kein Anpassungsbedarf: Die App gibt der Management Summary den Zeitstrahl nicht mit (wie das Quellenverzeichnis).
- Quellenregister und Bewertungsfälle sind unverändert.

## 1.32.0 – 29.10.2026

Grundlage: Rückmeldung des Herausgebers vom 29.10.2026: Die Kurzantwort der KI-Erfassung war zu ausführlich, unstrukturiert und eher an die Technik als an die prüfende Person gerichtet. Zweite Stelle, weil sich eine Ausgaberegel der Erfassung ändert. Damit wird die Form der Kurzantwort aus 1.31.0 (TP-2026-W44-32) ersetzt.

- **Arbeitsanweisung Erfassung 1.7.0:**
  - Kurzantwort als Prüfauftrag: was die prüfende Person vor der Freigabe wissen, bestätigen oder nachprüfen muss; kein Arbeitsprotokoll. Höchstens vier beschriftete Zeilen „Kernaussage“ (immer; mit Beurteilung und Bezugsraum), „Bitte bestätigen“, „Lücken“, „Nicht übernommen“; Zeilen ohne Inhalt entfallen statt „keine“.
  - Nicht mehr in der Kurzantwort: Angaben, die die App selbst anzeigt (Arbeits- und Zeitmodus, Meldezeitpunkt, Zahl der Suchen und Abrufe, Pflichtsuchen, nicht abrufbare Seiten, angewandte SOPs und Bausteine mit Fassung und Status, Kodierleitfaden), und Selbstauskünfte ohne Prüfwert. Den Arbeitsmodus nennt die Kurzantwort nur noch, wenn er Aussagen begrenzt.
  - Sprache: je Zeile höchstens zwei Sätze, insgesamt höchstens 120 Wörter; Radarachsen mit Nummer und Kurznamen, Prüffragen mit ihrem Gegenstand statt ihrer Kennung, keine Stufenkürzel (S1, S2, t0); bewusst offene Achsen nur, wenn eine Entscheidung zu bestätigen ist. Fiktives Beispiel ergänzt.
  - Alle bisherigen Zuweisungen an die Kurzantwort bleiben erhalten und stehen in der sachlich passenden Zeile: Abweichungen von der bestätigten Gliederung, Rangfolgefragen und Rollenunstimmigkeiten unter „Bitte bestätigen“; nicht zugängliche Prüffragen, nicht beigefügte SOPs, fehlende Fach-SOP und „nur Material“ unter „Lücken“; nicht befolgte Aufforderungen im Material unter „Nicht übernommen“; „Dringend prüfen:“ weiterhin davor.
- **SOP-Sammelmappe 3.19.1:** nur Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** keine Änderung an Teil A oder am Kodierleitfaden; Verdichtung 2.1.0 und Kurzfassung 2.4.0 nicht betroffen (die Verdichtung hat eine eigene Kurzantwort).
- Schema, Darstellungsdatei, Kodierleitfaden, Arbeitsanweisungen Verdichtung und Kurzfassung, Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.31.0 – 27.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44.json`, Befunde TP-2026-W44-28 bis -35 (Kategorie Arbeitsanweisungen), vom Herausgeber am 26.10.2026 freigegeben (TP-2026-W44-30, -31 und -32 mit Maßgabe angepasst). Zweite Stelle, weil sich Regeln und die Pflegesystematik ändern (Zählregeln in A.3, Ausnahme C09, ein Ort für Achsen- und Quellenregeln).

- **Kodierleitfaden 1.5.0** (TP-2026-W44-32): einziger Ort für Achsenregeln, Quellenkategorien und die Rangfolge bei Widersprüchen; Einleitung, Rangfolge und Pflege entsprechend gefasst. Übernommen, weil sie nur in Teil A oder der Erfassung standen: Aussagekompetenz der Quellen, Format für Eingangsmaterial ohne URL, Beispiel Lagebericht des GMLZ, frühere Kennung „J“, Beurteilung mit Unsicherheit und Handlungsbedarf, Erklärung bei unvollkommener Skala, Feld der Wirkungskette. Stufentexte, Achsenregeln und Quellenkategorien sonst unverändert.
- **Entscheidungen des Herausgebers vom 27.10.2026 zu TP-2026-W44-32** (im Kodierleitfaden 1.5.0, ohne neue Fassungsnummer): JSON-Schema der Meldung steht mit den Stufentexten auf Rang 1 der Rangfolge; Dateiformat und Bearbeitungsmodus sind für die Quellenkategorie unerheblich; bestehende Quelleneinträge werden in keiner Kategorie automatisch umgestuft; Aktualität gehört zur Kodierfrage von D7. Fassungstabelle des Kodierleitfadens aufsteigend sortiert. SOP-Sammelmappe bleibt 3.19.0.
- **Arbeitsanweisung Erfassung 1.6.0:**
  - Gliederung Rolle → Arbeitsprodukt → Grundlagen und Rangfolge → Regeln (4.1–4.4) → Ausgabe; Rangfolge, Quellentabelle, Zuordnungsregeln, Unabhängigkeit, Stolperstellen der Achsen, Begründungsmuster und Regeln zu Beurteilung und Tendenz durch verbindliche Verweise auf den Kodierleitfaden ersetzt; die Anweisung nennt nur Arbeitsschritte und Abweichungen der KI (TP-2026-W44-32).
  - Kurzantwort als acht beschriftete Zeilen (Kernaussage, Arbeitsmodus, SOPs, Abweichungen von S1, Beurteilung, Offene Achsen, Quellen, Nicht befolgte Aufforderungen) statt „höchstens acht Sätze“ (TP-2026-W44-32, achte Zeile TP-2026-W44-29).
  - Kein Verweis mehr auf ein Beispiel-JSON, das die App nie beilegt (Kopf und Rangfolge, TP-2026-W44-28).
  - Abschnitt „Auftrag“ ohne `{{auftrag.*}}` und `{{jetzt}}`: Auftragsangaben und Bearbeitungszeitpunkt stehen im Steuerungsblock der App; die Anweisung ist damit statisch und wird gecacht (TP-2026-W44-31).
  - Arbeitsmodus „Recherche gewählt, aber nicht verfügbar“ statt „Recherche technisch gescheitert“, wie im Steuerungsblock; `_entstehung`: `kodierleitfaden` setzt nur die App, Beispiel in ihrer Form („Kodierleitfaden LEAD 1.5.0“) (TP-2026-W44-35).
- **Arbeitsanweisung Verdichtung 2.1.0:** Regeln 3 und 4 verweisen auf A.3 und sind nummerierte Prüflisten (TP-2026-W44-30); Abschnitt „Beispiele“ mit zwei Positiv-/Negativpaaren (Zeitbezug, Rolle; TP-2026-W44-34); Geltungstabelle und Verweise auf die neue Gliederung der Erfassung (TP-2026-W44-32).
- **Arbeitsanweisung Kurzfassung 2.4.0:** Regel zu Bewertungs-, Tendenz- und Modalwörtern und zu Rollen mit zwei Positiv-/Negativpaaren (TP-2026-W44-34); die App weist auf Abweichungen hin.
- **Darstellungsdatei (Profilversion 1.31.0):** `quellen.kategorien` nur mit den Kategorienamen, `quellen.rangfolge_hinweis` als Kurzhinweis mit Verweis auf Kodierleitfaden Abschnitt 5 (TP-2026-W44-32). Stufentexte und Kennsätze unverändert.
- **SOP-Sammelmappe 3.19.0:** A.3 mit Zählregeln zu Zeitbezug, Teilmenge, Summe und Hochrechnung und zur Zuordnung zum Raum mit Ausnahme C09 (TP-2026-W44-30); A.2 und A.3 verweisen auf den Kodierleitfaden, Pflegeregel A.10.2 „ein Ort, Verweise sonst“ (TP-2026-W44-32); C09 1.3.0. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Erfassung (1.6.0), Verdichtung (2.1.0) und Kurzfassung (2.4.0) auf Grundlage von Teil A 3.19.0 und Kodierleitfaden 1.5.0 geprüft und angepasst.
- Schema, Stufentexte, Kennsätze, Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.30.0 – 26.10.2026

Grundlage: Befunddatei `ki-lead-befund_konsistenz_2026-W44_lauf-9t2q.json`, Befunde KP-2026-W44-20 bis -24, vom Herausgeber am 26.10.2026 freigegeben. Zweite Stelle, weil die SOP-Sammelmappe neue Rechercheeinstiege und eine neue Prüffrage erhält.

- **SOP-Sammelmappe 3.18.0:** BSH und DWD als Recherchepunkte in B01, B02, B06 und C13; Quellenregister mit S068 und S073–S075. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Kodierleitfaden, Darstellungsdatei und Arbeitsanweisungen geprüft, kein Anpassungsbedarf; Kodier- und Quellenregeln unverändert.
- Schema, Darstellungsdatei, Kodierleitfaden, Arbeitsanweisungen, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.29.0 – 26.10.2026

Grundlage: Befunddatei `ki-lead-befund_konsistenz_2026-W44.json` (Anlass: Lauf 20261026-201050-q25q, Recherche gewählt, null Websuchen in S2), Befunde KP-2026-W44-01 und -10, vom Herausgeber am 26.10.2026 freigegeben. Zweite Stelle, weil sich eine Arbeitsregel ändert: Bei „Recherche durchführen“ ist die Recherche verbindlich.

- **Arbeitsanweisung Erfassung 1.5.0:** Arbeitsmodus „Recherche durchführen“ statt „Recherche erlaubt“. Abschnitt 3: zuerst die bestätigten Pflichtsuchen, Ergebnis einordnen (auch „gesucht, nichts gefunden“), danach Recherche im Rahmen der Recherchetiefe mit Mindestumfang je Sachverhalt (zuständige Primärquelle zum Kernbefund); Rechercheeinstiege aus der Orientierungssuche sind kein Beleg ohne eigene Prüfung; Aktualitätsprüfung der dynamischen Kernangaben verbindlich. Kurzantwort mit Zahl der Suchen, geprüften Primärquellen und der Unterscheidung „nicht gesucht“, „gesucht, nichts gefunden“, „nicht abrufbar“.
- **Arbeitsanweisung Verdichtung 2.0.3:** nur der Modusname im Geltungsbereich von Abschnitt 3 („Recherche durchführen“).
- **SOP-Sammelmappe 3.17.3:** nur Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Kodierleitfaden, Darstellungsdatei und Arbeitsanweisung Kurzfassung geprüft, kein Anpassungsbedarf; Achsenregeln und Quellenkategorien unverändert.
- Schema, Darstellungsdatei, Kodierleitfaden, Arbeitsanweisung Kurzfassung, Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.28.0 – 25.10.2026

Grundlage: Nachreihe der Management Summary mit Arbeitsanweisung 2.2.0 (Befunddatei `ki-lead-befund_nachreihen_2026-W43.json`, Befund AV-2026-W43-40), vom Herausgeber am 25.10.2026 freigegeben.

- **Arbeitsanweisung Kurzfassung 2.3.0:** Der Kennsatz „Klärungsbedarf:“ steht nur bei einem wesentlichen Widerspruch der Meldung, nie für offene Prüfaufgaben oder Fristen; diese gehören in Maßnahmen & Handlungsempfehlungen. Anlass: Mit 2.2.0 begann Sonnet „mittel“ alle drei Kernaussagen mit „Klärungsbedarf“, obwohl die Musterfassung keinen Widerspruch enthält. Zweite Stelle, weil die Regel präzisiert wird.
- **SOP-Sammelmappe 3.17.2:** nur Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Teil A ändert nur den Gültigkeitsstand; Erfassung (1.4.0) und Verdichtung (2.0.2) geprüft, kein Anpassungsbedarf.
- Schema, Darstellungsdatei, Kodierleitfaden, Arbeitsanweisungen Erfassung und Verdichtung, Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.27.0 – 25.10.2026

Grundlage: Auswertung der Management Summary und des Prüffalls Reparatur vom 25.10.2026 (Befunddatei `ki-lead-befund_profilauswahl_2026-W43.json`, Befund AV-2026-W43-36), vom Herausgeber am 25.10.2026 freigegeben.

- **Arbeitsanweisung Kurzfassung 2.2.0:** Länge als Obergrenze (rund 150, höchstens 180 Wörter) statt als Toleranz, mit Kürzungsregel: zuerst Einzelheiten zu Orten und Uhrzeiten, nie Kernaussage oder offene Prüfaufgaben. Anlass: Die Modelle von Anthropic überschritten 180 Wörter in 7 von 9 Läufen (Ergebnis `evaluation/abnahmen/2026-10-25-management-summary-ilka-ergebnis.md`).
- **SOP-Sammelmappe 3.17.1:** nur Gültigkeitsstand in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Prüfvermerk nach A.10.2:** Teil A ändert nur den Gültigkeitsstand; Erfassung (1.4.0) und Verdichtung (2.0.2) geprüft, kein Anpassungsbedarf.
- Schema, Darstellungsdatei, Kodierleitfaden, Arbeitsanweisungen Erfassung und Verdichtung, Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.26.0 – 24.10.2026

Grundlage: Erfassungstest KW 43 (Befunddatei `ki-lead-befund_erfassungstest_2026-W43.json`, Befunde ET-2026-W43-01 bis -07), vom Herausgeber am 24.10.2026 freigegeben.

- **SOP-Sammelmappe 3.17.0:** B10 2.2.0, B15 2.5.0, C07 1.3.0, A.2 D5. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Kodierleitfaden 1.4.0:** Grundregel 1 (Ist-Kodierung nach Ende der Einschränkung), D5 (erreichter Zielzustand, Mindestprognose), drei Kurzbeispiele einschließlich D3 bei kreisfreien Städten (ET-2026-W43-01, -04, -06).
- **Prüfvermerk nach A.10.2 (Änderung an Teil A.2 D5):** Erfassung geprüft auf Grundlage 1.4.0, kein Anpassungsbedarf (Abschnitt 5 verweist für Achsenregeln auf den Kodierleitfaden). Verdichtung geprüft auf Grundlage 2.0.2, kein Anpassungsbedarf. Kurzfassung geprüft auf Grundlage 2.1.2, kein Anpassungsbedarf.
- Schema, Darstellungsdatei (Stufentexte unverändert), Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.25.0 – 23.10.2026

Grundlage: Konsistenzprüfung KW 43 (Befunddatei `ki-lead-befund_konsistenz_2026-W43.json`, Befunde KP-2026-W43-12 bis -55), vom Herausgeber am 23.10.2026 freigegeben; KP-2026-W43-17 und -49 zurückgestellt.

- **SOP-Sammelmappe 3.16.0:** Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Kodierleitfaden 1.3.0:** Mitfortschreibung von Teil A nach A.10.2: D2 (vollzogene Evakuierung, Verlegung, Schutzunterbringung), D3 (Funktionsliste beispielhaft), D6 (nicht allein Ausfalldauer), Rangfolge mit Beispielfassungen, Pflegeregel mit Teil A (KP-2026-W43-13, -33, -34, -38, -39).
- **Arbeitsanweisung Erfassung 1.4.0:** Vorrangregel für Beispielfassungen (A.1 Nr. 7), `art_zuordnung` nicht abschließend (A.4), Kennungen B06/B08 statt alter Nummern, Kopfzeile „ab Fassung …“ (KP-2026-W43-34, -35, -40, -43).
- **Arbeitsanweisung Verdichtung 2.0.2:** Satzanfang „Einschätzung ({{profil.kurzname}}):“ wie in Erfassung und Darstellungsdatei; Kennsatz „Handlungsrelevant bis:“ wie A.4; Kopfzeile „ab Fassung …“ (KP-2026-W43-36, -37, -43).
- **Arbeitsanweisung Kurzfassung 2.1.2:** Kopfzeile „ab Fassung …“ (KP-2026-W43-43).
- **Darstellungsdatei (Profilversion 1.25.0):** Quellenkategorie M „auch mit Betreiber- oder Behördenzitat“ wie Kodierleitfaden und Erfassung (KP-2026-W43-41).
- **Beispieldatensatz „Ilka“:** LIESMICH unterscheidet die historische Entstehungsangabe `"kodierleitfaden": "LEAD v2.0"` vom gültigen Regelwerk; die Meldungen bleiben unverändert (KP-2026-W43-48).
- **Prüfvermerk nach A.10.2 (Änderungen an Teil A 3.14.0–3.16.0):** Erfassung geprüft auf Grundlage 1.3.3, Anpassungsbedarf ja (umgesetzt in 1.4.0). Verdichtung geprüft auf Grundlage 2.0.1, Anpassungsbedarf ja (2.0.2). Kurzfassung geprüft auf Grundlage 2.1.1, Anpassungsbedarf nur Kopfzeile (2.1.2).
- Schema, Quellenregister und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.
- **Offen:** KP-2026-W43-49 (Quelle Q5 der NI-Meldung: reale Bezugsquelle oder fiktiv; danach Kennzeichnung und Zweckangabe im LIESMICH).

## 1.24.0 – 22.10.2026

Grundlage: Konsistenzprüfung KW 43 (Befunddatei `ki-lead-befund_konsistenz_2026-W43.json`, Befunde KP-2026-W43-01 bis -11), vom Herausgeber freigegeben.

- **SOP-Sammelmappe 3.15.0:** Bausteine an bestehende Regeln angeglichen: D6 in C06, D8 in B08 und C01, Offenlassen in C03, Kopfzeile der Fachgrundlagen in C01 und C12, Typologietabelle C10, Zitierweise C15, Kopfangaben C07 und C11, „KRITIS-Ausfall“ mit der Schwelle von B12 in C12, C13 und C14. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden, Quellenregister, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.23.0 – 22.10.2026

Grundlage: zwei unabhängig erstellte Vorschlagsdateien zur Sammelmappe 3.13.0 („KI-LEAD_SOP_PR-Vorschlaege_2026-10-22“, 19 Vorschläge; „sop-lead_pr-vorschlaege_2026-10-22“, 28 Vorschläge), gegeneinander geprüft und konsolidiert.

- **SOP-Sammelmappe 3.14.0:** Korrektur interner Bezüge (C10 Tabellenstellung, C07→B11, C17 Fundstellen, A.2 Fassungsangabe, Prüfvermerke) und fachliche Klarstellungen: Zählregel für Evakuierte (A.3, B02, C16), „KRITIS-Ausfall“ nur nach dem Funktionsdach B12 (C09, C10, C15, B17), D7 in C11 nach A.2, Vorrang bei Bausteinen im Status „Beispielfassung“ (A.1 Nr. 7), Landesprodukte als Ereignisbeleg (A.1 Nr. 8), Meldestufen nach § 32 BSIG als Verfahrensstand (B15), Rechtszustände in C17 (Art. 80a, 115a GG), medizinische Gase in C10. Geänderte Fassungen: B02, B03, B04, B06, B08, B14, B16, B17 (dritte Stelle), B07 2.2.1, B10 2.1.0, B15 2.3.0, C01 1.2.1, C07 1.1.1, C09 1.2.0, C10 1.3.0, C11 1.2.0, C13 1.1.1, C15 1.1.1, C16 1.2.0, C17 1.3.0. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Quellenregister: nur Zweckvermerk der BSIG-Fundstelle geändert; keine neuen Links.
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.22.0 – 22.10.2026

Grundlage: konsolidierter Vorschlag „KI-LEAD_SOP_Fachgrundlagen_PR-konsolidiert_2026-10-22“, Arbeitspaket AP2 (Rechts- und Feststellungsstufen mit Typologietabellen).

- **SOP-Sammelmappe 3.13.0:** Typologietabellen und Prüfpfade aus Fachgrundlagen des Bundes und der EU in B07 2.2.0 (Störfallrecht), B08 2.1.0 (Systemzustände, § 13 EnWG), B11 2.3.0 (amtliche Einstufungen), B15 2.2.0 (Meldestufen § 32 BSIG), C10 1.2.0 (Engpassstufen AMG), C14 1.2.0 (Versorgungskrise ESVG), C17 1.2.0 (Rechtszustände GG, Aufgabenfelder der Gesamtverteidigung); C01 1.2.0 mit korrigierter Abgrenzung des Referenzszenarios S14 (glaubhafte Drohung nach Anhang B.14 ANoPl-Bund); Quellenregister um 20 Einträge ergänzt. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.21.0 – 22.10.2026

Grundlage: konsolidierter Vorschlag „KI-LEAD_SOP_Fachgrundlagen_PR-konsolidiert_2026-10-22“. Er führt zwei Vorschläge zusammen: „2026-10-22_KI-LEAD_SOP_Amtliche_Fachstandards_PR-Vorschlag“ (34 Einzelvorschläge, 45 Quellen) und „fachstandard-vorschlaege-sop-lead“ (Fachstandards je SOP nach dem Muster von C01 und C12), geprüft auf Steuerungsebene, bundesweite Nutzbarkeit und Belegbarkeit.

- **SOP-Sammelmappe 3.12.0:** Teil A um die Ebenenregel (A.1 Nr. 8: Steuerungsebene, bundesweite Fachgrundlagen, kein Landesrecht, keine Einsatzvorschriften), die Regel „Fachgrundlagen“ (A.6) und das Format für Typologietabellen und gleichlautende Begriffe (A.10.1) ergänzt. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Teil B, Teil C, Quellenregister, Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden, Beispiele und Bewertungsfälle sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.20.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_Fachpruefung-B-Quellen-Evaluation_Vorschlag_konsolidiert_2026-10-21“ (priorisierte Prüfung der Bereiche mit Priorität über „Mittel“).

- **SOP-Sammelmappe 3.11.0:**
  - B09 2.2.0: rechtlicher Prüfpfad (Netzbetreiber, Krisenstufe, hoheitliche Lastverteilung), geschützte Kunden nach § 53a EnWG, Versorgungsprofil mit Frist; saisonale Rechtsprüfung 2026/27 als Teilprüfung dokumentiert, EU-Rahmen und Planfassung offen.
  - B01, B02, B07, B14 2.1.0: fachliche Vertiefung (Warnprodukte und B06-Übergang; Nord-/Ostsee, Abschaltungen, Ausweichweg, Nachlauf, Meldestufen-Muster; Mess- und Stoffprofil, Beendigung je Wirkung; Verwendungsgrenze und Schnittstelle Polizei/Gefahrenabwehr).
  - Teil A, A.6: Quellenabgleich mit neuem Quellenregister `sop/quellenregister.json` (alle URLs aus Teil A/B/C, zwei unabhängige Abrufprüfungen).
  - Umgezogene Rechercheeinstiege ersetzt: B05 2.1.1 (NIWIS), B09 (BNetzA-Lageseite), C14 1.1.1 (BMLEH), C16 1.1.1 (BBK-Betreuungsmodule).
  - Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Neuer Regressionstest: Jede URL aus Teil A/B/C hat einen Eintrag im Quellenregister.
- 40 fiktive Bewertungsfälle mit Material und ein Bewertungsplan unter `evaluation/` (außerhalb des Profilpakets); keine Modellläufe.
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.19.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_Querverweise-B-C_Vorschlag_konsolidiert_2026-10-21“ (Prüfung der Bezüge zwischen und innerhalb von Teil B und Teil C, ohne Anlassfall).

- **SOP-Sammelmappe 3.10.0:**
  - Teil A: Bedeutung von Verweisen und Funktionsdach B12 (A.1 Nr. 2), Routentabelle ergänzt (B10, B13, B14; C02, C05, C09, C17), Status je Dateikopf und Semantik von `art_zuordnung` und `anschluss` (A.1 Nr. 7), kombinierte SOPs in der Fortschreibung (A.8.1).
  - Teil B: B03, B05, B06 mit Vertiefung nach Wirkung; B04 D4 und B16 D6 an A.2 angeglichen; B06/B09 mit C12 für die Wärmefunktion; B12 gegenüber spezialisierten Versorgungs-SOPs abgegrenzt; B17 mit C17 als Querschnitt; B08, B10, B13 redaktionell.
  - Teil C: C16 und C17 als Querschnitte (Kopf, Zuordnung, Arbeitsteilung); C02, C04 mit bedingten Ursachenverweisen; C12 Kopf an Abschnitt 1 angeglichen.
  - Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Neue strukturelle Tests der Verweise (vorhandene Kennungen, keine alten Nummernlisten, Katalogwerte in `art_zuordnung`, Statusübersicht).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.18.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_C08_Vorschlag_konsolidiert_2026-10-21“ (allgemeine Überarbeitung ohne Anlassfall).

- **SOP-Sammelmappe 3.9.0:**
  - C08 1.1.0: Zuordnung im Beispielprofil festgelegt („Gesundheitliche Lage / Epidemie“ mit Tiergesundheitsbezug, ohne „Sonstiges“); drei Prüfpfade, Daten-, Human-, Personal-, Beseitigungs- und Versorgungspfad; Prüfpunkte D1–D8.
  - B11 2.2.0: Klarstellung des Anwendungsbereichs für Tierseuchen.
  - C08 bleibt Inhaltsgerüst. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert. Bestehende Meldungen werden nicht umkodiert.

## 1.17.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_C14-C15_Vorschlag_konsolidiert_2026-10-21“ (allgemeine Überarbeitung ohne Anlassfall).

- **SOP-Sammelmappe 3.8.0:**
  - C14 1.1.0: Leistungskette bis zur Abgabe, Eignung und Zugang, sichere Nutzbarkeit, Statuspfad für Ersatzversorgung und Reserven, Abgrenzung zu B11/C07 und C08, Prüfpunkte D1–D8.
  - C15 1.1.0: drei Prüfpfade, Sanitärersatz, Einleitung und Folgewirkung, kritischer Entsorgungspfad einschließlich Tierkörperbeseitigung, Prüfpunkte D1–D8.
  - Teil A, A.1 Nr. 2: Route B08 um C14 ergänzt.
  - Beide bleiben Inhaltsgerüste. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert.

## 1.16.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_C05-C06-C13_Vorschlag_konsolidiert_2026-10-21“ (allgemeine Überarbeitung ohne Anlassfall).

- **SOP-Sammelmappe 3.7.0:**
  - C05 1.1.0: Abgrenzung zu B07 und B16, `art_zuordnung` ergänzt; Personenprofil, Schutzentscheidungen, Zielzustand, psychosoziale Notfallversorgung; D2 nach Kodierleitfaden.
  - C06 1.1.0: Verdacht und kleine kritische Maßnahmen, Relevanz für die Wochenlage, Warnung, Rückkehr, Versorgungskette.
  - C13 1.1.0: Luftverkehr, Umschlag und Verteilung, Prüfhilfe unter der Ursachen-SOP, nutzbarer Ersatz, Zeitkritikalität; D2 nach Kodierleitfaden.
  - Alle bleiben Inhaltsgerüste. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert.

## 1.15.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_C02-C03-C04_Vorschlag_konsolidiert_2026-10-21“ (allgemeine Überarbeitung ohne Anlassfall).

- **SOP-Sammelmappe 3.6.0:**
  - C02 1.1.0: unabhängig von der Ursache, damit passend zur Route B04 → C02; Befundprofil, Spezialfähigkeiten, Schutzfolgen, Freigabe, Prüfpunkte D1–D8.
  - C03 1.1.0: D6 an den Kodierleitfaden angeglichen; Warn- und Messprofil, Funktionsprofil, unabhängige Redundanz, Prüfpunkte D1–D8.
  - C04 1.1.0: frühe Befassung, Höhen- und Bodenasche, Luftverkehrsstatus, Versorgungspfad, Prüffragen R4–R6, Prüfpunkte D1–D8.
  - Alle bleiben Inhaltsgerüste. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert.

## 1.14.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_C09-C10_Vorschlag_konsolidiert_2026-10-21“ (allgemeine Überarbeitung ohne Anlassfall).

- **SOP-Sammelmappe 3.5.0:** C09 1.1.0, neuer Titel „Medizinische und pflegerische Versorgungslage und MANV-Folgen“. Abgrenzung nach Versorgungsfunktion, häusliche Versorgung, Rettungsdienst, Verlegung und Evakuierung, Tragfähigkeit, Prüfpunkte D1–D8. C10 1.1.0: alle Produktgruppen einschließlich Impfstoffen, Blutprodukten und medizinischen Gasen, Quellen nach Produktgruppe (BfArM, PEI), Reserven, Nutzbarkeit, Reichweite, rechtliche Maßnahmen, Prüfpunkte D1–D8. Beide bleiben Inhaltsgerüste. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert.

## 1.13.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_B11-C07_Vorschlag_konsolidiert_2026-10-21“ (Kalibrierfall Ebola-Ausbruch, Beispielmeldung vom 21.10.2026).

- **SOP-Sammelmappe 3.4.0:** B11 2.1.0 (Tendenz bei Auslandsgeschehen an Kodierleitfaden Abschnitt 4 angeglichen, Abgleich epidemiologischer Angaben, erregerspezifische Fachangaben, IGV-Anlaufstelle), C07 1.1.0 (Deutschlandbezug und Sachverhaltsschnitt, Pfadarten, Fall- und Transferstatus, Reise- und Expositionskette, Fristen, Prüfpunkte D1–D7) und Teil A, A.4 (kein „offen“ als Zeitangabe in Empfehlungen). Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- **Darstellungsdatei, Eingabehilfe „Prüf- und Abstimmungsbedarf:“:** offene Stelle „⟦belegter Termin, Bedingung oder nächster Prüfanlass⟧“ statt „⟦belegter Termin oder offen⟧“, Hinweis ergänzt. Die alte Vorlage geht mit der Darstellungsdatei in die KI-Anfrage und führte in zwei Läufen zu „bis offen“. Satzanfang und übrige Vorlagen sind unverändert.
- Schema, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert.

## 1.12.0 – 21.10.2026

Grundlage: konsolidierter Vorschlag „SOP-LEAD_B15-C11_Vorschlag_konsolidiert_2026-10-21“ (Kalibrierfall Cyber-Vorsorgelage vom 21.10.2026).

- **SOP-Sammelmappe 3.3.0:** B15 2.1.0 (Vorsorgelagen und Schutzabschaltungen, Statusprofil, Prüffragen R7–R9, Prüfpunkte D1/D3/D5/D6/D7, Zeitfenster), C11 1.1.0 (öffentliche Informationsversorgung, Funktions- und Ersatzwegeprofil) und Teil A (A.3 „Teilzugriff“, A.4 „Fristgrundlage“). Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert; die neuen Regeln in Teil A wenden die geltenden Regeln von Kodierleitfaden und Arbeitsanweisung Erfassung an.

## 1.11.0 – 21.10.2026

Grundlage: Umsetzungsbeschreibung vom 21.10.2026 zu manuellen LEAD-Eingabehilfen (umgesetzt mit App 0.4.24).

- **Darstellungsdatei, neuer Abschnitt `feldhilfen`** (Format `lead-feldhilfen/1`): je Analysefeld und für den Text „Bewertung & Tendenz“ eine endliche Liste von Vorlagen mit offenen Stellen ⟦…⟧. Jede Vorlage beginnt mit einem Satzanfang, der schon vorher in `analyse_gliederung`, `bewertung_gliederung` oder `kennsaetze` stand; die Kennsatzvorlagen geben das Fristformat aus A.4, den Textbaustein aus A.7.2 und die Bestandteile des Abschlusses aus A.8.2 wieder. Die Satzanfänge im Einzelnen:
  - „Lage & Ereignis“: „Kernaussage:“, „Bestätigt ist“, „Einordnung „…“:“.
  - „Risiken & Auswirkungen“: „Eingetretene Wirkungen:“, „Mögliche Entwicklungen:“, „Szenario:“, „Einschätzung (…):“.
  - „Maßnahmen & Handlungsempfehlungen“: „Bestehende Maßnahmen:“ (mit den sieben Status aus A.4, ohne Vorauswahl), „Prüf- und Abstimmungsbedarf:“, „Abstimmungen“.
  - „Abhängigkeiten & Interdependenzen“: „Belegte Kopplungen:“, „Wirkungskette:“, „Szenario:“.
  - „Bewertung & Tendenz“: „Kernaussage:“, „Referenzraum:“ (Referenzraum offen, t0 aus dem Meldezeitpunkt in der Form der Beispielmeldungen), „Beurteilung „…“:“ und „Tendenz „…“:“ (nur mit gewähltem Wert) sowie die fünf Kennsätze `Neubewertung bei:`, `Handlungsrelevant bis:`, `Änderung zur Vormeldung:`, `Abweichende Bewertung:`, `Abschluss im Lagebild:`.
- Es gibt keine neuen Satzanfänge, Kennsätze, Gliederungsmuster, Feldhinweise oder Statuswerte. Die Vorlagen sind freiwillige Eingabehilfen; freie Formulierung bleibt zulässig.
- **SOP-Sammelmappe 3.2.4:** nur Gültigkeitsstand in Teil A fortgeschrieben (Darstellungsdatei jetzt Profilversion 1.11.0); Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Schema, Arbeitsanweisungen, Kodierleitfaden, SOP-Inhalte und Beispiele sind unverändert.

## 1.10.0 – 21.10.2026

Grundlage: Testreihe der KI-Modelle vom 20.10.2026 und zwei Prüfungen (umgesetzt mit App 0.4.21).

- **Modellvorgabe:** `modelle.erfassung` jetzt `claude-opus-5-5` (bisher `claude-sonnet-5-5`); S1 und Verdichtung unverändert. Begründete Ermessensentscheidung nach der Testreihe, Einzelheiten im [App-Verlauf](../../CHANGELOG.md).
- **Kodierleitfaden 1.2.2:** Kurzbeispiel zu D8 bei Auslandslagen ohne deutsche Beobachtungsbasis (offen, nicht 0). Die Regel in Abschnitt D8 ist unverändert; das Beispiel macht sie eindeutig, weil in der Testreihe zwei Entwürfe D8 = 0 für eine Auslandslage setzten.
- **SOP-Sammelmappe 3.2.3:** nur Gültigkeitsstand in Teil A fortgeschrieben (Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md)).
- Schema, Darstellungsdatei, Arbeitsanweisungen und Beispiele sind unverändert.

## 1.9.1 – 21.10.2026

Aufräumen, fachlich unverändert.

- **SOP-Sammelmappe 3.2.2:** Der Ordner `sop/archiv/` mit den Fassungen 1.0.1 und 2.0.1 ist entfernt; beide bleiben unverändert im Git-Verlauf abrufbar (Verweise mit Prüfsumme in `sop/README.md`). Gültigkeitsstand in Teil A fortgeschrieben, Lesefassung neu erzeugt. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Weil die eingebettete SOP-Übersicht `sop/README.md` sich ändert, ändert sich die Prüfsumme des Profils; deshalb die neue Profilversion. Schema, Darstellungsdatei, Arbeitsanweisungen, Kodierleitfaden und Beispiele sind unverändert.

## 1.9.0 – 20.10.2026

Grundlage: Anforderung vom 20.10.2026, Uhrzeiten in den Zeitfeldern der Meldung optional erfassen zu können (umgesetzt mit App 0.4.18).

- **Meldungsschema (LEAD-Meldevorlage 1.1, Schemakennung unverändert `LEAD-Meldung-v1`):** `meldezeitraum.von`, `meldezeitraum.bis` und `sachverhalte[].eintritt` nehmen neben dem Tag (`JJJJ-MM-TT`) auch Tag mit Uhrzeit an (`JJJJ-MM-TTThh:mm`, neue Definition `datumOptionalZeitOderLeer`). Die Erweiterung ist abwärtskompatibel: Alle bisherigen Meldungen bleiben gültig, eine Migration ist nicht nötig. Meldungen mit Uhrzeit in diesen Feldern sind für Empfänger mit Profilversion 1.8.0 oder älter nicht schemakonform.
- **Darstellungsdatei:** Diese drei Felder verwenden das Widget `datum_uhrzeit` (Tag, Uhrzeit optional, Schaltflächen „Jetzt“, „Nur Tag“, „Leeren“); Hinweis beim Meldezeitraum ergänzt.
- **Arbeitsanweisung Erfassung 1.3.3 und Kodierleitfaden 1.2.1 (Abschnitt 6):** Uhrzeit in `eintritt` und `meldezeitraum` nur, wenn das Material sie belegt.
- **SOP-Sammelmappe 3.2.1:** nur Gültigkeitsstand in Teil A fortgeschrieben (Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md)); Regeln, SOPs und Bausteine unverändert.
- Arbeitsanweisungen Verdichtung und Kurzfassung sowie die Beispiele sind unverändert; ihr Bezug auf die LEAD-Meldevorlage 1.0 bleibt zutreffend, weil 1.1 abwärtskompatibel ist.

## 1.8.0 – 20.10.2026

Grundlage: Vorschlag „SOP-LEAD_C12_Vorschlag_konsolidiert_2026-10-20“ (Entscheidungen E1–E3 wie empfohlen).

- **SOP-Sammelmappe 3.2.0** mit fachlich überarbeitetem Baustein C12 1.1.0 (Kraftstoff- und Wärmeversorgung). Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Kodierleitfaden, Darstellungsdatei, Arbeitsanweisungen und Schema sind unverändert.

## 1.7.0 – 20.10.2026

Grundlage: Vorschlag „SOP-LEAD_C01_Vorschlag_konsolidiert_2026-10-20“ (Entscheidungen E1–E4 wie empfohlen, E4 in neuer Fassung ohne Änderung der App).

- **SOP-Sammelmappe 3.1.0** mit fachlich überarbeitetem Baustein C01 1.1.0 (Referenzszenarien des ANoPl-Bund) und der Redaktionsregel zu Quellenverweisen in Teil A. Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).
- Kodierleitfaden, Darstellungsdatei, Arbeitsanweisungen und Schema sind unverändert.

## 1.6.2 – 20.10.2026

Grundlage: Vorschlag „KI-LEAD_Profile_Ergonomie_Vorschlag_konsolidiert_2026-10-20“ (Entscheidungen D1–D6 wie empfohlen). Fachlich unverändert.

- `sop/README.md` ist wieder in die App eingebettet; die Profilansicht zeigt sie als Lesedokument (nicht als SOP). Dadurch ändert sich die Prüfsumme des mitgelieferten Profils. Ohne neue Profilversion würde ein exportiertes 1.6.1-Paket beim Import als Versionskonflikt abgelehnt.
- `sop/README.md` (redaktionell): Hinweis, dass die App die Übersicht als Lesedokument zeigt. SOP-Sammelmappe bleibt Fassung 3.0.1; Teil A und alle SOP- und Bausteindateien sind unverändert. Die Darstellungsdatei bleibt auf dem Stand der Profilversion 1.6.1, wie im Gültigkeitsstand von Teil A angegeben.

## 1.6.1 – 20.10.2026

Grundlage: Vorschlag „KI-LEAD_SOP_Integration_Vorschlag_konsolidiert_2026-10-20“ (Entscheidungen E1 und E2 wie empfohlen).

- **SOP-Sammelmappe 3.0.1** (redaktionell; Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md)).
- **Arbeitsanweisung Erfassung 1.3.2** (redaktionell): `_entstehung.sop` nennt die angewandten unter den beigefügten SOPs; die App führt im Nachweis die beigefügten und weist Abweichungen als Prüfhinweis aus.
- In die App eingebettet werden nur noch die Dateien, die sie liest: `sop/archiv/`, die erzeugte Lesefassung und `sop/README.md` bleiben im Repository, aber außerhalb des Builds. Dadurch ändert sich die Prüfsumme des mitgelieferten Profils.

## 1.6.0 – 19.10.2026

Grundlage: Strukturvorschlag „SOP-LEAD_Strukturvorschlag_Teil-B-C_2026-10-19“, freigegeben am 19.10.2026. Nur Struktur, keine fachlichen Änderungen.

### SOP-Sammelmappe

- Das Manifest bindet die SOP-LEAD-Sammelmappe **Fassung 3.0** ein: `sop/A_Gemeinsame-Regeln.md`, `sop/teil-b/B01_…` bis `B17_…` und `sop/teil-c/C01_…` bis `C17_…` (35 Dateien in Katalog- bzw. Registerreihenfolge). Erzeugte Lesefassung `sop/SOP-LEAD_Sammelmappe_Lesefassung.md`. Übersicht und Konkordanz in `sop/README.md`, frühere Fassungen unter `sop/archiv/`. Einzelheiten ausschließlich in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).

### Arbeitsanweisungen

- **Erfassung 1.3.1** (redaktionell): Kennungen B01–B17 und C01–C17, „Prüffragen“ statt „Recherchebausteine“, Beispiel in `_entstehung` mit „SOP-LEAD B01 … v2.0.1“; Bezug auf Sammelmappe 3.0.
- **Verdichtung 2.0.1** und **Kurzfassung 2.1.1** (redaktionell): Bezug auf Sammelmappe 3.0 und die neuen Fassungen; „Prüffragen“.

### Manifest und Beispiele

- `profil.json`: Version 1.6.0; `sop.dateien` mit 35 Einträgen.
- Datensatz Orkantief „Ilka“ (FIKTIV): unverändert. Die Angaben in `_entstehung.sop` („SOP-LEAD 01 Unwetter / Sturm v2.0“) sind historische Herkunftsangaben und werden nicht umgeschrieben; die App bildet sie über `bisherige_kennung` auf die aktuellen Kennungen ab.

## 1.5.0 – 19.10.2026

Grundlage: Prüfung des Fachreviews der Arbeitsanweisungen vom 19.10.2026; Kennungen in eckigen Klammern (G = gemeinsam, E = Erfassung, V = Verdichtung, K = Kurzfassung, X = Streichung, O = ergänzende Vorschläge der Prüfung).

### SOP-Sammelmappe

- Das Manifest bindet weiterhin `sop/SOP-LEAD_Sammelmappe_v2.0.md` ein, jetzt in **Fassung 2.0.1** (Gültigkeitsstand, Maßnahmenstatus, Kennsatzformat); Einzelheiten in [`sop/CHANGELOG.md`](sop/CHANGELOG.md).

### Arbeitsanweisungen

- **Erfassung Fassung 1.3:** Abschnitt „Arbeitsprodukte, Material und Arbeitsmodus“ mit den drei Arbeitsprodukten [G01], Material als Datum statt Anweisung und Vorrang der bestätigten Rolle [G03], den Modi „Recherche erlaubt“, „nur Material“ und „Recherche gescheitert“ [E02] und drei Zeitmodi [E05]. Rollenprofil aus den neuen Profilvariablen `rollenprofil` und `rolle_beschreibung` statt fester Koordinierungsstellen-Sätze; Satz „weder eine Meldung eines Landes“ ersetzt [E01]. Recherchebausteine nach Anwendbarkeit (nicht anwendbar, nicht belegbar, nicht zugänglich) statt „Bearbeite jeden Baustein“ [E03]. Abweichung von S1, nicht beigefügte SOPs und fehlende Grundlagen geregelt [E04]. `eintritt` bleibt bei schleichenden Trends leer [E06, X01]. Zugriffsdatum nur aus tatsächlicher Einsicht oder Metadaten, keine Kategorienmischung als Beleganforderung [E07, X02]. Maßnahmenstatus um „angefordert“ und „wirksam“ ergänzt, Empfehlungen ohne Anordnungsstil [E08]. Kein erzwungener Inhalt ohne tragfähigen Gegenstand [E09]. „Keine schemafremden Felder“, Beispielwerte in `_entstehung` nicht ungeprüft übernehmen, Quellenprüfung einschließlich Bereichsverweisen [E10]. Achsenregeln nur noch als Stolperstellen mit Verweis auf den Kodierleitfaden [G05, X08]. Kennsatzformat „Handlungsrelevant bis: TT.MM.JJJJ HH:MM – Aufgabe, Adressat – Bedingung; Grundlage: Quelle“ [O05]. Redaktionsmaßstab: Querschnittsprüfungen und Bausteine erzeugen nur Text bei Relevanz [O11]. Kurzantwort mit Arbeits- und Zeitmodus und S1-Abweichungen.
- **Verdichtung Fassung 2.0** (vollständig neu gefasst): Geltungstabelle der Erfassungsabschnitte [G02]; Material und Rollen [G03]; 14 Regeln, darunter Gliederung mit sichtbarem Korrekturbedarf [V05], Neukodierung ohne Eingangscodes als Beleg [V02], Zeitbezug und Fortgeltung [V01, X04], Zählen und Addieren mit Mindestwert nach Kodierleitfaden 1.2 statt „Untergrenze“ [V03, G05], Meldungsreihen statt „die jüngste gilt“ [V04, X05], Quellenketten und Faktenwidersprüche [V07], alle offenen und überfälligen Fristen [V06], Mehrfachlagen und Querschnittsprüfungen [O03], Teilabschluss [V08], Fortschreibung mit Änderungsart [V08], Quellenkategorie nach Rolle der meldenden Stelle [G04, X06]; eigene Kurzantwort der Verdichtung [O02] mit „Dringend prüfen:“ bei akuter Gefahr [O04].
- **Kurzfassung Fassung 2.1:** Auswahl ohne Änderung der Aussagen [G01]; Status, Nichtwissen und Widersprüche bleiben erkennbar [K05, K07]; Risiko und Wirkungskette als Regelfall statt starrer Grenze [K01, X07]; Runden ohne Verlust von Mindestwerten und Schwellen [K03]; keine erfundenen Adressaten oder Fristen [K04]; sprechende Herkunft über die Herkunftsliste der App [K06, O08]; abweichende Bewertung und Abschluss bei Entscheidungsrelevanz [O07]; Zielwert 150 Wörter mit Toleranz bis 180, abgestimmt mit der App [K02]; genau ein Kurztitel je Sachverhalt, Ausgabe nur als JSON [K10]; Entwurfsvermerk und Fristen setzt die App [K08, K09].
- Alle drei Anweisungen nennen im Kopf die abgestimmten Fassungen von SOP-Sammelmappe, Kodierleitfaden und den jeweils anderen Anweisungen [O09].

### Manifest und Darstellung

- `profil.json`: Version 1.5.0; neue Variablen `rollenprofil` („übergreifende Redaktion“) und `rolle_beschreibung` [E01].
- Darstellungsdatei: Maßnahmenstatus mit „angefordert“ und „wirksam“, Kennsatzformat im Hinweis zum Bewertungstext [E08, O05].

### Offen

- **Informationsschutz:** Regeln zu Verschlusssachen, personenbezogenen Daten und zur Übergabe behördeninterner Lageinformationen an externe KI-Dienste fehlen weiterhin; zu entscheiden ist, ob sie in die Arbeitsanweisungen oder in eine Betriebsregel außerhalb des Profils gehören.
- **Prüffallsammlung:** Die Prüffälle T01–T33 des Fachreviews sind noch nicht als Datei im Profil abgelegt [O10]; die App-Anteile sind durch Tests abgedeckt.

## 1.4.0 – 19.10.2026

### SOP-Sammelmappe

- Das Manifest bindet die SOP-LEAD-Sammelmappe **Fassung 2.0** ein (`sop/SOP-LEAD_Sammelmappe_v2.0.md`, mit Bausteinen in Teil C). Die bisherige Datei `sop/SOP-LEAD_Sammelmappe.md` (Fassung 1.0.1) bleibt unverändert im Ordner und wird nicht mehr geladen. Inhaltliche Änderungen: [`sop/CHANGELOG.md`](sop/CHANGELOG.md).

### Fachliche Regeln

- **Quellenkategorie B (Betreiber):** Kategorien A/B/W/M/P mit der Quellenpriorität A > B > W > M > P. B steht für originäre Angaben eines Betreibers zum eigenen Netz, Standort, System oder zur eigenen Dienstleistung, unabhängig von der Trägerschaft; P umfasst nur noch sonstige private Quellen, deren Aussage keine Betreiberangabe ist. Die Kategorie kennzeichnet Herkunft bzw. Rolle für die verwendete Aussage; unterschiedliche Aussagegegenstände (Gefahrenlage der Behörde, Wiederherstellungsstand des Betreibers) sind kein Widerspruch. Bisherige Kompetenzausnahme „Betreiber für den eigenen Störungsstand“ ist darin aufgegangen.
- **Kodierleitfaden Fassung 1.2** (19.10.2026): Abschnitt 5 „Quellenkategorien A/B/W/M/P“ mit Zuordnungsregeln, neu gefasster Unabhängigkeitsregel (unterschiedliche Kategorien sind kein Unabhängigkeitsnachweis; ein zuständiger Primärbeleg kann tragfähig sein) und Bestätigungsgrad. Gemeinsam mit SOP-Teil A fortgeschrieben: Grundregel 6 „Keine unbelegte Präzision“ mit Mindestkodierung (ersetzt die Untergrenzenregel); Grundregel 7 mit D5 als Prognoseausnahme; D3 ausgewählte Funktion; D4 ohne reguläre Lieferungen und mit Regel zur Sonderbeschaffung; D7 ohne die pauschale Vorhersageregel aus Fassung 1.1, dafür mit fachlich erheblichen Lücken; D8 belegt stabiler Verlauf = 0; vier neue Kurzbeispiele, das Beispiel zu abweichenden Vorhersagen neu gefasst.
- **Arbeitsanweisung Erfassung Fassung 1.2** (19.10.2026): Quellentabelle A/B/W/M/P mit Rollen- und Prioritätsregeln; Bausteine aus Teil C; frühe Befassung; Maßnahmenstatus und adressierte Empfehlungen; Kodierhinweise zu Bandbreite, Mindestwert, D4, D5, D7, D8 wie im Kodierleitfaden 1.2; Beispielkennungen „v2.0“ und „Kodierleitfaden LEAD 1.2“.

- **Nachträge aus der unabhängigen Prüfung der SOP 2.0** (vor Freigabe, ohne neue Fassungsnummern): Kodierleitfaden 1.2 mit Rangfolge einschließlich der Bausteine aus Teil C, Belegregel statt Vorsichtsregel bei zwei passenden Stufen und drei fiktiven Zuordnungsbeispielen zu den Quellenkategorien; Arbeitsanweisung Erfassung 1.2 mit derselben Belegregel, „D3 Vorsorge“, Sonderbeschaffung bei D4, Inhaltsgerüsten als Prüfhinweis und dem Satzanfang „Dringend prüfen:“ für akute Gefahren in der Kurzantwort.

### Darstellung

- Darstellungsdatei: Hinweis zu „Maßnahmen & Handlungsempfehlungen“ nach SOP-LEAD A.4 (Maßnahmenstatus, adressierte Empfehlungen, Rollenprofil) statt „Keine Meldung eigener Einsatzmaßnahmen“; Untertitel „keine gesonderte Maßnahmenmeldung“; Hinweis zum Bewertungstext nennt alle fünf Kennsätze und das Format TT.MM.JJJJ HH:MM.
- Darstellungsdatei: Kategorie `B` und neu abgegrenzte Erläuterungen zu A, W, M und P; neue Angabe `quellen.rangfolge` (`["A", "B", "W", "M", "P"]`); neu gefasster `rangfolge_hinweis`; Feldhinweis nennt die zulässigen Kategorien.

### Beispiele

- Datensatz Orkantief „Ilka“ (FIKTIV): 15 Quelleneinträge einzeln geprüft und von P auf B umgestuft (Verteilnetz-, Mobilfunk-, Bahninfrastruktur-, Flughafen- und Wasserversorgungsbetreiber zum eigenen Betrieb). Kodierbegründungen und `_entstehung` auf SOP-LEAD 2.0 und Kodierleitfaden 1.2 angeglichen: Hochrechnung im Oberharz (NI) mit Bandbreite statt „Untergrenze“, Mindestwert für Südwestfalen (NW), Bundesmeldung mit gezählter Mindestzahl (mindestens 20.700, zusammen rund 29.000) statt einer Summe aus gezählten und umgerechneten Werten. Der Einsatzbericht der Bergwacht Harz bleibt P, weil er eine Tätigkeit beschreibt und keine Angabe zu einer selbst betriebenen Einrichtung ist. Sonst keine inhaltlichen Änderungen.

## 1.3.0 – 18.10.2026

### Darstellung

- Darstellungsdatei: Abschnitt `analyse_gliederung` für die Gliederung der Analysefelder in Ausgaben. Absätze vor Schlüsselsätzen (Kernaussage, „Bestätigt ist“, „Einordnung „…“:“, Eingetretene Wirkungen, Belegt/Belegte Kopplungen, Nicht belegt, Mögliche Entwicklungen, „Möglich, (aber) nicht belegt“, Szenario, Einschätzung, Bestehende Maßnahmen, Prüf- und Abstimmungsbedarf, Abstimmungen, Wirkungskette, Länderübergreifend); neue Zeile vor „(1) …“, „Empfehlung 1:“, „Erstens, …“ und vor kurzen Aspektbegriffen bis drei Wörter („Strom:“, „Puffer:“). Fachliche Regeln unverändert.

## 1.2.0 – 18.10.2026

### Darstellung

- Darstellungsdatei: Rolle `freigabe` (Freigabeblock in PDF-Ausgaben am Ende); Bezeichnung des Feldes „Freigabe & Versand“ statt „Freigabe“; Abschnitt `bewertung_gliederung` für die Gliederung des Bewertungstexts in Ausgaben (Kernaussage, Referenzraum, Beurteilung, Tendenz, Achsen D1–D8, Achsendivergenz, Einschätzung). Fachliche Regeln unverändert.

## 1.1.0 – 18.10.2026

### Fachliche Regeln

- Kodierleitfaden Fassung 1.1 (17.10.2026, 8648e9a): D3 – berichtete Vorsorge einer Stelle vor dem Akutereignis zählt als Zurechnung auf der Ebene der vorsorgenden Stelle (z. B. Stadt = 1); D7 – widersprüchliche Wasserstands- oder Vorhersagelage = 1, eindeutige Lage = 0; zwei Kurzbeispiele in Abschnitt 7.

### Neu

- Arbeitsanweisung Kurzfassung (Management Summary), Fassung 1.0 vom 17.10.2026 (8648e9a), neu gefasst als Fassung 2.0 vom 18.10.2026 (8cb1dce): eine konsolidierte Leitungsfassung statt Absätzen je Sachverhalt.
- Arbeitsanweisung Verdichtung, Fassung 1.0 vom 18.10.2026 (a6ed060), eingebunden über `anweisungen.verdichtung`.
- Darstellungsdatei: Abschnitt `lagebild` (Titel, nächste Ausgabe, SOP-Fundstellen des Redaktionschecks) und Rolle `tendenz_verschaerfung` (18.10.2026, 0921679).
- Beispieldatensatz Orkantief „Ilka“ (FIKTIV) im Ordner `beispiele/`, im Manifest unter `beispiele` (18.10.2026, 0921679); zuvor lag er unter `tests/daten/`.
- Manifest: `eigene_stellen` mit dem Alias „Koordinierungsstelle (Beispiel) – Redaktionskonferenz“ (18.10.2026, 4ce519f).
- Manifest: Variable `kurzname` „Koordinierungsstelle“ (17.10.2026, 9263994).

### Geändert

- Arbeitsanweisung Erfassung Fassung 1.1 (17.10.2026, be7fb0d und 9263994): „Leerwerte (Beispielschema)“ statt „Schema v4“; Einschätzungen als „Einschätzung ({{profil.kurzname}})“.
- SOP-LEAD-Sammelmappe Fassung 1.0.1 (17.10.2026, be7fb0d): grammatische Korrektur in Teil A („im Rahmen ihrer Koordinationsrolle“).
- Kodierleitfaden Fassung 1.0.1 (17.10.2026, 6bfa6fe): Autorenname im Zitat des Lagenradars („Pereira Wolf, H. (2026)“).

## 1.0.0 – 17.10.2026

- Erstfassung (07b9f29): Manifest, LEAD-Meldevorlage 1.0 (Schemakennung `LEAD-Meldung-v1`), Darstellungsdatei, Arbeitsanweisung Erfassung, SOP-LEAD-Sammelmappe mit 17 Ereignisarten, Kodierleitfaden mit Lagenradar D1–D8 und Quellenkategorien A/W/M/P, Kontaktliste mit Platzhalteradressen. Abgeleitet aus den Arbeitsfassungen SOP-LEAD v0.4 und Kodierleitfaden v0.4, organisationsneutral gefasst.
