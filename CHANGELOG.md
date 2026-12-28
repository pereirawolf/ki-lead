# Änderungsverlauf KI-LEAD

Alle wesentlichen Änderungen an der App stehen hier, die jüngsten zuerst. Die Form folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), die Versionsnummern folgen [Semantic Versioning](https://semver.org/lang/de/): Vor Version 1.0 steht die zweite Stelle (0.x) für einen Meilenstein und kann Änderungen am Verhalten bringen; die dritte Stelle steht für Korrekturen und kleinere Ergänzungen innerhalb eines Meilensteins.

Änderungen an Spezifikation, Profilformat und Profilinhalten haben eigene Verläufe:

- Spezifikation: [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md), Abschnitt „Änderungsverlauf“
- Profilformat: [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md), Abschnitt „Änderungsverlauf“
- Profile: `CHANGELOG.md` im jeweiligen Profilordner, z. B. [profile/lead-beispiel/CHANGELOG.md](profile/lead-beispiel/CHANGELOG.md)

**Vorgehen:** Jede Änderung wird im selben Commit im zutreffenden Verlauf eingetragen. Stände, die zwischen zwei Versionen ohne eigene Nummer veröffentlicht wurden, stehen bei der Version, unter der sie liefen, als „Nachtrag“ mit Datum und Commit. Jede Version entspricht einem Commit (letzter Stand der Version); Git-Tags `vX.Y.Z` folgen spätestens mit dem ersten Release:

| Version | Commit |
|---|---|
| 0.1.0 | 6bfa6fe |
| 0.2.0 | 8cb1dce |
| 0.3.0 | 3146797 |
| 0.4.0 | a6ed060 |
| 0.4.1 | 1704922 |
| 0.4.2 | 9f8ae9f |
| 0.4.3 | 9f8dca1 |
| 0.4.4 | 68ff2da |
| 0.4.5 | ea3a8a3 |
| 0.4.6 | 6636068 |
| 0.4.7 | 89bfa77 |
| 0.4.8 | Commit „SOP-LEAD 2.0: Befunde der unabhängigen Prüfung eingearbeitet“ |
| 0.4.9 | 99403c0 |
| 0.4.10 | 90ab407 (Nachtrag vom 20.10.2026: README) |
| 0.4.11 | 706be47 |
| 0.4.12 | ef5280b (Nachtrag vom 20.10.2026: Beispielprofil 1.7.0, ohne Änderung der App; Stand der Version selbst: 3d58abf) |
| 0.4.13 | bbf368b |
| 0.4.14 | Commit „SOP-LEAD C12 1.1.0: Kraftstoff- und Wärmeversorgung; Sammelmappe 3.2.0, Profil 1.8.0“ (Nachtrag vom 20.10.2026: Beispielprofil 1.8.0, ohne Änderung der App; Stand der Version selbst: c8406ab) |
| 0.4.15 | letzter Commit von Pull Request #12 „Korrekturen aus dem Code-Review vom 20.10.2026; 0.4.15“ |
| 0.4.16 | letzter Commit von Pull Request #13 „Redaktionscheck: Zeitlogik, Prüfstatus und Bedienung; 0.4.16“ |
| 0.4.17 | letzter Commit von Pull Request #14 „Farbschemata der Oberfläche und Datum vorn im Dateinamen; 0.4.17“ |
| 0.4.18 | letzter Commit von Pull Request #15 „Barrierefreiheit der Darstellung und Erfassungshilfen: Kontrastschemata, Systemfarben, Zeitfelder, Quellen-Baukasten; 0.4.18“ |
| 0.4.19 | letzter Commit von Pull Request #16 „S1: Aufwand, Ausgabegrenze, t0-Absicherung und Prüffrage-Vorschlag; 0.4.19“ |
| 0.4.20 | letzter Commit von Pull Request #18 „Aufräumen: SOP-Archiv in den Git-Verlauf, Beispielprofil 1.9.1“ (Nachtrag vom 21.10.2026: Beispielprofil 1.9.1, ohne Änderung der App; Stand der Version selbst: letzter Commit von Pull Request #17 „KI: Modell je Lauf wählen, Laufprotokoll schon nach S1; 0.4.20“) |
| 0.4.21 | letzter Commit von Pull Request #19 „Vorgaben nach der Testreihe der KI-Modelle; 0.4.21“ |
| 0.4.22 | letzter Commit von Pull Request #20 „Aufwand und Websuchen je Lauf, Automatisch = Neutral; 0.4.22“ |
| 0.4.23 | letzter Commit von Pull Request #21 „Tests konsolidieren und schärfen, Browsertests, Modellbewertung getrennt; 0.4.23“ |
| 0.4.24 | letzter Commit von Pull Request #22 „Manuelle LEAD-Eingabehilfen für Analysefelder und Bewertungstext; 0.4.24“ |
| 0.4.25 | letzter Commit von Pull Request #23 „S1: Ausgabegrenze 128 000 Token und verständlicher Abbruch an der Grenze; 0.4.25“ |
| 0.4.26 | letzter Commit von Pull Request #24 „Höchstzahl Ausgabetoken für jeden KI-Aufruf; 0.4.26“ |
| 0.4.27 | letzter Commit von Pull Request #33 „SOP B01/B02/B07/B09/B14 vertieft, Quellenregister, 40 Bewertungsfälle; Profil 1.20.0“ (Nachträge vom 21.10.2026: Beispielprofil 1.13.0 mit Pull Request #26, 1.14.0 mit #27, 1.15.0 mit #28, 1.16.0 mit #29, 1.17.0 mit #30, 1.18.0 mit #31, 1.19.0 mit #32 und 1.20.0 mit #33, außerdem 40 Bewertungsfälle unter `evaluation/` mit #33, jeweils ohne Änderung der App; Stand der Version selbst: letzter Commit von Pull Request #25 „Schätzung nach den Läufen vom 21.10.2026, SOP B15/C11 für Cyber-Vorsorgelagen; 0.4.27“) |
| 0.4.28 | letzter Commit des Pull Requests „Fortschreibung: Bearbeitungszeit, t0 und Rechercheauftrag von der App steuern; 0.4.28“ |
| 0.4.29 | letzter Commit des Pull Requests „PDF: Kennsatzzeilen ungeteilt, Pfeile lesbar; 0.4.29“ |
| 0.4.30 | letzter Commit des Pull Requests „Fortschreibung: Absender aus der eigenen Vormeldung, Hinweis zum Seitenabruf; 0.4.30“ (Nachtrag vom 22.10.2026: Beispielprofil 1.21.0 mit dem Pull Request „SOP-LEAD 3.12.0: Fachgrundlagen und Ebenenregel für die Steuerungsebene; Profil 1.21.0“ und 1.22.0 mit dem Pull Request „SOP-LEAD 3.13.0: Typologietabellen aus Fachgrundlagen in B07, B08, B11, B15, C10, C14, C17; Profil 1.22.0“, jeweils ohne Änderung der App) |
| 0.4.31 | letzter Commit von Pull Request #41 „Abnahme M4: technische Abnahme der Verdichtung“ |
| 0.5.0 | letzter Commit des Pull Requests „M5: installierbare PWA mit Offline-Start; 0.5.0“ |
| 0.5.1 | letzter Commit des Pull Requests „M5: native Projekte mit Capacitor, wählbare Ablage der API-Schlüssel; 0.5.1“ |
| 0.5.2 | letzter Commit des Pull Requests „PWA: Startfehler nach Update behoben, Reparaturseite; 0.5.2“ |
| 0.5.3 | letzter Commit des Pull Requests „Farbschemata: gleiche Hintergrundfarbe ober- und unterhalb des Identitätsbands; 0.5.3“ (Nachträge vom 23.10.2026: App-Symbole festgeschrieben, Favicon im Browser ergänzt, Python-Skript und Android-Vorlagentests entfernt; vom 24.10.2026: Grundlagendokumente zu Datenschutz, Sicherheit, KI-Verordnung und Barrierefreiheit, ohne Änderung der App) |
| 0.5.4 | letzter Commit des Pull Requests „KI-Kennzeichnung der Ausgaben und Lagenradar als Radiogruppe; 0.5.4“ (Nachtrag vom 24.10.2026: gestaffelte Prüfung und schnellere Tests, ohne Änderung der App) |
| 0.5.5 | letzter Commit des Pull Requests „Grundlagen Priorität 2: Drittkomponenten und Lizenzen, Erprobung, Impressum; 0.5.5“ |
| 0.5.6 | letzter Commit von Pull Request #53 „Mistral als dritter Anbieter, Einstellungen in Bereichen; 0.5.6“ (Nachtrag vom 24.10.2026: Radarerwartungen und Abwandlungen in Bewertungsfällen, Bewertungspläne, Mehrfachvergleich, ohne Änderung der App) |
| 0.5.7 | letzter Commit des Pull Requests „Mistral: Korrekturen nach dem ersten echten Lauf; 0.5.7“ (Nachtrag vom 24.10.2026: acht weitere fiktive Bewertungsfälle, ohne Änderung der App) |
| 0.5.8 | letzter Commit des Pull Requests „Vergleichslauf Ilka in den Einstellungen; 0.5.8“ |
| 0.5.9 | letzter Commit des Pull Requests „Lizenzen bestimmt, Vorlage – eigene Organisation; 0.5.9“ |
| 0.5.10 | letzter Commit des Pull Requests „Standard-Profile nach dem Vergleichslauf Ilka, Aufwand je Modell, Schätzung; 0.5.10“ |
| 0.5.11 | letzter Commit des Pull Requests „Folgereihe astra xhigh, Auswertung je Stufe, Plan anbietermix-ilka; 0.5.11“ (Nachträge vom 25.10.2026: Bewertungsmaßstab, fester S1-Gegenstand, Fälle zu Zählregeln und Bewertungspläne nach der Lernschleife; Musterfassung Ilka und Plan für die Management Summary; jeweils ohne Änderung der App) |
| 0.5.12 | letzter Commit des Pull Requests „Vergleichslauf Ilka: Umfang wählen, Musterfassung als Grundlage; 0.5.12“ |
| 0.5.13 | letzter Commit des Pull Requests „Prüffall Reparatur, Ergebnis Anbieter-Mix; 0.5.13“ |
| 0.5.14 | letzter Commit des Pull Requests „Plausibilität ohne Fehlalarme, Messwerte des Anbieter-Mix; 0.5.14“ |
| 0.5.15 | letzter Commit des Pull Requests „Mix-Profile, Reparatur mit Haiku, Ergebnisse MS und Prüffall Reparatur; 0.5.15“ |
| 0.5.16 | letzter Commit des Pull Requests „Nachreihen: Mistral-Reparatur mit Small, Klärungsbedarf in der MS; 0.5.16“ |
| 0.5.17 | letzter Commit des Pull Requests „Einstellungen: Modelle & Aufwand, Testläufe mit Archiv; Management Summary als eigener Schritt; 0.5.17“ |
| 0.5.18 | letzter Commit des Pull Requests „KI-Erfassung: verständliche Eingabefelder mit verknüpften Hilfetexten; 0.5.18“ |
| 0.5.19 | letzter Commit des Pull Requests „Recherche & Grenzen: Recherchetiefe, verständliche Felder, Höchstkosten; 0.5.19“ |
| 0.5.20 | letzter Commit des Pull Requests „Profilansicht übersichtlicher; 0.5.20“ |
| 0.5.21 | letzter Commit des Pull Requests „Kopfleiste: KI-Chip „KI offline/online“ statt Profil-Chip; 0.5.21“ |
| 0.5.22 | letzter Commit des Pull Requests „KI-Erfassung: Modelle und Recherche für diesen Lauf; 0.5.22“ |
| 0.6.0 | letzter Commit des Pull Requests „Verbindliche Recherche: Recherche durchführen, Orientierungssuche, Pflichtsuchen; 0.6.0“ |
| 0.6.1 | letzter Commit des Pull Requests „Amtliche Einstiege und Primärquellen; BSH und DWD in den SOPs; 0.6.1“ |
| 0.6.2 | letzter Commit des Pull Requests „Programmcode: Reparaturschleife, Strom-Timeout, Adapter-Gemeinsamkeiten, Tooling; 0.6.2“ |
| 0.6.3 | letzter Commit des Pull Requests „Modularität: Zyklen gelöst, Schichtentest, Forschungszone, Anbieter-Registry mit Ollama; 0.6.3“ |
| 0.6.4 | letzter Commit des Pull Requests „Arbeitsanweisungen: Zählregeln, Materialhülle, Caching, Kodierleitfaden als einziger Regelort; 0.6.4“ |
| 0.6.5 | letzter Commit des Pull Requests „Frontend: Barrierefreiheit, Feldprüfung, Zustandsschnitt, Leistung, Farbtoken aus dem Katalog; 0.6.5“ |
| 0.6.6 | letzter Commit des Pull Requests „Management Summary: Laufzeile mit Dauer und Kosten, KI-Chip während der Erstellung; 0.6.6“ |
| 0.6.7 | letzter Commit des Pull Requests „Sprungziele: neuer Inhalt beginnt oben, Fokus auf der neuen Überschrift; 0.6.7“ |
| 0.6.8 | letzter Commit des Pull Requests „Kurzantwort der KI-Erfassung als Prüfauftrag; Profil 1.32.0; 0.6.8“ |
| 0.6.9 | letzter Commit des Pull Requests „Zeitstrahl je Sachverhalt mit Kennung und Bezug; Profil 1.33.0; 0.6.9“ |
| 0.6.10 | letzter Commit des Pull Requests „Bereiche nach LEAD-Arbeitsschritten, neutrale Ansprache; Profil 1.33.1; 0.6.10“ |
| 0.6.11 | letzter Commit des Pull Requests „Zeitstrahl: Lücke im Baukasten unter „Kurztext mit Beleg“; 0.6.11“ |
| 0.6.12 | letzter Commit des Pull Requests „Offene Befunde KW 44: KI-Chip, Redaktionscheck über Kennungen, Kodierleitfaden 1.7.0; Profil 1.34.0; 0.6.12“ (Nachträge vom 30.10.2026: Pull Requests „CI-Lieferkette: Actions per Commit-SHA, npm audit“ und „Fester Erprobungsstand und Dokumentation“, ohne Änderung der App) |
| 0.6.13 | letzter Commit des Pull Requests „Lagebild: Herkunftsrolle der meldenden Stelle aus dem Profil; 0.6.13“ |
| 0.6.14 | letzter Commit des Pull Requests „Verschachtelte Objekte und Listen lesbar in Maske, PDF und Rohtabelle; 0.6.14“ |
| 0.6.15 | letzter Commit des Pull Requests „Freigabe und Datensicherheit: Schemavermerk, Frist zu t0, Sicherung und Löschen; 0.6.15“ (Nachtrag vom 31.10.2026: Pull Request „Lizenzen: Kurzsatz „die Vorlagen“ und REUSE.toml (Issues #88, #89)“; in der App nur der Lizenzsatz unter „Über“) |
| 0.6.16 | letzter Commit des Pull Requests „Erprobungsansicht: Forschungsfunktionen nur nach Wahl; 0.6.16“ |
| 0.6.17 | letzter Commit des Pull Requests „Betreiberkonfiguration und Endpunkt der Stelle; 0.6.17“ (Nachtrag vom 31.10.2026: Profil „Lagebild Justiz“ 0.1.0 und docs/KI-VERORDNUNG.md 1.4 mit dem Pull Request „Profil Lagebild Justiz 0.1.0 (Erprobungsentwurf)“, ohne Änderung der App) |
| 0.6.18 | letzter Commit des Pull Requests „Landesprofil Thüringen (fiktive Inhalte) mit Beispiellage; 0.6.18“ |
| 0.6.19 | letzter Commit des Pull Requests „Austauschvertrag (Entwurf) und Prüfung fremder Meldungen; 0.6.19“ |
| 0.6.20 | letzter Commit des Pull Requests „Oberfläche nach der UX-Prüfung 2026-W44; 0.6.20“ (Nachtrag vom 01.11.2026: Pull Request „LEAD-Meldung-v2: Entwurf des Meldungsformats mit Migration“, ohne Änderung der App) |
| 0.6.21 | letzter Commit des Pull Requests „Erklärtexte im Analysebereich, Hilfetexte einheitlich über dem Feld; 0.6.21“ |
| 0.6.22 | letzter Commit des Pull Requests „Gesamtkonsistenz KW 44: Fristen, Quellennummern, v2-Zeitprüfung; 0.6.22“ |
| 0.6.23 | letzter Commit des Pull Requests „Gesamtkonsistenz nach PR #126: profilneutrale Texte, Quellenidentität, v2-Chronologie; 0.6.23“ (Nachtrag vom 03.11.2026: Pull Request „Landesprofil 1.2.0: Beispiellage Orkantief Ilka mit Kräftelage aus Thessa“, ohne Änderung der App) |
| 0.6.24 | letzter Commit des Pull Requests „Kennzahlen-Bausteine aus Thessa als Materialart (Umstellungsplan, Paket 1); 0.6.24“ |
| 0.7.0 | letzter Commit des Pull Requests „LEAD-Meldung-v2 in Kern und Prüfung (Umstellungsplan, Paket 2); 0.7.0“ |
| 0.7.1 | letzter Commit des Pull Requests „Dokumentationsprüfung KW 45: Bestätigung der Management Summary, Datenhülle der Orientierungssuche, Doku nachgezogen; 0.7.1“ |
| 0.7.2 | letzter Commit des Pull Requests „Fallreihen unter Testläufe: Fallpakete, Plan, Kostenbremse, Ergebnis-ZIP; 0.7.2“ |
| 0.7.3 | letzter Commit des Pull Requests „LEAD-Meldung-v2 in Maske und Ausgabe (Umstellungsplan, Paket 3); 0.7.3“ (Nachträge vom 03.11.2026: Grunddesign der App-Familie in `design/`; Landesprofil 1.2.2 mit Quelle der Kreisnamen; jeweils ohne Änderung der App) |
| 0.7.4 | letzter Commit des Pull Requests „Grunddesign der App-Familie, Fassung 1.1; 0.7.4“ |
| 0.7.5 | letzter Commit des Pull Requests „Schwester-Repos: Meldungsmodule, Thessa-Kennzahlen 0.3, Austauschvertrag 0.5; 0.7.5“ |
| 0.7.6 | letzter Commit des Pull Requests „Grunddesign 1.2 nach dem Abgleich mit KRITIS-LEAD; Chips und Segmente nach LD-B01 und LD-Z02; 0.7.6“ (Nachtrag vom 04.11.2026: Beispielprofil 1.38.0 und Landesprofil Thüringen 1.4.0 mit dem Pull Request „Lernschleife KW 45: Arbeitsanweisung Erfassung 1.11.0, Kodierleitfaden 1.9.0, Sammelmappe 3.23.0“, ohne Änderung der App) |
| 0.7.7 | letzter Commit des Pull Requests „Gesamtkonsistenz KW 45: Platzhalter im Zeitstrahl zuordnen; 0.7.7“ |
| 0.7.8 | letzter Commit des Pull Requests „KRITIS-LEAD KW 45: Betreibermeldungen ohne Bewertung; 0.7.8“ |
| 0.7.9 | letzter Commit des Pull Requests „Anbietervergleich KW 45: Schätzung von Dauer und Kosten der Erfassung; 0.7.9“ |
| 0.7.10 | letzter Commit des Pull Requests „Anbietervergleich KW 45: Kodierleitfaden 1.10.0, t0 bei Stichtag in der Zukunft, Radarkennzahlen der Fallreihe; 0.7.10“ |
| 0.7.11 | letzter Commit des Pull Requests „Oberfläche KW 45: Profile und Auswertung; 0.7.11“ |
| 0.7.12 | letzter Commit des Pull Requests „KRITIS-LEAD KW 45: Module eingebettet, Kennungen der Betreiber, Zugang „betriebsintern“; 0.7.12“ |
| 0.7.13 | letzter Commit des Pull Requests „Standard-Profil Anthropic: S1 mit Sonnet „mittel“, Schätzung nach der Folgereihe; 0.7.13“ (Nachtrag vom 05.11.2026: Beispielprofil 1.42.0 und Landesprofil Thüringen 1.8.0 mit dem Pull Request „Lernschleife KW 45, Nachtrag: Grundlage der Tendenz, Kodierleitfaden 1.12.0, Sammelmappe 3.23.3“, ohne Änderung der App) |
| 0.7.14 | letzter Commit des Pull Requests „Grunddesign 1.4: „und“ statt „&“ in Beschriftungen (LD-T05), Bereiche der Einstellungen; 0.7.14“ (Nachtrag vom 05.11.2026: Grunddesign 1.5 mit Füllfarben für Diagramme, Pull Request „Grunddesign 1.5: Füllfarben für Diagramme (LD-F04)“; Nachtrag vom 09.11.2026: Pull Request „Überführung in einen Wirkbetrieb: Orientierung und Muster einer Leistungsbeschreibung“; jeweils ohne Änderung der App) |
| 0.7.15 | letzter Commit des Pull Requests „Offene Befunde KW 45: Dokumentation, Barrierefreiheit, Nullregel D2; 0.7.15“ (Nachtrag vom 10.11.2026: Pull Request „CI-Lieferkette: Browsertests im Containerbild von Playwright, minimatch 11 (Dependabot #10)“, ohne Änderung der App) |
| 0.7.16 | letzter Commit des Pull Requests „Grunddesign 1.6: einheitliches Hinweisband der App-Familie, mitlaufender Kopfbereich; 0.7.16“ |
| 0.7.17 | letzter Commit des Pull Requests „Grunddesign 1.7: Schrittnamen mit „und“ (LD-T05); 0.7.17“ |
| 0.7.18 | letzter Commit des Pull Requests „Grunddesign 1.8: Seitentitel und Kopfleiste der App-Familie; 0.7.18“ |
| 0.7.19 | letzter Commit des Pull Requests „Kennzahlen-Bausteine aus KSNV als Materialart; 0.7.19“ |
| 0.7.20 | letzter Commit des Pull Requests „Schätzung der Erfassung nach der Fallreihe vom 13.11.2026; 0.7.20“ |
| 0.7.21 | letzter Commit des Pull Requests „Schrittleiste nur mit dem Punkt, Grunddesign 1.9; 0.7.21“ |
| 0.7.22 | letzter Commit des Pull Requests „UX-Prüfung 2026-W46: Auswertung und Profile; 0.7.22“ |
| 0.7.23 | letzter Commit des Pull Requests „Zwischenstand beim Aushängen schreiben, Oberflächentests stabil; 0.7.23“ (Nachtrag vom 14.11.2026: Pull Request „Befundregister: Technikprüfung TP-2026-W44-36 bis -61 nachgetragen“, ohne Änderung der App) |
| 0.8.0 | letzter Commit des Pull Requests „KI-Pipeline nach LEAD-Meldung-v2 (UP-2026-W45-04); 0.8.0“ |
| 0.8.1 | letzter Commit des Pull Requests „Grunddesign 1.10, Schrittleiste und Fehlerkästen (KP-2026-W46-01 bis -06); 0.8.1“ |
| 0.8.2 | letzter Commit des Pull Requests „Kennzahlen-Bausteine in Lagebild und Verdichtung (UP-2026-W45-05); 0.8.2“ |
| 0.8.3 | letzter Commit des Pull Requests „Paket 6, Teil App: Redaktionscheck auf v2-Feldern, übergreifende Lage, Eingangsschema (UP-2026-W45-06); 0.8.3“ |
| 0.9.0 | letzter Commit des Pull Requests „Paket 6, Teil Profile: Profile auf LEAD-Meldung-v2 (UP-2026-W45-06, KL-2026-W45-03, -04); 0.9.0“ (Nachtrag vom 14.11.2026: Grunddesign 1.11, Pull Request „Grunddesign 1.11: Schema von „Automatisch“ hell (LD-F05, LD-F01, OF-10 aus Thessa)“, ohne Änderung der App) |
| 0.9.1 | letzter Commit des Pull Requests „Vergleichslauf Ilka vor und nach v2: Ergebnis, Auswertung nach Stand getrennt; 0.9.1“ (Nachtrag vom 14.11.2026: Pull Request „LEAD-Meldung-v2: offener Punkt 2 erledigt (Kosten und Fehlerquote)“, ohne Änderung der App) |
| 0.9.2 | letzter Commit des Pull Requests „Anbietervergleich KW 46: Material ohne Einrückung, Schätzung nach v2; 0.9.2“ |
| 0.9.3 | letzter Commit des Pull Requests „Verhältniswerte, Beobachtungszeitraum und Bezugsgröße für Kennzahlen (Vorschlag aus STATIS-LEAD, SR-2026-W46-01 bis -06); 0.9.3“ (Nachtrag vom 15.11.2026: Pull Request „S1 mit Material ohne Einrückung: Ergebnis (Nachtrag zum Ergebnisbericht)“, ohne Änderung der App) |
| 0.9.4 | letzter Commit des Pull Requests „Redaktionscheck: Änderung und Abschluss aus dem Feld nach Profil (KL-2026-W46-01); 0.9.4“ |
| 0.9.5 | letzter Commit des Pull Requests „Zeitfelder als Wanduhrzeit, Zeitzone als Auswahl; Grunddesign 1.12 (LD-T04); 0.9.5“ (Nachtrag vom 20.11.2026: Pull Request „Erfassungstest KW 47: Prüfsteine nach LEAD-Meldung-v2, Kodierleitfaden 2.2.0, SOP-LEAD 3.26.0 (ET-2026-W47-01 bis -07)“, ohne Änderung der App) |
| 0.9.6 | letzter Commit des Pull Requests „Grunddesign 1.12 nachgetragen (LD-T04), Versatz an den Umstellungen in LEAD-Meldung-v2; 0.9.6“ |
| 0.9.7 | letzter Commit des Pull Requests „Auswahlwerte in Anzeigeform, neue Radarachsen offen, Prüfmeldungen in Klartext; 0.9.7“ |
| 0.9.8 | letzter Commit des Pull Requests „Gebietssuche mit amtlichen Schlüsseln aus dem Gemeindeverzeichnis; 0.9.8“ |
| 0.9.9 | letzter Commit des Pull Requests „Erfassungsmaske: Beschriftungen und Leitfragen für Ereignisse und Sachverhalte; 0.9.9“ |
| 0.9.10 | letzter Commit des Pull Requests „Erfassungsmaske: Lagenradar vor der Bewertung, Kodierleitfaden verlinkt, Zusatz „optional“ klein; 0.9.10“ |
| 0.9.11 | letzter Commit des Pull Requests „Erfassungsmaske: Nummern vergibt die App, Verweise und Belege als Auswahl; 0.9.11“ |
| 0.9.12 | letzter Commit des Pull Requests „Dokumentationsprüfung KW 49: Entwurfsvermerk und SOP-Nachweis nach LEAD-Meldung-v2, Doku nachgezogen; 0.9.12“ |
| 0.9.13 | letzter Commit des Pull Requests „Sammellauf offener Befunde KW 48: Bedingung nur_wenn, Zeitfelder, Kodierleitfaden 2.3.0; 0.9.13“ |
| 0.9.14 | letzter Commit des Pull Requests „Sammellauf offener Befunde KW 49: Fassungen im Lagebild, Gemeindeverbände, Kennungen und erstmals_gemeldet aus der Maske; 0.9.14“ |
| 0.9.15 | letzter Commit des Pull Requests „Neue Modelle von Anthropic und OpenAI wählbar, Mistral Medium 3.5 als abgekündigt gekennzeichnet; 0.9.15“ |
| 0.9.16 | letzter Commit des Pull Requests „Prüfschritt nach KI-Erfassung: Entstehung nach LEAD-Meldung-v2 darstellen; 0.9.16“ |
| 0.9.17 | letzter Commit des Pull Requests „KI-Vermerk mit Stand der Freigabe in allen Ausgaben, auch beim Kopieren; 0.9.17“ |
| 0.9.18 | letzter Commit des Pull Requests „Freigegebene Meldung ändern: neue Fassung als Berichtigung oder Fortschreibung; 0.9.18“ |
| 0.9.19 | letzter Commit des Pull Requests „Sammellauf offener Befunde KW 52: Fristen der übergreifenden Lage, Reparaturpfade, Quellenidentität, Gebietssuche; 0.9.19“ |
| 0.9.20 | letzter Commit des Pull Requests „Erfassung aufgeräumt, erster Teil: Absender und Zeitpunkt, Schrittleiste, Beispielmeldung; 0.9.20“ |
| 0.9.21 | letzter Commit des Pull Requests „Erfassung aufgeräumt, zweiter Teil: Eingangsfrage und Abschnitte je Sachverhalt; 0.9.21“ |
| 0.9.22 | letzter Commit des Pull Requests „Kopfbereich scrollt bei sehr großer Schrift und starkem Zoom mit; 0.9.22“ |
| 0.9.23 | letzter Commit des Pull Requests „Aufgeklappte Bereiche der Erfassung als einzelne Kästen; 0.9.23“ |
| 0.9.24 | letzter Commit des Pull Requests „Pflichtfelder ohne vorschnellen Befund, Felder wieder leerbar; 0.9.24“ |
| 0.9.25 | letzter Commit des Pull Requests „Vier Analysebereiche wieder in Erfassung, Auswertung und Management Summary; 0.9.25“ |
## [Unveröffentlicht]

Grundlage: Modulfassung 0.4 von KRITIS-LEAD (kritis-lead#45, Entscheidungen des dortigen Herausgebers vom 02.12.2026). Nur eingebettete Daten und ihr Test; App, Profile und Formate von KI-LEAD bleiben unverändert, daher keine neue Version.

### Geändert

- **Grunddesign 1.16** (`design/`, KL-2026-W50-01, freigegeben vom Herausgeber am 24.12.2026 mit angepasstem Wortlaut): Unterseiten geregelt. LD-N01: Eine Unterseite, die nur über eine Seite der Hauptnavigation erreicht wird, steht nicht selbst in ihr; markiert ist die übergeordnete Seite. LD-N07: Sie heißt im Titel wie in ihrer h1. Eigenständige Hilfsseiten ohne Hauptnavigation, wie die Reparaturseite, sind keine Unterseiten. Kennungen, Zahl der Regeln und Tokens unverändert; die App bleibt unverändert, daher keine neue Version.
- **DOMPurify 3.5.1** (über jsPDF 4.2.1; GHSA-qm7q-q8h9-jg8q, GHSA-hrxw-jjj6-2g2j, Umgehung von `SAFE_FOR_TEMPLATES`): nur `package-lock.json`, mit `npm audit fix`; [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) nachgezogen. Die App ruft DOMPurify nicht selbst auf. Der Audit-Schritt in `pages.yml` brach seit Veröffentlichung der Meldung jeden Lauf ab. `npm audit --omit=dev` meldet danach nichts mehr.
- **Vite 8.4.6 und `@capacitor/cli` 8.7.2** (damit `tar` 8.2.2; Dependabot #207): nur Entwicklungswerkzeuge, die ausgelieferte App enthält sie nicht. Schließt GHSA-p4f5-76q4-ffq7 (Vite, Entwicklungsserver) und mehrere Meldungen zu `tar`. [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md), Abschnitt 5, nachgezogen. `@capacitor/core`, `android` und `ios` bleiben auf 8.6.0; `cap sync` lässt die nativen Projekte unverändert. `playwright.config.ts` und `playwright.probe.config.ts`: Vorschau-Server mit `--bypass-lock`, weil Vite 8.4 sonst den Start eines zweiten verweigert, im CI-Container auch nach dem Ende des ersten.
- **Module von KRITIS-LEAD in Fassung 0.4 eingebettet:** `formate/fremd/kritis-lead/0.4/` (`lead-kritis-meldung`, `lead-kritis-betrieb`) unverändert aus KRITIS-LEAD `bd740eb` statt 0.3 aus `206d574`; `herkunft.json` mit Commit, Quellpfad und Prüfsumme. Inhalt der Fassung 0.4: Status- und Zustandswerte klein, ohne Umlaute und mit Unterstrich (etwa `vorlaeufige_eigenangabe`), weitere Zahlen ohne feste Rolle, Anteil der Betroffenen mit Bezug, geografisch isoliertes Gebiet, grenzüberschreitende Auswirkungen, Meldeanlass „Berichtigung“; Kennungen `$id` auf `https://pereirawolf.github.io/kritis-lead/schnittstelle/0.4/module/`. Kein Profil von KI-LEAD bindet die Module ein; das Profilpaket `lead-kritis` bringt sein Schema selbst mit.
- `tests/format/kritis-module.test.ts`: Fassung 0.4, Betreibermeldung mit den Werten der Fassung 0.4. [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md), Abschnitt 8 Nr. 8.

### Profile

- Beispiel- und Landesprofil 2.17.0, Vorlage 1.8.1: Skalendivergenz als Prüfanlass (SOP-LEAD A.1 Nr. 3), vierte Prüffrage im Abschlusscheck (A.5) und Regel im Kodierleitfaden 2.6.0; KRITIS-Prüfung im Abschlusscheck; Arbeitsanweisung Erfassung 2.3.0, SOP-Sammelmappe 3.33.0 (Entscheidungen des Herausgebers vom 28. und 29.12.2026). Die Maske nennt das Feld „Skalendivergenz und Einordnung“. Ohne Änderung der App; Einzelheiten in den Profilverläufen.
- `tests/profil/skalendivergenz.test.ts` neu; `tests/profil/v2-umstellung.test.ts`: Profilversionen 2.17.0 und 1.8.1.
- Beispiel- und Landesprofil 2.13.0 nach dem Erfassungstest KW 52 mit Nachtest der sechs vorhandenen Prüfsteine (Befunddateien `ki-lead-befund_erfassungstest_2026-W52.json` und `ki-lead-befund_erfassungstest_2026-W52-b.json`, freigegeben vom Herausgeber am 25.12.2026, ET-2026-W52-01 bis -10): SOP-Sammelmappe 3.32.0 (A.1 Nr. 3, B04, B07, B09, C07, C10) und Arbeitsanweisung Erfassung 2.2.0. Neun Prüfsteine unter `evaluation/pruefsteine/`. Ohne Änderung der App; Einzelheiten in den Profilverläufen.
- `tests/profil/v2-umstellung.test.ts`: Profilversionen 2.13.0.
- Beispiel- und Landesprofil 2.12.0 nach der Konsolidierung von sechs externen Gutachten zu den Inhaltsgerüsten der SOP-Sammelmappe (Befunddatei `ki-lead-befund_externes-gutachten_2026-W51-inhaltsgerueste.json`, freigegeben vom Herausgeber am 18.12.2026, IG-2026-W51-01 bis -23): SOP-Sammelmappe 3.31.0 (14 Bausteine als Beispielfassung, A.1 Nr. 7 mit Verweis auf den Dateikopf, Quellenregister). Ohne Änderung der App; Einzelheiten in den Profilverläufen.
- Tests mit Fassungsangaben nachgezogen (`tests/profil/v2-umstellung.test.ts`, `profile.test.ts`, `profilansicht.test.ts`, `sop-integration.test.ts`, `tests/pipeline/kontext.test.ts`): Profil 2.12.0, C11 1.4.0 als Beispielfassung, zwei Inhaltsgerüste; Statusprüfung der Übersicht auf den Verweis auf den Dateikopf umgestellt.
- Beispiel- und Landesprofil 2.11.0 nach der Konsolidierung dreier externer Gutachten zur SOP-Sammelmappe (Befunddatei `ki-lead-befund_externes-gutachten_2026-W51.json`, freigegeben vom Herausgeber am 17.12.2026, EG-2026-W51-01 bis -33): SOP-Sammelmappe 3.30.0 (Rechtsvoraussetzungen in B07, B09, B11, B15, C07, C10, C17; Klarstellungen in Teil A; Erweiterungen C16, B12, B02, C18, C11, C08; Saisonprüfung B09). Ohne Änderung der App; Einzelheiten in den Profilverläufen.
- Tests mit Fassungsangaben nachgezogen (`tests/profil/v2-umstellung.test.ts`, `profile.test.ts`, `profilansicht.test.ts`, `sop-integration.test.ts`, `tests/pipeline/kontext.test.ts`, `stufen.test.ts`): Profil 2.11.0, B01 2.2.1, B08 2.3.0, C11 1.3.0; `recherche-pflicht.test.ts`: neuer amtlicher Einstieg BSH Ostsee in B02/R2. README und SPEZIFIKATION 4.2: Beispielprofil 2.11.0.
- Beispiel- und Landesprofil 2.10.0 nach der KI-Gegenprüfung menschlicher Radar-Kodierungen (Befunddatei `ki-lead-befund_ki-gegenpruefung_2026-W49.json`, freigegeben vom Herausgeber am 02.12.2026, GP-2026-W49-01 bis -03): Kodierleitfaden 2.5.0 (D4: anderer Regierungsbezirk desselben Landes regional, landesweit erst bei Kräften aus mehreren Regionen), SOP-Sammelmappe 3.29.0 (A.5: KI-Prüfung bereits gesetzter Radarwerte ist ein Entwurf; A.10.3: Kalibrierung ohne vorherige KI-Prüfung). Ohne Änderung der App; Einzelheiten in den Profilverläufen.
- `tests/profil/v2-umstellung.test.ts`: Profilversionen 2.10.0.
- Beispiel- und Landesprofil 2.9.0 nach der Erprobung zur Reliabilität der Radar-Kodierung (Befunddatei `ki-lead-befund_erprobung-lagenradar_2026-W49.json`, freigegeben vom Herausgeber am 02.12.2026, EL-2026-W49-01 bis -07): Kodierleitfaden 2.4.0 (D3, D5, D6, D8 präzisiert, Kurzbeispiele zu D3, D5, D6, D7), Hinweis zu offenen Achsen in der Darstellungsdatei (gleichlautend in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json`), SOP-Sammelmappe 3.28.0 (A.5: Radarwerte eines KI-Entwurfs je Achse prüfen). Ohne Änderung der App; Einzelheiten in den Profilverläufen. Die Referenzen der Fälle `evaluation/faelle/ws2026-*.json` bleiben auf dem Stand 1.12.1. `evaluation/README.md`: Kodierhilfen künftiger Erprobungen mit Kurzbeispielen (EL-2026-W49-01). Befundregister fortgeschrieben; `evaluation/befunde/befundregister.schema.json` lässt im Namen der Befunddatei einen Lauf aus mehreren Wörtern mit Bindestrich zu (`ki-lead-befund_erprobung-lagenradar_2026-W49.json`).
- `tests/profil/v2-umstellung.test.ts`: Profilversionen 2.9.0.

### Hinzugefügt

- **Tägliche Sicherung des Repositorys auf einem Server des Herausgebers** (Entscheidung des Herausgebers vom 18.12.2026): Workflow „Repository sichern“ (`.github/workflows/sicherung.yml`) mit `scripts/sicherung.mjs`. Jede Nacht ein Archiv mit einem Git-Bundle aus einem Mirror-Klon (alle Zweige, Tags und Pull-Request-Stände, mit `git bundle verify` geprüft), Issues, Pull Requests, Kommentaren, Reviews und Releases als JSON sowie `STAND.txt` und `SHA256SUMS`. Übertragung nur per FTPS (explizites TLS, Zertifikat geprüft) mit curl, ohne Actions Dritter; jede Datei erst unter `.part`, dann umbenannt. Rotation ohne Löschen: `taeglich/<Wochentag>_ki-lead.tar.gz` (sieben Dateien) und `monatlich/<JJJJ-MM>_ki-lead.tar.gz` (letzter Stand des Monats). Zugang nur über die Secrets `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD` und `FTP_DIR`; Zugangsdaten nur in einer Konfigurationsdatei für curl, nicht in der Befehlszeile. Von Hand: Probelauf (Vorgabe) baut und prüft das Archiv und testet die Anmeldung, ohne zu übertragen. Nur lesend, nicht in Forks; keine Tags, keine Releases, keine Stückliste, kein Zenodo. Tests: `tests/ci/sicherung.test.ts` (neu), `tests/ci/actions.test.ts` (sechs Workflow-Dateien, 24 Einbindungen). App, Profile und Formate bleiben unverändert.
- **SOP-Fassungen als Git-Tags gesichert** (Entscheidung des Herausgebers vom 17.12.2026: nur Tags, keine ZIP-Dateien im Repository und keine Releases; bisherige Fassungen rückwirkend): Workflow „SOP-Fassungen sichern“ (`.github/workflows/sop-fassungen.yml`) mit `scripts/sop-fassungen.mjs`. Nach jeder Änderung an einem Ordner `profile/*/sop/` auf `main` erhält jede Fassung, die neu oben in `sop/CHANGELOG.md` steht, einen Tag `sop/<profil>/<fassung>` (etwa `sop/lead-beispiel/3.29.0`) auf ihrem ersten Stand der ersten Elternlinie von `main`; ohne neue Fassung entsteht keiner, bestehende Tags bleiben unverändert. Von Hand: Probelauf (Vorgabe), Anlegen fehlender Tags über die ganze Geschichte oder eine gesicherte Fassung als Artefakt zum Herunterladen (Eingabe `zip`, etwa `lead-beispiel/3.29.0`, 30 Tage). Heute betrifft das nur das Beispielprofil: 58 Fassungen von 2.0 bis 3.30.0; 1.0, 1.0.1 und 3.15.0 hatten keinen eigenen Stand auf `main` und bleiben ohne Tag. Tests in `tests/ci/sop-fassungen.test.ts`, Wächter der Workflows in `tests/ci/actions.test.ts` (fünf Dateien, 22 Einbindungen). Ohne Änderung der App. Seit 28.12.2026 (Entscheidung des Herausgebers) ergänzt der Lauf nur Fassungen ab der ältesten gesicherten, beim Beispielprofil 3.23.5: GitHub weist dem Workflow Tags auf ältere Stände ab, deshalb endete jeder Lauf mit einem Fehler, obwohl die neue Fassung gesichert war. Die älteren bleiben im Git-Verlauf.
- **Plan zur Erprobung „Stelle und Art der KI-Unterstützung“:** [evaluation/plaene/2026-12-04-erprobung-ki-unterstuetzung.md](evaluation/plaene/2026-12-04-erprobung-ki-unterstuetzung.md) legt vor Beginn der Teilnahme Fragestellung (an welcher Stelle und mit welcher Art der KI-Unterstützung die Radar-Kodierung tragfähiger wird, und was geschieht, wenn die KI irrt), sechs Bedingungen (Belege oder Wert mit Begründung, vor oder nach dem eigenen Urteil; ohne KI und feste Prüffragen ohne KI), zwei Teile mit je sechs Fällen, zufällige Folgen ohne Kennungsliste, Konstruktionsreferenz mit Gegenkontrolle, KI-Inhalte (Mistral Small 4, acht von 24 KI-Werten falsch), Kennzahlen, vier Hauptvergleiche, Schwellen, Deutung, Prüffragen und Vorbehalte fest. Fälle, Referenz, KI-Inhalte, Wortlaut der Prompts und Teilnahmedatei sind nur über ihre SHA-256 benannt und folgen nach der Erprobung. Vor Beginn nach einer Durchsicht auf Bedienbarkeit ergänzt (Entscheidungen 26 bis 28, Teilnahmedatei 1.3.1, neue Prüfsumme). Ohne Änderung der App.
- **KI-Gegenprüfung menschlicher Radar-Kodierungen, Läufe mit OpenAI und Mistral und Deutung über die Anbieter:** Bericht und unveränderte Ausgabe des Auswertungsskripts über alle drei Exporte (Werte für Anthropic und OpenAI unverändert) unter `evaluation/ergebnisse/2026-12-03-ki-gegenpruefung-kodierungen.*`; Prüfsummen gleich dem Plan. `gpt-6.2-sol` (high): Treffer 54,2 % → 89,9 % (netto +35,7 Pp, 95 %: 32,5–39,6), 97,8 % der Korrekturen auf dem eigenen KI-Wert, richtige menschliche Werte gegen abweichende KI-Sicht nur in 24,0 % erhalten. `mistral-medium-3-5` (high): 54,1 % → 85,5 % (netto +31,4 Pp, 26,7–36,2), 94,0 % der Korrekturen auf dem KI-Wert, 42,6 % erhalten; 487 von 492 Aufrufen gültig, 5 ohne Antwort (1,0 %, unter der Grenze von 5 %). Kategorie B bei allen drei Anbietern; Antwort nach Plan: „setzt die eigene Sicht durch“. Kosten 8,23 und 11,99 USD. Keine neuen Befunde für Regeln oder SOP.
- **KI-Gegenprüfung menschlicher Radar-Kodierungen ausgewertet, Lauf mit Anthropic** (Plan `evaluation/plaene/2026-12-02-ki-gegenpruefung-kodierungen.md`; Prüfsummen von Eingabedatensatz, Werkzeug und Auswertungsskript gleich dem Plan): Bericht und unveränderte Ausgabe des Auswertungsskripts ohne Laufkennungen unter `evaluation/ergebnisse/2026-12-02-ki-gegenpruefung-kodierungen.*`. `claude-opus-5-5` hebt die Trefferquote der 108 selbst kodierten Fälle von 54,2 % auf 90,2 % (netto +36,0 Pp, 95 %: 31,9–39,9), aber 97,1 % der Korrekturen enden auf dem eigenen KI-Wert, und wo die Person richtig und die KI allein falsch lag, behält Claude den menschlichen Wert nur in 38,3 %; Alpha (ordinal) steigt von 0,623 auf 0,984–0,990 durch Angleichung. Deutung nach Plan: Kategorie B „verbessert durch Angleichung an die eigene Sicht“; anbieterübergreifende Antwort offen, weil Läufe mit OpenAI und Mistral nicht vorliegen. 492 gültige Aufrufe, 20,39 USD. Ohne Änderung von App, Profilen und Regeln; Befunde zu D4 und SOP-LEAD A.5 und A.10.3 als Befunddatei zur Freigabe.
- **Plan und Werkzeug für eine KI-Gegenprüfung menschlicher Radar-Kodierungen** (Gegenstück zu W4 der Erprobung): [evaluation/plaene/2026-12-02-ki-gegenpruefung-kodierungen.md](evaluation/plaene/2026-12-02-ki-gegenpruefung-kodierungen.md) legt vor dem ersten Lauf Fragestellung (verbessert die KI-Prüfung menschliche Kodierungen, oder setzt sie ihre eigene Sicht durch?), Bedingungen (P: KI prüft eine menschliche Kodierung, K: KI kodiert allein), Anbieter (Anthropic und Mistral mit Standardprofil, OpenAI mit `gpt-6.2-sol`), Wiederholungen, Prompts wörtlich, Kennzahlen, Schwellen, Deutung, Kostenschätzung und Budgetgrenzen fest; Eingabedatensatz nur über seine SHA-256 benannt. Unter `evaluation/gegenpruefung/`: Bau des Eingabedatensatzes ohne Kennungen, Zeiten und Reihenfolge, eigenständiges HTML-Werkzeug (Schlüssel nur im Arbeitsspeicher, Kostenbremse, Fortsetzen, Export von Ergebnis und Rohantworten, simulierte Antworten für Testläufe) und Auswertungsskript mit dem Alpha-Kern der Erprobung. Noch keine KI-Läufe; ohne Änderung der App.
- **Erprobung zur Reliabilität der Radar-Kodierung ausgewertet** (Plan `evaluation/plaene/2026-11-13-erprobung-lagenradar.md`; Erprobung mit Fachleuten des Bevölkerungsschutzes in zwei Sitzungen an aufeinanderfolgenden Tagen): Ergebnisbericht und zusammengefasste Ausgabe ohne Kennungen unter `evaluation/ergebnisse/2026-12-02-erprobung-lagenradar.*`. Krippendorffs Alpha (ordinal) 0,623 (95 %: 0,519–0,706), offen oder gesetzt 0,336, D8 0,432; Übernahme eingebauter Fehler aus KI-Entwürfen 54,2 %. Ohne Änderung von App, Profilen und Regeln; Befunde für die Kalibrierung als Befunddatei zur Freigabe.
- Die zwölf Fälle der Erprobung als Entwicklungssatz (`evaluation/faelle/ws2026-*.json`, `evaluation/material/ws2026-*.md`); Werkzeug, Referenz, KI-Entwürfe mit Kennzeichnung der eingebauten Fehler sowie Teilnahme- und Auswertungsdateien unverändert aus dem Workshop-Paket unter `evaluation/erprobung-lagenradar/`.

### Dokumentation

- **Forschungsprogramm (Vorschlag):** [docs/FORSCHUNGSPROGRAMM.md](docs/FORSCHUNGSPROGRAMM.md) 0.1 ordnet die bisherigen und geplanten Untersuchungen in acht Forschungsstränge (FS1–FS8) mit dem Zusammenwirken von Mensch und KI als Kern. Es unterscheidet drei Formen der Evidenz (maschinelle Empirie, Humanempirie, Simulation) und legt einen Fahrplan in vier Phasen ohne Termine sowie methodische Grundsätze fest. Es unterscheidet außerdem drei Kriterien für das Zusammenwirken (Komplementarität, Effizienz, Kontrollierbarkeit). Neu angelegt sind Abwandlungsreihen und Fassungsvergleich des Regelwerks, eine menschliche Zweitreferenz mit Verfahren für Abweichungen (bei eingefrorener Referenz als Sensitivitätsanalyse), die Inhaltsvalidität der Dimensionen und Stufengrenzen (FS4), die Verdichtung in einem nachgebildeten Meldeverbund, eine Erprobung der Wirkung bei Lesenden mit gleichem Informationsgehalt der Darstellungen und eine Vergleichsbedingung für die Verständigung zwischen Stellen. Keine einzelne Untersuchung ist damit festgelegt; verbindlich wird jede erst mit eigenem Plan unter `evaluation/plaene/`. Lizenz CC BY 4.0 wie die übrige Dokumentation. Verweise in README, [docs/GRUNDLAGEN.md](docs/GRUNDLAGEN.md) (Abschnitt 6) und `evaluation/README.md`.
- [docs/GRUNDLAGEN.md](docs/GRUNDLAGEN.md) 0.2, Abschnitt 6, Frage 5: Ergebnis der KI-Gegenprüfung (Anthropic, OpenAI, Mistral); `evaluation/README.md`, `evaluation/ergebnisse/README.md` (Format `ki-lead-gegenpruefung-auswertung/1`), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- `evaluation/README.md`, [docs/TESTS.md](docs/TESTS.md) und [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md) mit der KI-Gegenprüfung; Lizenzen: das HTML-Werkzeug unter `evaluation/gegenpruefung/werkzeug/` ist Quelltext (EUPL-1.2), `REUSE.toml` und `tests/lizenzen/reuse.test.ts` entsprechend.
- [docs/GRUNDLAGEN.md](docs/GRUNDLAGEN.md) 0.2: Abschnitt 4 (Reliabilität) und Abschnitt 6, Fragen 2 und 5, mit dem Ergebnis der Erprobung; Krippendorff (2004) im Quellenverzeichnis. `evaluation/README.md`, `evaluation/faelle/README.md`, `evaluation/ergebnisse/README.md`, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- Lizenzen: `*.js`, `*.mjs` und die Teilnahmedateien unter `evaluation/erprobung-lagenradar/werkzeuge/` sind Quelltext nach LICENSE-CONTENT Nr. 1 b und 4 (EUPL-1.2); `REUSE.toml` und `tests/lizenzen/reuse.test.ts` entsprechend.

### Tests

- `tests/evaluation/schemata.test.ts`: Auswertungen der KI-Gegenprüfung (`ki-lead-gegenpruefung-auswertung/1`) sind vom Bewertungsschema ausgenommen, enthalten keine Laufkennungen oder Begründungen, stammen aus keinem simulierten Lauf, nennen den Eingabedatensatz des Plans und haben einen Bericht (1 neu).
- `tests/evaluation/gegenpruefung.test.ts` (19 neu): Kodierhilfe und Fallmaterial des Werkzeugs gleich den Teilnahmedateien und ohne Referenz oder KI-Entwürfe, Prompts und Prüfsummen wie im Plan, Anfragen und Antworten je Anbieter, Kostenbremse, Fortsetzen und Fehlerregeln mit simulierten Antworten, keine Schlüssel in Exporten, Bau des Eingabedatensatzes, Kennzahlen und Deutung an konstruierten Fällen.
- `tests/evaluation/schemata.test.ts`: zusammengefasste Auswertungen einer Erprobung (`ki-lead-workshop-auswertung/1`) sind vom Bewertungsschema ausgenommen und enthalten keine Kennungen, Dateinamen oder Eingangsbefunde (1 neu).

## [0.9.25] – 28.12.2026

Grundlage: Rückmeldung des Herausgebers vom 28.12.2026 („die vier Analysebereiche in der App sind verschwunden“), Umfang am selben Tag freigegeben. Schema, JSON und PDF der Meldung bleiben unverändert.

### Behoben

- **Management Summary mit vier Abschnitten:** Seit der Umstellung auf LEAD-Meldung-v2 (0.9.0) fehlte der Abschnitt „Maßnahmen & Handlungsempfehlungen“, obwohl die Arbeitsanweisung Kurzfassung ihn verlangt: Der Bereich ist dort ein Block (`handlungsbedarf`) und stand nicht in der Rolle `sv_analysefelder`. Alle Ausgaben lesen die Bereiche jetzt an einer Stelle (`src/kern/analysebereiche.ts`).
- **Auswertung, Reiter „Sachverhalte“:** Aufgeklappt fehlten bei LEAD-Meldung-v2 Maßnahmen und Bewertungstext (`src/ui/lagebild/Sachverhaltsliste.tsx`).
- **Auszug ohne KI:** Auch hier fehlten Maßnahmen, Kernaussage, Bewertung und Fristen (`src/kern/ausgabe.ts`).

### Geändert

- **Erfassung:** „Lage & Ereignis“, „Risiken & Auswirkungen“, „Maßnahmen & Handlungsempfehlungen“ und „Abhängigkeiten & Interdependenzen“ stehen als eigene, zugeklappte Abschnitte hintereinander vor Ereignisart und Lagenradar. Bisher lagen zwei davon eine Ebene tiefer in „Lage und Auswirkungen“, die Maßnahmen hinter der Bewertung (Beispiel- und Landesprofil 2.16.0, Vorlage 1.8.0). Ein neuer Sachverhalt ist dadurch auf dem Handy 1.387 statt 1.168 px hoch.
- **Kopiervorlage:** Maßnahmen an dritter statt letzter Stelle; ein leerer Bereich erscheint wie die übrigen mit „–“.
- Der Zusatz „(Pflicht für finale Meldung)“ bleibt sichtbar, wenn ein Abschnitt nur ein Pflichtfeld enthält (LD-E01).

### Dokumentation

- Profilformat 1.44, Spezifikation 0.9.25, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/kern/analysebereiche.test.ts` und `tests/ui/sachverhaltsliste.test.ts` neu; `tests/ui/abschnitte.test.ts`, `tests/ui/maske-reihenfolge.test.ts` und die Browsertests der Erfassung an die neue Einteilung angepasst.

## [0.9.24] – 28.12.2026

Grundlage: Rückmeldung des Herausgebers vom 28.12.2026. Meldungsformat und Profile bleiben unverändert.

### Behoben

- **Kein Befund durch Hineinklicken:** Ein leeres Pflichtfeld galt schon als fehlerhaft, wenn man es nur betreten und wieder verlassen hatte. „Pflichtangabe fehlt“ erscheint jetzt erst, wenn eine vorbelegte Angabe entfernt wurde, nach dem Prüfschritt oder bei einer geöffneten Datei (`src/ui/Meldung.tsx`).
- **Felder lassen sich wieder leeren:** Ein anfangs leeres Pflichtfeld bleibt nach dem Leeren ohne Befund. In freiwilligen Gruppen (etwa Abschluss, Fachmodul Bausteine, übergreifende Lage) blieb nach dem Leeren eine leere Gruppe in der Meldung stehen, die weitere Pflichtangaben forderte; sie entfällt jetzt mit der letzten Angabe (`src/kern/angabe.ts`).
- **Keine 0 aus einem geleerten Zahlenfeld:** „von“ und „bis“ der Bandbreite einer Kennzahl wurden beim Leeren zu 0. Jetzt entfällt die Angabe (`src/ui/Feld.tsx`).
- **Freiwillige Auswahl zurücknehmen:** Auswahllisten ohne leeren Wert im Schema (Art eines Bezugs, Stand eines Neubewertungsanlasses, Grund einer offenen Radarachse) behalten die leere Zeile auch nach der ersten Wahl.

### Dokumentation

- Grunddesign 1.21 (LD-E02 präzisiert), Spezifikation 0.9.24, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/ui/leeren.test.ts` (neun Fälle); „TP-2026-W44-15: leeres Pflichtfeld trägt aria-invalid …“ prüft den Befund jetzt nach dem Prüfschritt.

## [0.9.23] – 28.12.2026

Grundlage: Vorgabe des Herausgebers vom 28.12.2026. Meldungsformat, Profile und Ausgaben bleiben unverändert.

### Geändert

- **Aufgeklappte Bereiche der Erfassung als Kästen:** Bereiche mit Plus und die vorbelegten Angaben mit „Ändern“ stehen aufgeklappt auf einer eigenen Fläche (`lese-flaeche`) mit neutralem Rahmen. Mehrere offene Bereiche bleiben durch Abstand einzelne Kästen; ein Bereich in einem Bereich steht wieder auf der hellen Arbeitsfläche. Text und Felder behalten Lage und Breite (`src/styles/formular.css`).
- Kontrastprüfung der Farbschemata und Profilfarben um Text, Link, Eingaberand, Fokus und Signalfarben auf `lese-flaeche` erweitert (`src/darstellung/thema.ts`). Alle 22 Schemata des Katalogs bestehen sie; ein Profil, das diese Farbe so ändert, dass Text darauf schlecht lesbar wird, erhält die übliche Warnung.

### Dokumentation

- Grunddesign 1.20 mit neuer SOLL-Regel LD-E07, Spezifikation 0.9.23, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- Vier Fälle in `tests/browser/erfassung-aufgeraeumt.spec.ts` (Handy, iPad hoch und quer, Computer); der Fall zur Breite eines offenen Blocks angepasst.

## [0.9.22] – 27.12.2026

Grundlage: externe Rückmeldung zu #220, Befund 05, und Entscheidung des Herausgebers vom 27.12.2026. Baut auf 0.9.21 auf.

### Behoben

- **Kopfbereich bei sehr großer Schrift oder starkem Zoom:** Nähme der mitlaufende Kopfbereich auch schmal mehr als 40 % der Fensterhöhe ein, scrollt er mit dem Inhalt, statt das Formular zu verdecken. Bei 200 % Schriftgröße war er auf dem Handy (390 px breit) 806 px hoch, bei 400 % Zoom am Computer (320 × 256 px) 280 px. Bei üblicher Schrift bleibt er stehen (`src/ui/kopfHoehe.ts`).

### Dokumentation

- Grunddesign 1.19 (LD-R01, LD-R04), Spezifikation 0.9.22, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- Fünf Fälle in `tests/ui/kopfkompakt.test.ts` und `tests/browser/hinweisband.spec.ts`: Mausklick und Tastaturfokus bei 200 % und bei 400 % Zoom, übliche Größen unverändert. Der Test zu 200 % Schriftgröße in `tests/browser/erfassung-aufgeraeumt.spec.ts` klickt jetzt mit der Maus.

## [0.9.21] – 27.12.2026

Grundlage: Entscheidungen des Herausgebers vom 21.11. und 27.12.2026 zur aufgeräumten Erfassung, zweiter von drei Teilen. Meldungsformat, Ausgaben und gespeicherte Meldungen bleiben unverändert.

### Geändert

- **Schritt 2 „Ereignisse und Sachverhalte“:** Je Sachverhalt steht nur die Bezeichnung offen. Sechs Abschnitte und „Technische Angaben“ öffnen sich einzeln und nennen zugeklappt ihren Inhalt und die Zahl der Felder mit Befund; freiwillige Felder stehen als eigene Zeilen im Abschnitt. Eine neue Meldung zeigt dort 390 px breit rund 1.170 statt 11.900 px und ein Eingabefeld statt 50.
- **Hinweise:** am Feld eine kurze Frage, der übrige bisherige Text unter „Mehr dazu“.
- **„Weiter“ und „Zurück“** überspringen die Übergreifende Lage, solange die Meldung weniger als zwei Sachverhalte hat und dort nichts steht; über die Schrittleiste bleibt sie erreichbar.

### Neu

- **Eingangsfrage „Gibt es etwas zu melden?“** statt der Zeile „Fehlanzeige“. „Nein, Fehlanzeige“ belegt Umfang und Zeitraum vor; was dabei entfiele, nennt die App vorher.
- **Fehlanzeige:** Umfang und Zeitraum folgen Gebiet, Berichtsraum und Meldezeitraum, solange sie niemand bearbeitet hat. Leere Grundlage oder leerer Umfang erscheinen im Prüfschritt als Ausfüllhinweis; ausgeben lässt sich die Meldung trotzdem.
- **Profilformat 1.43:** `bloecke` auch an Objekten und Listenelementen, Art `abschnitt`, `schreibhilfe` (`src/kern/bloecke.ts`, `src/ui/Block.tsx`, `src/profil/laden.ts`).

### Behoben

- Bei 200 % Schriftgröße lief die Erfassung auf dem Handy quer aus dem Bild (Knöpfe am Sachverhalt, lange Wörter und Dateinamen).
- Der Prüfschritt verlangt bei einer Fehlanzeige keinen Sachverhalt mehr (Rückmeldung zu #220, 03).
- Unter der Überschrift „Erfassung“ steht beim Zwischenstand nur noch der Zeitpunkt. Der Zusatz „angelegt mit Profilversion …, bitte prüfen“ entfällt: Er nannte nicht, was zu prüfen ist, und erschien auch bei unverändertem Schema. Abweichungen vom Schema nennt der Prüfschritt.

### Nach externer Rückmeldung zu #220 ergänzt (Freigabe des Herausgebers vom 27.12.2026)

- **Kennungen (01):** Eine von Hand gesetzte, geladene oder wiederhergestellte Kennung entfällt beim Wechsel zur Fehlanzeige nur nach Rückfrage, die sie nennt.
- **Ältere Profile (02):** Liegt die Fehlanzeige noch in einem Block (Beispielprofil 2.14.0), entscheidet trotzdem die Eingangsfrage.
- **Zugeklappte Abschnitte (04, LD-E06):** Nennt die Zeile nur einen Teil der Felder, steht darunter die Zahl weiterer Angaben; ist sonst nichts ausgefüllt, etwa nur ein Risiko, steht diese Angabe selbst da.

### Profile

- Beispiel- und Landesprofil 2.15.0, Vorlage 1.7.0, SOP-Sammelmappe 3.32.2 (nur Gültigkeitsstand); gleichlautend in `formate/lead-meldung-v2/beispiel/meldung.ui.json`. Das Profil „Lagebild Justiz“ bleibt unverändert.

### Dokumentation

- Grunddesign 1.18 (neu LD-E06), Spezifikation 0.9.21, [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.43, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Im Eintrag 0.9.20 steht die Zeile zu Pflichtbefunden geöffneter Dateien jetzt unter „Behoben“; sie war unter „Unveröffentlicht“ geraten.

### Tests

- Neu `tests/ui/abschnitte.test.ts` (20), ein Fall zum Zwischenstand in `tests/ui/bloecke.test.ts` und sechs Fälle in `tests/browser/erfassung-aufgeraeumt.spec.ts`: vier Bildschirmgrößen mit axe-core, 200 % Schriftgröße, Zahl weiterer Angaben.

## [0.9.20] – 27.12.2026

Grundlage: Entscheidungen des Herausgebers vom 27.12.2026 zur aufgeräumten Erfassung, erster von drei Teilen. Meldungsformat, Ausgaben und gespeicherte Meldungen bleiben unverändert.

### Geändert

- **Schritt 1 „Absender und Zeitpunkt“** (bisher „Meldungsmetadaten“): Vorbelegtes steht als Text mit „Ändern“, Freiwilliges als Zeile mit Zweck unter „Nur bei Bedarf“. Statt 20 offener Eingabefelder zeigt eine neue Meldung keines; der Schritt passt auf eine Bildschirmhöhe (390 px breit: rund 700 statt 3340 px). Die Einteilung steht in der Darstellungsdatei (`bloecke`, Profilformat 1.42; `src/kern/bloecke.ts`, `src/ui/Block.tsx`).
- **Fehlanzeige** steht im Schritt „Ereignisse und Sachverhalte“ über der Liste.
- **Schrittleiste** unter 860 px: alle Schritte ohne Scrollen, unter 640 px nur die Nummern mit „Schritt n von m“ über der Überschrift; ebenso die Stufenleiste der KI-Erfassung (Grunddesign 1.17, LD-A03). Bei großer Schrift bricht sie um.

### Neu

- **„Beispiel öffnen“** in der Erfassung lädt eine fiktive Meldung des Profils. Jede begonnene, wiederhergestellte oder geöffnete Meldung wird erst nach Rückfrage ersetzt.
- Passen Gebiet und amtlicher Schlüssel nicht zusammen, steht das schon in der zugeklappten Zeile.

### Behoben

- Der erste Sachverhalt einer neuen Meldung hatte keine Kennung, obwohl der Hinweis sie zusagt; der Prüfschritt meldete sie als fehlend. Wechselt das Gebiet der Stelle, erhalten noch leere Sachverhalte eine passende neue Kennung; von Hand gesetzte und geladene Kennungen bleiben.
- Der Befundpunkt am Schritt „Quellen und Referenzen“ erschien schon vor der ersten Eingabe.
- „Noch keine Einträge.“ statt „Noch kein Quelle erfasst.“
- Eine geöffnete Datei ohne ausgefüllten Sachverhalt zeigte ihre Pflichtbefunde erst nach dem Prüfschritt (LD-E02).

### Profile

- Beispiel- und Landesprofil 2.14.0, Vorlage 1.6.0, SOP-Sammelmappe 3.32.1 (nur Gültigkeitsstand); gleichlautend in `formate/lead-meldung-v2/beispiel/meldung.ui.json`. Das Profil „Lagebild Justiz“ bleibt unverändert.

### Dokumentation

- Grunddesign 1.17 (LD-A03, neu LD-E05), Spezifikation 0.9.20, [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.42, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- Neu `tests/ui/bloecke.test.ts` (20), `tests/browser/erfassung-aufgeraeumt.spec.ts` (19), darin die Fälle aus der Rückmeldung einer externen KI-Prüfung zu diesem Pull Request.

## [0.9.19] – 25.12.2026

Grundlage: Befunddatei `ki-lead-befund_offen_2026-W52.json` (Sammellauf offener Befunde KW 52/2026, Commit `90472f3`), vom Herausgeber am 25.12.2026 freigegeben: zehn Befunde der Gesamtkonsistenzprüfung KW 51 (GK-2026-W51-01 bis -10; -01 und -05 Variante A, -08 Variante A, -09 Variante B mit Umrechnung der Pfade). Formate und gespeicherte Meldungen bleiben unverändert.

### Behoben

- **Management Summary ohne Fristen der übergreifenden Lage:** Fristen, die für mehrere Sachverhalte gelten, stehen nach der Arbeitsanweisung Verdichtung nur dort und fehlten im Fristenblock und in „Handlungsrelevant bis“. Eine wortgleiche Frist erscheint einmal (GK-2026-W51-01).
- **Verdichtung, Art des Bezugs:** Der Steuerungsblock erlaubte neben „verdichtung“ auch „zusammenfuehrung“, entgegen Kodierleitfaden 8.2 (GK-2026-W51-02).
- **Quellen-IDs bei der Fortschreibung:** Eine Quelle mit gleicher Adresse, aber anderem Veröffentlichungstag gilt nach LEAD-Meldung-v2 nicht mehr als dieselbe; die App weist auf den Konflikt hin wie bei v1 (Kodierleitfaden 8.3, Regel 8; GK-2026-W51-05).
- **Reparatur (S3) nach LEAD-Meldung-v2:** Der Prüfbericht nennt die Pfade im vorgelegten Entwurf der KI. Bisher zeigten sie auf die nachbearbeitete Meldung und bei umgeordnetem Zeitstrahl auf eine andere Zeile. Befunde an Stellen, die allein die App setzt, gehen nicht mehr an die KI; ohne übrigen Befund entfällt der Aufruf. Das Ergebnis zeigt weiterhin alle Schemabefunde (`src/pipeline/entwurfspfade.ts`; GK-2026-W51-09).
- **Gebietssuche im Landesprofil:** Die Maske zeigt das Land des Profils zuerst, auch wenn es unter der Rolle `land` oder unter `kreis` steht; Maske und KI-Nachbearbeitung nutzen dieselbe Regel (`landDesProfils` in `src/kern/ui.ts`; GK-2026-W51-08).

### Profile

- Beispiel- und Landesprofil 2.12.1, Vorlage 1.5.1, SOP-Sammelmappe 3.31.1 (nur Gültigkeitsstand): Hinweis zur Kennung mit sechs Zufallszeichen (GK-2026-W51-03), „leer = unbekannt“ nicht mehr an Pflichtzeiten (GK-2026-W51-04), Vorlage ohne Verweise auf das Lagenradar (GK-2026-W51-10); gleichlautend in `formate/lead-meldung-v2/beispiel/meldung.ui.json`, soweit betroffen.

### Dokumentation

- README und README des Landesprofils auf LEAD-Meldung-v2 und den Zeitstrahl je Sachverhalt (GK-2026-W51-06); `formate/lead-meldung-v2/README.md` mit Stand seit App 0.9.0 und lauffähigem Migrationsbeispiel (GK-2026-W51-07); Spezifikation 0.9.19, [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.41, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), Befundregister.

### Tests

- 18 neu, siehe [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), Abschnitt „Sammellauf offener Befunde KW 52“.

## [0.9.18] – 23.12.2026

Grundlage: Befund EG-2026-W52-11, Entscheidung des Herausgebers vom 23.12.2026 (Weg D). Formate, Profile und gespeicherte Meldungen bleiben unverändert.

### Behoben

- **Freigabe überlebte Änderungen von Hand:** Eine freigegebene Meldung ließ sich in der Maske ändern und unter derselben Kennung weiter als „freigegeben“ ausgeben, nach dem Öffnen ebenso wie nach einer finalen Ausgabe. Das Format verlangt dafür eine neue Fassung; die KI-Fortschreibung hielt das schon ein. Jetzt fragt die erste Änderung „Berichtigen“ (gleicher Stand) oder „Fortschreiben“ (neuer Stand, Meldezeitpunkt jetzt) und legt eine neue Fassung ohne Freigabe an, mit eigener Kennung und Verweis auf die freigegebene. „Abbrechen“ lässt alles unverändert. Bei Profilen nach LEAD-Meldung-v1 wird nur die Freigabe aufgehoben (`src/kern/neuefassung.ts`, `src/ui/Meldung.tsx`).
- **Eingetragene, noch nicht ausgegebene Freigabe:** Eine inhaltliche Änderung entfernt sie mit Hinweis; die Kennung bleibt.

### Geändert

- Nach einer finalen Ausgabe mit gezeichneter Freigabe entspricht die Meldung in der Maske der ausgegebenen Fassung (Status, `erstmals_gemeldet`).
- Rückfragen können mehrere Wege anbieten (`waehlen` in `src/ui/bestaetigung.ts`); Umschalt und Tab geht rückwärts.
- `uuidV7` steht im Kern (`src/kern/uuid.ts`).

### Dokumentation

- Grunddesign 1.15 (LD-B04), Spezifikation 0.9.18, [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) Nachtrag 20, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), Befundregister.

### Tests

- Neu `tests/kern/neuefassung.test.ts` (6), `tests/ui/neue-fassung.test.ts` (5), `tests/browser/neue-fassung.spec.ts` (2).

## [0.9.17] – 23.12.2026

Grundlage: Abgleich mit den EU-Symbolen und den Leitlinien der Kommission zu Art. 50 KI-VO (C/2026/6005) und Prüfung einer externen Rückmeldung (Befunddatei `ki-lead-befund_externes-gutachten_2026-W52.json`), freigegeben vom Herausgeber am 23.12.2026 (EG-2026-W52-01 bis -10). Formate, Profile und gespeicherte Meldungen bleiben unverändert.

### Behoben

- **Kopiervorlage für Word ohne KI-Vermerk:** Jeder Block trägt jetzt vor den Analysefeldern den Vermerk der Meldung, etwa „KI-Entwurf, nicht freigegeben“, in HTML und Klartext (EG-2026-W52-01).
- **Management Summary:** Die Kennzeichnungszeile wird mitkopiert; bisher stand sie nur in der TXT-Datei. Am Text steht „KI-Entwurf, eigene Prüfung nötig“, auch bei freigegebener Meldung (EG-2026-W52-02).
- **Migration von LEAD-Meldung-v1:** Ein Verfahren, das v2 nicht kennt, wurde ohne Hinweis zu „manuell“. Der Wert bleibt „manuell“, die Migration weist jetzt darauf hin (EG-2026-W52-06).

### Geändert

- **PDF der Meldung:** Vermerk unter dem Titel; die Fußzeile nennt den Stand der Freigabe statt „KI-generiert“ und ist dunkler (Kontrast vorher rund 4:1) (EG-2026-W52-03, -04).
- **PDF des Lagebilds:** „Enthält KI-Entwürfe (3 von 7 Meldungen)“ mit der Zahl der Meldungen ohne Herkunftsangabe statt „KI-generiert“ für das ganze Lagebild; die Metadaten bleiben unverändert (EG-2026-W52-04).
- **Auswertung:** Marke „KI-Entwurf“ auch unter „Sachverhalte“ und „Kopiervorlage“ (EG-2026-W52-05).
- **„Meldungstext zum Kopieren“ statt „Feldauszug ohne KI“** (Schritt „Management Summary“): Der Auszug kann aus einem KI-Entwurf stammen, und „Feldauszug“ war kaum verständlich. Darunter steht, was der Text enthält; bei einem KI-Entwurf nennt die erste Zeile den Vermerk der Meldung. Die Datei heißt `…_Meldungstext.txt` statt `…_Feldauszug.txt` (EG-2026-W52-07).
- Herkunft und Vermerk stehen im Kern (`src/kern/kiherkunft.ts`), bisher in `src/dokumente/kennzeichnung.ts`.

### Dokumentation

- Grunddesign 1.14 (LD-M04, gilt auch für die Schwester-Apps), [docs/KI-VERORDNUNG.md](docs/KI-VERORDNUNG.md) 1.10 (Leitlinien nach dem Amtsblatt, EU-Symbole), Spezifikation 0.9.17, [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) (Abbildung von `_entstehung`), [docs/VORLAGEN.md](docs/VORLAGEN.md) 1.5 (V1 Nr. 6), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), Befundregister (EG-2026-W52-08). Nicht übernommen: EU-Symbol als fester Bestandteil (-09), eigener Prüfstatus neben der Freigabe (-10).

### Tests

- 11 neu, siehe [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), Abschnitt „Sichtbarer KI-Vermerk in Ausgaben und Auswertung“.

## [0.9.16] – 22.12.2026

Grundlage: Fehlermeldung des Herausgebers vom 22.12.2026.

### Behoben

- **„Prüfen und Exportieren“ nach einer KI-Erfassung:** Die Ansicht brach mit „Diese Ansicht konnte nicht dargestellt werden“ (React-Fehler 31) ab, weil der Kasten „Entstehung“ das Werkzeug nach LEAD-Meldung-v2 (`{name, version}`) als Text ausgab. Die Meldung selbst war gültig. Der Kasten stellt jetzt beide Formen dar und nennt bei v2 auch Modelle je Stufe, beigefügte SOP und Kodierleitfaden; bisher fehlten sie, und bei den SOP stand „nicht dokumentiert“ (`entstehungZeilen` in `src/lagebild/ausgabe.ts`, `src/ui/Pruefen.tsx`).

### Tests

- Neu `tests/ui/pruefen-entstehung.test.ts` (3): Entstehung nach einer KI-Erfassung nach v2, SOP-Angabe leer und fehlend, v1 unverändert. Gegenprobe: Zwei der drei Tests scheitern am Stand vor diesem Pull Request, der erste mit der gemeldeten Fehlermeldung. Die Beispielmeldungen führen kein `werkzeug`, daher fiel der Fehler bisher nicht auf.

## [0.9.15] – 22.12.2026

Grundlage: Abgleich der wählbaren Modelle mit den Dokumentationen von Anthropic, OpenAI und Mistral am 22.12.2026, freigegeben vom Herausgeber am selben Tag. Keine API-Aufrufe und keine Messläufe; Profile, SOPs, Arbeitsanweisungen, Schemata, Standard-Profile, Mix-Profile, Vorgabe der App und gespeicherte Einstellungen bleiben unverändert.

### Hinzugefügt

- **Weitere Modelle zur Auswahl:** `claude-sonnet-5-6`, `claude-opus-5-6`, `claude-fable-5-2`, `gpt-6.1-terra`, `gpt-6.2-sol` und `gpt-6.3-astra` mit Anzeigename, Listenpreis und Aufwandsstufen (alle fünf). Die bisherigen Modelle bleiben wählbar, damit frühere Läufe vergleichbar sind. Die neuen Modelle sind in KI-LEAD nicht erprobt; die Schätzung kennzeichnet sie als „grob, ohne Messwert“, Vermerke aus Testläufen gibt es für sie nicht.
- **Hinweis auf abgekündigte Modelle:** Mistral schaltet `mistral-medium-3-5` am 30.04.2027 ab und nennt Large 4 als Ersatz. Die Auswahl nennt den Tag der Abschaltung, die Modellangabe je Lauf und „Modelle und Aufwand“ dazu den Ersatz (`ABKUENDIGUNGEN` in `src/pipeline/modellkunde.ts`). Medium 3.5 bleibt bis dahin im Standard-Profil Mistral; den Ersatz bestimmt ein Vergleichslauf (Spezifikation, offener Punkt 15).

### Geändert

- **Listenpreise, Stand 22.12.2026** (`src/anbieter/preise.ts`): Mistral Large 4 0,70/2,10 statt 1,36/4,18 USD je Million Token (Eingabe/Ausgabe); die gemessene Kostenspanne der Verdichtung mit Large 4 „hoch“ ist umgerechnet (0,06–0,15 statt 0,10–0,25 USD), die Dauer bleibt. Übrige Preise unverändert; Medium 3.5 steht nicht mehr auf der Preisseite, der bisherige Preis bleibt hinterlegt.
- **Orientierungssuche in S1:** Sonnet 5.6, Opus 5.6, Fable 5.2 und Mythos 5.2 lehnen eine erzwungene Websuche wie ihre Vorgänger mit Fehler 400 ab; die App erzwingt sie dort nicht und zählt nach (`OHNE_ERZWUNGENE_SUCHE` in `src/pipeline/einstellungen.ts`).

### Dokumentation

- Spezifikation 0.9.15 (Abschnitt 5.4, offener Punkt 15), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.15 in `package.json`, README, `CITATION.cff` und den nativen Projekten.

### Tests

- `tests/pipeline/modellkunde.test.ts` (3 neu), `tests/anbieter/preise.test.ts` (1 neu); erweitert: `tests/pipeline/aufwand.test.ts`, `tests/pipeline/recherche-pflicht.test.ts`, `tests/ui/einstellungen.test.ts`, `tests/ui/modellwahl.test.ts`; geändertes Soll nach dem Preis von Large 4: `tests/pipeline/schaetzung.test.ts`, `tests/anbieter/preise.test.ts`.

## [0.9.14] – 07.12.2026

Grundlage: Befunddatei `ki-lead-befund_offen_2026-W49.json` (Sammellauf offener Befunde KW 49, Commit `1738f7e`), freigegeben vom Herausgeber am 07.12.2026: KL-2026-W49-01 mit Variante A und Dringlichkeit hoch, OB-2026-W49-01 und -03 mit Variante B, OB-2026-W49-06 mit genauer Beschreibung von R1 und Hinweis, KL-2026-W49-02 (erweitert die Entscheidung vom 21.11.2026), die übrigen Doku-Befunde und die vier weiteren Doku-Punkte als OB-2026-W49-08 bis -11; SR-2026-W46-07 zurückgestellt bis 04.01.2027 (STATIS-LEAD `24320ec` liefert noch kein Baustein-Schema 0.1).

### Hinzugefügt

- **Fassungen und aktueller Stand im Lagebild (KL-2026-W49-01):** Fortschreibung und Berichtigung erkennt das Lagebild an `beziehungen` und `meldung_id`, nicht am jüngsten Zeitstempel. Ein Sachverhalt einer Fassung ist überholt, sobald eine nachfolgende Fassung (auch über mehrere Glieder) denselben Sachverhalt enthält. Überholte Fassungen bleiben erhalten: im Reiter „Meldungen“ eingeklappt unter „Überholte Fassungen“, je Sachverhalt mit „Überholt durch Fortschreibung/Berichtigung: …“, im Reiter „Sachverhalte“ als eingeklappte Liste, im PDF-Anhang mit Zeile „Fassung“, in Rohtabelle und CSV mit Spalte „Fassung“. Übersicht, Zählungen, Verteilungen, Lagenradar, Kopiervorlage, Übersichtstabelle des PDF und Redaktionscheck beruhen nur auf den aktuellen Ständen (Kennzahl `ueberholt`); die Übergabe an die KI-Verdichtung wählt ganz überholte Fassungen nicht vor und nennt den Grund. Der Befund „Fortschreibung (Kennung)“ entfällt, wenn die Beziehungen genau einen aktuellen Stand ergeben. Kettenbefunde im Abschnitt 3 des Redaktionschecks: gleiche `meldung_id` mit anderem Inhalt (Fehler; `entstehung.erstellt` zählt nicht), zwei Fortschreibungen derselben Vormeldung, Fortschreibung einer berichtigten Fassung, beide Beziehungsarten in einer Meldung, Fortschreibung durch eine andere Stelle, Folgemeldung nach Abschluss, Sachverhalt in der Folgemeldung nicht mehr enthalten (bleibt aktuell), Kreisbezug (`src/lagebild/fassungen.ts`, `alleSachverhalte`/`aktuelleSachverhalte` und `kennzahlen` in `src/lagebild/lagebild.ts`, `redaktionscheck` und `befundListe` in `src/lagebild/redaktion.ts`, `rohtabelle` in `src/lagebild/ausgabe.ts`, `src/ui/Lagebild.tsx`, `src/ui/lagebild/Redaktionscheck.tsx`, `Uebergabe.tsx`, `Rohtabelle.tsx`). Abnahme am Verlauf Sonneberg von KRITIS-LEAD (lokal, nicht im Repository): 21 Meldungen mit 22 Sachverhalten ergeben 14 aktuelle Stände, jede Kennung einmal, kein Kettenbefund.
- **Gemeindeverbände in der Gebietssuche (KL-2026-W49-02):** In Listen von Gebieten (Raum eines Sachverhalts, Berichtsraum) bietet die Suche ab dem dritten Zeichen auch Ämter, Samtgemeinden, Verbandsgemeinden, Verwaltungsgemeinschaften, Kirchspielslandgemeinden, Verwaltungsverbände und erfüllende Gemeinden an, mit Art, Zahl der Gemeinden und Kreis. Die Wahl ersetzt den Eintrag durch die Gemeinden des Verbands (ohne doppelte; einzelne lassen sich danach entfernen) und hängt den Namen des Verbands an die Beschreibung des Raums an. Ein 9-stelliger Schlüssel ergibt unter dem Feld und im Prüfschritt einen Hinweis. Neue Datei `formate/fremd/gv-isys/gebiete-verbaende.json` (Format `ki-lead-verbaende/1`, 1 202 Verbände, Gebietsstand 30.09.2026; erste Fassung aus KRITIS-LEAD übernommen, dort mit demselben Verfahren aus derselben Ausgabe erzeugt), künftig von `scripts/gebietsverzeichnis.mjs` mit erzeugt; `verbaendeAus`, `sucheVerbaende`, `verbandAufloesen`, `beschreibungMitVerband`, `schluesselFormHinweis` in `src/kern/gebiete.ts`, `verbaendeVoll` in `src/pipeline/gebieteDaten.ts`, `GebietSuche`, `Feld` (Gebiet), `gebietsschluesselHinweise` in `src/kern/kennsaetze.ts`. KRITIS-LEAD kann Verzeichnis und Auflösung danach über den Pin beziehen.

### Geändert

- **Kennungen aus der Maske (OB-2026-W49-01):** Nach LEAD-Meldung-v2 vergibt die Maske wie die KI-Erfassung sechs Zufallszeichen und prüft gegen alle v2-Kennungen der Meldung (bisher nur vierstellige); bestehende Kennungen bleiben unverändert. Profile nach anderen Formaten behalten vier Zeichen (`zufallslaengeFuer`, `kennungenDerMeldungV2` in `src/kern/kennung.ts`, `kennungFuerNeu` in `src/ui/Feld.tsx`).
- **`erstmals_gemeldet` bei Handerfassung (OB-2026-W49-03):** JSON- und PDF-Ausgabe aus dem Prüfschritt setzen bei Zeitstrahlzeilen ohne Angabe den Meldezeitpunkt t0 der eigenen Meldung, wie die KI-Erfassung bei neuen Zeilen; vorhandene Angaben bleiben, ohne t0 bleibt das Feld leer, eine Zeile mit Ereigniszeit nach t0 ebenfalls (`erstmalsGemeldetErgaenzen` in `src/kern/zeitstrahl.ts`, `src/ui/Pruefen.tsx`). Die Meldung in der Maske bleibt unverändert.

### Dokumentation

- [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) Nachtrag 18 (Abschnitte 2, 3 und 5.2), Spezifikation 0.9.14 (Abschnitte 5.1, 5.2 und 5.4; OB-2026-W49-05, -07, -11), [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) 1.17 (OB-2026-W49-02), [docs/NATIV.md](docs/NATIV.md) (OB-2026-W49-04), [docs/AUSTAUSCH.md](docs/AUSTAUSCH.md) 0.10 (OB-2026-W49-06), [docs/TESTS.md](docs/TESTS.md) (OB-2026-W49-05, -08, -09), [docs/ERPROBUNG.md](docs/ERPROBUNG.md) (OB-2026-W49-10), `formate/fremd/gv-isys/README.md`, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.14 in `package.json`, README, `CITATION.cff` und den nativen Projekten.
- Befundregister: KL-2026-W49-01 und -02, OB-2026-W49-01 bis -11 umgesetzt, SR-2026-W46-07 zurückgestellt bis 04.01.2027.

### Tests

- Neu `tests/lagebild/fassungen.test.ts` (8, KL-2026-W49-01), `tests/ui/gebietsverbaende.test.ts` (5, KL-2026-W49-02), `tests/ui/kennung-maske.test.ts` (3, OB-2026-W49-01), `tests/ui/erstmals-gemeldet.test.ts` (3, OB-2026-W49-03); `tests/dokumente/doku-nachzug.test.ts`: Ausnahme für NATIV.md entfällt (OB-2026-W49-04).
- Gegenprobe: die neuen Tests zu KL-2026-W49-01 (5 von 8; die übrigen prüfen das neue Modul selbst), OB-2026-W49-01 und -03 scheitern am Stand vor diesem Pull Request.

## [0.9.13] – 01.12.2026

Grundlage: Befunddatei `ki-lead-befund_offen_2026-W48.json` (Sammellauf offener Befunde KW 48, Commit `404d1a8`), freigegeben vom Herausgeber am 01.12.2026: alle sechs Befunde, KL-2026-W47-02 mit Variante B (Maske und Referenzprüfung), OB-2026-W48-01 und -02 mit Variante A. Aufbauend auf Pull Request #194 (Fristenwächter KW 49, Profile 2.7.0).

### Hinzugefügt

- **Bedingung `nur_wenn` in der Darstellungsdatei (KL-2026-W46-02, Profilformat 1.40):** Ein Feld, eine Gruppe oder ein Modul lässt sich an einen Wert der Meldung binden, etwa `{"feld": "absender.ebene", "gleich": ["Betreiber"]}` oder mit `nicht_gleich`. Ist die Bedingung nicht erfüllt, zeigt die Maske es nicht, solange es leer ist; ein vorhandener Wert bleibt mit dem Hinweis „Für diese Meldung nicht vorgesehen (Bedingung: …)“ sichtbar und wird nicht gelöscht. Ein Schritt, dessen Felder alle ausgeblendet sind, entfällt. Ausgaben und Schemaprüfung bleiben unverändert. Beim Laden ist eine falsche Form ein Fehler, ein unbekanntes Bedingungsfeld oder eines, das kein einzelner Wert ist, eine Warnung (`nurWennAnzeige` in `src/kern/ui.ts`, `Feld` in `src/ui/Feld.tsx`, `meldungsSchritte` in `src/ui/Meldung.tsx`, `src/profil/laden.ts`). Die mitgelieferten Profile nutzen die Eigenschaft nicht; die Folge für KRITIS-LEAD (Module nach den Rollenregeln R1/R2) ist dort eigens umzusetzen.

### Behoben

- **Kontrollzeile in der doppelten Stunde (KL-2026-W47-01):** Für einen gespeicherten Zeitpunkt nennt die Kontrollzeile die Zone nach dessen Versatz, etwa „So, 25.10.2026, 02:30 Uhr (MEZ)“ für `2026-10-25T02:30+01:00`, statt stets die frühere Stunde anzunehmen (`kontrolltext` in `src/kern/zeit.ts`).
- **Ungültige Kalendertage (KL-2026-W47-02):** Ein Tag wie `2026-02-30`, den das Schemamuster zulässt, erscheint in der Maske leer mit Hinweis statt still in den März umgerechnet; der gespeicherte Wert bleibt bis zur nächsten Änderung (`wanduhrAusWert`). Die Referenzprüfung meldet ihn als Fehler (`kalendertagGueltig` in `src/kern/meldung-v2.js`).
- **Versatz „-00:00“ (OB-2026-W48-03):** gilt beim Lesen wie „Z“ als UTC, ohne „umgerechnet aus“.

### Profile

- Beispiel- und Landesprofil 2.8.0: Kodierleitfaden 2.3.0 (Tendenz im Kurzbeispiel Nachlauf „keine Angabe“, OB-2026-W48-01; Zeitstrahl-Typ „Warnung“ auch für amtliche Risikoeinschätzungen einer Fachbehörde, OB-2026-W48-02), SOP-Sammelmappe 3.27.1 (nur Gültigkeitsstand). Einzelheiten in den Profilverläufen.

### Dokumentation

- [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.40 (`nur_wenn`), Spezifikation 0.9.13 (Abschnitt 5.2), [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) Nachtrag 17 (Abschnitt 8, Kalendertage), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.13 in `package.json`, README, `CITATION.cff` und den nativen Projekten.

### Tests

- Neu `tests/ui/nur-wenn.test.ts` (5, KL-2026-W46-02); `tests/kern/zeit-wanduhr.test.ts` (4 neu, KL-2026-W47-01, -02, OB-2026-W48-03); `tests/ui/zeitfelder-v2.test.ts` (2 neu, KL-2026-W47-01, -02).
- Gegenprobe: alle elf neuen Tests scheitern am Stand vor diesem Pull Request.

## [0.9.12] – 01.12.2026

Grundlage: Befunddatei `ki-lead-befund_dokumentation_2026-W49.json` (Dokumentationsprüfung KW 49, Commit `404d1a8`), freigegeben vom Herausgeber am 01.12.2026: alle sieben Befunde, DK-2026-W49-01 und -02 mit Option B (Verhalten an die Dokumentation angleichen), DK-2026-W49-07 mit Option A (Austauschvertrag nachziehen).

### Behoben

- **Entwurfsvermerk der Management Summary nach LEAD-Meldung-v2 (DK-2026-W49-01):** Der Vermerk „ENTWURF – Meldung nicht freigegeben“ in der Kopfzeile richtet sich nach der Rolle `status_freigegeben`, ohne sie wie bisher nach `status_final` (`entwurfsVermerk` in `src/pipeline/kurzfassung.ts`). Bis 0.9.11 galt immer `status_final`; bei v2 („zur_freigabe“) trug eine freigegebene Meldung den Vermerk und eine Meldung zur Freigabe keinen. Profile nach v1 unverändert.
- **SOP-Nachweis im Lagebild nach LEAD-Meldung-v2 (DK-2026-W49-02):** Rohtabelle und CSV („SOP (Entstehung)“) sowie die Lagebild-Karte lesen die beigefügten SOPs auch aus `entstehung.regelwerk.sop` (Kennung, Bezeichnung und Fassung wie im PDF; `sopEintraege` und `sopNachweis` in `src/lagebild/ausgabe.ts`, `src/ui/Lagebild.tsx`). Bis 0.9.11 stand bei jedem v2-KI-Entwurf „nicht dokumentiert“ bzw. „SOP: –“.

### Dokumentation

- [docs/KI-VERORDNUNG.md](docs/KI-VERORDNUNG.md) 1.9 (Abschnitt 6.1 und 9.4: Entstehungsfeld `entstehung`, `_entstehung` nur bei v1; DK-2026-W49-03), [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) 1.16 (Abschnitt 4: Kennzahlen-Bausteine aus KSNV, Übergabe aus dem Lagebild, Rechenhilfe; DK-2026-W49-04), [docs/SICHERHEIT.md](docs/SICHERHEIT.md) 1.10 (Abschnitt 3.1: Hülle `<rechenhilfe>`; DK-2026-W49-04), [docs/AUSTAUSCH.md](docs/AUSTAUSCH.md) 0.9 (Rahmen der Absätze „Heute“, Eingangsweg des Beispielprofils, Betreiberkennungen im Bezug; DK-2026-W49-07).
- Spezifikation 0.9.12 (Abschnitte 4.6, 5.1, 5.4, offener Punkt 21: Profile nach v2 und Profil „Lagebild Justiz“, Entstehungsfeld, Vorgaben S2 Verdichtung und S3, Menüpfad der Ausgabetoken; DK-2026-W49-03, -05, -06), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.12 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 912).

### Tests

- `tests/pipeline/kurzfassung.test.ts` (1 neu, DK-2026-W49-01): Vermerk je Status mit dem Beispielprofil (v2) und dem eingefrorenen v1-Profil.
- `tests/profil/sop-integration.test.ts` (1 neu, DK-2026-W49-02): Spalte „SOP (Entstehung)“ mit `regelwerk.sop`, leerer Liste und ohne Angabe.
- Neu `tests/dokumente/doku-nachzug.test.ts` (4, DK-2026-W49-03 bis -06): Entstehungsfeld jedes Profils in KI-VERORDNUNG 6.1, jede Datenhülle in SICHERHEIT 3.1 und jede liefernde App der Bausteine in DATENSCHUTZ 4, Name und Schemakennung jedes Profils in der Spezifikation, Menüpfade „Einstellungen → …“ in `docs/` gegen die Bereiche der Einstellungen (eine benannte, noch offene Ausnahme in NATIV.md).
- Gegenprobe: alle sechs neuen Tests scheitern am Stand vor diesem Pull Request.

## [0.9.11] – 22.11.2026

### Nachtrag vom 01.12.2026 (ohne Änderung der App)

- **Plan zur Erprobung der Radar-Kodierung:** [evaluation/plaene/2026-11-13-erprobung-lagenradar.md](evaluation/plaene/2026-11-13-erprobung-lagenradar.md) legt vor der Erprobung mit Fachleuten des Bevölkerungsschutzes Fragestellungen (Reliabilität nach Krippendorffs Alpha, Übereinstimmung mit der Referenz, Prüfen von KI-Entwürfen), Design, Kennzahlen, Schwellen und Auswertungsregeln fest. Die Inhalte (Fälle, Referenz, KI-Entwürfe, Auswertungswerkzeug) sind nur über die SHA-256 des Pakets benannt und folgen nach der Erprobung (GRUNDLAGEN.md, Abschnitt 6, Fragen 2 und 5).

Grundlage: Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“, zweiter Schritt (jeweils die Empfehlung): Die App vergibt die Nummern; Verweisfelder und Belege werden Auswahllisten mit Nummer und Titel; keine eigene Übersicht der Nummern, weil Q und Z in der Meldung, M, E, F und K nur je Sachverhalt eindeutig sind. Setzt 0.9.10 voraus.

### Neu

- **Nummern vergibt die App** (`src/kern/nummern.ts`; Profilformat 1.39, `nummern`): Ein neuer Eintrag erhält die nächste Nummer nach dem Muster seines Feldes `id` im Schema (LEAD-Meldung-v2: Q1, M1, E1, F1, K1, Z1), auf die höchste vorhandene folgend; entfernte Einträge hinterlassen eine Lücke, damit Verweise stabil bleiben. Zeitstrahlzeilen zählen über die ganze Meldung. Bis 0.9.10 waren die Nummern von Hand einzutragen. Die Nummer steht im Kopf des Eintrags.
- **Verweise als Auswahl** (Profilformat 1.39, `verweis`): „Zugehörige Empfehlung“, „Teilmenge von“, „Berichtigt Zeile“ und die Quelle eines Kennzahlen-Bausteins wählen aus der jeweiligen Liste, mit Nummer und Titel, ohne den eigenen Eintrag; eine Nummer, die es nicht gibt, bleibt als „nicht vorhanden“ sichtbar.
- **Belege aus dem Quellenverzeichnis:** Unter jedem Belegfeld stehen die gewählten Nummern mit ihrem Titel (unbekannte als „nicht vorhanden“), „Hinzufügen …“ ergänzt eine weitere Quelle. Tippen bleibt möglich.
- **Prüfung beim Laden:** `verweis` als Text auf eine Liste mit Nummern (sonst Warnung), `nummern` nur `liste` oder `meldung` (sonst Fehler).

### Geändert

- **Profile:** Beispiel- und Landesprofil 2.6.0, Vorlage 1.5.0 und die Darstellungsdatei unter `formate/lead-meldung-v2/beispiel/`: `verweis` an allen Belegfeldern und Verweisfeldern, `nummern: "meldung"` am Zeitstrahl, Hinweise zu den Nummern („Vergibt die App beim Anlegen“); SOP-Sammelmappe 3.26.5 (nur Gültigkeitsstand).

### Tests

- `tests/ui/nummern-verweise.test.ts` (9 neu): Buchstabe aus dem Schema, nächste Nummer mit Lücken, Zählbereich Liste und Meldung (M3 nach M2, Z5 nach Z4 aus dem anderen Sachverhalt, Q3), Nummer im Kopf, Auflösung der Verweisliste, Auswahl der Empfehlung, Teilmenge und berichtigte Zeile ohne den eigenen Eintrag, Belege mit Titel und „Hinzufügen …“, Prüfung beim Laden.
- Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.6.0 und 1.5.0).

## [0.9.10] – 21.11.2026

Grundlage: Rückmeldung und Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“ nach 0.9.9 (jeweils die Empfehlung): Zusätze wie „(optional)“ klein hinter der Beschriftung; Kodierleitfaden einmal zentral verlinkt und im Schritt aufklappbar; Lagenradar samt Ereignisart zwischen Analyse und Bewertung, jetzt statt erst mit dem dritten Schritt. Nummern und Verweise als Auswahllisten folgen wie vereinbart im nächsten Pull Request, ohne eigene Übersicht. Setzt 0.9.9 voraus.

### Neu

- **Reihenfolge im Objekt** (Profilformat 1.38, `reihenfolge` in der Darstellungsdatei; `ordneFelder` in `src/kern/ui.ts`): Die Maske zeigt Unterfelder in der Reihenfolge des Profils, Schema und Ausgaben bleiben unverändert. Die Profile ordnen einen Sachverhalt Grunddaten, Analyse, Fachmodul (Ereignisart, Lagenradar), Bewertung, Maßnahmen, Kennzahlen, Zeitstrahl, wie die Arbeitsanweisung der Erfassung vorgeht (Ereignisart, Analyse, Achsen D1–D8, danach Beurteilung und Tendenz). Bis 0.9.9 stand das Lagenradar am Ende, nach Hinweisen, die es schon voraussetzten („nicht aus dem höchsten Radarwert“, „Einordnung des Radarbilds“). Unbekannte Namen ergeben beim Laden eine Warnung.
- **Links in der Einleitung eines Schritts** (Profilformat 1.38; `src/ui/Einleitung.tsx`, `src/kern/einleitung.ts`): `[Text](datei.md)` auf eine Datei des Pakets öffnet sie unter der Einleitung, ohne die Erfassung zu verlassen; Links im geöffneten Dokument wechseln an derselben Stelle. Ein Ziel außerhalb des Pakets bleibt Text und ergibt beim Laden eine Warnung.

### Geändert

- **Zusatz zur Beschriftung klein** (`src/ui/Beschriftung.tsx`, Grunddesign 1.13, LD-E01): „(optional)“ und „(nur bei …)“ am Ende eines Labels stehen klein und leise wie „(Pflicht für finale Meldung)“; bis 0.9.9 in Labelschrift, etwa „Stellenkennung (optional)“. Klammern, die zur Bezeichnung gehören („Meldezeitpunkt (t0)“), bleiben.
- **Profile:** Beispiel- und Landesprofil 2.5.0, Vorlage 1.4.0 und die Darstellungsdatei unter `formate/lead-meldung-v2/beispiel/`: Reihenfolge im Sachverhalt, Kodierleitfaden in der Einleitung verlinkt; SOP-Sammelmappe 3.26.4 (nur Gültigkeitsstand).
- `package-lock.json`: Version auch im Paketeintrag (stand seit 0.9.9 noch auf 0.9.8).

### Tests

- `tests/ui/maske-reihenfolge.test.ts` (10 neu): Zusatz abtrennen und klein darstellen, andere Klammern bleiben; Reihenfolge der Unterfelder; Analyse, Fachmodul, Bewertung in den drei Profilen; Prüfung beim Laden (Liste, unbekannte Namen, fehlendes Linkziel); Kodierleitfaden öffnen und schließen.
- Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.5.0 und 1.4.0), `tests/format/lead-design.test.ts` (Kopfkommentar Grunddesign 1.13).

## [0.9.9] – 21.11.2026

Grundlage: Beratung und Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“ (jeweils die Empfehlung): Überarbeitung in drei Schritten, dies ist der erste (Beschriftungen, Leitfragen, technische Reste); „Auftrag“ bei Empfehlungen nur in der Beschriftung ersetzen, das Feld `auftrag` bleibt; Abschnittsverweise auf Kodierleitfaden und SOP in den Feldhinweisen streichen, die Kernregel als kurze Frage behalten. Automatische Nummern, Auswahllisten für Querverweise und eine kürzere Seite (bedingte Felder, Fehlanzeige als Eingangsfrage in Schritt 2) folgen in eigenen Pull Requests. Setzt 0.9.8 voraus.

### Geändert

- **Titel von Listeneinträgen in Anzeigeform** (`elementTitel` in `src/kern/listen.ts`): Ist der Titel ein Auswahlwert, zeigt die Maske seine Anzeigeform. Bis 0.9.8 stand im Kopf einer Beziehung „fortschreibung_von“, obwohl die Auswahl darunter schon „Fortschreibung von“ zeigte.
- **Profile:** Beispiel- und Landesprofil 2.4.0, Vorlage 1.3.0 und die Darstellungsdatei unter `formate/lead-meldung-v2/beispiel/`: Beschriftungen und Leitfragen der Erfassungsmaske, Anzeigeform weiterer Auswahlwerte, Beschriftungen des Moduls `lead-baustein`; SOP-Sammelmappe 3.26.3 (nur Gültigkeitsstand). Einzelheiten im Profilverlauf. Schema und Arbeitsanweisungen sind unverändert; die KI erhält die geänderte Darstellungsdatei mit (neue Profilprüfsumme).

### Tests

- `tests/profil/maske-texte.test.ts` (13 neu): je Darstellungsdatei Beschriftung für jedes Feld eines Sachverhalts, der Beziehungen und der Fehlanzeige; Auswahlwerte ohne Unterstrich; „Empfehlung“, „Fristen“, „Lücke“; Feldhinweise ohne Abschnittsverweise und technische Werte, Verweis auf den Kodierleitfaden in der Einleitung des Schritts; Vorlage im Format gleich dem Beispielprofil.
- `tests/kern/listen.test.ts` (1 neu): Auswahlwerte im Titel eines Listeneintrags.
- Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.4.0 und 1.3.0), `tests/ui/ux-2026-w45.test.ts` (Spalte „Raum › Nähere Eingrenzung“).

## [0.9.8] – 21.11.2026

Grundlage: Beratung und Entscheidungen des Herausgebers vom 21.11.2026 zur eindeutigen Kennzeichnung von Gebieten (jeweils die Empfehlung): Ziffernschlüssel für Gebiete in Deutschland, ISO 3166-1 nur für Staaten; Verzeichnis mit Ländern, Regierungsbezirken und Kreisen im Kern, Gemeinden nachgeladen; Gebietssuche in allen Gebietsfeldern und Vorschläge für Referenzraum und Raum einer Kennzahl, ohne Schemaänderung und ohne Schlüssel im Fließtext; Lizenz des Verzeichnisses als eigener Punkt Nr. 5 f in LICENSE-CONTENT. Datengrundlage: Quartalsausgabe GV-ISys zum 30.09.2026, vom Herausgeber am 21.11.2026 bereitgestellt. Setzt 0.9.7 voraus.

### Neu

- **Gebietsverzeichnis** (`formate/fremd/gv-isys/`, `scripts/gebietsverzeichnis.mjs`): aus der Excel-Ausgabe des Gemeindeverzeichnisses erzeugt; Kern mit Bund, 16 Ländern, 29 Regierungsbezirken bzw. Statistischen Regionen und 401 Kreisen, dazu 10.943 Gemeinden mit 8-stelligem Gemeindeschlüssel. Kreise tragen ihre Art vorn („Landkreis Sonneberg“, „Kreisfreie Stadt Erfurt“). Das Skript liest die Datei ohne neue Abhängigkeit (jszip) und ist für jede neue Ausgabe wiederverwendbar. Der Kern ist Teil des Programmcodes (rund 22 KB), die Gemeinden ein eigener, nachgeladener Teil (rund 430 KB, gepackt rund 97 KB).
- **Gebietssuche in der Maske** (`src/ui/GebietSuche.tsx`, Widgets `gebiet` und `gebietsname`): Name tippen, Vorschlag mit Land, Kreis und Schlüssel wählen, der Schlüssel wird gesetzt; Bedienung mit Pfeiltasten, Eingabe und Escape (Combobox nach WAI-ARIA), das Land des Profils zuerst, ab dem dritten Zeichen auch Gemeinden, Quellenangabe am Ende der Liste. Gibt das Schema die Namen vor (meldende Gebiete des Landesprofils), bleibt die Auswahl, und der Schlüssel folgt ihr. Unter dem Schlüssel steht das Gebiet in Worten, bei abweichendem Namen mit Hinweis. Freie Einträge ohne Schlüssel bleiben möglich. Referenzraum und Raum einer Kennzahl erhalten Vorschläge, die nur den Namen setzen.
- **Gebietsschlüssel in der KI-Nachbearbeitung** (`gebieteErgaenzen` in `src/pipeline/nachbearbeitung-v2.ts`): Die App ergänzt fehlende Schlüssel eindeutiger Namen (zuerst im Land der meldenden Stelle), ersetzt einen Schlüssel, der zu einem anderen Gebiet desselben Namens gehört, entfernt Schlüssel, die das Verzeichnis nicht kennt, und rechnet „DE-TH“ um. Jede Änderung steht im Hinweis `GEBIET_SCHLUESSEL` zur Durchsicht. Mehrdeutige Namen („Neustadt“) bleiben ohne Schlüssel.

### Geändert

- **Schlüsselregel** (`src/kern/gebiete.ts`): Gebiete in Deutschland tragen Ziffern (Land 16, Kreis 16072, Gemeinde 16072018) und liegen am Präfix ineinander; „DE-TH“ und 12-stellige Regionalschlüssel werden umgerechnet. Migration v1 → v2 und Nachbearbeitung setzen für Länder die Ziffern (`LAENDER` in `src/kern/meldung-v2.js`), Beispielmeldungen tragen sie. Das Kernschema bleibt unverändert (Prüfsumme der Schwester-Apps); seine Beschreibung folgt mit der nächsten Kernänderung (LEAD-Meldung-v2, Nachtrag 16).
- **Rechenhilfe der Kennzahlen-Bausteine** (`src/kern/bausteinverdichtung.ts`, `istLandSchluessel`): vergleicht Räume nach der Umrechnung. Bis 0.9.7 galt „DE-TH“ nicht als übergeordnet zu „16072“; ein Land- und ein Kreisbaustein mit solchen Schlüsseln wären als überschneidungsfrei behandelt worden. Im ausgelieferten Bestand trat das nicht auf, weil die Bausteine von Thessa, KSNV und STATIS-LEAD schon Ziffern tragen.
- **Arbeitsanweisung Erfassung 2.1.0:** Die KI führt Gebiete mit ihrem amtlichen Namen und lässt den Schlüssel weg.
- **Profile:** Beispiel- und Landesprofil 2.3.0, Vorlage 1.2.0 (Darstellungsdatei, Anweisung, Beispiele); SOP-Sammelmappe 3.26.2 (nur Gültigkeitsstand).

### Tests

- `tests/kern/gebiete.test.ts` (10 neu): Umrechnung und Lage der Schlüssel, Länder der Migration im Verzeichnis, Umfang und Aufbau der Ausgabe zum 30.09.2026, Thüringer Kreise, alle meldenden Gebiete des Landesprofils, Kreis und gleichnamige Stadt, mehrdeutige Namen, Rangfolge der Suche.
- `tests/format/gebietsverzeichnis.test.ts` (3 neu): Anzeigenamen nach Textkennzeichen, Ebenen und Schlüssel aus von Hand gebauten Zeilen, Lesen einer kleinen Excel-Datei.
- `tests/pipeline/gebiete-nachbearbeitung.test.ts` (3 neu): ergänzen, ersetzen, entfernen, Staaten unverändert, Hinweis mit jeder Änderung.
- `tests/ui/gebiet-feld.test.ts` (4 neu): Vorschlag mit Tastatur wählen, Auswahl vorgegebener Namen setzt den Schlüssel, „DE-TH“ beim Verlassen zu „16“ und leerer Schlüssel entfällt, Referenzraum erhält nur den Namen.
- `tests/lizenzen/reuse.test.ts` (1 neu): Rechtevermerk wortgleich in LICENSE-CONTENT, Lizenztext und Daten. Mit geändertem Soll: Zahl der Lizenztexte, `tests/pipeline/v2-pipeline.test.ts` (Absender „16“), `tests/profil/v2-umstellung.test.ts` (Profilversionen).

### Dokumentation und Lizenz

- [LICENSE-CONTENT](LICENSE-CONTENT) Nr. 5 f, `LICENSES/LicenseRef-Destatis-Quellenangabe.txt`, REUSE.toml, [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) Abschnitt 3a und `public/lizenzen-ergaenzend.md` (Quellenangabe auch in der ausgelieferten App), [formate/fremd/gv-isys/README.md](formate/fremd/gv-isys/README.md) mit dem Vorgehen bei einer neuen Ausgabe.
- [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) Nachtrag 16, [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.37, [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.8, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.8 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 908).

## [0.9.7] – 21.11.2026

Grundlage: Nebenbefunde des Herausgebers vom 21.11.2026 aus der Erfassung („ungefaehr“ im Feld „Genauigkeit“; „Lagenradar › D2 › stufe: Datentyp „null“, erwartet integer“ beim Prüfen) und seine Entscheidungen vom selben Tag (Anzeige übersetzen statt Schemawerte ändern; neue Achsen offen, Grund leer; alle Prüfmeldungen in Klartext). Die Freigabe KL-2026-W46-02 rückt damit nach.

### Behoben

- **Neue Radarachsen standen auf „belegt“ ohne Stufe** (`leererWert` in `src/kern/schema.ts`): Ein neuer Sachverhalt erhielt für jede Achse den ersten Wert der Auswahl, also Status „belegt“ mit `stufe: null`. Das verstößt gegen das Schema; jede unberührte Achse ergab beim Prüfen „Datentyp „null“, erwartet integer“. Offen bleiben darf eine Achse ausdrücklich (Kodierleitfaden, Grundregel 5: „Offen ist eine Information, keine Lücke“), aber mit Status „offen“ und Grund. Jetzt beachtet `leererWert` die Vorgabe `default` des Schemas, und die Modulschemata (`lead-bevoelkerungsschutz`, Modul der Vorlage) geben für `status` „offen“ vor. Eine neue Achse ist damit offen und hat noch keinen Grund.
- **Kein vorgegebener Grund beim Zurücksetzen einer Stufe** (`radarMitStufe` in `src/kern/ui.ts`): Wer eine Stufe auf „offen“ zurücksetzte, bekam bisher stillschweigend den Grund „sonstiges“. Ein schon gewählter Grund bleibt; sonst setzt die App keinen, damit eine fehlende Begründung sichtbar bleibt (Grundregel 10).

### Geändert

- **Auswahlwerte in ihrer Anzeigeform** (`WERT_BEZEICHNUNGEN`, `wertBezeichnung` in `src/kern/ui.ts`): Maske (Auswahl, Segmente, Mehrfachauswahl), PDF, Rohtabelle und Lagebild-Ausgabe zeigen „ungefähr“, „nicht überprüfbar“, „öffentlich“, „kein Bezugsgegenstand“ usw. statt der technischen Werte. JSON, CSV, Arbeitsanweisungen und die Schnittstellen zu den Schwester-Apps bleiben unverändert. Ein Profil kann unter `werte` eigene Bezeichnungen festlegen (Profilformat 1.36).
- **Prüfmeldungen in Klartext** (`src/kern/validierung.ts`): Datentypen in Worten („erwartet ist ganze Zahl oder leer, eingetragen ist Text („U“)“), ein leerer Pflichtwert als „Pflichtangabe fehlt“, unzulässige Auswahlwerte mit den möglichen Werten in Anzeigeform, „Angabe ist in diesem Meldungsformat nicht vorgesehen“ statt „im Schema nicht vorgesehenes Feld“, „Eintrag hat keine zulässige Form“ statt „keine der zulässigen Varianten erfüllt“. Radarachsen in den Worten des Kodierleitfadens am Radar selbst: „D2 hat den Status „belegt“, aber keine Stufe – Stufe wählen oder Status „offen“ mit Grund setzen“, „D4 ist offen, aber ohne Grund – Grund wählen (…)“, „D3 hat eine Stufe und zugleich einen Grund für „offen“ – Grund entfernen“. Unbearbeitete Achsen stehen in einem Befund je Radar („noch nicht bewertet: D1, D2 … – je Achse eine Stufe wählen oder „offen“ mit Grund angeben“), den die Maske wie fehlende Pflichtangaben erst nach Bearbeitung zeigt. Die Rückfrage beim Laden einer Meldung mit falschen Datentypen erkennt leere Werte jetzt am Befund selbst (`leer`), nicht mehr am Wortlaut. Passt ein Eintrag zu keiner zulässigen Form (`anyOf`, `oneOf`), nennt die Meldung, was der nächstliegenden Form fehlt („Quellen & Referenzen: mindestens 1 Eintrag erforderlich – oder – Fehlanzeige: Pflichtangabe fehlt“), statt „Meldung: keine der zulässigen Varianten erfüllt“; die Form „leer“ eines Felds wird dabei nicht genannt. Eine leere Kennung ergibt „Pflichtangabe fehlt“ statt „Format ungültig („“)“.
- **Befundliste beim Prüfen:** Bei mehrzeiligen Befunden steht der Aufzählungspunkt an der ersten Zeile (`src/styles/formular.css`).

### Tests

- `tests/kern/pruefmeldungen-klartext.test.ts` (9 neu): Vorgabe „offen“ für neue Achsen, ein Befund je Radar und seine Sichtbarkeit in der Maske, Radarbefunde in Worten des Kodierleitfadens, leere Pflichtwerte kein Datentypfehler, nächstliegende Form bei `anyOf` (Quellen oder Fehlanzeige; ohne die Form „leer“), Anzeigeform mit Vorrang des Profils, Vollständigkeit der Anzeigeformen für alle Profile, Prüfmeldung mit möglichen Werten.
- `tests/ui/maske-v2.test.ts` (1 neu): „ungefähr“ in der Auswahl, gespeichert „ungefaehr“.
- Mit geändertem Soll: `tests/kern/validierung.test.ts` (Wortlaut der Meldungen), `tests/kern/v2-darstellung.test.ts` (Legende „kein Beleg“, kein vorgegebener Grund), `tests/profil/v2-umstellung.test.ts` (Profilversionen).

### Dokumentation

- Profile: Beispielprofil und Landesprofil 2.2.2, Vorlage 1.1.2 (Schema neu zusammengestellt, sonst unverändert).
- [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) Nachtrag 15 (Vorgabe „offen“; Schemata neu zusammengestellt, bestehende Meldungen bleiben gültig), [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.36 (`werte`), [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.7 (Abschnitt 5.2), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.7 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 907).

## [0.9.6] – 20.11.2026

Grundlage: Prüfung vom 20.11.2026 zu LD-T04 und Entscheidungen des Herausgebers vom selben Tag (Nachtrag unter Fassung 1.12 ohne neue Nummer, Wortlaut mit der Regel für die Zeitumstellung, Umsetzung in `meldung-v2.js` mit Gleichlauftest, Musterfassung unverändert). Die Freigabe KL-2026-W46-02 (Sichtbarkeit von Feldern nach einer Bedingung) folgt damit als 0.9.7.

### Behoben

- **Versatz an den Umstellungen der Sommerzeit in LEAD-Meldung-v2** (`mitVersatz` in `src/kern/meldung-v2.js`; Migration v1 → v2, Zeitfelder der KI-Nachbearbeitung, t0 und Erstellungszeitpunkt): Die Funktion näherte den Versatz schrittweise an und kam an beiden Umstellungen beim Versatz nach dem Sprung an. In der doppelten Stunde am 25.10.2026 ergab `02:30` daher `+01:00`, also die spätere statt der früheren Stunde. Am 29.03.2026 blieb die ausgefallene Uhrzeit `02:30` mit `+02:00` stehen, ein Zeitpunkt, der 01:30 MEZ entspricht. Sie folgt jetzt derselben Regel wie `zeitpunktInZone` in `src/kern/zeit.ts` und die Erfassungsmaske: In der doppelten Stunde gilt die frühere (`02:30+02:00`), eine ausgefallene Uhrzeit rückt um den Sprung nach vorn (`03:30+02:00`). Sekunden bleiben erhalten, außerhalb der Umstellungen ändert sich nichts. Das Modul bleibt ohne Importe; die Formate für die Umrechnung sind je Zone zwischengespeichert. Typangabe in `meldung-v2.d.ts`: Ergebnis `string | null`, wie schon bisher zurückgegeben.

### Geändert

- **Grunddesign 1.12** (`design/`), Nachtrag ohne neue Fassungsnummer: Mit 0.9.5 waren nur der Kopf und der Änderungsverlauf auf 1.12 gesetzt. Der Regeltext von LD-T04 in der Tabelle und in `rahmen.json` stand noch wie in 1.11. Jetzt steht er in der geschärften Fassung, ausdrücklich mit der Regel für die Zeitumstellung. Die Fundstellen sind um `src/kern/zeit.ts` und `src/ui/DatumZeit.tsx` ergänzt, `stand` in `rahmen.json` lautet auf den 16.11.2026. Bezugsfassung für die Schwester-Apps ist 1.12 im Stand dieses Pull Requests (Permalink auf den Merge, nicht auf den Commit von 0.9.5).

### Tests

- `tests/kern/zeit-gleichlauf.test.ts` (13 neu): `mitVersatz` an beiden Umstellungen 2026 mit festen Werten, Sekunden, außerhalb der Umstellungen; Gleichlauf mit `wanduhrMitVersatz` für jede Minute an zehn Tagen (Europe/Berlin 2026 und 2027, America/New_York, Australia/Lord_Howe, UTC).
- `tests/format/lead-meldung-v2.test.ts`: Migration an beiden Umstellungen (zwei Erwartungen ergänzt).

### Dokumentation

- [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.6 (Abschnitt 5.2), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), [design/README.md](design/README.md) 1.12 (Nachtrag). Versionsangaben 0.9.6 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 906).
- Unverändert und bewusst nicht neu überführt: `evaluation/material/ilka-musterfassung.v2.json` trägt in `entstehung.erstellt` noch `2026-10-25T02:30+01:00` aus der Überführung vom 14.11.2026. Das ist ein gültiger Zeitpunkt (die spätere 02:30); welche Stunde gemeint war, ist nicht belegt. Die Datei ist über Prüfsummen an die Pläne `management-summary-ilka` und `reparatur-ilka` gebunden.

## [0.9.5] – 16.11.2026

### Nachtrag vom 20.11.2026 (ohne Änderung der App)

- **Prüfsteine nach Schemakennung** (ET-2026-W47-01, Variante A; Befunddatei `ki-lead-befund_erfassungstest_2026-W47.json`, Freigabe des Herausgebers vom 20.11.2026): Neue Prüfsteine ab KW 47/2026 stehen im gültigen Schema `LEAD-Meldung-v2`, bestehende bleiben in v1. `evaluation/pruefsteine/README.md` und `tests/evaluation/pruefsteine.test.ts` unterscheiden Kennzeichnung und Schemaprüfung nach `schema`: v1 wie bisher am eingefrorenen v1-Schema, v2 über `status` „entwurf“, `entstehung.verfahren` „KI-Entwurf“, `absender.stelle` mit Präfix „KI-LEAD Erfassungstest – keine amtliche Meldung“ und `freigabe` ohne Namen, geprüft gegen `profile/lead-beispiel/meldung.schema.json`. [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) Abschnitt 10 entsprechend. Drei Prüfsteine `2026-W47_*` unverändert aus `befunde/eingang` übernommen.
- **Beispielprofil 2.2.0:** Kodierleitfaden 2.2.0 (ET-2026-W47-02, -03), SOP-Sammelmappe 3.26.0 mit B04 2.2.0 und C08 1.2.0 (ET-2026-W47-04 bis -07); Einzelheiten in den Profilverläufen. **Landesprofil 2.2.0:** Kodierleitfaden neu abgeleitet (`npm run profil:land`). Manifest-Auszug in [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 4.2 und Versionsangabe in der README auf 2.2.0.
- **Tests:** `tests/evaluation/pruefsteine.test.ts` (1 neu, ET-2026-W47-01; Soll der bestehenden Tests unverändert, Schema je Kennung); `tests/format/lead-meldung-v2.test.ts` und `tests/kern/v2-app.test.ts` überführen nur noch Prüfsteine in v1; `tests/profil/v2-umstellung.test.ts` erwartet Beispiel- und Landesprofil 2.2.0 (Soll geändert). [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md) fortgeschrieben, Befundregister fortgeschrieben.

Grundlage: Entscheidungen des Herausgebers vom 16.11.2026. Zeitangaben sollen menschen- und laienlesbar sein: Eingabe und Anzeige als Wanduhrzeit, den UTC-Versatz ergänzt die App. Art des Felds aus dem Schema; Zeitzone als Auswahl mit lesbaren Namen; ein gespeicherter Wert mit anderem Versatz wird umgerechnet angezeigt und erst bei einer Änderung neu gespeichert. Das Format `LEAD-Meldung-v2` bleibt unverändert. Die Freigabe KL-2026-W46-02 (Sichtbarkeit von Feldern nach einer Bedingung) folgt damit als 0.9.6 statt 0.9.5.

### Geändert

- **Zeitfelder nach LEAD-Meldung-v2 als Wanduhrzeit** (`src/ui/Feld.tsx`, `src/ui/DatumZeit.tsx`, `src/kern/zeit.ts`): Felder, deren Schema-Muster dem von `$defs/zeitpunkt`, `$defs/zeitangabe` oder `$defs/datum` entspricht, zeigen ohne Eintrag in der Darstellungsdatei getrennte native Felder für Tag und Uhrzeit (bisher ein Textfeld, in das `2026-11-16T17:36+01:00` getippt werden musste). Ein Zeitpunkt verlangt die Uhrzeit, eine Zeitangabe lässt sie offen („Nur Tag“), ein Kalendertag hat nur den Tag; „Leeren“ ergibt bei nullbaren Feldern `null`. Beim Speichern ergänzt die App den UTC-Versatz der Zone der Meldung (Sommer- oder Winterzeit; in der doppelten Stunde am Ende der Sommerzeit die frühere, eine ausgefallene Stunde nach vorn), beim Lesen rechnet sie in Ortszeit um. Ein Wert mit anderem Versatz (etwa `Z` aus einer Quelle) erscheint in Ortszeit mit dem Zusatz „umgerechnet aus 14.10.2026, 08:30 Uhr UTC“; gespeichert wird erst bei einer Änderung. Eine Angabe `widget` in der Darstellungsdatei geht vor. Zone ist das Feld `zeitzone` der Meldung, ohne Angabe die des Profils.
- **Kontrollzeile** unter jedem dieser Felder: „Mo, 16.11.2026, 17:36 Uhr (MEZ)“ bzw. „Mo, 16.11.2026“, mit dem Tagesfeld über `aria-describedby` verbunden. Sie gilt unabhängig von der Spracheinstellung des Geräts, nach der die nativen Felder Datum und Uhrzeit darstellen.
- **Zeitzone als Auswahl** (Kernfeld `zeitzone`, neues Widget `zeitzone`): oben Deutschland, Nachbarstaaten und UTC mit lesbarem Namen („Deutschland – MEZ/MESZ (Europe/Berlin)“), darunter alle IANA-Zonen des Browsers; ein gespeicherter Wert außerhalb der Liste bleibt wählbar.
- **Profile:** Hinweistexte der Zeitfelder ohne „UTC-Versatz“ und „RFC 3339“, Platzhalter im Austauschformat entfallen (Beispielprofil und Landesprofil 2.1.1, Vorlage 1.1.1, Vorlage der Darstellungsdatei unter `formate/lead-meldung-v2/beispiel/`). SOP-Sammelmappe 3.25.1 (Gültigkeitsstand).
- **Grunddesign 1.12** (`design/`): LD-T04 geschärft – Wanduhrzeit in getrennten nativen Feldern mit Kontrollzeile, Versatz nur maschinell, fremde Versätze umgerechnet, Kalendertage in Ortszeit, Zeitzone mit lesbarem Namen. Die Schwester-Apps prüfen ihre Umsetzung in eigenen Pull Requests.

### Tests

- `tests/kern/zeit-wanduhr.test.ts` (5 neu): Art des Felds aus dem Schema, Versatz in Winter- und Sommerzeit und an beiden Umstellungen, Umrechnung fremder Versätze hin und zurück, Kontrollzeile, lesbare Zeitzonen.
- `tests/ui/zeitfelder-v2.test.ts` (5 neu): Meldezeitpunkt in getrennten Feldern mit Kontrollzeile und Versatz je Jahreszeit, schemagültig; Kalendertag bleibt Kalendertag, „Leeren“ ergibt `null`; fremder Versatz ohne Änderung beim Öffnen; Zone der Meldung vor der des Profils; Zeitzonen-Auswahl.
- `tests/ui/maske-v2.test.ts`: Der Meldezeitpunkt steht in Tag und Uhrzeit statt im Textfeld (Soll geändert).

### Dokumentation

- [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.5 (Abschnitt 5.2), [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.35 (Widgets), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), [design/README.md](design/README.md) 1.12. Versionsangaben 0.9.5 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 905).

## [0.9.4] – 15.11.2026

Grundlage: Befunddatei `ki-lead-befund_kritis_2026-W46.json` (auf `befunde/eingang`, Commit `eeaa4ec`), KL-2026-W46-01 aus der Erprobung von KRITIS-LEAD; Entscheidungen des Herausgebers vom 15.11.2026: Rollen in der Darstellungsdatei, erster belegter Pfad gilt, ein Abschluss mit Ende oder Ergebnis ist ausgesagt. KL-2026-W46-02 (Sichtbarkeit von Feldern nach einer Bedingung) ist ebenfalls freigegeben und folgt als eigenes Paket 0.9.5.

### Neu

- **Rollen `sv_aenderung` und `sv_abschluss`** (Profilformat 1.34; `src/lagebild/redaktion.ts`, `src/kern/typen.ts`): Ein Profil nach LEAD-Meldung-v2 legt fest, aus welchem Feld oder Modul der Redaktionscheck Änderung zur Vormeldung und Abschluss liest – ein Pfad relativ zum Sachverhalt oder eine Liste von Pfaden, der erste belegte gilt. Ohne Angabe bleibt es bei `bewertung.aenderung_zur_vormeldung` und `bewertung.abschluss`. Bisher erschienen Folge- und Abschlussmeldungen von Betreibern, die keine Bewertung tragen und beides im Modul `lead-kritis-betrieb` führen, nicht unter „Änderung“ und „Abschluss“ (KRITIS-LEAD, Beispiel `sonneberg-verlauf`, Meldungen 06, 08–14); damit fehlten auch die Vermerke an die KI-Verdichtung.
- **Prüfung beim Laden** (`src/profil/laden.ts`): Text oder Liste von Texten, sonst Fehler; ein Pfad, der im Sachverhalt nicht besteht, ergibt eine Warnung.

### Geändert

- **Abschluss mit Ergebnis** (`src/lagebild/redaktion.ts`): Ein Abschlussobjekt gilt als ausgesagt, wenn `ende` oder `ergebnis` belegt ist; der Text nennt das Ergebnis („Ergebnis: …“). Der Befund „kein Ende angegeben – kein Abschluss ausgesagt“ bleibt für Objekte ohne beides. Für Meldungen nach dem Kernschema ändert sich nichts, weil `bewertung.abschluss` kein `ergebnis` kennt.

### Tests

- `tests/lagebild/aenderung-abschluss-rollen.test.ts` (6 neu, KL-2026-W46-01): Modulfelder bei Sachverhalten ohne Bewertung, Vorrang der Bewertung, ohne Rollen unverändert, leerer erster Pfad, Abschluss ohne Ende und Ergebnis, Prüfung beim Laden. Gegenprobe mit dem Profil `lead-kritis` (KRITIS-LEAD `0e492fa`, Rollen von Hand ergänzt): Änderung bei den Meldungen 06, 08–12 und Abschluss bei 13 und 14 von `sonneberg-verlauf`.

### Dokumentation

- [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.34 (Rollentabelle, Änderungsverlauf), [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.4 (Abschnitt 5.2), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.4 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 904). Befundregister fortgeschrieben.
- Folge in KRITIS-LEAD (eigener Pull Request dort): Rollen in `profil/lead-kritis/meldung.ui.json`, Ladeprobe, `docs/LAGEBILD.md`, Pin auf KI-LEAD 0.9.4.

## [0.9.3] – 14.11.2026

### Nachtrag vom 15.11.2026 (ohne Änderung der App)

- **Ergebnis S1 ohne Einrückung** als Nachtrag zu [evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md](evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md): drei S1-Läufe des Herausgebers vom 15.11.2026 mit App 0.9.2 (20261115-001228-w35m, -001433-7lgt, -001621-d2i5). Der Prompt von S1 sinkt von 109 811 auf 104 536 Token und bleibt 4 536 Token über der Schwelle für den Preis langer Prompts (AV-2026-W46-01). Entscheidungen des Herausgebers vom 15.11.2026: Überschreitung hinnehmen, Änderung beibehalten, S2 und Fehlerquote beim nächsten Vergleichslauf Ilka mit S2 auswerten. Nur Kenndaten mit Lauf-IDs; Laufprotokolle nicht eingecheckt.

Grundlage: Befunddatei `ki-lead-befund_schwesterrepos_2026-W46.json` (Vorschlag aus STATIS-LEAD, das amtliche Statistik als Kennzahlen-Baustein liefern soll), SR-2026-W46-01 bis -06; Entscheidungen des Herausgebers vom 14.11.2026: Ausnahme für prognostizierte Werte, Bezugsgröße mit Einheit und Hinweis, allgemeine Zählregel in SOP-LEAD A.3, Formateigenschaft `raum_vollstaendig`. SR-2026-W46-07 (Format STATIS-LEAD, Austauschvertrag Abschnitt 9) ist bis 28.11.2026 zurückgestellt, weil das Baustein-Schema 0.1 noch nicht vorliegt.

### Neu

- **Kernschema LEAD-Meldung-v2, Nachtrag 14** (`formate/lead-meldung-v2/kern.schema.json`, additiv): `kennzahl.art` „verhaeltnis“ (Index, Anteil, Rate, Niveau relativ zu einer Bezugsgröße), `kennzahl.erhebung` „berechnet“, optional `beobachtungszeitraum` (Kalendertage, Definition `kalenderzeitraum`), `bezug {gegenstand, wert, einheit, beobachtungszeitraum}` und `vorlaeufig`. Zusammengestellte Schemata der Beispiel-, Landes- und Eingangsfassung und der Profile neu erzeugt. Bestehende Meldungen bleiben gültig.
- **Referenzprüfung** (`src/kern/meldung-v2.js`): Beobachtungszeitraum von Kennzahl und Bezugsgröße nicht rückwärts; Zeitraum nicht nach t0 außer bei Erhebung „prognostiziert“; Hinweis bei einer Bezugsgröße außerhalb eines Verhältniswerts.
- **Formateigenschaft `raum_vollstaendig`** (`src/kern/baustein.ts`): Ein Land-Baustein eines solchen Formats gilt nicht als erfasster Ausschnitt; `istAusschnitt()` liegt jetzt in `baustein.ts`. Derzeit führt kein Format die Eigenschaft.

### Geändert

- **Rechenhilfe und Summenprüfung** (`src/kern/bausteinverdichtung.ts`): Verhältniswerte und berechnete Werte werden nie summiert (Grund „Verhältniswerte und berechnete Werte nicht summieren“); Gruppen je Beobachtungszeitraum, Grund „verschiedene Beobachtungszeiträume“; der Zeitraum steht im Text der Rechenhilfe.
- **Übernahme aus Bausteinen** (`src/kern/bausteinuebernahme.ts`): stellt auch `beobachtungszeitraum`, `bezug` und `vorlaeufig` wieder her.
- **Darstellung** (`src/kern/v2darstellung.ts`): Die Kennzahlzeile in PDF, Kopiervorlage und Lagebild nennt „vorläufig“, den Zeitraum und die Bezugsgröße.
- **Darstellungsdateien** (Vorlage und Profile): Bezeichnungen und Hinweise der neuen Felder.
- **Kern-Pin von Thessa und KSNV** (`formate/fremd/*/herkunft.json`) auf die neue Prüfsumme, gebündelte Schemata neu erzeugt; Thessa und KSNV pinnen in ihren Repositorys neu.
- Profile: Beispielprofil 2.1.0 und Landesprofil 2.1.0 (Kodierleitfaden 2.1.0, Arbeitsanweisung Verdichtung 3.1.0, SOP-Sammelmappe 3.25.0), Vorlage 1.1.0; Einzelheiten in den Profilverläufen.

### Tests

- `tests/format/lead-meldung-v2.test.ts` (9 neu), `tests/kern/bausteinverdichtung.test.ts` (4 neu), `tests/pipeline/v2-pipeline.test.ts` (1 neu); Profilversionen in `tests/profil/v2-umstellung.test.ts`.

### Dokumentation

- [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) Nachtrag 14 (Abschnitte 4.3, 7, 8, Stand), `formate/lead-meldung-v2/README.md`, [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.3 (Abschnitte 4.2 und 5.2), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.9.3 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 903). Befundregister fortgeschrieben.
## [0.9.2] – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_kosten_2026-W46.json` (auf `befunde/eingang`, Commit `0c15f74`), AV-2026-W46-01 und -02 aus dem Ergebnisbericht [evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md](evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md). Freigabe des Herausgebers vom 14.11.2026: alle JSON-Arten ohne Einrückung, die Änderung bleibt unabhängig vom Ergebnis der Messung; Messwerte der Schätzung nach der Regel nachziehen. Messung: Vergleichslauf Ilka wie am 14.11.2026 nach dem Merge, ausgeführt vom Herausgeber (Messweg in der Befunddatei).

### Geändert

- **JSON-Material ohne Einrückung** (`src/pipeline/material.ts`, `jsonText()`; AV-2026-W46-01): Eingangsmeldungen, Vormeldung, sonstiges JSON und die Projektion eines Kennzahlen-Bausteins gehen ohne Einrückung und Zeilenumbrüche an S1 und S2. Das Eingangsmaterial des Vergleichslaufs Ilka in der v2-Fassung schrumpft von 89 803 auf 67 656 Zeichen (−24,7 %); Inhalt und Reihenfolge bleiben gleich, die Prüfsumme stammt weiter aus den Rohbytes. Bisher hob der Leerraum S1 mit Haiku über die Schwelle von 100 000 Token für den Preis langer Prompts. Wie viele Token wegfallen, zeigt erst der Vergleichslauf; Folgen von Leerzeichen kosten meist wenige Token.
- **Schätzung nach dem Vergleichslauf mit LEAD-Meldung-v2** (`src/pipeline/schaetzung.ts`; AV-2026-W46-02): Obergrenzen nach der Regel (größter Messwert plus 25 %) aus den Läufen 20261114-212312-o7hv, -213436-m8s6 und -214703-7mqq (App 0.9.0, Beispielprofil 2.0.0). S1 mit Haiku „high“ bis 4 Minuten und bis 0,25 USD statt bis 3 Minuten und bis 0,03 USD (gemessen 115–170 s, 0,132–0,166 USD; der Prompt lag mit 109 811 Token über der Schwelle für den Preis langer Prompts, den die Ist-Kosten schon abbildeten, die Schätzung nicht). Verdichtung mit Opus „medium“ 300–780 s und 1,20–3,35 USD statt 300–540 s und 1,20–2,20 USD (gemessen 514–617 s, 2,41–2,67 USD). Untergrenzen unverändert; die Kostenbremse der Fallreihen rechnet damit vorsichtiger.

### Tests

- `tests/pipeline/material.test.ts` (3 neu, AV-2026-W46-01): Eingangsmeldungen Ilka (v2) ohne Zeilenumbruch mit unverändertem Inhalt, auch im Prompt; sonstiges JSON ohne Leerraum; Kennzahlen-Baustein ohne Zeilenumbruch. `tests/pipeline/schaetzung.test.ts` (AV-2026-W46-02): neue Spannen für S1 Haiku „high“ und die Verdichtung mit Opus „medium“; die Kenndaten der drei Läufe vom 14.11.2026 als unabhängiges Soll in der Liste der gemessenen Spannen.

### Dokumentation

- [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.2 (Abschnitt 5.1, S0). Versionsangaben 0.9.2 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 902); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- **Befundregister:** AV-2026-W46-01 und -02 umgesetzt (`evaluation/befunde/befundregister.json`).

## [0.9.1] – 14.11.2026

### Nachtrag vom 14.11.2026 (ohne Änderung der App)

Grundlage: Ergebnisbericht [evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md](evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md) (Pull Request #175). Entscheidungen des Herausgebers vom 14.11.2026: offener Punkt 2 wird als erledigt geschlossen, v2 ist bei Kosten und Fehlerquote vertretbar; die Übergabe des Eingangsmaterials an S1 und S2 ohne Einrückung wird ein eigener Befund (zur Freigabe vorgelegt, nicht umgesetzt). Das Befundregister bleibt unverändert: Hinter offenem Punkt 2 steht keine Befund-ID, und offene Befunde stehen nicht im Register.

- [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md), Nachtrag 13: offener Punkt 2 (Ausgabeschema für die KI) erledigt, mit Ergebnis und Verweis auf den Bericht; Format und Schemata unverändert.
- `src/pipeline/ausgabeschema.ts`: Kopfkommentar nennt das Ergebnis statt des ausstehenden Vergleichslaufs (nur Kommentar).

Grundlage: Vergleichslauf Ilka vor und nach der Umstellung auf LEAD-Meldung-v2 (offener Punkt 2 in [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md), entschieden am 14.11.2026), ausgeführt vom Herausgeber am 14.11.2026 mit App 0.8.3/Beispielprofil 1.44.0 und App 0.9.0/Beispielprofil 2.0.0, je drei Läufe (Läufe 20261114-201209-jfhj, -202340-i5q5, -203507-940l und 20261114-212312-o7hv, -213436-m8s6, -214703-7mqq). Laufprotokolle und Entwürfe bleiben außerhalb des Repositorys; hier stehen nur Kenndaten. Entscheidung des Herausgebers vom 14.11.2026: Ergebnisbericht und die beiden Nebenbefunde der Auswertung in einem Pull Request; offener Punkt 2 und das Befundregister werden erst nach seiner Freigabe fortgeschrieben. Dritte Stelle: Ergänzung der Forschungsfunktionen.

### Neu

- **Ergebnis** [evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md](evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md): v2 im Mittel 2,66 statt 2,30 USD und 698 statt 660 s je Lauf; keine Reparatur, keine Schemabefunde, keine Fehler der Referenzprüfung (v1: eine Reparatur in drei Läufen). Mehrkosten zu rund einem Drittel aus S1 (Prompt über der Schwelle für den Preis langer Prompts bei Haiku), sonst aus Eingangsmaterial und Systemauftrag von S2; Anteil des Ausgabeschemas geschätzt 0,05 USD je Lauf.

### Geändert

- **Auswertung der Vergleichsläufe nach Stand getrennt** (`src/forschung/vergleichsauswertung.ts`): Reihen derselben Konfiguration aus verschiedenen App- oder Profilversionen werden nicht mehr vereinigt (`gruppenSchluessel()`, `reiheStand()`); Kennung und Konfiguration nennen dann den Stand, z. B. `A-anthropic-standard@0.9.0/2.0.0` mit „KI-LEAD 0.9.0 · Profil 2.0.0“. Bezug bleibt die erste passende Reihe; `--bezug` wählt einen anderen Stand. Ein Stand allein behält die bisherige Kennung. Bisher fasste `npm run vergleichslauf:auswerten` die Reihen vor und nach der Umstellung zu einer Konfiguration mit sechs Läufen zusammen.
- **LIESMICH der ZIP-Datei** (`src/forschung/vergleichslauf-export.ts`): nennt die Schemakennung der Entwürfe statt fest „LEAD-Meldung-v1“.

### Tests

- `tests/forschung/vergleichsauswertung.test.ts` (1 neu): zwei Stände derselben Variante getrennt, Bezug, `--bezug`, Hinweis, ein Stand mit bisheriger Kennung; `tests/forschung/vergleichslauf.test.ts` (1 Prüfung ergänzt): Schemakennung im LIESMICH. Stabilisiert ohne geändertes Soll: `tests/browser/hinweisband.spec.ts` (Schrittleiste unter dem Kopfbereich) scrollt erst, wenn die Maske steht, und wiederholt das Scrollen, bis der Kopf kompakt ist; in WebKit blieb `scrollTo` in der CI zu diesem Pull Request bei noch zu kurzer Seite bei 0.

### Dokumentation

- [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.1 (Abschnitt 5.4), `evaluation/README.md` (Verweis auf das Ergebnis). Versionsangaben 0.9.1 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 901); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

## [0.9.0] – 14.11.2026

### Nachtrag vom 14.11.2026 (ohne Änderung der App)

Grundlage: offene Frage OF-10 aus dem Abgleich von Thessa mit dem Grunddesign ([thessa#35](https://github.com/pereirawolf/thessa/pull/35), `docs/design-abweichungen.md`): Darf eine App ohne Profile ihr festes Schema aus dem Katalog als Schema von „Automatisch“ hell behalten, wenn sie eine Wahl unter „Darstellung“ anbietet? Entscheidungen des Herausgebers vom 14.11.2026: Vorschlag aus OF-10 mit ausdrücklichem Normalfall, Referenzumsetzung nicht betroffen, nur Übernahmehinweis 2 nachziehen.

- **Grunddesign 1.11** (`design/`): LD-F05 nennt den Normalfall von „Automatisch“ (hell „Neutral · Hell“, dunkel „Neutral · Night Mode“, bei „mehr Kontrast“ das Kontrastschema); bettet eine App ihr Profil beim Bau ein oder setzt sie ohne Profile ein festes Schema aus dem Katalog, verwendet „Automatisch“ hell dieses Schema, auch mit einer Wahl unter „Darstellung“ (Thessa: „Thüringen“, KRITIS-LEAD: Schema des eingebetteten Profils). LD-F01: Das feste Schema einer App ohne Profile ist bei einer Wahl unter „Darstellung“ das Schema von „Automatisch“ hell; „Werte außerhalb des Katalogs gibt es nicht“ bleibt. Übernahmehinweis 2 entsprechend. KI-LEAD hat Profile, bettet keins ein und setzt hell weiter „Neutral · Hell“. Kennungen, Zahl der Regeln und Tokens unverändert.
- **Test:** `tests/format/lead-design.test.ts` hält das Verhalten von „Automatisch“ in KI-LEAD (auch mit aktivem Profil mit eigenem Farbschema) und die Wortlaute von LD-F05 und LD-F01 fest; [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).


Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json` (auf `befunde/eingang`), UP-2026-W45-06 (Paket 6 des Umstellungsplans), **Teil Profile**, dazu KL-2026-W45-03 und KL-2026-W45-04 aus `ki-lead-befund_kritis_2026-W45-b.json`. Die Zurückstellung hat der Herausgeber am 14.11.2026 aufgehoben; Entscheidungen vom 14.11.2026: zwei Pull Requests (App 0.8.3, dann Profile), Beispiele pflichtnah, gemeinsame Frist 15.10., 12:00 Uhr für Pflegeheime und Trinkwasser, Musterfassung als v2-Fassung neben v1 mit Plänen in neuer Fassung, eigenes Modul der Vorlage, Vergleichslauf vor und nach der Umstellung durch den Herausgeber. Zweite Stelle, weil die mitgelieferten Profile das Meldungsformat wechseln.

### Geändert

- **Profile auf LEAD-Meldung-v2:** Beispielprofil 2.0.0 und Landesprofil 2.0.0 (Schema aus den Zusammenstellungen, Darstellungsdatei aus der Vorlage, Kodierleitfaden 2.0.0, Arbeitsanweisungen Erfassung 2.0.0, Verdichtung 3.0.0, Kurzfassung 2.5.0, SOP-Sammelmappe 3.24.0 mit Teil A, A.4 auf Feldern), Vorlage 1.0.0 mit eigenem Modul `muster-lageprofil` 0.1 und eigener Zusammenstellung. Einzelheiten in den Verläufen der Profile. Beispielmeldungen pflichtnah überführt; Sachverhaltskennungen und Dateinamen unverändert, „Beispiel laden“ zeigt dieselbe Zahl an Meldungen und Sachverhalten. Im Landesprofil erledigt: Bezug des Stromausfalls im Landkreis Sonneberg auf die Sachverhalte der Betreiber (KL-2026-W45-03) und eine begründete gemeinsame Frist der Nachbetankung (KL-2026-W45-04).
- **`scripts/landesprofil.mjs`** erzeugt das Schema des Landesprofils aus der Zusammenstellung `formate/lead-meldung-v2/zusammenstellungen/lead-thueringen.json` (`stelleSchemaZusammen`) und prüft deren Gebiete gegen Land und Kreise; das abgeleitete Eingangsschema im Beispielprofil entfällt.
- **Werkzeug `npm run meldung:v2`:** `schema` liest Kern und Module neben der Zusammenstellung, sonst aus `formate/lead-meldung-v2` (eigene Module eines Profils); `pruefe` übergibt die Module des Schemas an die Referenzprüfung.
- **Referenzprüfung kennt die Module des Profilschemas** (`pruefeReferenzen(m, { module })`, `moduleImSchema()`): Belege in Modulen eines Profils werden geprüft, ein profileigenes Modul gilt nicht als unbekannt (Lagebild, Prüfschritt, KI-Pipeline).
- **Übersichten des Lagebilds** benennen Beurteilung, Tendenz und Gebiet nach dem Objekt („Beurteilung“, „Tendenz“, „Gebiet der meldenden Stelle“) statt nach dem Wert („Stufe“, „Richtung“, „Name“): Kennzahlen, Filter, Balken, Redaktionscheck und Ausgabe (`rollenBezeichnung()` in `src/kern/ui.ts`).
- **Neue Meldung nach v2** (`v2KopfSetzen()`): Formatfassung, `meldung_id`, Zeitzone und t0 mit UTC-Versatz; bisher blieben diese Felder leer und die Meldung war schon als Entwurf nicht schemagültig.
- **Meldung öffnen:** Ein leerer Wert (`null`) gilt beim Öffnen einer Datei nicht mehr als falscher Datentyp; bisher fragte schon ein frisch gespeicherter v2-Entwurf (offene Radarachsen, Eintritt ohne Zeit) mit „Trotzdem übernehmen?“ nach. Der Befund bleibt im Prüfschritt.
- **Forschungsfunktionen mit v2:** Vergleichslauf (T4 vergleicht t0 als Zeitpunkt), Vergleich mit der Redaktionsfassung (Radarachsen als Objekte, Kernaussage als Feld), Plausibilitätsprüfung (Bewertungsfelder, D2 aus dem Modul), Fallreihe (Fristen vor t0 aus den Feldern), Prüffall Reparatur (Defekte R1 bis R5 an den Feldern von v2). Musterfassung Ilka als v2-Fassung (`evaluation/material/ilka-musterfassung.v2.json`); Pläne `management-summary-ilka` und `reparatur-ilka` in Fassung 3 mit neuer Prüfsumme, Planschema lässt Dateinamen mit `.v2` zu. Die v1-Fassung bleibt für frühere Läufe.

### Tests

- Neu `tests/profil/v2-umstellung.test.ts`: Schemata gleich den Zusammenstellungen, alle Beispielmeldungen bestehen beide Prüfebenen, „Beispiel laden“ mit derselben Zahl an Meldungen und Sachverhalten wie die v1-Fassung, Kreismeldungen im Beispielprofil gegen das Eingangsschema, Bezug und Eingänge mit `meldung_id`, KL-2026-W45-03 und -04, Kennzahlen aus dem Baustein ohne Änderung durch die Übernahme.
- Browsertests auf das Beispielprofil 2.0.0 umgestellt (Feld „Meldende Stelle“, sechs Schritte, Beschriftung „Beurteilung“, drei Bereiche der Eingabehilfen, Musterfassung v2); der Baukasten der v1-Felder Quellen und Zeitstrahl läuft am importierten v1-Beispielprofil (`v1BeispielVerwenden()` in `tests/browser/hilfen.ts`).
- Die v1-Wege der App (Kennsätze im Text, Migration, Eingangsschema `LEAD-Meldung-Land-v1`, Prüfsteine) prüfen die Tests am eingefrorenen Beispielprofil 1.44.0 und an den v1-Fassungen der Beispiele unter `tests/fixtures/` (`V1_PROFIL`, `v1ProfilDateien()`, `mitV1Beispiel()`); Zuordnung in [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Dokumentation

- [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) (Nachtrag 12: Stand, Abschnitt 10, offene Punkte 2 und 6), [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) (1.33, Nachtrag: Beispielmanifest), [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.9.0 (Abschnitte 4.2, 4.3, 5.2), README, `evaluation/README.md`, LIESMICH der Beispiele. Versionsangaben 0.9.0 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 900).

## [0.8.3] – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json` (auf `befunde/eingang`, Commit `c5a3205`), UP-2026-W45-06 (Paket 6 des Umstellungsplans: Umstellung der Profile auf LEAD-Meldung-v2), **Teil App**. Die Zurückstellung bis 20.11.2026 hat der Herausgeber am 14.11.2026 aufgehoben; die Voraussetzung UP-2026-W45-05 ist mit 0.8.2 erfüllt. Entscheidungen vom 14.11.2026 auf die Rückfragen: zwei Pull Requests (erst die App, die Profile bleiben hier auf v1; dann die Profile mit 0.9.0); sachverhaltsübergreifende Lage als optionales Kernfeld; Eingangsschema ohne Absendergrenzen für Meldungen derselben Kennung; Thessa und KSNV pinnen das geänderte Kernschema wie bei KL-2026-W45-06 in eigenen Pull Requests neu; ein Vergleichslauf zu Kosten und Fehlerquote des v2-Ausgabeschemas (offener Punkt 2) vor der Umstellung der Profile (Basis v1 nach diesem Pull Request) und danach, je drei Läufe mit dem Standard-Profil Anthropic, vom Herausgeber in der App gestartet. Dritte Stelle: Ergänzung im Meilenstein der Umstellung auf LEAD-Meldung-v2.

### Neu

- **Sachverhaltsübergreifende Lage im Kernschema** (`formate/lead-meldung-v2/kern.schema.json`, LEAD-MELDUNG-V2.md Nachtrag 11, offener Punkt 10 entschieden): optionales Feld `uebergreifende_lage` der Meldung mit `kernaussage` (Pflicht, ab „zur_freigabe“ nicht leer), `sachverhalte` (Kennungen dieser Meldung; ohne Liste alle), `handlungsbedarf` (wie im Sachverhalt), `offene_fragen` und `erlaeuterung`. Bestehende Meldungen bleiben gültig. Referenzprüfung (`pruefeReferenzen()`): Belege und Handlungsbedarf wie im Sachverhalt, Verweise nur auf Sachverhalte dieser Meldung, Fehler neben einer Fehlanzeige, Hinweis bei weniger als zwei Sachverhalten. KI-Pipeline: Das Ausgabeschema enthält das Feld; die Nachbearbeitung ersetzt Platzhalter `NEU-n` durch die vergebenen Kennungen und entfernt fremde (`UEBERGREIFEND_VERWEIS`), Zeiten wie im Sachverhalt. PDF: eigener Block „Übergreifende Lage“ vor den Sachverhalten. Vorlage der Darstellungsdatei (`formate/lead-meldung-v2/beispiel/meldung.ui.json`): eigener Schritt „Übergreifende Lage“ mit Beschriftungen.
- **Redaktionscheck auf v2-Feldern** (`src/lagebild/redaktion.ts`): Zeitfenster aus `handlungsbedarf.fristen` und aus der übergreifenden Lage (`fristV2()`: Kalendertag bis 23:59 in der Zeitzone, unbekannter Termin zu klären), abweichende Bewertungen aus `bewertung.abweichende_bewertungen`, Abschluss aus `bewertung.abschluss` (ohne Ende kein Abschluss), Änderung aus `bewertung.aenderung_zur_vormeldung`, formale Vollständigkeit aus Kernaussage, `neubewertung_bei` und Maßnahmen oder Empfehlungen; in Abschnitt 5 die Fehler der Referenzprüfung und als Information der Hinweis **„Kennzahl als Beleg prüfen“** (`KENNZAHL_BELEG`, Entscheidung vom 14.11.2026 zu UP-2026-W45-05) je Meldung mit Kennzahlen aus Kennzahlen-Bausteinen, mit Belegachsen nach der liefernden App nur bei Profilen mit Lagenradar (`kennzahlBelegHinweis()`). Die Fristen der übergreifenden Lage erscheinen als „Übergreifende Lage“ der Meldung (nur „In der Erfassung öffnen“). Sachverhaltskennungen mit vier bis acht Zufallszeichen und Bezüge als Objekte (`bezugVon()`) werden erkannt. Beschriftungen bei Profilen nach v2 ohne Kennsätze: die Texte des Beispielprofils (`kennsaetzeFuer()`, auch in Kopiervorlage und PDF des Lagebilds).
- **Bewertungstext und Handlungsbedarf aus v2-Feldern** (`bewertungTextV2()`, `handlungsbedarfTextV2()` in `src/kern/v2darstellung.ts`): Lagebild und Kopiervorlage erzeugen den Bewertungstext eines v2-Sachverhalts in der Form der Kennsätze (Kernaussage, Referenzraum, Beurteilung, Tendenz, Neubewertung, Fristen, Änderung, abweichende Bewertungen, Abschluss); die Kopiervorlage zeigt Maßnahmen und Empfehlungen als eigenen Block. Maßgeblich bleiben die Felder.
- **Eingangsschema der eigenen Kennung** (Profilformat 1.33): `meldung.eingang_schemata` darf die eigene Schemakennung tragen; das Lagebild prüft Meldungen dieser Kennung dann dagegen, die Erfassung bleibt beim Profilschema (`eigenesEingangsschema()`). Dazu die Zusammenstellung `formate/lead-meldung-v2/zusammenstellungen/lead-eingang.json` und das erzeugte Schema `formate/lead-meldung-v2/eingang/meldung.schema.json` (wie das Beispielprofil, ohne Liste der Ebenen und Gebiete des Absenders). Damit kann die Koordinierungsstelle nach der Umstellung Kreismeldungen derselben Kennung prüfen; es ersetzt dort das abgeleitete Schema `LEAD-Meldung-Land-v1`.

### Geändert

- **Kennsätze bei Profilen nach v2 optional** (Profilformat 1.33): keine Warnung `KENNSATZ_FEHLT`, wenn `meldung.schema_id` „LEAD-Meldung-v2“ ist; die Kennsätze sind dort Felder.
- **Kernschema neu gepinnt in Thessa und KSNV** (pereirawolf/thessa und pereirawolf/ksnv, je ein eigener Pull Request; beide gehören zu diesem und werden ohne Squash zusammengeführt, damit der Commit `986663c` erhalten bleibt): `formate/fremd/thessa-kennzahlen/herkunft.json`, `formate/fremd/ksnv-kennzahlen/herkunft.json` und die gebündelten Schemata nachgezogen (nur Vermerk und Prüfsumme; die von den Bausteinen genutzten Definitionen `quelle`, `kennzahl` und `zeitangabe` sind unverändert). KRITIS-LEAD: Rückmeldung, der Pin-Wächter dort meldet den neuen Stand.
- [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) (Nachtrag 11), [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.33, [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.8.3 (Abschnitt 5.2), `formate/lead-meldung-v2/README.md`. Versionsangaben 0.8.3 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 803); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Offen für Teil 2 (Profile, 0.9.0)

- Umstellung von `profile/lead-beispiel`, `profile/lead-thueringen` und `profile/muster` (Schemata, Manifeste, Darstellungsdateien, Kodierleitfaden Abschnitte 6 und 8, Teil A A.4, Arbeitsanweisungen mit der übergreifenden Lage), Beispiellagen und Musterfassung, `scripts/landesprofil.mjs` auf die Zusammenstellung, Forschungsfunktionen (Vergleichslauf, Reparaturtest, Plausibilität) mit dem v2-Beispielprofil, KL-2026-W45-03 und -04, Befundregister.

### Tests

- Neu `tests/lagebild/v2-redaktion.test.ts`: übergreifende Lage (Schema, Referenzprüfung, Ausgabeschema, Platzhalter), Bewertungstext und Handlungsbedarf aus Feldern, Redaktionscheck auf v2-Feldern mit Fristen, Abweichung, Abschluss, Änderung, Vollständigkeit, „Kennzahl als Beleg prüfen“ und Referenzfehlern, Eingangsschema der eigenen Kennung. Unabhängiges Soll: feste fiktive Beispielmeldung und von Hand gesetzte Abwandlungen, Zeitpunkte von Hand umgerechnet.
- Angepasst mit geändertem Soll: `tests/lagebild/fremdschema.test.ts` (eigene Kennung als Eingangsschema zulässig). Stabilisiert: `tests/lagebild/baustein.test.ts` (Vergleich ohne den Zeitstempel `importiertAm`, der an einer Millisekundengrenze abwich).

## [0.8.2] – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json` (auf `befunde/eingang`, Commit `c5a3205`), UP-2026-W45-05 (Paket 5 des Umstellungsplans: Lagebild und Verdichtung mit Kennzahlen-Bausteinen). Die Zurückstellung bis 20.11.2026 (Sammellauf KW 45) hat der Herausgeber am 14.11.2026 aufgehoben; die Voraussetzung UP-2026-W45-04 ist mit 0.8.0 erfüllt. Vorab entschieden am 06.11.2026: Regeln im Kodierleitfaden Abschnitt 6, profilneutral (Entscheidungsfrage 1 A); Bausteine mit einem Land als Raum gelten als erfasster Ausschnitt, Vollständigkeit nicht angegeben, die App setzt den Zusatz im Raum (Entscheidungsfrage 2 A). Entscheidungen vom 14.11.2026 auf die Rückfragen zu diesem Paket: Gegenstände mit Meldequote nie summieren, je Raum; Hinweis „Kennzahl als Beleg prüfen“ nach S2, im Redaktionscheck erst mit Paket 6 (der Redaktionscheck liest noch keine v2-Felder); Bausteine im Beispiel „Ilka“ des Landesprofils mitladen; Rechenhilfe aufklappbar auch im Lagebild. Dritte Stelle: Ergänzung im Meilenstein der Umstellung auf LEAD-Meldung-v2; Meldungsformat und Schemata unverändert, die Profile bleiben auf v1 (Paket 6).

### Neu

- **Kennzahlen-Bausteine als Material im Lagebild** (`src/lagebild/lagebild.ts`, `src/ui/lagebild/Material.tsx`): `einlesen()` erkennt Bausteine aus Thessa und KSNV vor der Migration und führt sie in einer eigenen Liste `material` statt als Lesefehler („keine Meldung nach diesem Profil …“). Die Auswertung zeigt sie unter „Material: Kennzahlen-Bausteine“ mit Raum, Datenstand, Zahl der Kennzahlen und Einsatzmeldungen, liefernder App und Fassung, Prüfstand (Schema erfüllt, unbekannte Fassung, Schemabefunde) und dem Hinweis auf einen erfassten Ausschnitt; darunter aufklappbar die Rechenhilfe der App, wie sie an die KI geht. Bausteine zählen nicht als Meldung: nicht in Meldestatus, Zählern, Sachverhalten, Redaktionscheck, PDF oder CSV. Die Schemata reicht die Oberfläche herein (`lagebild` importiert weiter nur aus `kern`).
- **Rolle „material“ in der Übergabe an die KI-Verdichtung** (`UebergabeRolle` in `src/pipeline/material.ts`, `src/ui/lagebild/Uebergabe.tsx`, `src/ui/KiErfassung.tsx`): Der Übergabedialog führt die Bausteine als „Material: Kennzahlen-Bausteine“, gültige vorausgewählt; die KI-Erfassung übernimmt sie, wie die Materialannahme sie erkennt (Kennzahlen-Baustein, keine Eingangs- oder Vormeldung); wird nur Material übergeben, schlägt sie als Gegenstand „Lage aus Kennzahlen-Bausteinen erfassen“ vor.
- **Rechenhilfe** (`src/kern/bausteinverdichtung.ts`, deterministisch, profilneutral): Gruppen gleichen Gegenstands, gleicher Einheit, Art und gleichen Datenstands aus mehreren Bausteinen; „Summe zulässig“ nur über überschneidungsfreie Räume (Gebietsschlüssel verschieden, keiner Präfix eines anderen), gezählte oder amtlich gemeldete Werte ohne Bandbreite, Mindestwert pflanzt sich fort; Vorrang der übergeordneten Erhebung (Schlüssel Präfix aller anderen, etwa das Land); Gegenstände mit Meldequote getrennt je Raum; Räume mit mehreren Datenständen; Bausteine eines Landes als „erfasster Ausschnitt, Vollständigkeit nicht angegeben“; Einsatzmeldungen je Kennung einmal mit Zählort (engster Raum mit `im_gebiet` true). Bei mindestens zwei Bausteinen oder einem Ausschnitt steht sie als Block `<rechenhilfe art="kennzahlen" quelle="App">` nach dem Material; Schließtags im Inhalt werden wie bei den übrigen Hüllen neutralisiert (`HUELLEN`). Der Steuerungsblock nennt sie (`RECHENHILFE_REGEL` in `BAUSTEIN_REGEL` und `BAUSTEIN_REGEL_V2`).
- **Prüfungen nach S2** (Codes nach der Befunddatei): `KENNZAHL_SUMME_UNZULAESSIG`, wenn eine Kennzahl (v2, mit Bausteinbeleg, ohne Verweis im Modul) bzw. eine Zahl im Satz mit Bausteinverweis (v1) dem Wert einer Summe über Einheit, Art, Datenstand, überlappende Räume oder Meldequote entspricht (`summenpruefung()`); `KENNZAHL_LANDESWEIT`, wenn der Wert eines Ausschnitts ohne Kennzeichnung für das Land steht; `KENNZAHL_BELEG` als Hinweis „Kennzahl als Beleg prüfen“ mit möglichen Belegachsen nach dem Datenmodell der liefernden App (Thessa: D1, D4, D5, D8; nur bei Profilen mit Lagenradar; `BAUSTEIN_FORMATE[].belegachsen`); die App setzt keine Stufe. Bei v1 Hinweise in `bausteinAbgleich()`, bei v2 in der Nachbearbeitung (`kennzahlPruefungV2()`, Warnungen). Eine zulässige Summe im Text gilt bei v1 nicht mehr als `BAUSTEIN_ZAHL_ABWEICHEND`.
- **Ausschnitt bei der Übernahme (v2)** (`src/kern/bausteinuebernahme.ts`): Kennzahlen eines Bausteins, dessen Raum ein Land ist, erhalten in `raum` den Zusatz „(erfasster Ausschnitt, Vollständigkeit nicht angegeben)“ (Hinweis `BAUSTEIN_AUSSCHNITT`); der Zusatz ist keine Abweichung im Sinne der Wiederherstellung. Die Anzeige im Auftrag nennt den Ausschnitt (`bausteinHinweis()`).
- **Profilformat 1.32:** optional `beispiele[].material` (Ordner mit Kennzahlen-Bausteinen, die „Beispiel laden“ mitlädt; Prüfung beim Laden, Warnung bei leerem Ordner). Landesprofil Thüringen 1.10.0: Beispiel „Orkantief „Ilka““ lädt die fünf Thessa-Bausteine als Material.

### Geändert

- **Kennzahlregeln im Kodierleitfaden** (Abschnitt 6): Beispielprofil 1.44.0 (Kodierleitfaden 1.14.0 mit überlappenden Räumen, übergeordneter Erhebung und Meldequote, Ausschnitt, Einsatzmeldung je Kennung einmal, Beleg statt Kodierung; Arbeitsanweisung Erfassung 1.12.0 und Verdichtung 2.4.0 mit Verweisen; Sammelmappe 3.23.7), Landesprofil Thüringen 1.10.0 (abgeleitet mit `npm run profil:land`); Einzelheiten in den Profilverläufen.
- [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) 0.8.2 (S0, Abschnitt 5.2, offener Punkt 21), [docs/AUSTAUSCH.md](docs/AUSTAUSCH.md) 0.8 (Abschnitt 8, offener Punkt zu Kennzahlen im Lagebild eingegrenzt), [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) (Nachtrag 10), [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.32. Versionsangaben 0.8.2 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 802); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- **Befundregister:** UP-2026-W45-05 umgesetzt (`evaluation/befunde/befundregister.json`, Pull Request #172; bisher zurückgestellt bis 20.11.2026).

### Offen für die folgenden Pakete

- Redaktionscheck auf v2-Feldern mit dem Hinweis „Kennzahl als Beleg prüfen“, sachverhaltsübergreifende Lage und Umstellung der Profile (Paket 6, UP-2026-W45-06). Ob das Lagebild Kennzahlen aus Bausteinen über die Rechenhilfe hinaus eigens darstellt, bleibt offen für Teil C (AUSTAUSCH.md Abschnitt 8). Ein Quotenfeld und die Abdeckung eines Ausschnitts im Bausteinformat liegen bei Thessa (Rückmeldeliste UP-2026-W45-07).

### Tests

- Neu `tests/kern/bausteinverdichtung.test.ts`: Abnahme nach der Befunddatei (drei Kreise 10:00 Uhr, Land 10:30 Uhr: Summe nur über die Kreise, keine Gruppe über Datenstände; Einsatzkräfte mit Meldequote getrennt je Raum; Land als Ausschnitt, mit Sonneberg 10:30 Uhr der Land-Baustein statt einer Summe; EM-20261014-UNBF einmal mit Zählort Sonneberg), Regeln an abgewandelten Bausteinen (Mindestwert, geschätzt, ohne Schlüssel, überlappende Räume, derselbe Raum), Summenprüfung, Prüfungen nach S2 für v1 und v2, KSNV ohne Belegachsen. Unabhängiges Soll: unveränderte fiktive Bausteine, von Hand gerechnete Summen.
- Neu `tests/lagebild/baustein.test.ts`: Bausteine als Material, keine zusätzlichen Meldungen, Zähler, Meldestatus und Redaktionscheck unverändert; Prüfstand; Beispiel mit Material. Neu `tests/ui/lagebild-material.test.ts`: Liste, Rechenhilfe und Übergabe mit der Rolle „material“.
- Ergänzt: `tests/pipeline/v2-pipeline.test.ts` (Verdichtung mit Land- und Kreis-Baustein über S2/S3 mit Skriptanbieter: Rechenhilfe im Material, Zusatz im Raum, unzulässige Summe, Ausschnitt ohne Kennzeichnung, Beleg-Hinweis), `tests/pipeline/baustein.test.ts` (Rechenhilfe nur ab zwei Bausteinen oder einem Ausschnitt, Neutralisierung), `tests/ui/app.test.ts` (Übernahme mit der Rolle „material“), `tests/profil/manifest.test.ts` (`beispiele[].material`).
- Angepasst mit geändertem Soll: `tests/pipeline/baustein.test.ts` (Hinweis `KENNZAHL_BELEG` bei zitiertem Baustein; Anzeige eines Land-Bausteins mit Ausschnitt), `tests/pipeline/v2-pipeline.test.ts` (Regeln in Abschnitt 6 des Kodierleitfadens 1.14.0), `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.14.0, Arbeitsanweisung Verdichtung 2.4), `tests/profil/landesprofil.test.ts` (Bausteine im Beispiel „Ilka“ als Material).

## [0.8.1] – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_konsistenz_2026-W46.json` (auf `befunde/eingang`, Commit `c0a3df1`), KP-2026-W46-01 bis -06 aus dem Abgleich von KRITIS-LEAD 0.3.7 mit dem Grunddesign ([kritis-lead#29](https://github.com/pereirawolf/kritis-lead/pull/29), Vorschläge V1–V6), freigegeben vom Herausgeber am 14.11.2026; -03 bis -06 in Variante (A).

### Behoben

- **Schrittleiste läuft mit** (`src/styles/basis.css`, KP-2026-W46-01, LD-A03): Das Element `nav` der Leiste reicht über die ganze Höhe des Arbeitsbereichs, damit die stehende Liste darin Platz hat. Bis 0.8.0 war es wegen `align-items: start` nur so hoch wie die Liste und begrenzte sie; die Leiste rollte in Erfassung, KI-Erfassung und Einstellungen mit der Seite aus dem Bild. Unter 860 px ohne Wirkung.
- **Fehlerkästen mit Rolle `alert`** (KP-2026-W46-02, LD-M01): Statuskasten der Erfassung (`src/ui/Meldung.tsx`), Prüfbericht beim Profilimport (`src/ui/Profile.tsx`) und die Verbindungstests der Einstellungen (`src/ui/Einstellungen.tsx`) tragen bei einem Fehler die Rolle `alert` statt `status`; Bildschirmleser sagen ihn sofort an.

### Geändert

- **Grunddesign 1.10** (`design/`, KP-2026-W46-03 bis -06): LD-F05 (bettet eine App ihr Profil beim Bau ein, verwendet „Automatisch“ hell dessen Schema, auch mit einer Wahl unter „Darstellung“; KI-LEAD bettet kein Profil ein und bleibt unberührt), LD-A01 (Startseite einer App aus mehreren Seiten mit dem Gegenstand als h1 und Einstiegen unter dem Seitenkopf), LD-E04 (keine anderen Stufen als Fehler, Warnung und Hinweis, nicht alle drei Pflicht, sprechende Namen zulässig), LD-M04 („ENTWURF“ für nicht freigegebene Ausgaben mit KI; ohne KI genügt der maschinenlesbare Status; KI-LEAD kennzeichnet das PDF weiter bei jeder nicht freigegebenen Meldung). Kennungen, Zahl der Regeln und Tokens unverändert.
- Spezifikation 0.8.1 (Abschnitt 5.1, „Schrittleiste“, „Fehlerkästen“). Versionsangaben 0.8.1 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 801); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- **Befundregister:** KP-2026-W46-01 bis -06 umgesetzt (`evaluation/befunde/befundregister.json`, Pull Request #171).

### Tests

- `tests/browser/hinweisband.spec.ts`: KP-2026-W46-01 – Lage der Leiste nach dem Scrollen in die Mitte des Arbeitsbereichs, in Erfassung, KI-Erfassung und Einstellungen (bisher nur der berechnete Wert von `top`).
- `tests/format/lead-design.test.ts`: KP-2026-W46-02 – kein Kasten, der `kasten-fehler` tragen kann, mit fester Rolle `status` in `src/ui/`; `tests/browser/barrierefreiheit.spec.ts`: ungültige Datei in der Erfassung erscheint als Fehler mit Rolle `alert`.

## [0.8.0] – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json` (auf `befunde/eingang`, Commit `c5a3205`), UP-2026-W45-04 (Paket 4 des Umstellungsplans), freigegeben vom Herausgeber am 06.11.2026 als eigener Pull Request; Abnahme nach dem Vorschlag dort (Auswahl dreier Kennzahlen aus Sonneberg 10:00 Uhr, Wertabweichung, Einsatzmeldung als Maßnahme und Zeitstrahlzeile, nichts aus `herleitung`). Entscheidungsfragen 1 (B: Fachmodul) und 2 (A: Werte wiederherstellen), entschieden am 03.11.2026: Verweis Kennzahl → Baustein über ein Fachmodul, nicht über ein Kernfeld; weichen KI-Werte ab, werden die Werte des Bausteins wiederhergestellt; dazu Kennzahlregeln an einer Stelle (Kodierleitfaden Abschnitt 6). Entscheidungen vom 14.11.2026 auf die Rückfragen zu diesem Paket: eigenes, profilneutrales Modul `lead-baustein` mit Kennungen der Einsatzmeldungen; Kennzahlregeln schon jetzt in den Kodierleitfaden; sachverhaltsübergreifende Lage (LEAD-MELDUNG-V2.md, offener Punkt 10) erst mit Paket 6; Management Summary nur mit Fristen und abweichenden Bewertungen aus v2-Feldern. Neue Nebenversion, weil die KI-Pipeline erstmals Meldungen nach LEAD-Meldung-v2 erzeugt. Die mitgelieferten Profile arbeiten unverändert mit v1 (Umstellung in Paket 6); die Pipeline kann beide Formate.

### Neu

- **Ausgabeschema für die KI** (`src/pipeline/ausgabeschema.ts`, LEAD-MELDUNG-V2.md Abschnitt 9 und offener Punkt 2): Für Profile mit LEAD-Meldung-v2 leitet die App aus dem zusammengestellten Profilschema ein Schema ohne Bedingungen (`allOf`, `if`/`then`/`else`, `not`) und Muster (`pattern`, `propertyNames`, `format`) ab, ohne die Felder, die sie selbst setzt, mit geschlossenen Objekten und nur den bekannten Fachmodulen; `bewertung` je Sachverhalt ist Pflicht, wenn das Profil keine Betreiber kennt. Es steht im Systemauftrag von S2 und der Vervollständigung (Profilgrundlagen, gecacht) und in der Reparatur; dazu die Ausgaberegeln der App und, solange die Arbeitsanweisung noch v1-Felder nennt, deren Zuordnung zu v2-Feldern (Kennsätze als Felder). S2 nutzt Structured Outputs weiterhin nicht. Nach der Antwort prüft die App das vollständige Profilschema und die Referenzen.
- **Nachbearbeitung nach v2** (`src/pipeline/nachbearbeitung-v2.ts`): Schemakennung, Fassung, neue `meldung_id` (UUID Version 7), Status „entwurf“, Zeitzone, Absender aus der eigenen Vormeldung oder dem Profil (Variablen als Pfade `absender.stelle`, `absender.gebiet.name`, `absender.ebene`, Schlüssel für Bund und Länder nach ISO 3166), t0 mit UTC-Versatz, Beziehung `fortschreibung_von` zur eigenen Vormeldung, leerer Freigabeblock, Entstehung als Objekt (Verfahren, Werkzeug, Profil, beigefügte SOPs mit Fassung und Bezeichnung, Kodierleitfaden, Arbeitsanweisung, Modelle je Stufe, Lauf; die Angabe der KI zu angewandten SOPs wird nur verglichen). Zeitangaben ohne Versatz erhalten den der Profilzone, leere Zeitangaben werden `null`, der Abruf ein Kalendertag (Hinweis `ZEIT_ERGAENZT`).
- **Kennungen, Bezug und Zeitstrahl nach v2:** Neue Kennungen mit sechs Zufallszeichen (`neueKennung(…, laenge)`, `istKennungV2` in `src/kern/kennung.ts`); Bezug als Objekte `{kennung, meldung_id, art}` mit der `meldung_id` der Meldung im Material, in der die Kennung steht; Zeitstrahl je Sachverhalt mit IDs `Zn` eindeutig in der Meldung (Hinweis `ZEITSTRAHL_ID`), `erstmals_gemeldet` (t0, bei Zeilen der Vormeldung deren Angabe) und Bewertungszeilen der App; Zeilen der Vormeldung bleiben unverändert oder werden wiederhergestellt; Quellen-IDs der Vormeldung werden geprüft (Warnung `QUELLE_ID_VORMELDUNG`). Der Steuerungsblock von S2 nennt diese Regeln für v2 (`v2Steuerung`).
- **Übernahme aus Kennzahlen-Bausteinen (Thessa, KSNV)** über das neue, profilneutrale Fachmodul `lead-baustein` 1.0 (`formate/lead-meldung-v2/module/lead-baustein.schema.json`, in beide Zusammenstellungen eingebunden, nicht Pflicht): je Baustein Format, Fassung, Datei, Prüfsumme, Quelle und Kennzahl-IDs, optional Kennungen der Einsatzmeldungen. Die App (`src/kern/bausteinuebernahme.ts`) findet den Baustein im Material, setzt Format, Fassung, Datei und Prüfsumme, ergänzt fehlende Quelle (mit Anmerkung zu Format, Datei und Prüfsumme) oder Kennzahl, stellt abweichende Werte aus dem Baustein wieder her, setzt Teilmengen auf die IDs der Meldung um (fehlt die Obermenge, entfällt `teilmenge_von` mit Hinweis), lässt nur Einsatzmeldungen des Bausteins zu und legt je zugeordneter Einsatzmeldung eine Maßnahme (Stichwort, Feuerwehren der Gemeinde bzw. überörtlich helfende, laufend → „begonnen“, abgeschlossen → „beendet“, Stand = Datenstand) und eine Zeitstrahlzeile vom Typ „Maßnahme“ zum Beginn an; ein Beginn nach t0 entfällt. Codes nach der Befunddatei, soweit sie dort benannt sind (`KENNZAHL_BAUSTEIN_ABWEICHUNG`, `BAUSTEIN_KENNZAHL_ERGAENZT`, `BAUSTEIN_QUELLE_ERGAENZT`, `BAUSTEIN_QUELLE_ABWEICHEND`, `BAUSTEIN_UNBEKANNT`, `BAUSTEIN_KENNZAHL_UNBEKANNT`, `BAUSTEIN_EINSATZMELDUNG_UNBEKANNT`, `KENNZAHL_OHNE_VERWEIS`, `KENNZAHL_OBERMENGE_FEHLT`, `BAUSTEIN_NICHT_UEBERNOMMEN`, `EINSATZ_UEBERNOMMEN`, `EINSATZ_NACH_T0`). Der Abgleich der Zahlen im Text (Übergangsregel h) bleibt für v1. Die Referenzprüfung kennt das Modul (Verweis auf eine Kennzahl desselben Sachverhalts und auf eine Quelle).

### Geändert

- **Kennzahlregeln im Kodierleitfaden:** Die fachlichen Regeln für Bausteine stehen jetzt im Kodierleitfaden des Profils (Abschnitt 6); `BAUSTEIN_REGEL` im Steuerungsblock nennt nur noch den Verweis und die Mechanik der App. Beispielprofil 1.43.0 (Kodierleitfaden 1.13.0, Arbeitsanweisung Erfassung 1.11.5, Sammelmappe 3.23.6 mit Verweis in A.3), Landesprofil Thüringen 1.9.0 (abgeleitet mit `npm run profil:land`); Einzelheiten in den Profilverläufen.
- **Management Summary** bei v2 (`src/pipeline/kurzfassung.ts`): Fristen aus `handlungsbedarf.fristen`, abweichende Bewertungen aus `bewertung.abweichende_bewertungen` für die Prüfung der Wortwahl; Zeitstrahl je Sachverhalt und Modul `lead-baustein` gehen wie bei v1 der Zeitstrahl nicht an die KI. Redaktionscheck und Übriges folgen mit Paket 6.
- **KI-Kennzeichnung bei v2** (`src/dokumente/kennzeichnung.ts`): Modelle und Werkzeug aus der Entstehung als Objekt (`modelle[]`, `werkzeug {name, version}`) für PDF-Metadaten und Lagebild; [docs/KI-VERORDNUNG.md](docs/KI-VERORDNUNG.md) 1.8 (Abschnitt 6.1).
- **Prüfungen nach S2 für v2:** Zuordnung der Eingangsmeldungen zum Quellenverzeichnis über Quellenobjekte und `meldung_id` (`quellenEintraege` in `src/pipeline/vermerke.ts`), Primärquelle nach der Kategorie der Quellenobjekte (`src/pipeline/recherchebefunde.ts`).
- `docs/LEAD-MELDUNG-V2.md` (Nachtrag 9: Abschnitte 7–10, 13 Nr. 2 und 10), `formate/lead-meldung-v2/README.md`, [docs/AUSTAUSCH.md](docs/AUSTAUSCH.md) 0.7 (Abschnitt 9), Spezifikation 0.8.0 (Abschnitt 5.1, „KI-Pipeline nach LEAD-Meldung-v2“; S0; offener Punkt 21). Versionsangaben 0.8.0 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 800); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- **Befundregister:** UP-2026-W45-04 umgesetzt (`evaluation/befunde/befundregister.json`).

### Offen für die folgenden Pakete

- Lagebild und Verdichtung mit Kennzahlen-Bausteinen (Paket 5, UP-2026-W45-05); Redaktionscheck auf v2-Feldern, sachverhaltsübergreifende Lage und Umstellung der Profile (Paket 6, UP-2026-W45-06). Vergleichslauf zu Kosten und Fehlerquote des Ausgabeschemas (LEAD-MELDUNG-V2.md, offener Punkt 2) mit Anthropic, OpenAI und Mistral nach Freigabe der Kosten.

### Tests

- Neu `tests/pipeline/v2-pipeline.test.ts`: Ausgabeschema (ohne Bedingungen, Felder der App, Gültigkeit des Beispiels gegen Ajv, strenges Schema), Systemauftrag und Reparatur, Nachbearbeitung (Land und Bund), Entstehung, Zeitangaben, UUID Version 7, Kennungen, Bezug, Zeitstrahl bei Erfassung und Fortschreibung, Quellen-IDs, Übernahme aus Bausteinen von KSNV und Thessa, Referenzprüfung des Moduls, Steuerungsblock, ganzer Lauf S2/S3 mit Skriptanbieter (auch mit Reparatur), Management Summary, Kennzahlregeln im Kodierleitfaden. Unabhängiges Soll: das fiktive v2-Beispiel Thüringen, die unveränderten Bausteine und von Hand gesetzte Werte.
- `tests/support/v2profil.ts`: Variablen des Absenders als Pfade. `tests/format/lead-meldung-v2.test.ts`: Modul `lead-baustein` als Schema nach Draft 2020-12.
- Angepasst mit geändertem Soll: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.13.0).

## [0.7.23] – 14.11.2026

Grundlage: Entscheidung des Herausgebers vom 14.11.2026 nach einem roten Prüflauf an Pull Request #167: Oberflächentests, die in der CI gelegentlich scheitern, werden stabilisiert. Ursache war in den meisten Fällen kein Testfehler, sondern ein Zeitgeber der App, der über ihr Aushängen hinaus lief.

### Behoben

- **Zwischenstand beim Aushängen** (`src/ui/app/useZwischenstand.ts`): Eine Änderung in der Maske wird 1,2 s nach der letzten Eingabe gespeichert. Wurde die App vorher ausgehängt, lief der Zeitgeber weiter und schrieb später in den Speicher. In den Tests landete so der Entwurf eines Tests im nächsten (etwa ein Meldezeitpunkt ohne Uhrzeit oder eine schon ausgefüllte Bezeichnung) und ließ dort `tests/ui/erfassung.test.ts` („UX-2026-W44-06“, „TP-2026-W44-15“) und `tests/ui/eingabehilfen.test.ts` scheitern; auf main zuletzt am 05.11. und 10.11.2026. Jetzt werden ausstehende Speicherungen beim Aushängen sofort geschrieben, wie schon beim Verlassen der Seite und beim Profilwechsel. Unter Last (`npx vitest run tests/ui`, achtmal) vorher in rund jedem zweiten Lauf ein Fehlschlag, danach keiner.
- Versionsangaben 0.7.23 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 723); Spezifikation 0.7.23; [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/ui/app.test.ts`: „Zwischenstand beim Aushängen“ – eine ausstehende Änderung steht nach dem Aushängen im Speicher, danach schreibt kein Zeitgeber mehr (Zeitgeber gefälscht nach docs/TESTS.md, Regel 3). Scheitert ohne die Änderung.
- `tests/ui/ueber.test.ts`: „Über KI-LEAD“ wird erst geklickt, wenn die Einstellungen stehen (scheiterte in der CI an #167).
- `tests/browser/ux-2026-w45.spec.ts`: „UX-2026-W45-03“ prüft die Lage der Reiter unter dem Kopfbereich wiederholt, bis das schmaler werdende Hinweisband und die Reiter stehen (scheiterte in der CI mit 4 px Abstand).

## [0.7.22] – 14.11.2026

Grundlage: Befunddatei `ki-lead-befund_ux_2026-W46.json` (UX-Durchsicht der Übersicht der Auswertung und der Profile, App 0.7.20), Freigabe des Herausgebers vom 14.11.2026: alle sieben Befunde, UX-2026-W46-01 Variante A, -02 Variante B (statt A, weil A der MUSS-Regel LD-N05 widerspricht; Abnahme höchstens 230 px), -04 Variante A, -06 Variante A.

### Geändert

- **Erinnerung ohne echte Adressen** (UX-2026-W46-01, `src/ui/Lagebild.tsx`, `src/lagebild/lagebild.ts`): Im Meldestatus öffnet eine offene Stelle mit Platzhalteradresse keinen E-Mail-Entwurf mehr an diese Adresse, sondern bietet „Text kopieren“ (Betreff und Text der Erinnerung nach der Vorlage des Profils; zugänglicher Name „Text kopieren: Erinnerung an <Stelle>“). Mit echter Adresse bleibt „Erinnern“ als E-Mail-Entwurf. Neue Funktion `erinnerungText()`; `erinnerungMailto()` nutzt sie.
- **Reiter der Auswertung auf schmalen Bildschirmen** (UX-2026-W46-02, `src/styles/lagebild.css`): Unter 640 px stehen die Reiter nicht mehr unter dem Kopf, sondern scrollen mit; der Kopfbereich bleibt stehen. Auf 390 × 844 px belegt der mitlaufende Bereich nach dem Scrollen damit rund 215 statt 273 px. Ab 640 px bleibt es bei UX-2026-W45-03. Hauptnavigation und Hinweisband unverändert (LD-N05, LD-R04).
- **Randverlauf der Reiterleiste** (UX-2026-W46-03, `src/ui/leiste.ts`, `src/styles/lagebild.css`): Der Verlauf am Rand, solange dort weitere Reiter liegen (UX-2026-W44-04), lag im Hintergrund der Liste und wurde von der deckenden Fläche der Reiter verdeckt. Er ist jetzt eine Maske über den Reitern; `useRandVerlauf()` setzt dafür an der Liste `data-rest-links` und `data-rest-rechts`.
- **Farben der Tendenz** (UX-2026-W46-04, `src/lagebild/lagebild.ts`): Mittlere Stufen der Tendenz (im Beispielprofil „Stabilisierung“) sind in Marken, Verteilung und Kopiervorlage grau statt gelb, damit sie nicht wie die Beurteilung „geringfügig“ gelesen werden; Rot bei Verschärfung und Grün bei Entspannung bleiben. [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.31.
- **Profilkarte** (UX-2026-W46-05, -06, `src/styles/profile.css`, `src/ui/Profile.tsx`): Die Aufklappzeile „Angaben, Lesetexte und Prüfung“ steht in der Schriftgröße der Karte wie die inneren Aufklappzeilen (bis 0.7.21 0,92 rem und damit kleiner als diese). Im Bereich „Angaben“ entfallen Ebene und Referenzraum, die schon in der Eckdatenzeile stehen (UX-2026-W45-28), und die Sprungleiste „Angaben · Lesen · Prüfen“.
- **Gemeldete Stellen im Meldestatus** (UX-2026-W46-07, `src/ui/Lagebild.tsx`, `src/styles/lagebild.css`): Name in der ersten Zeile ohne Umbruch, Zeitpunkt und Alter klein darunter; lange Ländernamen brechen bei 1440 und 390 px nicht mehr um.
- Spezifikation 0.7.22 (Abschnitte 4.6, 5.1 und 5.2). Versionsangaben 0.7.22 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 722); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/ui/ux-2026-w46.test.ts`: UX-2026-W46-01 (kein Link auf eine Platzhalteradresse, zehn Knöpfe „Text kopieren“ beim Beispiel Ilka, kopierter Text für Bayern), -04 (Verteilung der Tendenz grün, grau, rot; keine mittlere Stufe in einer Farbe der Beurteilung), -06 (Ebene und Referenzraum je Karte einmal, keine Sprungleiste).
- `tests/browser/ux-2026-w46.spec.ts`: UX-2026-W46-02 (390 × 844: mitlaufender Bereich nach dem Scrollen höchstens 230 px, Reiter scrollen mit, alle fünf Bereiche der Hauptnavigation im Bild), -03 (Randattribute und Maske am Anfang und am Ende der Reiterleiste), -05 (keine innere Aufklappzeile größer als die äußere), -07 (bei 1440 und 390 px kein Ländername umbrochen oder gekürzt, Zeitpunkt darunter, Kacheln einer Zeile gleich hoch).
- Angepasst mit geändertem Soll: `tests/lagebild/lagebild.test.ts` (Tendenz „Stabilisierung“ grau), `tests/ui/profile.test.ts` (Angaben ohne Ebene und Referenzraum; Test der Sprungleiste entfällt), `tests/browser/hinweisband.spec.ts` (bei 390 px scrollen die Reiter mit, statt unter dem Kopfbereich zu stehen).

## [0.7.21] – 14.11.2026

Grundlage: Entscheidung des Herausgebers vom 14.11.2026 nach der Durchsicht der Symbole in KRITIS-LEAD ([kritis-lead#28](https://github.com/pereirawolf/kritis-lead/pull/28)): Die Schrittleiste soll ruhiger werden. Dünne farbige Umrandungen und Ziffern sind bei Farbschwäche kaum zu erkennen; entscheidend ist der Kontrast.

### Geändert

- **Schrittleiste** (`src/styles/basis.css`): Ein Schritt mit angezeigtem Befund trägt nur noch den Punkt an der Nummer. Rand und Ziffer der Nummer färben sich nicht mehr in „kritisch“, sie bleiben wie bei Schritten ohne Befund; der aktive Schritt bleibt gefüllt. Zugänglicher Name („, 1 Feld mit Befund“) unverändert.
- **Grunddesign 1.9** (`design/`): LD-A04 präzisiert: Der Punkt ist die einzige Markierung, Rand und Ziffer der Nummer färben sich nicht; auch Haken oder „vollständig“ je Schritt gibt es nicht. Zahl der Regeln und Tokens unverändert.
- Spezifikation 0.7.21 (Abschnitt 5.1, „Schrittleiste“). Versionsangaben 0.7.21 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 721); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/format/lead-design.test.ts`: LD-A04 (keine Regel färbt die Nummer eines Schritts mit Befund, Punkt in „kritisch“, kein Haken; Regeltext).

## [0.7.20] – 14.11.2026

Grundlage: Entscheidung des Herausgebers vom 14.11.2026 nach einer Fallreihe vom 13.11.2026 (App 0.7.18, Beispielprofil 1.42.2, Standard-Profil Anthropic: S1 claude-sonnet-5-5 „mittel“, S2 claude-opus-5-5 „mittel“): zwölf Erfassungsläufe zu fiktiven Kurzfällen mit je einem Sachverhalt (Text, 1,3–1,8 kB), ohne Recherche, nacheinander in einer Reihe (Läufe 20261113-141612-y633 bis 20261113-144936-dvul). Alle Läufe waren schemakonform; je Lauf 0,49–0,99 USD und 150–231 s, zusammen 7,95 USD. Die App hatte je Lauf 1,42–3,70 USD geschätzt; alle zwölf lagen darunter. Material, Laufprotokolle und Inhalte bleiben außerhalb des Repositorys; hier stehen nur Kenndaten.

### Geändert

- **Schätzung von Dauer und Kosten** (`src/pipeline/schaetzung.ts`): Erfassung mit Opus „mittel“ 120–810 s und 0,45–3,35 USD statt 200–810 s und 1,40–3,35 USD (gemessen in S2 136–217 s, 0,47–0,81 USD, 16 235–26 099 Ausgabetoken; 0,81 USD im ersten Lauf der Reihe ohne gelesenen Cache). Die Anzeige vor dem Start nennt für das Standard-Profil Anthropic damit „≈ 2–14 Minuten, 0,47–3,70 USD“ statt „≈ 3–14 Minuten, 1,42–3,70 USD“. Die Obergrenzen bleiben; sie decken große Materialmengen mit mehreren Sachverhalten (bis 666 s und 2,66 USD gemessen) und Läufe mit Recherche. Die vorläufige Spanne für Opus „hoch“ übernimmt nach der Regel seit 0.7.13 die Untergrenze von Opus „mittel“ (120–960 s, 0,45–3,55 USD). S1 Sonnet „mittel“ lag mit 13–18 s und 0,026–0,174 USD in der Spanne (0,174 USD im ersten Lauf ohne Cache). Eine Reparatur in S3 (Haiku „niedrig“, ein Lauf) kostete 0,006 USD in 26 s.
- **Regel im Dateikopf ergänzt:** Eine unterschrittene Untergrenze ist der kleinste Messwert, nach außen gerundet, ohne Reserve; bestehende Spannen werden weiterhin nicht verengt.
- Spezifikation 0.7.20 (Abschnitt 5.4, M2; offener Punkt 6 mit Stand). Versionsangaben 0.7.20 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 720); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/pipeline/schaetzung.test.ts`: Kenndaten der Fallreihe (S1 und S2 je Lauf) in den Spannen, Obergrenze von S2 mit 25 % Reserve; neue Untergrenzen von Hand nach der Regel (136,3 s → 120 s, 0,4655 USD → 0,45 USD), vorläufige Spanne für Opus „hoch“ und Anzeigetext.
- Angepasst mit geändertem Soll: `tests/pipeline/schaetzung.test.ts` (Messwerte, Anzeige, Hochrechnung für Fable aus Opus „mittel“, frühere Reihen mit den heutigen Untergrenzen), `tests/ui/modellwahl.test.ts` (Kopfzeile „≈ 2–14 Minuten, 0,47–3,70 USD“).

## [0.7.19] – 13.11.2026

Grundlage: Entscheidung des Herausgebers vom 12.11.2026: KI-LEAD soll die Kennzahlen-Bausteine des Schwesterdemonstrators KSNV (Kraftstoff-Notversorgung) wie die Bausteine aus Thessa als eigene Materialart erkennen, damit ein LEAD-Lagebild die Bedarfslage an Kraftstoff im Notbetrieb ohne Umformatierung übernimmt.

### Hinzugefügt

- **Kennzahlen-Bausteine aus KSNV** (`format` „KSNV-Kennzahlen“, Fassung 0.1) als Materialart „Kennzahlen-Baustein“ in der KI-Erfassung: Prüfung gegen das eingebettete, gebündelte Schema (`formate/fremd/ksnv-kennzahlen/`, Herkunft und Prüfsumme in `herkunft.json`, Kernschema von LEAD-Meldung-v2 mit derselben Prüfsumme wie bei Thessa), Anzeige im Auftrag mit liefernder App, Raum, Datenstand und Zahl der Kennzahlen, Übergabe an die KI ohne `herleitung` (Kennungen der Bedarfsmeldungen). Kennzahlen: Tagesbedarf Diesel und Ottokraftstoff (Art „bedarf“, Einheit „Liter je Tag“) mit Teilmengen, Zählwerte und Teilräume; Mindestwerte, solange Bedarfserhebungen fehlen. Der Baustein ist länderneutral: Er nennt Land und Landesprofil (`land`), der Raum trägt eine Ebene aus dem Landesprofil (etwa gemeinde, kreis, bezirk, land). Eingebettet sind das Schema aus KSNV 0.1.0 und als Begleitschema `bedarfsmeldung.schema.json`, aus dem es die Definition `land` übernimmt. Zwei unveränderte, fiktive Bausteine aus KSNV (Land Thüringen, Wartburgkreis) unter `formate/fremd/ksnv-kennzahlen/beispiele/`.

### Geändert

- **Baustein-Erkennung verallgemeinert** (`src/kern/baustein.ts`, `src/pipeline/bausteinschemata.ts`): bekannte Formate mit liefernder App und Fassungen (`BAUSTEIN_FORMATE`), Schemata je Format und Fassung; `BausteinInfo` nennt Format und App; Ablehnungen nennen das Format. Anzeige und Hinweise für Bausteine aus Thessa unverändert. Der Abgleich der Zahlen im Text (Übergangsregel h) bleibt auf die Einheiten der Thessa-Bausteine beschränkt.
- **`npm run fremdschemata`** bündelt die Schemata beider Ordner (`scripts/fremdschemata.mjs`, `erzeuge(ordner)`) und löst neben dem Kernschema auch Verweise auf Begleitschemata derselben App auf, die `herkunft.json` je Fassung mit Prüfsumme nennt (`begleitschemata`; übernommene Definitionen als `#/$defs/<Stamm>_…`, etwa `bedarfsmeldung_land`). Die gebündelten Schemata aus Thessa bleiben unverändert.
- Spezifikation 0.7.19 (Abschnitt 5.1, S0), [docs/AUSTAUSCH.md](docs/AUSTAUSCH.md) 0.6 (Abschnitte 8 und 9). Versionsangaben 0.7.19 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 719); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/format/ksnv-baustein.test.ts`: Herkunft und Prüfsummen einschließlich Begleitschema, Bündelung aktuell, gebündeltes Schema verwendbar und ohne äußere Verweise, beide Bausteine gültig und beschädigte Bausteine (auch ohne `land` oder mit ungültiger Ebene) ungültig im Gleichlauf mit Ajv auf dem Original; ein Baustein nach einem anderen Landesprofil (Bezirk in Hamburg) gültig.
- `tests/pipeline/baustein.test.ts`: KSNV-Baustein als Materialart mit Anzeige, Übergabe ohne `herleitung`, unbekannte Fassung und Schemabefund als JSON-Material.
- Angepasst mit geändertem Soll: `tests/pipeline/baustein.test.ts` (unbekannte Fassung nennt das Format).

## [0.7.18] – 11.11.2026

Grundlage: Entscheidung des Herausgebers vom 11.11.2026 nach dem Abgleich von Seitentiteln und Kopfleisten in KI-LEAD, KRITIS-LEAD und Thessa: Titel nach einem Muster, Kopfleiste gleich gegliedert, Navigation in einer Bauart, Zusatz zum Produktnamen fest und ohne Status.

### Geändert

- **Seitentitel je Ansicht** (`src/ui/app/adresse.ts`, `src/App.tsx`): „Erfassung – KI-LEAD“, „KI-Erfassung – KI-LEAD“, „Auswertung – KI-LEAD“, „Profile – KI-LEAD“, „Einstellungen – KI-LEAD“; bisher stand immer „KI-LEAD“. Die Ansicht steht vorn, damit Tabs und Lesezeichen sie auch gekürzt zeigen; Screenreader nennen beim Wechsel den neuen Titel. Vor dem Start der App bleibt „KI-LEAD“ (`index.html`). Reparaturseite: „Reparatur – KI-LEAD“ (bisher „KI-LEAD reparieren“).
- **Zusatz zum Produktnamen:** „Lagemeldungen mit KI-Unterstützung“ statt „Demonstrator“; den Status nennt das Hinweisband. Unter 860 px entfällt der Zusatz wie bisher.
- **Hauptnavigation** (`src/styles/basis.css`): Einträge mindestens 44 px hoch und beim Überfahren in der Aktionsfarbe auf zarter Fläche, wie in Thessa.
- **Grunddesign 1.8** (`design/`): neue MUSS-Regeln LD-N07 (Seitentitel) und LD-N08 (Einträge der Hauptnavigation, links neben dem Produktnamen); LD-R02 mit festem Zusatz ohne Versionsnummer und ohne Status. 50 statt 48 Regeln; Tokens unverändert.
- Spezifikation 0.7.18 (Abschnitt 5.1, „Seitentitel und Kopfleiste“; offener Punkt 1 mit Stand), `docs/TESTS.md`. Versionsangaben 0.7.18 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 718); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/ui/app.test.ts`: Seitentitel folgt jedem Wechsel der Ansicht (LD-N07); Zusatz zum Produktnamen (LD-R02).
- `tests/format/lead-design.test.ts`: LD-N07 (Titel aus den Namen der Hauptnavigation, Reparaturseite, `index.html`), LD-N08 (44 px, Überfahren).
- Angepasst mit geändertem Soll: `tests/browser/pwa-update.spec.ts` (Titel der Reparaturseite).

## [0.7.17] – 11.11.2026

Grundlage: Entscheidung des Herausgebers vom 11.11.2026: In der Schrittleiste („Seitenkategorien“) verbinden die Schrittnamen einheitlich mit „und“; die Feldnamen der LEAD-Meldevorlage bleiben unverändert. Anlass: In „Ereignisse/Sachverhalte“ brach die Schrittleiste auf schmalen Bildschirmen hinter dem Schrägstrich um, der dann am Zeilenende stand.

### Geändert

- **Schrittnamen der Profile** (`meldung.ui.json`, nur `schritte[].titel`): „Ereignisse und Sachverhalte“ (Justiz: „Beeinträchtigungen und Sachverhalte“), „Quellen und Referenzen“, „Prüfen und Exportieren“ – Beispielprofil 1.42.2, Landesprofil Thüringen 1.8.2 (abgeleitet mit `npm run profil:land`), Lagebild Justiz 0.3.1, Vorlage 0.8.1 und `formate/lead-meldung-v2/beispiel/meldung.ui.json`. Feldnamen („Ereignisse/Sachverhalte“, „Quellen & Referenzen“, „Lage & Ereignis“ usw.), Schemata, Arbeitsanweisungen, Kodierleitfaden und SOP-Texte unverändert; Gültigkeitsstand in Teil A (Sammelmappe 3.23.5) nennt die Darstellungsdatei mit Profilversion 1.42.2.
- **Grunddesign 1.7** (`design/`): LD-T05 gilt auch für die Schrittnamen der Schrittleiste, wenn der gleichnamige Feldname „&“ oder „/“ trägt; „&“ bleibt nur in Feldnamen der Meldevorlage. Kennungen, Zahl der Regeln und Tokens unverändert.
- Kommentare in `src/ui/` und `src/styles/formular.css`, README und Spezifikation (Abschnitte zu Management Summary und Zeitstrahl) nennen die Schritte mit den neuen Namen. Versionsangaben 0.7.17 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 717); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/format/lead-design.test.ts`: LD-T05 für die Schrittnamen aller mitgelieferten Profile (kein „&“, kein „/“), Feldnamen unverändert.
- Angepasst ohne Änderung des Solls (neue Schrittnamen): `tests/ui/erfassung.test.ts`, `tests/ui/meldung-schritte.test.ts`, `tests/ui/sprungziele.test.ts`, `tests/ui/zeitstrahl.test.ts`, `tests/browser/hauptablauf.spec.ts`, `tests/browser/sprungziele.spec.ts`, `tests/browser/baukasten.spec.ts`, `tests/browser/ux-2026-w44.spec.ts`, `tests/browser/eingabehilfen.spec.ts`; `tests/profil/lead-justiz.test.ts` (Profilversion 0.3.1).

## [0.7.16] – 10.11.2026

Grundlage: Entscheidung des Herausgebers vom 10.11.2026 nach dem Vorschlag zum Hinweisband der App-Familie: einheitlicher, prägnanter Hinweis in KI-LEAD, KRITIS-LEAD und Thessa, am Kopf der Seite stehend und beim Scrollen schmaler, in einer Akzentfarbe des Farbschemas; vor und nach dem Mittelpunkt gleicher Abstand; der Satz darf nach Bedarf natürlich umbrechen, aber nicht an einer festen Stelle wie direkt hinter dem Mittelpunkt (Klarstellung vom selben Tag).

### Geändert

- **Hinweisband** (`src/App.tsx`, `src/ui/hinweisband.ts`, `src/styles/basis.css`): Wortlaut „**Forschungsdemonstrator** · Nur fiktive oder offen zugängliche Inhalte verwenden – keine personenbezogenen und keine eingestuften Daten.“ (bisher „Forschungsdemonstrator. Nur …“), Mittelpunkt mit geschützten Leerzeichen, für Screenreader ein Punkt. Fläche in der tiefen Aktionsfarbe (`--amt-tief`), Text in `--auf-amt-hover` – das Paar ist für jedes Schema und Profil auf Kontrast geprüft; keine Signalfarbe (LD-F04). Bisher grauer Text auf Papier.
- **Kopfbereich** (`.kopfbereich`): Kopfleiste, Identitätsband und Hinweisband bleiben gemeinsam oben stehen (bisher nur die Kopfleiste). Ab 96 px Scrollhöhe, mindestens aber eine volle Bandhöhe über 8 px, wird das Band schmaler (weniger Innenabstand, kleinere Schrift), unter 8 px wieder wie zuvor; der ganze Wortlaut bleibt immer sichtbar und bricht bei Bedarf um (`src/ui/kopfKompakt.ts`); während des Wechsels ist Scroll-Anchoring aus, damit die Position nicht springt. Übergang 0,18 s, bei reduzierter Bewegung ohne; erzwungene Farben mit Trennlinie; beim Drucken ausgeblendet.
- **Stehende Leisten nach der gemessenen Höhe** (`--kopf-hoehe`, jetzt für die ganze App aus `src/ui/kopfHoehe.ts`): Schrittleiste (bisher fest 5 rem) und Lagenradar (bisher fest 6 rem) stehen unter dem Kopfbereich, ebenso Reiter der Auswertung und Sprungleiste der Profile; Sprungziele richten sich nach dem Kopfbereich (`src/ui/sprung.ts`).
- **Grunddesign 1.6** (`design/`): LD-R04 von SOLL zu MUSS mit einheitlichem Wortlaut, Farbrollen, Verhalten beim Scrollen und dem Grundsatz, dass Hinweise einer einzelnen App in Fußzeile, Startseite oder „Über“ stehen; LD-R01 mit dem mitlaufenden Kopfbereich; `rahmen.json` (Komponente `hinweisband`), Wireframes als Text und SVG. Kennungen, Zahl der Regeln und Tokens unverändert.
- Spezifikation 0.7.16 (Abschnitt 5.1, „Kopfbereich und Hinweisband“), `docs/TESTS.md`. Versionsangaben 0.7.16 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 716); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/format/lead-design.test.ts`: LD-R04 (Wortlaut unabhängig vom Code, MUSS, Farbrollen, keine Signalfarbe, Kopfbereich mitlaufend, kompakt ohne Abschneiden).
- Neu: `tests/ui/kopfkompakt.test.ts` (Hysterese, Klasse am Kopfbereich), `tests/browser/hinweisband.spec.ts` (390 und 1280 px sowie 300 bis 1400 px in Schritten: natürlicher Umbruch, nie am Mittelpunkt; Farbe, nach dem Scrollen schmaler bei vollständig sichtbarem Wortlaut, Reiter unter dem Kopfbereich, kein Flackern, Schrittleiste).
- Angepasst ohne Änderung des Solls: `tests/ui/sprungziele.test.ts`, `tests/browser/ux-2026-w45.spec.ts` (Kopfbereich als Bezug), `tests/browser/sprungziele.spec.ts` (Abstand ab dem Kopfbereich; Stelle der KI-Erfassung, nachdem das Band schmaler geworden ist).

## [0.7.15] – 06.11.2026

### Nachtrag vom 10.11.2026 (ohne neue Versionsnummer)

Grundlage: Auswertung der CI-Laufzeiten vom 10.11.2026 (üblich 6–8 Minuten, Ausreißer bis 29 Minuten durch die Installation der Systembibliotheken für die Browser über apt) und Dependabot-Warnung #10 (mittlere Stufe, nur Entwicklungsabhängigkeiten). Keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

- **Browsertests im Containerbild von Playwright:** `pages.yml` teilt die Prüfung in die Jobs „pruefen“ (Audit, REUSE, Linting, Vitest, Build) und „browser“. „browser“ läuft im offiziellen Bild `mcr.microsoft.com/playwright:v<Version>-noble` mit Chromium, WebKit und ihren Systembibliotheken; die Version kommt aus dem installierten `@playwright/test`. Entfallen: Browser-Cache, `playwright install-deps chromium` und die zeitbegrenzte, nicht blockierende Installation von WebKit; die WebKit-Tests laufen damit, wann immer die Kerntests anstehen. `dist/` geht als Artefakt von „pruefen“ an „browser“; veröffentlicht wird erst nach beiden Jobs.
- **minimatch 11.0.6, glob 14.0.4** (Dependabot-Warnung #10; GHSA-g3hv-75wg-m249, GHSA-3g3m-2fjr-6pw4): `overrides` in `package.json` hebt minimatch über ESLint und typescript-eslint auf 11.x, bis beide es selbst verlangen; glob 14 kommt mit rimraf 6.1.4 (über `@capacitor/cli`). `npm audit` meldet danach nichts mehr.
- [docs/TESTS.md](docs/TESTS.md) (Abschnitt „Gestaffelte Prüfung in GitHub Actions“), [docs/SICHERHEIT.md](docs/SICHERHEIT.md) 1.9 (Abschnitt 3.7), Kommentar in `playwright.config.ts`, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- `tests/ci/actions.test.ts`: Wächter auf 18 Einbindungen; Containerbild in der installierten Version, keine Installation über apt, Veröffentlichung nach „browser“; Mindestversionen von minimatch und glob.

Grundlage: Sammelbefunddatei `ki-lead-befund_offen_2026-W45.json` (Sammellauf offener Befunde KW 45, Commit `fd452dc`), Entscheidungen des Herausgebers vom 06.11.2026: OB-2026-W45-01 bis -07 angenommen bzw. angepasst; UP-2026-W45-04 freigegeben (eigener Pull Request), UP-2026-W45-05 und -06 bis 20.11.2026 zurückgestellt.

### Geändert

- **Frühere Läufe, zugängliche Namen:** Die Knöpfe je Lauf heißen für Hilfstechnik „Übernehmen: Lauf n vom …“ und „Löschen: Lauf n vom …“ statt „Lauf n vom … übernehmen/löschen“; der sichtbare Text steht damit wie bei „Protokoll: “ und „Kopieren: “ am Anfang (OB-2026-W45-05, `docs/BARRIEREFREIHEIT.md` 1.5).
- **Dokumentation:** `docs/KI-VERORDNUNG.md` 1.7 ordnet den Endpunkt der Stelle ein (OB-2026-W45-01); `docs/DATENSCHUTZ.md` 1.15 mit vollständigem Speicherverzeichnis und der Ausnahme Management Summary bei „löscht nichts selbsttätig“ (OB-2026-W45-02, -03); `docs/VORLAGEN.md` 1.4 (OB-2026-W45-02, -04); `docs/BARRIEREFREIHEIT.md` 1.5 (OB-2026-W45-05, -06).
- **Beispielprofil 1.42.1, Landesprofil Thüringen 1.8.1:** Kodierleitfaden 1.12.1 mit Kurzbeispiel zur Nullregel (b) von D2 (OB-2026-W45-07); Einzelheiten in den Profilverläufen.
- **Befundregister:** Entscheidungen zu OB-2026-W45-01 bis -07 und UP-2026-W45-05/-06 (`evaluation/befunde/befundregister.json`).
- Spezifikation 0.7.15, README. Versionsangaben 0.7.15 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 715); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/ui/ki-erfassung-laeufe.test.ts`: Knöpfe der früheren Läufe beginnen ihren zugänglichen Namen mit der Beschriftung (OB-2026-W45-05).
- `tests/pipeline/kontext.test.ts`: Kodierleitfaden 1.12.1.

## [0.7.14] – 05.11.2026

### Nachtrag vom 09.11.2026 (ohne neue Versionsnummer)

Grundlage: Fragen des Herausgebers vom 09.11.2026 nach Aufwand, Dauer und Kosten einer Überführung in einen Wirkbetrieb; Designentscheidung vom selben Tag: dezentraler Betrieb ohne zentralen Anwendungsserver, KI im eigenen Rechenzentrum und lokal, Cloud-Anbieter nur im Forschungsdemonstrator; Fassung 0.2 nach einer externen Rückmeldung (Befunde B01–B18), freigegeben am 09.11.2026. Keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

- **Überführung in einen Wirkbetrieb, Fassung 0.2** ([docs/UEBERFUEHRUNG.md](docs/UEBERFUEHRUNG.md)): Ausgangslage mit Nachweisstand, Betriebsmodell mit Austausch und Vertrauenswürdigkeit von Meldungen, notwendige Leistungen nach Auftrag und Stelle, Stufen mit Arbeitspaketen und Personentagen, Kostenarten, Dauer mit Abhängigkeiten, Eigenleistungen, Alternativen, Beauftragung und Entscheidungen, Rechte, Methodik und Grenzen; Spannen als Orientierungsrechnung.
- **Muster einer Leistungsbeschreibung (Lastenheft), Fassung 0.2** ([docs/LEISTUNGSBESCHREIBUNG.md](docs/LEISTUNGSBESCHREIBUNG.md)): verbindliche Grundsätze und Referenzstand, Leistungen L1–L5 und Optionen, funktionale und nichtfunktionale Anforderungen mit Kern und Optionen, Qualitätsnachweis der KI, Mitwirkung der Stelle, Abnahme und Entscheidungen, Rechte und Übergabe, Mengengerüst.
- **Lizenz:** [LICENSE-CONTENT](LICENSE-CONTENT), neu Nr. 2 f: das Muster zusätzlich unter CC0 1.0; `REUSE.toml` entsprechend.
- **Verweise:** README (Dokumentation, Fahrplan), [docs/VORLAGEN.md](docs/VORLAGEN.md) (V6, Option D).
- **Tests:** `tests/lizenzen/reuse.test.ts` und `tests/lizenzen/inhalte.test.ts` (Nr. 2 f).

Grundlage: Prüfung der Menübeschriftungen in KI-LEAD, KRITIS-LEAD und Thessa vom 04.11.2026 und Entscheidung des Herausgebers vom 05.11.2026: „&“ nur in Feld- und Schrittnamen der LEAD-Meldevorlage und der Darstellungsdatei eines Profils, sonst „und“; als Regel des Grunddesigns.

### Geändert

- **Bereiche der Einstellungen:** „KI-Anbieter und API“, „Modelle und Aufwand“ und „Recherche und Grenzen“ statt mit „&“; Verweistexte in KI-Erfassung, Modellwahl, Recherchegrenzen, Fallreihe und Testläufen entsprechend. Adressen (`#/einstellungen/<bereich>`) und Funktion unverändert. Die Schritte der Meldung („Quellen & Referenzen“, „Prüfen & Exportieren“) folgen weiter der Darstellungsdatei des Profils.
- **Grunddesign 1.4** (`design/`): neue SOLL-Regel LD-T05 in „Schrift und Sprache“, Bereichsliste der Referenzumsetzung in `rahmen.json`; Thessa und KRITIS-LEAD erfüllen die Regel bereits.
- Spezifikation 0.7.14 (Abschnitt 5.4), `docs/TESTS.md`, README. Versionsangaben 0.7.14 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 714); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Ältere Einträge dieses Verlaufs behalten die bisherigen Namen.

### Tests

- `tests/format/lead-design.test.ts`: LD-T05, Bereiche ohne „&“.
- Angepasst ohne Änderung des Solls (neue Namen): Unit-, UI- und Browsertests zu Einstellungen, Modellwahl, Recherchetiefe, Sprungzielen, Betrieb und Testläufen.

## [0.7.13] – 05.11.2026

Grundlage: Entscheidung des Herausgebers vom 05.11.2026 nach dem Anbietervergleich vom 04.11.2026 (AV-2026-W45-01 bis -03) und seiner Folgereihe vom 05.11.2026 (drei interne Erfassungsläufe mit demselben Material, sechs Sachverhalte, ohne Recherche: Läufe 20261105-141838-pyor, -143746-5iuf, -150440-l8af; dazu für die Schätzung eine Fortschreibung desselben Materials mit Vormeldung, Lauf 20261105-173747-v8w6). Material, Laufprotokolle und Inhalte der Läufe bleiben intern; hier stehen nur Kenndaten. Entscheidungen des Herausgebers vom 05.11.2026 zu den offenen Punkten des Pull Requests: vorläufige Spanne für S1 Sonnet „hoch“, Untergrenze vorläufiger Spannen aus der nächstniedrigeren gemessenen Stufe, Orientierungssuche weiter mit dem S1-Modell, kein Hinweis für Profile mit Haiku in S1. Qualitative Einschätzung nach einem Lauf je Modell und Aufwand, keine Bewertungsreihe; die Bestätigung am Kontrollsatz steht aus.

### Geändert

- **Standard-Profil Anthropic und Vorgabe der App: S1 mit claude-sonnet-5-5 „mittel“** statt claude-haiku-5-5 „hoch“ (`STANDARD_PROFILE.anthropic`, `APP_MODELLE`, `STANDARD.aufwand` in `src/pipeline/einstellungen.ts`). Anlass: Haiku „hoch“ führte in einem Lauf in der SOP-Liste Bausteine und eine Ereignisart, die die eigene Begründung ausschloss; S2 übernimmt die bestätigte Gliederung verbindlich. Sonnet „mittel“ hielt Liste und Begründung deckungsgleich, wandte die Zuordnung hitzebedingter Gesundheitsfolgen zu B05 richtig an und kennzeichnete den Zeitbezug eindeutig; gpt-6-luna „hoch“ (Mix-Profil) war in der SOP-Begründung gleichwertig, wählte aber in drei Läufen unterschiedlich. Kosten von S1 rund 0,26 statt 0,01 USD je Lauf (Schreiben des SOP-Blocks in den Cache), rund 10 % eines Erfassungslaufs mit Opus.
- **Folge für die Orientierungssuche:** Sie nutzt das Modell von S1; mit Sonnet 5.5 lässt sich die Websuche nicht erzwingen (KP-2026-W44-05). Die App zählt die Suchen nach und wiederholt einmal; mit Haiku 5.5 als eigener Wahl bleibt die Suche erzwungen.
- **Beispielprofil 1.41.0, Landesprofil Thüringen 1.7.0, Lagebild Justiz 0.3.0, Vorlage 0.8.0:** `modelle.vorverarbeitung` `claude-sonnet-5-5`; sonst unverändert. Profile außerhalb des Repositorys, die Haiku für S1 vorgeben, laufen ohne eigene Wahl seither mit Haiku „mittel“; die Fassung 2 → 3 der Einstellungen hatte diese Stufe für Haiku wegen der Regeln zu t0 und Prüffrage angehoben.
- **Fassung 8 der Einstellungen:** Wer genau dem bisherigen Standard-Profil Anthropic folgt, folgt danach dem heutigen (`STANDARD_PROFIL_ANTHROPIC_FASSUNG_7`). Ohne eigenes S1-Modell wird der bisherige Vorgabeaufwand „hoch“ für S1 zur neuen Vorgabe „mittel“. Eine abweichende Wahl bleibt. `STANDARD_PROFILE_FASSUNG_3.anthropic` führt S1 jetzt ausdrücklich mit Haiku „hoch“.
- **Bezug der Vergleichsauswertung:** `istAnthropicStandard` vergleicht mit dem heutigen Standard-Profil, ersatzweise mit dem bis 0.7.12 gültigen; bisherige Vergleichsreihen (S1 Haiku „hoch“) behalten so ihren Bezug (`src/forschung/vergleichsauswertung.ts`).
- **Schätzung von Dauer und Kosten** (`src/pipeline/schaetzung.ts`): S1 Sonnet „mittel“ mit Kostenobergrenze 0,35 statt 0,15 USD (gemessen 24 s, 0,26 USD, 60 346 Token neu in den Cache; Lauf -l8af). Erfassung Opus „hoch“ als vorläufige Einzelmessung 200–960 s, 1,40–3,55 USD (gemessen 767 s, 2,81 USD; Lauf -5iuf); die Untergrenze stammt aus der Erfassung mit Opus „mittel“, weil eine Verdichtung mit Opus „hoch“ nicht gemessen ist (Regel im Dateikopf ergänzt). Bisher aus Opus „mittel“ hochgerechnet (1,40–6,70 USD, ohne Dauer); die Fortschreibung -v8w6 lag mit 816 s und 3,36 USD in der Spanne (zwei Messläufe, weiter vorläufig). S1 Sonnet „hoch“ als vorläufige Einzelmessung 10–90 s, 0,02–0,55 USD (gemessen bei der Fortschreibung 60 s, 0,43 USD), bisher aus Sonnet „mittel“ hochgerechnet (0,02–0,70 USD, ohne Dauer). In den Spannen und nur als Kenndaten nachgetragen: Erfassung Opus „mittel“ 665–666 s, 2,53–2,58 USD (Läufe -pyor, -l8af); S1 gpt-6-luna „hoch“ 99–112 s, 0,008–0,010 USD (Läufe -pyor, -5iuf).
- Spezifikation 0.7.13 (Abschnitte 5.1 und 5.4), KI-Verordnung und Systemkarte 1.6 (Abschnitt 9.1). Versionsangaben 0.7.13 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 713); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/pipeline/einstellungen.test.ts`: Fassung 8 (Standard-Profil bis 0.7.12 → heutiges, Vorgabeaufwand „hoch“ ohne eigenes S1-Modell → „mittel“, abweichende Wahl bleibt); Ketten aus Fassung 1 bis 3 mit dem neuen Ergebnis.
- `tests/pipeline/schaetzung.test.ts`: Kenndaten der Folgereihe in den Spannen, neue Spannen von Hand nach der Regel; Hochrechnung an Sonnet „hoch“ statt Opus „hoch“.
- `tests/forschung/vergleichsauswertung.test.ts`: heutiges Standard-Profil als Bezug vor dem bis 0.7.12 gültigen.
- `tests/pipeline/recherche-pflicht.test.ts`: Fälle mit erzwungener Suche wählen Haiku ausdrücklich; Vorgabe sucht mit Sonnet ohne Zwang.
- Angepasst an die neue Vorgabe: `tests/pipeline/vorgaben.test.ts`, `stufen.test.ts`, `tests/ui/modellwahl.test.ts`, `testlaeufe.test.ts`, `s1-grenze.test.ts`, `orientierung.test.ts`.

## [0.7.12] – 05.11.2026

Grundlage: Befunddatei `ki-lead-befund_kritis_2026-W45-b.json` (Umstellung von KRITIS-LEAD auf LEAD-Meldung-v2, Meilensteine M1 bis M3, Commit `8faa547`), KL-2026-W45-02 bis -06, freigegeben vom Herausgeber am 05.11.2026 mit den Fassungen vom selben Tag. Umgesetzt: -02, -05, -06; zurückgestellt: -03 und -04 (siehe unten). Keine Änderung an KI-Pipeline, Oberfläche und Lagebild außer dem Vermerk „(betriebsintern)“.

### Hinzugefügt

- **Module von KRITIS-LEAD eingebettet (KL-2026-W45-02):** `lead-kritis-meldung` (Meldungsmodul) und `lead-kritis-betrieb` (Fachmodul je Sachverhalt) 0.3 unverändert aus KRITIS-LEAD `206d574` unter `formate/fremd/kritis-lead/0.3/`, mit `herkunft.json` (Commit, Quellpfad, Prüfsumme). Die Module sind in sich geschlossen und brauchen keine Bündelung; ein Profil bindet sie über seine Zusammenstellung ein (Paket 6). Der Pin-Wächter von KRITIS-LEAD liest dieselbe Herkunftsangabe.

### Geändert

- **Zugang „betriebsintern“ (KL-2026-W45-06):** Kernschema von LEAD-Meldung-v2: zusätzlicher Wert für `quellen[].zugang` für nicht öffentliche Unterlagen eines Betreibers, die die meldende Stelle selbst führt (Betriebstagebuch, Leitwarte); bestehende Meldungen bleiben gültig. Zusammengestellte Schemata `beispiel/` und `beispiel-land/` neu erzeugt; Quellenzeile und Baustein zeigen „(betriebsintern)“, die Überführung aus v1 erkennt den Vermerk. Thessa pinnt das Kernschema neu (pereirawolf/thessa, eigener Pull Request); `formate/fremd/thessa-kennzahlen/herkunft.json` und die gebündelten Schemata sind nachgezogen.
- **Kennungen der Betreiber (KL-2026-W45-05):** Kodierleitfaden 1.11.0, Abschnitt 8.1: Präfix `KRITIS-` mit Kürzel und sechsstelligem Zufallsteil, nie als eigene geführt; im Bezug nach LEAD-Meldevorlage 1.2 lässt das Schema nur vierstellige Zufallsteile zu, daher bis zur Umstellung auf v2 nur im Quellenverzeichnis. Beispielprofil 1.40.0, Landesprofil 1.6.0 (Arbeitsanweisung Erfassung 1.11.2, Sammelmappe 3.23.2).
- `docs/LEAD-MELDUNG-V2.md` (Nachtrag 7: Abschnitte 3, 4 und 13 Nr. 8), `docs/AUSTAUSCH.md` Abschnitt 9, Spezifikation 0.7.12. Versionsangaben 0.7.12 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 712); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Befundregister fortgeschrieben.

### Zurückgestellt

- **KL-2026-W45-03 (Bezug in SON 10:00):** Die Kennungen der Betreiber haben einen sechsstelligen Zufallsteil; das Schema `LEAD-Meldung-Land-v1` lässt im Bezug nur vierstellige zu. Umsetzung mit der Umstellung des Landesprofils auf v2 (Paket 6).
- **KL-2026-W45-04 (Frist der Trinkwasserversorgung in SON 10:00):** Hinweis ohne Änderung; aufgreifen, wenn das Beispiel auf v2 umgestellt wird (Fristen als Liste mit Bedingung und Grundlage).

### Tests

- `tests/format/kritis-module.test.ts` (neu): Kopien unverändert (Prüfsumme, Commit, Quellpfad, Fassung 0.3), Module in sich geschlossen, Zusammenstellung mit dem Kern für den eigenen Prüfer verwendbar, Betreibermeldung gültig und Modulregeln wirksam (eigener Prüfer gleich Ajv).
- `tests/kern/v2-darstellung.test.ts`: Zugang „betriebsintern“ im Kern und in den zusammengestellten Schemata, unbekannter Wert ungültig; Quellenzeile mit Vermerk und Rücklesen durch das Werkzeug.
- Angepasst: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.11.0).

## [0.7.11] – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_ux_2026-W45.json` (Oberfläche der Ansichten „Profile“ und „Auswertung“, eigene Durchsicht am Build 0.7.7 bei 1366 px und 390 px mit dem Beispiel „Ilka“, Commit `1395a76`), UX-2026-W45-01 bis -32, alle freigegeben vom Herausgeber am 04.11.2026 mit den Entscheidungen zu -03, -04, -05, -09, -16, -17, -19 und -26. Keine Änderung an KI-Pipeline, Profilen, Schemata und Inhalten der Ausgaben; PDF und Kopiervorlage zeichnen das Lagenradar mit offener Achse anders (-17), das Lagebild-PDF vermerkt eine ausgeblendete eigene Meldung (-09), der Redaktionsbericht nennt den Bearbeitungsstand (-19).

### Geändert – Auswertung

- **Ablage einzeilig (UX-2026-W45-01):** Sind Meldungen geladen, wird die Ablage zu einer Zeile („+ Meldungen hinzufügen“, Beispiel); Ziehen und Ablegen gilt für die ganze Ansicht.
- **Ausgaben gebündelt (UX-2026-W45-02):** PDF und CSV im Menü „Ausgeben“ (`src/ui/Menue.tsx`, aus der Profilansicht), „An KI-Verdichtung übergeben“ bleibt Hauptknopf, „Alle entfernen“ am Ende der Dateiliste.
- **Reiter (UX-2026-W45-03):** Reihenfolge Übersicht, Sachverhalte, Lagenradar, Meldungen | Redaktionscheck | Kopiervorlage, Rohtabelle mit feinen Trennern; die Leiste bleibt unter dem Kopf stehen, ist einzeilig und schmal waagerecht scrollbar (`useKopfHoehe` in `src/ui/kopfHoehe.ts`).
- **Kurzer Absender (UX-2026-W45-04):** Überschriften nennen Land/Bund und den vollen Namen der Stelle klein (`absenderTeile`, Komponenten `Absender` und `SvTitel`); Ausgaben unverändert.
- **Adresse (UX-2026-W45-05):** `#/auswertung/<reiter>`; `#/lagebild/…` wird gelesen und ohne neuen Verlaufseintrag ersetzt.
- **Übersicht (UX-2026-W45-06 bis -08):** Kennzahlen in den Gruppen „Lage“ und „Redaktion“, jede als Knopf („Meldungen“ und „Sachverhalte“ öffnen ihre Reiter), mit 0 zurückgenommen. Meldestatus mit offenen Stellen zuerst und „Alle offenen erinnern“ (ein Entwurf, echte Adressen in Bcc; der im Durchgang W44 verworfene Sammelknopf scheiterte an verschiedenen Empfängern, Bcc löst das), gemeldete Stellen mit jüngstem Zeitpunkt und Alter. Verteilungen von Beurteilung und Tendenz mit allen Stufen in fester Reihenfolge; „Meldende Stellen“ entfällt.
- **Eigene Meldung (UX-2026-W45-09):** Schalter „Eigene Meldung – einbeziehen“ neben dem Herkunftsfilter, standardmäßig an, mit dessen Reichweite; Kennzahlen nennen „davon … aus eigener Meldung“, das PDF vermerkt die Auswahl. Anlass: Im Beispiel Ilka verdichtet der Bundessachverhalt die sieben Ländersachverhalte und zählte doppelt.
- **Meldungen (UX-2026-W45-10 bis -12):** heller Kartenkopf mit Akzentlinie, Dateiname unter „Entstehung“; Schemamarke nur bei Abweichung; Sortierung nach Land/Stelle, Meldezeitpunkt oder höchster Beurteilung, eigene Meldung zuerst und abgesetzt.
- **Sachverhalte (UX-2026-W45-13 bis -15):** gegliederte Zeile (Stelle, Art, Eintritt, Kennung einzeln, Ort eigene Zeile auf zwei Zeilen gekürzt); Filter als Chips mit Anzahl für Beurteilung, Tendenz, Art und Land/Bund, dazu Textsuche über Bezeichnung, Ort und Kennung (`svFiltern`); Hinweise „Bezug auf n geladene“ und „genannt in …“, Schalter „Nach Bezug ordnen“.
- **Lagenradar (UX-2026-W45-16, -18):** Vergleichsmatrix (Sachverhalte × Achsen, Stufe und Farbstufe, offen als „U“, ohne Mittelwert) als Standard mit Umschalter „Matrix | Karten“, Zeile öffnet die Karte (`src/ui/lagebild/Radarvergleich.tsx`); bis zu drei Sachverhalte in einem Radar überlagert (durchgezogen, gestrichelt, gepunktet; `RadarGrafik` mit `reihen`).
- **Redaktionscheck (UX-2026-W45-19 bis -22):** „Erledigt“ und „Bewusst belassen …“ (Begründung freiwillig) je Befund „zeitkritisch“ oder „zu klären“; Stand je Befundschlüssel (`befundSchluessel` in `src/lagebild/redaktion.ts`: Inhaltskennung der Meldungen und Gegenstand, nicht Uhrzeit), gespeichert in `LagebildStand.bearbeitung`, im Redaktionsbericht als `uebersicht.offen` und `befunde[].bearbeitung`; Reiter und Kennzahl zählen offene Befunde. Abschnitte aufklappbar mit Befundzahl, ohne Befund eingeklappt; Befundtext zweizeilig mit „mehr“; Filter nach Einstufung und „Bearbeitete ausblenden“; Textbausteine zugeklappt; „Zum Sachverhalt“ und „In der Erfassung öffnen“.
- **Kopiervorlage (UX-2026-W45-23, -24):** Blöcke eingeklappt mit Vorschau, Häkchen und „Auswahl kopieren (n)“; Kopf mit Bezeichnung, Absender, Marken, Frist und Abschlussvermerk.
- **Rohtabelle (UX-2026-W45-25, -26):** Kernspalten vorn, Kopf und erste Spalte stehend, Zellen auf drei Zeilen gekürzt und je Zeile aufklappbar (`src/ui/lagebild/Rohtabelle.tsx`); Spaltengruppen als Chips (`SPALTENGRUPPEN`, `Spalte.gruppe` in `src/lagebild/ausgabe.ts`), Standard „kompakt“, Auswahl in `LagebildStand.rohtabelle`; CSV und PDF unverändert vollständig.

### Behoben

- **Offene Radarachse (UX-2026-W45-17):** Eine offene Achse ging mit 0 in die Fläche ein und sah aus wie Stufe 0. Oberfläche, Kopiervorlage und PDF zeichnen jetzt eine Fläche nur bei vollständigem Radar, sonst Kanten zwischen benachbarten gesetzten Achsen und einen hohlen Ring am Rand (`src/kern/radarGeometrie.ts`).

### Geändert – Profile

- **Karten (UX-2026-W45-27 bis -32):** alle Karten gleich aufgebaut und zugeklappt, das verwendete Profil hervorgehoben; Eckdaten (Ebene, Referenzraum, Schema, Lagenradar, SOPs) auch zugeklappt; schlichter Knopf „Verwenden“, die Ansicht bleibt nach dem Wechsel stehen und bietet „Zur Erfassung“ an (`aktivieren` in `src/App.tsx` springt nicht mehr); Befundchip nur bei Fehlern oder Warnungen, Klammerzusatz des Namens als Kennzeichen, Farbband eines Profilfarbschemas; „Technische Angaben“ zugeklappt, Herausgeber-Adresse als Verweis; mitgelieferte Profile mit Knopf „Exportieren“ statt Menü mit einem Eintrag.
- Grunddesign der App-Familie Fassung 1.3 (`design/`): Reiterfolge der Referenzumsetzung und Adresse der Auswertung als Beispiele zu LD-A06, LD-A07 und LD-N04; Regeln und Tokens unverändert.
- Spezifikation 0.7.11 (4.6, 5.1, 5.2). Versionsangaben 0.7.11 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 711); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Befundregister fortgeschrieben.

### Tests

- `tests/browser/ux-2026-w45.spec.ts` (neu): Reiter bei 390 px nach dem Laden im ersten Bildschirm und einzeilig scrollbar, Reiter bleiben unter dem Kopf stehen, Kopiervorlage und Rohtabelle beim Beispiel Ilka unter 3.000 px.
- `tests/ui/ux-2026-w45.test.ts` (neu): Adresse, Meldestatus, Ablage, Ausgaben und Reiter, Kennzahlen und eigene Meldung, Meldungen, Filter und Bezug der Sachverhalte, Matrix, offene Achse und Überlagerung im Radar, Kopiervorlage, Rohtabelle und Spaltengruppen.
- `tests/ui/redaktionscheck.test.ts`: Bearbeitungsstand (Zahl, Speicher, Bericht, neu bei geänderter Meldung), Filter und Textbaustein, Sprung zum Sachverhalt und in die Erfassung; RV07 öffnet das Menü „Ausgeben“.
- `tests/ui/profile.test.ts`: Karten, Eckdaten, „Verwenden“, Befundchip, Namenszusatz und Farbband, technische Angaben, „Exportieren“; angepasst an die neuen Texte.
- Angepasst: `tests/ui/lagebild.test.ts` (Karten des Radars über den Umschalter), `tests/browser/hauptablauf.spec.ts`, `pwa.spec.ts` (Menü „Ausgeben“), `einstellungen.spec.ts` (Adresse), `ux-2026-w44.spec.ts` (Chips).

## [0.7.10] – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_anbietervergleich_2026-W45.json` (Anbietervergleich vom 04.11.2026: je ein interner Erfassungslauf der Standard-Profile von Anthropic, OpenAI und Mistral mit demselben Material, ohne Recherche; Commit `6302c14`), freigegeben vom Herausgeber am 04.11.2026: AV-2026-W45-04 bis -08 angenommen, -09 nicht freigegeben. Material, Laufprotokolle und Inhalte der Läufe bleiben intern. Setzt 0.7.9 (Pull Request #147) voraus.

### Geändert

- **t0 bei Stichtag in der Zukunft (AV-2026-W45-07):** Die App belegt t0 nicht mehr mit der aktuellen Zeit, sondern lässt es leer; der Hinweis nennt einen Vorschlag aus S1, und S2 bleibt gesperrt, bis t0 angegeben oder der Stichtag korrigiert ist (`src/pipeline/s1.ts`, Regel R5). Ein leeres t0 sperrt S2 im Bestätigungsschritt jetzt wie ein unvollständiges (`src/ui/kiErfassung/Bestaetigung.tsx`). Anlass: Im Vergleich lief ein Lauf mit t0 am Tag der Bearbeitung, gut acht Monate vor dem Stichtag und allen Ereignissen der Meldung.
- **Radarkennzahlen der Fallreihe (AV-2026-W45-08):** `uebersicht.csv` nennt je Lauf den Anteil offener Radarachsen über alle Sachverhalte (`radar_offen`) und die Treffer des Prüfmusters der Radarbegründung (`radar_pruefmuster`: D3 gesetzt ohne „D3 Funktion:“, „D3 strukturell:“ oder „D3 Vorsorge:“, D5 gesetzt ohne genannten Zielzustand); der Wortlaut je Treffer steht in `fallreihe.json` (`radar_hinweise`). Nur in der Fallreihe; in die App kommt das Prüfmuster wie die D2-Plausibilität erst nach Bewährung (Entscheidung vom 25.10.2026). `radarBegruendungPruefen` in `src/forschung/plausibilitaet.ts`, `radarKennzahlen` in `src/forschung/fallreihe.ts`, LEAD-Meldung-v1 und -v2.
- **Beispielprofil 1.39.0 und Landesprofil 1.5.0** mit Kodierleitfaden 1.10.0 (AV-2026-W45-04 bis -06), Arbeitsanweisung Erfassung 1.11.1 und Sammelmappe 3.23.1; Einzelheiten in den Profilverläufen.
- **Nicht übernommen:** AV-2026-W45-09 (Cache-Haltepunkte in S2 nur bei möglicher Wiederverwendung; rund 6 % der Kosten eines Opus-Laufs ohne Recherche), vom Herausgeber nicht freigegeben.
- Spezifikation 0.7.10 (Abschnitt 5.1, S1; Abschnitt 5.4, Fallreihe). Versionsangaben 0.7.10 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 710); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Befundregister fortgeschrieben.

### Tests

- `tests/pipeline/fortschreibung.test.ts`: Stichtag in der Zukunft lässt t0 leer, Hinweis mit Vorschlag aus S1 (bisheriges Soll „aktuelle Zeit“ ersetzt).
- `tests/ui/fortschreibung.test.ts`: Bestätigung mit leerem t0, S2 gesperrt, nach Eingabe von t0 frei.
- `tests/forschung/plausibilitaet.test.ts`: Prüfmuster D3 und D5 mit und ohne Kennzeichnung, offene Achsen und D5 = 0 ohne Treffer.
- `tests/forschung/fallreihe.test.ts`: Radarkennzahlen von Hand gezählt; Spalten der Übersicht; Lauf der Fallreihe mit `radar_offen` aus dem Entwurf.
- `tests/pipeline/kontext.test.ts`: Kennung „Kodierleitfaden LEAD 1.10.0“.

## [0.7.9] – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_schaetzung_2026-W45.json` (Anbietervergleich vom 04.11.2026, Commit `6302c14`), AV-2026-W45-01 bis -03, freigegeben vom Herausgeber am 04.11.2026 (Erweiterung und vorläufige Einzelmessungen; Kenndaten mit Lauf-IDs). Messgrundlage: je ein interner Erfassungslauf der drei Standard-Profile mit demselben Material (Text, rund 74 kB, sechs Sachverhalte, ohne Recherche; App 0.7.7, Profil 1.38.0). Material, Laufprotokolle und Inhalte bleiben nach der Entscheidung vom 04.11.2026 intern; hier stehen nur Kenndaten.

| Lauf | S1 | S2 | Dauer S2 | Kosten gesamt | Schätzung S2 bis 0.7.8 |
|---|---|---|---|---|---|
| 20261104-202022-mfpv | mistral-small-2603 „hoch“, 31 s | mistral-medium-3-5 „hoch“ (EU) | 279 s | 0,54 USD | 0,12–0,99 USD, grob |
| 20261104-202739-9snj | gpt-6-luna „hoch“, 91 s | gpt-6-astra „hoch“ | 620 s | 2,23 USD | 3,50–11,50 USD, grob |
| 20261104-204127-m8r4 | claude-haiku-5-5 „hoch“, 19 s | claude-opus-5-5 „mittel“ | 636 s | 2,67 USD | 3–6 Minuten, 1,40–2,30 USD (überschritten) |

### Geändert

- **Erfassung mit Opus „mittel“ (AV-2026-W45-01):** Obergrenze 810 s und 3,35 USD (Messwert plus 25 %, nach außen gerundet), Untergrenze unverändert; Anzeige „3–14 Minuten, 1,40–3,35 USD“.
- **Vorläufige Einzelmessungen (AV-2026-W45-02, -03):** Erfassung mit gpt-6-astra „hoch“ 4–13 Minuten, 1,50–2,80 USD und mit Mistral Medium 3.5 „hoch“ 1–6 Minuten, 0,20–0,65 USD (am EU-Endpunkt 0,22–0,72 USD); Untergrenze aus der Verdichtung derselben Kombination, Obergrenze Messwert plus 25 %. Ausnahme von der Regel „Messwerte erst ab drei Läufen“, weil die Hochrechnung bei gpt-6-astra schon mit der Untergrenze um mehr als die Hälfte über dem Messwert lag und keine Dauer nannte; die Anzeige kennzeichnet sie als „vorläufig, ein Messlauf“ (`gueteText`, auch in der Wahl je Lauf). Ab drei Läufen werden die Spannen nach der Regel neu bestimmt.
- **Hochrechnung zuerst aus demselben Modell:** Ist ein Modell nur mit anderer Stufe gemessen, geht diese Stufe dem Preisvergleich mit fremden Modellen vor (höherer Aufwand: doppelte Obergrenze, niedrigerer: halbe Untergrenze). Sonst hätte die neue Spanne von gpt-6-astra „hoch“ Opus „hoch“ unter Opus „mittel“ geschätzt.
- Laufschätzung nennt viele Sachverhalte als Grund für längere Läufe. S1 lag bei allen drei Läufen in den Spannen (unverändert).
- Spezifikation 0.7.9 (Abschnitt 5.1, Umsetzung M2 und Kostenanzeige). Versionsangaben 0.7.9 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 709); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Befundregister fortgeschrieben.

### Tests

- `tests/pipeline/schaetzung.test.ts`: Kenndaten der drei Läufe als unabhängiges Soll in den Spannen, Spannen von Hand nach der Regel, Kennzeichnung „vorläufig“, EU-Aufschlag, Hochrechnung aus demselben Modell, Laufschätzung mit neuen Werten.

## [0.7.8] – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_kritis_2026-W45.json` (Umstellung von KRITIS-LEAD auf LEAD-Meldung-v2, vorgezogener Befund, Commit `1395a76`), KL-2026-W45-01, freigegeben vom Herausgeber am 04.11.2026 mit Variante A. Voraussetzung für die Umstellung von KRITIS-LEAD: Ein KRITIS-Betreiber setzt keine LEAD-Bewertung (Entscheidungen vom 31.10. und 03.11.2026), das Kernschema verlangte aber je Sachverhalt den Block `bewertung` und ab „zur_freigabe“ Kernaussage und Referenzraum.

### Geändert

- **Bewertung bei Betreibermeldungen nicht Pflicht (KL-2026-W45-01):** Im Kernschema von LEAD-Meldung-v2 ist `sachverhalte[].bewertung` bei `absender.ebene` „Betreiber“ nicht Pflicht; fehlt der Block, ist keine Bewertung erhoben (Grundsatz 3). Für alle übrigen Ebenen verlangt eine Bedingung an der Wurzel die Bewertung unverändert, auch im Entwurf. Ist sie bei einem Betreiber vorhanden, gelten die üblichen Regeln einschließlich der Pflichten ab „zur_freigabe“. Die Bewertung setzt die verarbeitende Stelle in ihrem eigenen Sachverhalt (Zuordnung von oben, AUSTAUSCH.md Abschnitt 9). Bestehende Meldungen bleiben gültig. Zusammengestellte Schemata `formate/lead-meldung-v2/beispiel/` und `beispiel-land/` neu erzeugt; deren Ebenen schließen Betreiber weiter aus.
- **Kernschema-Pin der Thessa-Bausteine:** Thessa pinnt das geänderte Kernschema neu (pereirawolf/thessa, eigener Pull Request); `formate/fremd/thessa-kennzahlen/herkunft.json` und die gebündelten Schemata sind nachgezogen (nur Vermerk und Prüfsumme; die von den Bausteinen genutzten Definitionen `quelle`, `kennzahl` und `zeitangabe` sind unverändert).
- App: keine Codeänderung; Lagebild, Kopiervorlage, Rohtabelle und PDF lesen eine Meldung ohne `bewertung` bereits ohne Fehler (Test ergänzt). Eine eigene Anzeige „keine Bewertung (Betreibermeldung)“ folgt mit der Umstellung von Lagebild und Profilen (Pakete 5 und 6).
- `docs/LEAD-MELDUNG-V2.md` (Nachtrag 6: Abschnitte 3, 6 und 13 Nr. 8), Spezifikation 0.7.8. Versionsangaben 0.7.8 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 708); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Befundregister fortgeschrieben.

### Tests

- `tests/format/lead-meldung-v2.test.ts`: Betreibermeldung ohne `bewertung` in jedem Status gültig (Ajv und eigener Prüfer im Gleichlauf) und ohne Fehler der Referenzprüfung; jede andere Ebene ohne `bewertung` ungültig; mit `bewertung` gelten die üblichen Regeln; die Profilschemata verlangen die Bewertung unverändert.
- `tests/kern/v2-darstellung.test.ts`: Betreibermeldung ohne `bewertung` in Lagebild, Kopiervorlage, Rohtabelle und PDF.

## [0.7.7] – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_gesamtkonsistenz_2026-W45.json` (Schwerpunkt Kennungsvergabe und Zeitstrahl nach S2, Commit `94a5dac`), GK-2026-W45-01, freigegeben vom Herausgeber am 04.11.2026 (Variante A). Anlass war ein interner Erfassungslauf, in dem Zeitstrahlzeilen den Platzhalter behielten.

### Behoben

- **Platzhalter nur im Zeitstrahl (GK-2026-W45-01):** Setzt die KI `NEU-n` nur in Zeilen des Zeitstrahls und lässt das Feld der Kennung leer, ordnete die Nachbearbeitung die Zeilen keinem Sachverhalt zu; sie behielten „NEU-n“, und erst die Schemaprüfung warnte (`ZEITSTRAHL_KENNUNG_UNBEKANNT`). Jetzt gilt `NEU-n` für den n-ten Sachverhalt, der ohne Kennung kam, wie es die Arbeitsanweisung für die Reihenfolge der Platzhalter vorsieht; der Hinweis `KENNUNG_PLATZHALTER_ZUGEORDNET` nennt jede Zeile zur Prüfung. Ein Platzhalter ohne passenden Sachverhalt bleibt stehen und wird mit `KENNUNG_PLATZHALTER_OFFEN` genannt (`src/pipeline/zeitstrahl.ts`).

### Geändert

- Spezifikation 0.7.7. Versionsangaben 0.7.7 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 707); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/pipeline/zeitstrahl.test.ts`: Platzhalter nur im Zeitstrahl werden in Reihenfolge zugeordnet, mehrfache Zeilen desselben Platzhalters eingeschlossen, mit Hinweis; ein Platzhalter ohne passenden Sachverhalt bleibt mit Hinweis stehen.

## [0.7.6] – 04.11.2026

Grundlage: Abgleich von KRITIS-LEAD mit dem Grunddesign (pereirawolf/kritis-lead#18, `docs/design-abweichungen.md`) und Entscheidungen des Herausgebers vom 03.11.2026: LD-N01 für Apps aus mehreren Seiten ergänzen; Farbschema eines beim Bau eingebetteten Profils aus dem Profil, LD-F01 und LD-F03 entsprechend ergänzen; LD-B01 und LD-Z02 gelten, die Referenzumsetzung zieht bei Chips und Segmenten nach. Ergänzt die Fassung 1.1 aus dem Abgleich mit Thessa (#139). Vorbereitet als 0.7.5 und nach dem Zusammenführen von Pull Request #140 (0.7.5) als 0.7.6 umnummeriert.

### Geändert

- **Grunddesign der App-Familie, Fassung 1.2** ([design/README.md](design/README.md), `design/rahmen.json`): Eine App aus mehreren Seiten nennt diese in der Hauptnavigation, die Arbeitsschritte stehen in der Schrittleiste (LD-N01). Bettet eine App ihr Profil beim Bau ein, ist dessen `farbschema.basis` das feste Schema nach LD-F01; dunkel „Neutral · Night Mode“, bei „mehr Kontrast“ das Kontrastschema, wie bei „Automatisch“. Setzt eine App ihr Farbschema beim Bau, prüft der Bau die Kontraste aller gesetzten Schemata und bricht ab, wenn eines sie verfehlt (LD-F03). Kennungen, Zahl der Regeln und Tokens unverändert.
- **Chips und Segmente nach LD-B01 und LD-Z02** (`src/styles/formular.css`): Fokus als 3 px Ring in „fokus“ mit zweitem Ring in „fokus-abstand“, bei Segmenten nach innen, weil die Leiste Überstand abschneidet (bisher Ring in „amt“ ohne zweiten Ring); Chips bei grober Zeigereingabe 44 px hoch (bisher 40 px).
- Versionsangaben 0.7.6 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 706); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/format/lead-design.test.ts`: Fokus und Zielgröße von Chips und Segmenten (LD-B01, LD-Z02); Fassung in Beschreibung, `rahmen.json` und Änderungsverlauf gleich.

## [0.7.5] – 04.11.2026

Grundlage: Befunddatei `ki-lead-befund_schwesterrepos_2026-W45.json` (Beurteilung des Zusammenspiels von KI-LEAD, KRITIS-LEAD und Thessa vom 03.11.2026), SR-2026-W45-01, -02 und -04, freigegeben vom Herausgeber am 03.11.2026 mit den Entscheidungen: Meldungsmodule im Kern; Präfix `KRITIS-` mit selbst gewähltem Betreiberkürzel; Zuordnung von Einsatzmeldungen zu Lagemeldungen von oben, n:m. Thessa bleibt während der Entwicklung nicht öffentlich. Vorbereitet als 0.7.4 und nach dem Zusammenführen von Pull Request #139 (0.7.4) als 0.7.5 umnummeriert. SR-2026-W45-03 (Grunddesign für Apps ohne Profile und für Statusfarben) ist durch Pull Request #139 (Grunddesign 1.1) überholt.

### Neu

- **Meldungsmodule (SR-2026-W45-01):** Das Kernschema von LEAD-Meldung-v2 kennt ein optionales Feld `module` auf oberster Ebene für Angaben, die für die ganze Meldung gelten (etwa Meldeanlass, Vertraulichkeit und Empfänger einer Betreibermeldung). Die Zusammenstellung eines Profils bindet sie unter `meldungsmodule` ein; ein Pflicht-Meldungsmodul macht `module` zur Pflicht; dasselbe Modul auf beiden Ebenen ist ein Fehler der Zusammenstellung. Die Referenzprüfung nennt unbekannte Meldungsmodule als Hinweis (`src/kern/meldung-v2.js`). Bestehende Meldungen bleiben gültig. Voraussetzung für die Umstellung von KRITIS-LEAD auf v2.
- **Kennzahlen-Bausteine 0.3 (SR-2026-W45-02):** Thessa streicht den LEAD-Bezug der Einsatzmeldungen (`bezug_lead`, Thessa G12); die Lagemeldung ordnet sie zu. Eingebettet unter `formate/fremd/thessa-kennzahlen/0.3/` (Thessa `a614ed4`); 0.2 und 0.1 bleiben lesbar. `npm run fremdschemata` bündelt jede überlieferte Fassung mit ihrem eigenen Thessa-Commit (`herkunft.json`, `fassungen[].commit`).

### Geändert

- Kernschema-Pin in `herkunft.json` nachgezogen (Thessa pinnt das Kernschema mit Meldungsmodulen); gebündelte Schemata 0.1 und 0.2 nur im Vermerk geändert.
- Landesprofil 1.2.3: Bausteine im Begleitordner `orkantief-ilka-thessa` in Fassung 0.3, LIESMICH und Vorschlag für die Prüffrage ohne LEAD-Bezug.
- **Austauschvertrag 0.5 (SR-2026-W45-04):** Abschnitt 9 „Zulieferer aus der App-Familie“: Meldungen aus KRITIS-LEAD, Material aus Thessa, Zuordnung von oben (n:m), Präfix `KRITIS-` für Sachverhalte von Betreibern.
- `docs/LEAD-MELDUNG-V2.md` (Nachtrag 4), Spezifikation 0.7.5. Versionsangaben 0.7.5 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 705); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- `tests/format/lead-meldung-v2.test.ts`: Meldungsmodule optional und mit Hinweis, Pflicht-Meldungsmodul aus der Zusammenstellung, Doppeleinbindung abgelehnt; Kennungen mit Präfix `KRITIS-` (gültig und ungültig).
- `tests/format/thessa-baustein.test.ts`: Herkunft je Fassung mit Commit, Bündelung 0.3/0.2/0.1 aktuell, Begleitbausteine 0.3 nach Original und gebündeltem Schema, 0.3 ohne `bezug_lead`, 0.2 weiter mit; `tests/pipeline/baustein.test.ts` und `tests/profil/landesprofil.test.ts` auf 0.3.

## [0.7.4] – 04.11.2026

Grundlage: Entscheidungen des Herausgebers vom 03.11.2026 nach dem Abgleich von Thessa mit Fassung 1.0 (pereirawolf/thessa, Pull Request #16, `docs/design-abweichungen.md`, offene Fragen OF-1 bis OF-5), ergänzt am 04.11.2026 um OF-7 und OF-9 und die Führung als eigene Version 0.7.4. Kennungen und Zahl der Regeln bleiben; die Oberfläche von KI-LEAD ändert sich nicht.

### Geändert

- **Grunddesign der App-Familie, Fassung 1.1** ([design/README.md](design/README.md), `design/rahmen.json`): Regeln zu Profilen, Einstellungen, Statusanzeige und Laufanzeige gelten nur, wo eine App den Bestandteil hat (LD-R02, LD-N01, LD-N06, LD-A01, LD-M02, LD-M03); eine App ohne Profile setzt ein festes Farbschema aus dem gemeinsamen Katalog und übernimmt nur dessen Werte (LD-F01, LD-F02); LD-F04 nennt den Status der Einsatzbereitschaft und die Zuordnung der Ampel (einsatzbereit `ok`, eingeschränkt `gering`, im Einsatz `einsatz`, nicht einsatzbereit `kritisch`).
- **Neue Signalfarben `einsatz` und `einsatz-zart`** in `src/darstellung/thema.ts` (alle vier Semantikbasen) und `src/darstellung/typen.ts`, mit Kontrastpaar `einsatz` auf `flaeche` (4,5:1; erreicht 8,3:1 bis 15,0:1); in `design/lead-design.tokens.json` erzeugt. KI-LEAD setzt die Variablen, verwendet sie aber nicht. [docs/farbschemas.md](docs/farbschemas.md) ergänzt.
- **Grunddesign, Klarstellungen zu OF-7 und OF-9:** „Zurück: …“ und „Weiter: …“ stehen nur in Schrittfolgen, Bereiche ohne Reihenfolge haben keine Blätterknöpfe (LD-A05); Befunde mit Sprung zum Feld gelten für Eingaben in Formularen, nicht für die Prüfung eines geladenen Datenstands (LD-E04). Beides entspricht der Referenzumsetzung: „Weiter: …“ gibt es nur in der Erfassung (`src/ui/Meldung.tsx`), Befunde mit Sprung nur im Prüfschritt (`src/ui/Pruefen.tsx`).
- Versionsangaben 0.7.4 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Build 704).
## [0.7.3] – 03.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-03, freigegeben vom Herausgeber am 03.11.2026. Dazu aus Paket 2 übernommen: Statusfolge mit Freigabe. Die mitgelieferten Profile arbeiten weiter mit v1 (Umstellung in Paket 6). Vorbereitet als 0.7.1 und nach dem Zusammenführen von Pull Request #134 (0.7.1) und #136 (0.7.2) als 0.7.3 umnummeriert.

### Neu

- **Erfassungsmaske für LEAD-Meldung-v2:** Felder „Wert oder null“ (`anyOf` mit `{"type": "null"}`, etwa Zeitangaben) erscheinen als Eingabe ihres Typs; eine leere Eingabe heißt „unbekannt“ (`null`), nicht leerer Text (`src/kern/schema.ts`, `src/ui/Feld.tsx`). Listen von Objekten (Quellen, Zeitstrahl, Maßnahmen, Empfehlungen, Fristen, Kennzahlen, Indikatoren, abweichende Bewertungen) nutzen die vorhandenen Listenbausteine.
- **Lagenradar mit Achsen als Objekten:** Grafik, Auswahl, Legende, PDF, Lagebild und Kopiervorlage lesen die Stufe aus `stufe`; eine geänderte Stufe setzt `status` (belegt, offen mit Grund, ein Mindestwert bleibt einer) und behält Begründung und Belege. Unter der Grafik stehen je Achse Status, Grund, Begründung und Belege (`radarWerte`, `radarMitStufe` in `src/kern/ui.ts`). v1 bleibt eine Liste von Zahlen.
- **Darstellung aus den Feldern:** PDF, Kopiervorlage und Rohtabelle erzeugen bei v2 das Quellenverzeichnis in der Form des Kodierleitfadens, den Zeitstrahl je Sachverhalt, die Kennzahlen (Teilmengen eingerückt unter ihrer Obermenge, Mindestwert als „mindestens“, Bandbreite, unbekannt) und die Entstehung als Zeile (`src/kern/v2darstellung.ts`). Die Kopiervorlage nennt die Quellen, die der Sachverhalt in Texten und Belegen zitiert.
- **Ausgabestatus mit Freigabe:** Neue optionale Rolle `status_freigegeben`; die finale Ausgabe trägt sie, wenn im Freigabeblock unter `freigegeben` Name und Zeitpunkt stehen, sonst `status_final` (`ausgabeStatus` in `src/kern/ausgabe.ts`). Dateinamenvorlagen dürfen Pfade nennen (`{absender.stelle}`).
- **Vorlage der Darstellungsdatei für v2:** `formate/lead-meldung-v2/beispiel/meldung.ui.json` mit Schritten, Bezeichnungen und Hinweisen der v2-Felder, Rollen als Pfade und dem Lagenradar des Beispielprofils; Grundlage der Umstellung der Profile in Paket 6.

### Geändert

- Profilformat 1.30, Spezifikation 0.7.3, `docs/LEAD-MELDUNG-V2.md` (Nachtrag 3), `formate/lead-meldung-v2/README.md`. Versionsangaben 0.7.3 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten; [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Offen für die folgenden Pakete

- Ausgabeschema, Nachbearbeitung, Kennungsvergabe und Entstehung nach v2 in der KI-Pipeline sowie Übernahme aus Kennzahlen-Bausteinen (Paket 4); Lagebild und Verdichtung mit Kennzahlen (Paket 5); Management Summary und Redaktionscheck auf v2-Feldern sowie Umstellung der Profile (Paket 6).

### Tests

- Neu `tests/ui/maske-v2.test.ts` (Beispielmeldung TH öffnen ohne Änderung und ohne rohe Objekte, leere Zeitangabe wird `null`, eine Änderung betrifft nur ihr Feld und bleibt schemagültig, Radarachse als Objekt mit Angaben je Achse) und `tests/kern/v2-darstellung.test.ts` (Quellenzeile mit Rücklesen durch `quellenV1`, Zeitstrahl, Kennzahlen mit Teilmengen und Mindestwert, Entstehung, zitierte Quellen, Radarachsen, Werte oder null, Ausgabestatus, Dateiname, Kopiervorlage und Rohtabelle, PDF mit „mindestens 53 Einsatzkräfte“ aus einem Thessa-Baustein).
- `tests/support/v2profil.ts`: Testprofil wahlweise mit der Vorlage der Darstellungsdatei.

### Nachtrag vom 03.11.2026 (ohne neue Versionsnummer)

Grundlage: Auftrag des Herausgebers vom 03.11.2026, das Grunddesign menschen- und maschinenlesbar zu beschreiben, damit die Schwester-Apps KRITIS-LEAD und Thessa darauf verweisen können; Entscheidungen: normativ mit KI-LEAD als Referenzumsetzung, gemeinsamer Rahmen ohne Produktfarbe (die Farbgebung bestimmt allein das Profil), Design Tokens im Format der W3C Design Tokens Community Group mit Layout-JSON, Wireframes als Text und SVG, Lizenz CC BY 4.0 wie die übrige Dokumentation (ein zunächst vorgesehener Rechtevorbehalt ist auf Entscheidung des Herausgebers vom selben Tag entfallen). Keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

- **Grunddesign der App-Familie, Fassung 1.0** ([design/README.md](design/README.md)): 47 Regeln mit Kennung (`LD-R01` …), Stufe MUSS, SOLL oder KANN und Fundstelle in KI-LEAD zu Rahmen, Navigation, Seitenaufbau, Farbe, Schrift und Sprache, Bedienelementen, Eingabe, Rückmeldung, Zugänglichkeit und Plattform; Wireframes als Text, Entsprechung zur Office-Suite, Hinweise zur Übernahme mit `design-abweichungen.md` in der Schwester-App.
- **Maschinenlesbar:** `design/rahmen.json` mit Schema `rahmen.schema.json` (Rahmen, Leisten, Komponenten, Regeln), `design/lead-design.tokens.json` (Farbrollen, Signalfarben, Schrift, Radien, Maße, Umbrüche, Kontraste) und `design/lead-farbschemata.tokens.json` (alle 22 Farbschemata des Katalogs), Wireframes `wireframe-breit.svg` und `wireframe-schmal.svg`.
- **Werkzeug `npm run design:tokens`** (`scripts/lead-design.mjs`): erzeugt die Token-Dateien aus `src/darstellung/` und den Stylesheets und die Regeltabellen der Beschreibung aus `rahmen.json`; `-- pruefe` meldet veraltete Dateien.
- **Lizenz:** [LICENSE-CONTENT](LICENSE-CONTENT), neu Nr. 1 f: alle Dateien in `design/` unter CC BY 4.0; `REUSE.toml` entsprechend; README (Dokumentation, Lizenz).
- **Tests:** neu `tests/format/lead-design.test.ts`; `tests/lizenzen/reuse.test.ts` (`design/` unter CC BY 4.0); `tests/ci/pruefumfang.test.ts` und `scripts/pruefumfang.mjs` (`design/` als reiner Inhalt); [docs/TESTS.md](docs/TESTS.md), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Nachtrag vom 03.11.2026: Quelle der Thüringer Kreisnamen (ohne Änderung der App)

Grundlage: Auftrag des Herausgebers vom 03.11.2026, die Gebietsquelle in KI-LEAD, KRITIS-LEAD und Thessa einheitlich anzugeben.

- **Landesprofil Thüringen 1.2.2:** Namen und Kreisschlüssel der 17 Landkreise und 5 kreisfreien Städte nach dem CSV-Export der Verwaltungsstruktur des Thüringer Landesamts für Statistik (Gemeindestruktur Stand 01.01.2026, abgerufen am 02.11.2026), wie der Gebietskatalog von Thessa und das Betreiberformular von KRITIS-LEAD. Die Liste in `scripts/landesprofil.mjs` nennt die Quelle und je Kreis den Schlüssel (`ags`); die Namen sind unverändert, Schema, Darstellungsdatei, Kontakte und Beispiele ebenso. Quelle auch im README des Profils.
- **Tests:** `tests/profil/landesprofil.test.ts` (Schlüssel und Namen gegen den Export, Quelle in Kreisliste und README); [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

## [0.7.2] – 03.11.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A8.json` (Arbeitspaket A8 des Arbeitskonzepts Erprobungsreife), TP-2026-W44-62 bis -67, freigegeben vom Herausgeber am 03.11.2026: alle sechs; Profil eines Falls im Feld `profil`; B4 und B5 als zwei Pläne mit je einem Klick, die Abbruchregel des Erprobungsplans entscheidet der Herausgeber an der angezeigten Summe; importierte Fallpakete bleiben bis zur Löschung auf dem Gerät. Vorbereitet als 0.7.1 und nach dem Zusammenführen von Pull Request #134 (0.7.1) als 0.7.2 umnummeriert.

### Neu

- **Fallreihe unter „Einstellungen → Testläufe“ (TP-2026-W44-62):** eigener Abschnitt neben dem Testlauf am Fall Ilka. Beliebige Erfassungs- und Verdichtungsfälle laufen nacheinander mit denselben Pipeline-Funktionen wie eine Erfassung in der App: S1, Bestätigung ohne Änderung, S2 mit Prüfung und Reparatur bei Bedarf. Auftrag und Material kommen aus dem Fall (Rolle „eingang“ bzw. „vormeldung“ ausdrücklich gesetzt). Fälle mit Management Summary oder Reparatur bleiben bei ihren Testarten und sind ausgegraut mit Grund. Der Abschnitt wird erst beim Öffnen der Testläufe geladen.
- **Fälle aus dem Repository und aus Fallpaketen (TP-2026-W44-63):** alle Fälle unter `evaluation/faelle/` mit ihrem Material in einem eigenen, nachgeladenen Teil des Builds; ein Fallpaket als ZIP (etwa der Kontrollsatz) mit Anzeige der SHA-256, Prüfung jeder Falldatei gegen `fall.schema.json`, Hinweisen zu Dubletten und fehlendem Material. Pakete bleiben bis zur Löschung auf dem Gerät (`fallpaket:<sha256>` in der Datenbank des Testlaufarchivs, auch in Sicherung und „Alle Daten löschen“). Neues Feld `profil` im Fall (Manifest-ID, Vorgabe Beispielprofil), damit Landesfälle mit dem Landesprofil laufen. Drei neue Fälle `pruefstein-*` zu den Prüfsteinen der KW 43 mit `websuche: true`, ohne Material und URLs (für B5).
- **Plan mit Vorbelegung (TP-2026-W44-64):** Ein Bewertungsplan als JSON-Datei belegt Fälle, Varianten, Wiederholungen, Recherchetiefe und Deckel vor; die App zeigt seine SHA-256 und vermerkt Abweichungen in der Reihe. `plan.schema.json` erweitert um `varianten[].ki_profil` (Standardprofil eines Anbieters), `varianten[].mistral_endpunkt`, `recherche` und `fallpaket.sha256`; ein Paket mit anderer Prüfsumme sperrt den Start. Ohne Plan: Matrix Fälle × Anbieter mit dem Standardprofil der freigegebenen Anbieter. Beispielplan `evaluation/plaene/beispiel-fallreihe.json`.
- **Kostenbremse (TP-2026-W44-65):** vor jedem Lauf Ist-Kosten plus Obergrenze des nächsten Laufs (größerer Wert aus oberer Schätzung und teuerstem bisherigem Lauf derselben Variante, sonst 5 USD) gegen den Deckel; die Reihe endet mit Grund, die bisherigen Läufe bleiben im Ergebnis. Reihenfolge je Fall alle Varianten.
- **Ergebnis-ZIP mit automatischen Prüfungen (TP-2026-W44-66):** `fallreihe.json` (`ki-lead-fallreihe/1`), `uebersicht.csv` je Lauf mit schemakonform, Kosten (Ist und Schätzung), Dauer, Fristen auf oder vor t0 ohne „überfällig“ (Prüfung des Redaktionschecks), Anteil Sachverhalte mit Tendenz, Zahl der Quellen, Websuchen und Abrufen (Felder nach den Rollen des Profils, für LEAD-Meldung-v1 und v2), Laufprotokolle, Entwürfe und je Entwurf eine leere Bewertungsvorlage nach `evaluation/bewertungsschema.json` (nicht verblindet) mit Prüfliste der Muss- und Darf-nicht-Punkte und der K.-o.-Fehler. Archiv wie die übrigen Testläufe.

### Geändert

- **Zielgröße in der Fallreihe:** Die Ankreuzfelder der Fallgruppen haben Abstand zur Gruppenüberschrift und untereinander (`src/styles/einstellungen.css`), damit axe-core keine Verletzung von WCAG 2.5.8 meldet. Sichtbar wurde das nach dem Zusammenführen mit Pull Request #134, der den Bereich „Testläufe“ in die axe-Prüfung aufnimmt (DK-2026-W45-07).
- `scripts/pruefumfang.mjs`: Alle Bewertungsfälle, ihr Material und `plan.schema.json` lösen die Kern-Browsertests aus, weil die App sie einbettet.
- `evaluation/README.md`, `evaluation/faelle/README.md` (Prüfstein-Fälle, Profil eines Falls, Fallpaket), Spezifikation 0.7.2 (Abschnitt 5.4), `docs/DATENSCHUTZ.md` 1.14 (Abschnitte 3 und 10), [docs/TESTS.md](docs/TESTS.md). Versionsangaben 0.7.2 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten; [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- Neu `tests/forschung/fallreihe.test.ts` (Katalog, Prüfstein-Fälle, Profil je Fall, Fallpaket, Plan, Einstellungen je Variante, Kostenbremse, Lauf mit Attrappe, ZIP und Bewertungsvorlage gegen Ajv) und `tests/ui/fallreihe.test.ts` (Auswahl, Paket mit Prüfsumme und Ablage, Vorbelegung aus dem Plan, Start, Kostenbremse, Archiv); Browsertest der Fallreihe in `tests/browser/testlaeufe.spec.ts`; Planschema und Feld `profil` in `tests/evaluation/schemata.test.ts`.

## [0.7.1] – 03.11.2026

Grundlage: Befunddatei `ki-lead-befund_dokumentation_2026-W45.json` (Dokumentationsprüfung KW 45, Commit `246591e`), freigegeben vom Herausgeber am 03.11.2026: alle sieben Befunde, DK-2026-W45-01 und -04 mit Option B (Verhalten an die Dokumentation angleichen), -07 mit erweitertem Test. Umgesetzt auf main nach dem Zusammenführen von Pull Request #132 und #133.

### Geändert

- **Bestätigung vor der Management Summary (DK-2026-W45-01):** Der Schritt „Management Summary“ der Erfassung sendet die Meldung erst, wenn die Person wie in der KI-Erfassung bestätigt, nur fiktive oder offen zugängliche Inhalte weiterzugeben; bis dahin ist „… erstellen“ gesperrt und per `aria-describedby` mit der Bestätigung verknüpft (`src/ui/Kurzfassung.tsx`). Bis 0.7.0 ging die Meldung ohne Bestätigung an den Anbieter, obwohl [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) (Abschnitt 1, Anhang D, D7) die Bestätigung vor jedem KI-Lauf nennt.
- **Datenhülle der Orientierungssuche (DK-2026-W45-04):** Die Stichworte stehen in `<stichworte>` mit neutralisierten Schließtags (`huellenInhalt`), der Systemauftrag nennt `MATERIAL_DATENREGEL` wie S1 und S2 (`src/pipeline/orientierung.ts`, `orientierungSystem` in `src/pipeline/kontext.ts`); damit trifft [docs/SICHERHEIT.md](docs/SICHERHEIT.md), Abschnitt 3.1, zu. Der Auftrag der Orientierungssuche wird dadurch etwas länger.
- **Dokumentation nachgezogen:** [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) 1.13 (Abschnitt 10: „Testläufe“ nur mit Forschungsfunktionen, Löschen auch über „Daten“, DK-2026-W45-03), [docs/VORLAGEN.md](docs/VORLAGEN.md) 1.3 (V1 Nr. 7: Löschweg „Einstellungen → Daten“, DK-2026-W45-02), [docs/NATIV.md](docs/NATIV.md) und [docs/BETRIEB.md](docs/BETRIEB.md) 1.1 (Node.js 22 nach `.nvmrc`, DK-2026-W45-05), [docs/KI-VERORDNUNG.md](docs/KI-VERORDNUNG.md) 1.5 (Mistral-Stufen nach Modell, DK-2026-W45-06), [docs/BARRIEREFREIHEIT.md](docs/BARRIEREFREIHEIT.md) 1.4 (axe-Prüfung mit „Testläufe“, Bereichsnamen seit 0.6.10, DK-2026-W45-07), [docs/SICHERHEIT.md](docs/SICHERHEIT.md) 1.8 (Änderungsverlauf).
- Spezifikation 0.7.1 (Abschnitt 5.1, Management Summary), [docs/TESTS.md](docs/TESTS.md), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.7.1 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 701, iOS 701).

### Tests

- `tests/ui/kurzfassung-lauf.test.ts`: neuer Abschnitt DK-2026-W45-01; die Laufanzeige-Tests setzen zuerst die Bestätigung (Soll unverändert).
- Neu `tests/pipeline/orientierung-datenhuelle.test.ts`: DK-2026-W45-04 (Gegenprobe ohne die Änderung: beide Fälle rot).
- `tests/browser/barrierefreiheit.spec.ts`: „Einstellungen: alle Bereiche“ schaltet die Forschungsfunktionen ein und erwartet acht Bereiche (DK-2026-W45-07).

## [0.7.0] – 03.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-02, freigegeben vom Herausgeber am 03.11.2026 wie empfohlen. Die Voraussetzung aus der Entscheidungsfrage (GK-2026-W44-08, -12, -13 vor Paket 2) ist mit Pull Request #127 erfüllt. Neue Nebenversion, weil die App erstmals Meldungen nach LEAD-Meldung-v2 liest; die mitgelieferten Profile arbeiten unverändert mit v1 (Umstellung in Paket 6).

### Neu

- **Eine Umsetzung von LEAD-Meldung-v2 für App und Werkzeug:** Zusammenstellung, Zeitvergleiche, Migration v1 → v2 und Referenzprüfung stehen in `src/kern/meldung-v2.js` (mit Typen in `meldung-v2.d.ts`); `scripts/lead-meldung-v2.mjs` ist nur noch die Kommandozeile dazu und reicht die Funktionen durch. Ausgaben des Werkzeugs unverändert.
- **Migration beim Einlesen:** Ein Eintrag in `migrationen` mit `verfahren` „lead-meldung-v2“ überführt `LEAD-Meldung-v1` und `LEAD-Meldung-Land-v1` beim Einlesen in Lagebild, Meldungsmaske und Material nach v2 (Zeitzone aus dem Profil); die Hinweise der Überführung erscheinen wie bisher, eine nicht überführbare Meldung bleibt unbekannt mit Grund (Profilformat 1.29).
- **Referenzprüfung (Prüfebene 2) in der App:** Für Meldungen nach v2 zeigt das Lagebild die Fehler als Marke „Referenzen: n“, der Prüfschritt der Meldung und die Hinweise nach S2 nennen sie mit Pfad (`REFERENZ_FEHLER`, `REFERENZ_HINWEIS`; `src/kern/referenzen.ts`). Die Textprüfung der Quellenverweise entfällt für v2, weil die Referenzprüfung sie übernimmt.
- **Grundform v2 für Eingänge:** Fremde Meldungen nach v2 werden mit `absender.stelle`, `absender.gebiet.name`, Meldezeitpunkt und `meldung_id` erkannt.

### Geändert

- **Rollen als Pfade:** Rollen auf Meldungsebene (`status_feld`, `land`, `meldende_stelle`, `meldezeitpunkt`, `entstehung_feld` …) und Profilvariablen dürfen Pfade wie `absender.stelle` nennen; Lesen und Setzen laufen über `holeWert`, `setzeWert` und `mitFeld` (`src/kern/pfad.ts`) in Nachbearbeitung, neuer Meldung, Maske, Prüfschritt, PDF und Profilprüfung.
- Profilformat 1.29, `docs/LEAD-MELDUNG-V2.md` (Nachtrag 2 zur Fassung 2.0, Abschnitte 8, 11, 13), `docs/AUSTAUSCH.md` 0.4, Spezifikation 0.7.0. Versionsangaben 0.7.0 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten; [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Offen für die folgenden Pakete

- Erfassungsmaske, Darstellung, PDF und Kopiervorlage für v2, Statusfolge mit vier Stufen und Freigabeblock (Paket 3); Ausgabeschema, Nachbearbeitung und Entstehung nach v2 in der KI-Pipeline (Paket 4); Lagebild und Verdichtung mit Kennzahlen (Paket 5); Umstellung der Profile (Paket 6).

### Tests

- Neu `tests/kern/v2-app.test.ts` mit Testprofil `tests/support/v2profil.ts`: Werkzeug reicht die Funktionen des Kerns durch; Migration in der App gleich dem Werkzeug für alle mitgelieferten v1-Meldungen (Ilka Bund und Länder, Hochwasser Saale, Ilka Kreise und Land, Musterfassung, Prüfsteine), schemagültig und ohne Fehler der Referenzprüfung; Lagebild unter v2-Profil; Profilprüfung des Verfahrens; Grundform v2; Referenzprüfung in Lagebild und Prüfschritt; Rollen als Pfade.

## [0.6.24] – 03.11.2026

Grundlage: Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json` (Planbefund zur Umstellung auf LEAD-Meldung-v2 und zur Verarbeitung von Thessa-Kennzahlen-Bausteinen, Commit `c5a3205`), freigegeben vom Herausgeber am 03.11.2026: alle Pakete wie empfohlen. Dieser Stand setzt Paket 1 um (UP-2026-W45-01: eingebettetes Schema, Paket 1 vor v2); die Pakete 2 bis 6 folgen als eigene Pull Requests.

### Neu

- **Kennzahlen-Bausteine aus Thessa als Materialart (UP-2026-W45-01):** Eine JSON-Datei mit `format` „Thessa-Kennzahlen“ erscheint in der KI-Erfassung unter „Auftrag und Material“ als „Kennzahlen-Baustein“ mit Raum und Schlüssel, Datenstand, Zahl der Kennzahlen und Einsatzmeldungen und dem Satz „Kennzahlen werden unverändert übernommen.“ Geprüft wird gegen eine eingebettete Kopie des Thessa-Schemas (`formate/fremd/thessa-kennzahlen/`, Herkunft, Commit und Prüfsummen in `herkunft.json`); `npm run fremdschemata` bündelt die Verweise auf das Kernschema von LEAD-Meldung-v2 für den eigenen Prüfer und bricht ab, wenn das Kernschema nicht mehr die von Thessa gepinnte Prüfsumme hat. Fassung 0.1 (ohne Einsatzmeldungen) wird toleriert; eine unbekannte Fassung oder ein Schemabefund lässt die Datei JSON-Material wie bisher, mit Hinweis.
- **Datenminimierung:** An die KI geht der Baustein ohne `herleitung` (Kennungen einzelner Einsatzmittel, rund ein Drittel bis die Hälfte der Datei); die Hülle nennt Raum, Datenstand, Prüfsumme und einen Vorschlag der Quellenzeile im Format der Quellenverzeichnisse.
- **Übergangsregel für Profile mit LEAD-Meldung-v1:** Der Steuerungsblock von S2 nennt bei Bausteinen im Material die Regel für Kennzahlen im Text (Wert, Einheit, Gegenstand und Datenstand unverändert, Beleg je Satz, keine Summen über Einheit, Art oder Datenstand, Mindestwert bleibt Mindestwert). Nach S2 gleicht die App Zahl-Einheit-Paare im Text mit den Bausteinen ab und meldet Hinweise `BAUSTEIN_ZAHL_ABWEICHEND` (Satz mit Verweis auf den Baustein nennt eine Zahl, die er mit dieser Einheit nicht enthält) und `BAUSTEIN_OHNE_BELEG` (Baustein nicht im Quellenverzeichnis oder Wert des Bausteins ohne Verweis).

### Geändert

- `docs/DATENSCHUTZ.md` 1.12 (Abschnitt 4), `docs/AUSTAUSCH.md` 0.3 (Abschnitt 8: Material-Formate), Spezifikation 0.6.24 (Abschnitt 5.1, S0), LIESMICH des Begleitordners im Landesprofil 1.2.1. Versionsangaben 0.6.24 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten; [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).

### Tests

- Neu `tests/format/thessa-baustein.test.ts` (Herkunft und Prüfsummen, Bündelung aktuell, gebündeltes Schema im Gleichlauf mit Ajv auf dem Original, beschädigte Bausteine, Fassung 0.1) und `tests/pipeline/baustein.test.ts` (Erkennung und Ablehnung, Anzeige, Projektion ohne `herleitung`, Quellenzeile gleich den von Hand verfassten Kreismeldungen, Steuerungsblock, Abgleich ohne Fehlalarm an der Beispiellage und mit geänderten Zahlen).
- `tests/profil/landesprofil.test.ts` (KP-2026-W45-02): Bausteine des Begleitordners als Materialart „kennzahlen-baustein“, Text an die KI ohne `herleitung`. `tests/kern/schichten.test.ts`: `pipeline` darf aus `../formate` importieren (gebündelte Schemata).

## [0.6.23] – 02.11.2026

Grundlage: Befunddateien `ki-lead-befund_gesamtkonsistenz_2026-W44-b.json` (Gesamtkonsistenz nach PR #126, Commit `c5a3205`, GK-2026-W44-07 bis -11) und `ki-lead-befund_gesamtkonsistenz_2026-W44-c.json` (Nachprüfung der angezeigten Texte auf Profilneutralität, GK-2026-W44-12 bis -15), freigegeben vom Herausgeber am 01.11.2026: alle wie vorgeschlagen, -08 Option A, -09 Option A, -12 Option A.

### Geändert

- **Eingabehilfe „Handlungsrelevant bis:“ (GK-2026-W44-07):** Steht der Kennsatz schon im Text, leitet die Meldung zu einer weiteren eigenen Zeile an („Je Frist eine eigene Zeile: …“) statt dazu, weitere Fristen in die vorhandene Zeile zu schreiben (SOP-LEAD A.4).
- **Profilneutrale Fundstellen (GK-2026-W44-08, -13):** Der Hinweis zu Zeilen mit mehreren Fristen nennt „Teil A des Profils“ statt „A.4“, die Warnung `ZEITSTRAHL_QUELLE` „Quellenregeln des Profils“ statt „Kodierleitfaden Abschnitt 5“. Die Hinweise der KI-Erfassung zur Verdichtung, zum Zusammenführen von Sachverhalten, zu t0 bei Verdichtung und zu Eingangsmeldungen ohne Eintrag übernehmen den Verweis `lagebild.verweise.zusammenhang` des Profils (neue Hilfsfunktion `verweisKlammer()` in `src/kern/ui.ts`) statt fest „SOP-LEAD A.7/A.7.1“.
- **Quellenidentität im Zeitstrahl (GK-2026-W44-09):** Kategorie und die Vermerke „(Paywall)“ und „nicht ausgewertet“ zählen nicht mehr zur Identität einer Quelle; nachgeführte Angaben ergeben keine Warnung `ZEITSTRAHL_QUELLE` mehr, getauschte Quellen weiterhin.
- **LEAD-Meldung-v2, Referenzprüfung (GK-2026-W44-10, -11):** Für den Chronologiehinweis steht ein Tag ohne Uhrzeit vor den Uhrzeiten desselben Tags (`stehtVor()` in `scripts/lead-meldung-v2.mjs`, Kodierleitfaden Abschnitt 8.3, Regel 4); `docs/LEAD-MELDUNG-V2.md` Abschnitt 5.1 nennt stabile Quellen-IDs bei Fortschreibungen und Abschnitt 8 die Reihenfolgeregel.
- **Referenzraum statt Bevölkerungsschutz (GK-2026-W44-12):** Hilfetext zum Untersuchungsgegenstand und Hinweis „Bewertung ohne Text“ setzen den Referenzraum des Profils ein; die Platzhalter der KI-Erfassung sind ohne Fachbezug eines Profils gefasst.
- **Quellenkategorien in Warnungen (GK-2026-W44-14):** `KEINE_PRIMAERQUELLE` nennt die geprüfte Bedingung („keine Quelle der Kategorie A oder B“) statt „nur Medien- oder Plattformquellen“; die Warnung zu Eingangsmeldungen verweist für Nicht-Behörden auf die Quellenkategorien des Profils statt auf „B oder P“.
- **Radar nur mit Radar (GK-2026-W44-15):** Die Profilansicht beschreibt den Kodierleitfaden ohne „Lagenradar D1–D8“; das Lagebild zeigt den Reiter „Lagenradar“ nur bei Profilen mit Radar, beschriftet wie dessen Radarfeld.
- **Profile:** Beispielprofil 1.36.1 (Kodierleitfaden 1.8.1, Erfassung 1.10.1, Sammelmappe 3.21.1), Landesprofil Thüringen 1.1.1 (abgeleitet), Lagebild Justiz 0.2.0 (Teil A 0.2.0 mit Fristzeile und stabilen Quellennummern, GK-2026-W44-08). Einzelheiten in den Verläufen der Profile.
- Spezifikation 0.6.23, README, [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md), `docs/LEAD-MELDUNG-V2.md` (Nachtrag zur Fassung 2.0). Versionsangaben 0.6.23 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten.

### Tests

- `tests/profil/anweisungen-kopplung.test.ts`, `tests/ui/eingabehilfen.test.ts`: GK-2026-W44-07.
- `tests/profil/lead-justiz.test.ts`, `tests/lagebild/redaktionscheck.test.ts`: GK-2026-W44-08 (Warnung mit dem Justizprofil ausgeführt).
- `tests/pipeline/zeitstrahl.test.ts`: GK-2026-W44-09 mit Gegenprobe; `tests/format/lead-meldung-v2.test.ts`: GK-2026-W44-10.
- `tests/ui/ki-erfassung-felder.test.ts`, `tests/kern/kennsaetze.test.ts`: GK-2026-W44-12; neu `tests/profil/profilneutral.test.ts`: GK-2026-W44-13 bis -15; `tests/pipeline/recherche-pflicht.test.ts`: GK-2026-W44-14; `tests/ui/lagebild.test.ts`: GK-2026-W44-15.
- `tests/pipeline/kontext.test.ts`: Kodierleitfaden 1.8.1.

### Nachtrag vom 03.11.2026 (ohne Änderung der App)

Grundlage: Befunddatei `ki-lead-befund_konsistenz_2026-W45.json` (gezielte Konsistenzprüfung des Landesprofils auf Anforderung des Herausgebers, Commit `c5a3205`, umgesetzt auf `508c64c`), freigegeben vom Herausgeber am 02.11.2026: KP-2026-W45-01 und -02 wie empfohlen.

- **Landesprofil Thüringen 1.2.0:** Beispiellage „Orkantief ‚Ilka‘ mit Kräftelage der Feuerwehren“ (FIKTIV, KP-2026-W45-01). Sie besteht aus drei Kreismeldungen (Ilm-Kreis, Landkreis Hildburghausen, Landkreis Sonneberg) und der verdichteten Meldung des Landes. Diese führt dieselben Kennungen wie die Thüringer Meldung im Beispielprofil. Die Zahlen zur Kräftelage kommen aus Kennzahlen-Bausteinen des Demonstrators [Thessa](https://github.com/pereirawolf/thessa). Dazu der Begleitordner `beispiele/orkantief-ilka-thessa` mit den unveränderten Bausteinen als Material für die KI-Erfassung (KP-2026-W45-02). Einzelheiten im Verlauf des Profils.
- README (Profile), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md).
- **Tests:** `tests/profil/landesprofil.test.ts` (KP-2026-W45-01, -02), `tests/format/lead-meldung-v2.test.ts` (Migration auch der neuen Beispiellage).

## [0.6.22] – 01.11.2026

Grundlage: Befunddatei `ki-lead-befund_gesamtkonsistenz_2026-W44.json` (Gesamtkonsistenzprüfung KW 44, Commit `02a6bd5`, ausgeführt mit Codex und vor der Ablage stichprobenhaft gegen main geprüft), freigegeben vom Herausgeber am 01.11.2026: GK-2026-W44-01 (Option A), -02 (Option A), -03 (ohne Ausnahme für Rückblicke), -04, -05 und -06.

### Geändert

- **Fristen je Zeile (GK-2026-W44-01):** Der Kennsatz `Handlungsrelevant bis:` steht nach SOP-LEAD A.4 je Frist in einer eigenen Zeile. Eine Zeile mit mehreren Fristen (mehr als ein „Grundlage:“ oder mehr als ein Termin „TT.MM.JJJJ [HH:MM] – …“) zerlegt die App nicht: Der Redaktionscheck nennt den Hinweis zur Berichtigung und stuft sie nie als unkritisch ein; die Management Summary entfernt nur jeden Grundlagenvermerk bis zum nächsten „;“, behält damit alle Aufgaben und kennzeichnet die Zeile („mehrere Fristen in einer Zeile, Berichtigung nötig“). Neue Hilfsfunktion `mehrereFristen()` in `src/kern/kennsaetze.ts`.
- **Quellenidentität im Zeitstrahl (GK-2026-W44-02):** Bei der Fortschreibung prüft die Nachbearbeitung je übernommener Zeile der Vormeldung, ob `[Qn]` dieselbe Quelle bezeichnet wie im Quellenverzeichnis der Vormeldung (Kategorie, Herausgeber, Datum, Titel und Fundstelle; Zugriff und Datenstand dürfen nachgeführt sein). Sonst Warnung `ZEITSTRAHL_QUELLE` mit Zeile, Nummer und gegebenenfalls neuer Nummer der ursprünglichen Quelle; die App löst den Konflikt nicht selbst. Der Steuerungsblock von S2 nennt die stabile Nummerierung.
- **LEAD-Meldung-v2, Referenzprüfung (GK-2026-W44-03, -04):** `quellen[].datenstand` nach t0 ist ein Fehler wie bei Kennzahlen. Zeitvergleiche über die neue Funktion `vergleicheZeit()` in `scripts/lead-meldung-v2.mjs`: Zeitpunkte nach UTC-Versatz, Kalendertage gegen den Tag eines Zeitpunkts in `zeitzone`, Tag und Zeitpunkt desselben Tags nicht entscheidbar und ohne Befund. Damit werden rückwärts laufende Berichtszeiträume innerhalb eines Tages, ein rückwärts sortierter Zeitstrahl innerhalb eines Tages und `erstmals_gemeldet` vor einem taggenauen Ereignis erkannt; ein Ereignistag gilt bei UTC-t0 kurz vor Mitternacht nicht mehr fälschlich als zukünftig. Format und Schemata unverändert ([docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md), Nachtrag zur Fassung 2.0).
- **Profile:** Beispielprofil 1.36.0 (Kodierleitfaden 1.8.0, Erfassung 1.10.0, Verdichtung 2.3.0, Sammelmappe 3.21.0, Gültigkeitsstand nennt die letzte Änderung der Darstellungsdatei, GK-2026-W44-05), Landesprofil Thüringen 1.1.0 (abgeleitet), Lagebild Justiz 0.1.2 (README verweist für die Profilversion auf `profil.json`, GK-2026-W44-06). Einzelheiten in den Verläufen der Profile.
- Spezifikation 0.6.22 (Funktionsumfang Nr. 5, Nachbearbeitung des Zeitstrahls), README (Beispielprofil 1.36.0), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.6.22 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten.

### Hinweis

- Die Musterfassung `evaluation/material/ilka-musterfassung.json` enthält eine Zeile `Handlungsrelevant bis:` mit fünf Fristen; der Redaktionscheck kennzeichnet sie jetzt. Die Datei bleibt unverändert, weil sie als festes Evaluationsmaterial mit Prüfsumme dient.

### Tests

- `tests/pipeline/kurzfassung.test.ts`, `tests/lagebild/redaktionscheck.test.ts`, `tests/profil/anweisungen-kopplung.test.ts`: GK-2026-W44-01.
- `tests/pipeline/zeitstrahl.test.ts`: GK-2026-W44-02 (Umnummerierung, gleiche Nummer mit anderer Quelle, Kontrollfall mit nachgeführtem Zugriff, Steuerungsblock).
- `tests/format/lead-meldung-v2.test.ts`: GK-2026-W44-03 und -04 mit festen Sollfällen.
- `tests/profil/fassungen.test.ts`: GK-2026-W44-05 mit Negativfall; `tests/profil/lead-justiz.test.ts`: GK-2026-W44-06, Profilversion 0.1.2.
- `tests/pipeline/kontext.test.ts`: Fassungen Kodierleitfaden 1.8.0 und Verdichtung 2.3.

## [0.6.21] – 01.11.2026

Grundlage: Beratung zu den Erklärtexten im Schritt „Ereignisse/Sachverhalte“ mit Entscheidungen des Herausgebers vom 01.11.2026: Hilfetexte in der ganzen App einheitlich zwischen Beschriftung und Eingabe; Erklärtexte im Analysebereich mit Leitfrage und Arbeitshinweisen wie in der KI-Erfassung; ebenso „Bewertung & Tendenz“, Kennung, Bezug und Lagenradar sowie die Analysefelder im Profil „Lagebild Justiz“; keine Platzhalter in den Analysefeldern, stattdessen ein Hinweis auf die LEAD-Eingabehilfen. Keine Änderung an KI-Pipeline, Arbeitsanweisungen, Schemata und Ausgaben.

### Geändert

- **Hilfetexte einheitlich über dem Feld:** In der ganzen App gilt die Reihenfolge Beschriftung, Hilfetext, Eingabe, Fehlertext, weitere Rückmeldungen (Umrechnung, Vermerk, Schätzung, Angaben zum gewählten Modell), LEAD-Eingabehilfen: Anleitung vor der Eingabe, Rückmeldungen und Werkzeuge danach. `HilfeFeld` kennt die Eigenschaft `hilfeNach` nicht mehr; `.feld-hilfe` gilt für alle Hilfetexte zwischen Beschriftung und Eingabe. Bis 0.6.20 standen die Texte in der Meldungsmaske, bei Ollama, Aufwand, Orientierungssuchen, Suchland, Ausgabetoken und t0 unter der Eingabe, in der übrigen KI-Erfassung und bei der Recherchetiefe darüber; die Aufteilung war gewachsen, nicht entworfen. Neu darüber: alle Felder der Meldungsmaske einschließlich Mehrfachauswahl, Optionsfeldern, Lagenradar, Quellen und Zeitstrahl; Ollama-Adresse und -Modell (jetzt `HilfeFeld`, unzulässige Adresse als Fehlertext), Aufwand in der Modellwahl, Orientierungssuchen, Suchland, Ausgabetoken und t0 in „Gegenstand bestätigen“. Mehrfachauswahl, Optionsfelder, Quellen und Zeitstrahl verknüpfen den Hinweis jetzt per `aria-describedby`. Ausnahme: Schalter (Häkchen) behalten den Hinweis unter dem Beschriftungstext neben dem Kästchen.
- **Erklärtexte im Analysebereich (Profile):** Leitfrage zuerst, dann zwei bis drei Arbeitshinweise; Verweise auf SOP-LEAD und Kodierleitfaden am Ende. Der Analysebereich nennt in einem Gruppenhinweis die LEAD-Eingabehilfen. Einzelheiten in den Verläufen der Profile (Beispielprofil 1.35.1, Thüringen 1.0.1, Lagebild Justiz 0.1.1).
- Spezifikation 0.6.21 (Abschnitt Bedienung), [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.28 (Stellung von `hinweis`, ohne Formatänderung), README (Beispielprofil 1.35.1), [docs/TESTS.md](docs/TESTS.md). Versionsangaben 0.6.21 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 621, iOS 621).

### Tests

- `tests/ui/erfassung.test.ts`: Erklärtext „Lage & Ereignis“ mit Leitfrage zwischen Beschriftung und Eingabe, LEAD-Eingabehilfen danach, verknüpft; Gruppenhinweis des Analysebereichs; Hinweise von Mehrfachauswahl, Lagenradar, Quellen und Zeitstrahl vor der Eingabe.
- `tests/ui/ki-erfassung-felder.test.ts`: Hilfetexte der KI-Erfassung zwischen Beschriftung und Eingabe, auch beim Stichtag.
- `tests/ui/modellwahl.test.ts`: Hilfsfunktion findet die Auswahl auch bei Beschriftung als `label.feld-label` (Aufwand).
- `tests/profil/lead-justiz.test.ts`: Profilversion 0.1.1.

## [0.6.20] – 01.11.2026

Grundlage: Befunddatei `ki-lead-befund_ux_2026-W44.json` (Oberfläche und Bedienung, eigene Durchsicht und Vorschläge einer zweiten KI, konsolidiert), freigegeben vom Herausgeber am 31.10.2026: UX-2026-W44-01 bis -14 angenommen, -15 (Erprobung mit Screenreader, HTML-Ausgabe) abgelehnt. Keine Änderung an KI-Pipeline, Profilen, Schema und Ausgaben.

### Geändert

- **KI-Chip „KI ruht“/„KI aktiv“ (UX-2026-W44-01):** statt „KI offline“/„KI online“, weil „offline“ in der App auch den Betrieb ohne Netz bezeichnet. Rolle, Farben, Zähler und `data-zustand` unverändert (Entscheidung zu KP-2026-W44-01 bleibt).
- **Startvoraussetzungen der KI-Erfassung (UX-2026-W44-02):** Über dem gesperrten Knopf „Gegenstand bestimmen (S1)“ nennt „Noch offen“ Auftrag oder Material, Bestätigung zur Weitergabe und fehlende API-Schlüssel, je mit Sprung („Zum Auftrag“, „Zur Bestätigung“, „Zu den Einstellungen“); der Knopf verweist per `aria-describedby` darauf.
- **Laufdetails eingeklappt (UX-2026-W44-03):** Recherchezeile und Schätzung je Stufe stehen im aufklappbaren Teil „Modelle und Recherche für diesen Lauf“ (`ModellWahl`, Eigenschaft `erlaeuterung`); die Kurzzeile nennt weiter Modelle, Recherche, Dauer und Kosten, Datenweitergabe und Anbieter bleiben vor dem Start sichtbar.
- **Navigation auf dem Smartphone (UX-2026-W44-04):** Die Hauptnavigation bricht bis 640 px um statt abgeschnitten zu werden. Die waagerecht scrollbaren Abschnittsleisten von Erfassung, KI-Erfassung und Einstellungen zeigen am Rand einen Verlauf, solange dort weitere Abschnitte liegen, und rücken den aktiven Abschnitt ins Bild (`src/ui/leiste.ts`).
- **Pflichtbefunde erst nach Bearbeitung (UX-2026-W44-05):** Eine fehlende Pflichtangabe erscheint am Feld erst, wenn es bearbeitet und verlassen wurde, nach dem Besuch des Prüfschritts oder bei geöffneter bzw. übernommener Meldung; andere Schemabefunde sofort (`sichtbareBefunde` in `src/ui/feldBefunde.ts`).
- **Schrittleiste aus Befunden (UX-2026-W44-06):** Schritte mit angezeigtem Befund tragen einen Punkt an der Nummer, die Zahl steht im zugänglichen Namen; die Kennzeichnung „erledigt“ früherer Schritte nach ihrer Position entfällt.
- **Titelfeld zuerst (UX-2026-W44-07):** In einem Listenelement steht das Titelfeld der Liste (`titel_feld`, im Beispielprofil die Bezeichnung des Sachverhalts) zuerst; Schema und Ausgaben unverändert.
- **Sachverhalte einklappbar (UX-2026-W44-08):** Kopf mit Bezeichnung, Kennung, Beurteilung, Tendenz und Befundzahl, „Einklappen“/„Aufklappen“ mit `aria-expanded`. Neue Sachverhalte sind offen, eine geöffnete Meldung mit mehreren Sachverhalten zeigt sie eingeklappt, ein Sprung aus dem Prüfschritt öffnet den betroffenen.
- **Sachverhalte im Lagebild kompakt (UX-2026-W44-09):** Der Reiter „Sachverhalte“ zeigt je Sachverhalt eine Zeile mit Marken für Beurteilung und Tendenz; Bewertungstext, Analysefelder, Bezug und Zeitstrahl zum Aufklappen; Filter nach Beurteilung und Tendenz zusätzlich zum Herkunftsfilter (`src/ui/lagebild/Sachverhaltsliste.tsx`). Beim Beispiel Ilka sinkt die Seitenhöhe von rund 14.700 px auf unter 3.000 px. Die Volltabelle bleibt als Rohtabelle, im PDF und in der CSV.
- **Kennzahlen als Einstieg (UX-2026-W44-10):** „Bewertung: …“ und „Tendenz: Verschärfung“ öffnen mit Anzahl die passend gefilterten Sachverhalte.
- **Prüfschritt ohne Doppelmeldung (UX-2026-W44-11):** Eine Pflichtangabe, die schon als Schemaabweichung genannt ist, erscheint nicht ein zweites Mal.
- **Ausgabe nach Entwurf und Final (UX-2026-W44-12):** zwei Gruppen mit Zustandszeile; hervorgehoben ist bei offener Schemaabweichung „Entwurf als JSON speichern“, sonst „Final als JSON exportieren“. Die Rückfrage vor einer finalen Ausgabe mit Befund bleibt.
- **Lagenradar-Karten (UX-2026-W44-13):** Radar über die Kartenbreite, darunter je Achse Bezeichnung und Stufe.
- **Aktives Profil im Seitenkopf (UX-2026-W44-14):** Erfassung, KI-Erfassung und Auswertung nennen das aktive Profil mit Fassung und Verweis auf „Profile“, außerhalb des Kennsatzes; die Kopfleiste bleibt ohne Profil-Chip (Entscheidung 0.5.21).

### Tests

- `tests/browser/ux-2026-w44.spec.ts` (neu): Startvoraussetzungen, Navigation bei 390 px, Titelfeld zuerst, kompakte Sachverhalte mit Filter.
- Ergänzt: `tests/ui/kisymbol.test.ts`, `erfassung.test.ts`, `zeitstrahl.test.ts`, `lagebild.test.ts`, `bereiche.test.ts`; angepasst an die neuen Texte und die Liste statt Tabelle: `kisymbol.spec.ts`, `lagebild.test.ts`, `zeitstrahl.test.ts`.

### Nachtrag vom 01.11.2026 (ohne neue Versionsnummer)

Grundlage: Auftrag des Herausgebers vom 01.11.2026, die eigenen Vorschläge und die einer unabhängigen Prüfung durch eine andere KI (31.10.2026) zu einem konsolidierten Vorschlag für `LEAD-Meldung-v2` zusammenzuführen, ohne Rücksicht auf Abwärtskompatibilität. Keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline; das Format liegt als Entwurf neben v1.

- **Meldungsformat LEAD-Meldung-v2 (Entwurf 2.0):** [docs/LEAD-MELDUNG-V2.md](docs/LEAD-MELDUNG-V2.md) mit Grundsätzen, Feldern, Prüfebenen, Umstellungsweg, Migration und Abwägung der Vorschläge; Dateien in `formate/lead-meldung-v2/`: Kernschema, Fachmodul `lead-bevoelkerungsschutz` 1.0 (Ereignisarten, Lagenradar je Achse mit Status, Grund und Belegen), Zusammenstellungen und erzeugte Schemata für Beispiel- und Landesprofil, zwei fiktive Beispiele (Thüringen zum Orkantief „Ilka“, Fehlanzeige Saarland).
- **Werkzeug `npm run meldung:v2`** (`scripts/lead-meldung-v2.mjs`): `schema` stellt Kern und Module zu einem selbsttragenden Profilschema zusammen, `migriere` überführt `LEAD-Meldung-v1` und `LEAD-Meldung-Land-v1` (Quellen, Zeitstrahl, Kennsätze, Radarbegründungen, Empfehlungen aus dem Text; Unsicheres als Hinweis in `entstehung.migration`), `pruefe` prüft Schema und Verweise.
- **Tests** `tests/format/lead-meldung-v2.test.ts`: Schemata, erzeugte Dateien aktuell, Gleichlauf des eigenen Prüfers mit Ajv, Vollständigkeit je Status (darunter der Befund der Fremdprüfung, dass eine finale v1-Meldung ohne Quellen, Lagetext und Zeichnung gültig ist), Referenzprüfung, Migration aller mitgelieferten v1-Meldungen.
- **Browsertest `tests/browser/sprungziele.spec.ts` gehärtet:** In der CI von Pull Request #124 scheiterte „Meldung (breit)“ in WebKit an der Vorbedingung „Seitenende über 200 px“ (Scrollhöhe 0 nach 0,7 s), obwohl main mit demselben App-Stand bestand. Der erste Schritt ist seit 0.6.20 kürzer (UX-2026-W44-05) und reichte bei 1280 × 800 nur knapp über das Fenster hinaus (in Chromium 247 px). Der Test prüft die Vorbedingung jetzt mit `expect.poll` (bis 5 s) und verwendet 1280 × 720; Soll und Prüfungen nach dem Sprung unverändert.
- Spezifikation: offener Punkt 21 und Nachtrag im Änderungsverlauf; [docs/AUSTAUSCH.md](docs/AUSTAUSCH.md) 0.2 mit Verweis auf den Entwurf; README, [docs/TESTS.md](docs/TESTS.md); `LICENSE-CONTENT` Nr. 1 e und 2 e und `REUSE.toml` für `formate/` (CC BY 4.0, Schemata und Zusammenstellungen zusätzlich CC0 1.0).

## [0.6.19] – 31.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A6.json` (Arbeitspaket A6 „Austauschvertrag“), freigegeben vom Herausgeber am 31.10.2026 mit seiner Entscheidung, Vorschläge wie Meldungskennung und Zeitzone in der Meldung nur im Entwurf zu beschreiben. Keine Änderung an Schemata, Arbeitsanweisungen und KI-Pipeline.

### Neu

- **Austauschvertrag, Entwurf 0.1 (TP-2026-W44-58):** [docs/AUSTAUSCH.md](docs/AUSTAUSCH.md) beschreibt für Kennungen, Versionen, Bezugsraum, Zeitstände, Quellen, Freigabestatus, unbekannte Werte und fremde Schemata den heutigen Stand mit Fundstelle, einen Vorschlag und die offene Frage für die Abstimmung in Teil C; im Anhang der Mindestinhalt einer austauschfähigen Meldung.
- **Prüfung fremder Meldungen (TP-2026-W44-59):** Optionales Manifestfeld `meldung.eingang_schemata` (Profilformat 1.27): je fremder Schemakennung eine Schemadatei im Profil und optional das Feld des Gebiets. Das Lagebild prüft fremde Meldungen mit bekannter Kennung gegen ihr Schema („fremdes Schema ✓“ bzw. „fremdes Schema: n“ mit den Befunden im Redaktionscheck); ohne Eintrag bleibt es bei „fremdes Schema“. Die Meldungen bleiben fremd (nur KI-Verdichtung). Fehlende oder unbrauchbare Schemadateien sind Warnungen beim Laden.
- **Weg Land → Bund (TP-2026-W44-60):** Beispielprofil 1.35.0 mit `eingang_schemata` für `LEAD-Meldung-Land-v1` (Gebiet `kreis`); das Schema schreibt `npm run profil:land` aus dem Landesprofil mit. Landes- und Kreismeldungen erscheinen im Beispielprofil geprüft und mit ihrem Gebiet, auch als Eingang der Verdichtung.

### Geändert

- Spezifikation 0.6.19 (Abschnitte 4.2, 5.2, offener Punkt 20), [docs/PROFILFORMAT.md](docs/PROFILFORMAT.md) 1.27, README (Verweis auf AUSTAUSCH.md, Beispielprofil 1.35.0), [docs/TESTS.md](docs/TESTS.md), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.6.19 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 619, iOS 619).

### Tests

- `tests/lagebild/fremdschema.test.ts` (neu, 5): Laden und Warnungen, Prüfung im Lagebild mit Gebiet, Befunde und Marken, Eingang der Verdichtung im Beispielprofil.
- `tests/profil/landesprofil.test.ts`: Ableitung prüft auch das Eingangsschema im Beispielprofil.

## [0.6.18] – 31.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A4.json` (Arbeitspaket A4 „Profil Landesebene“), freigegeben vom Herausgeber am 31.10.2026 mit seinen Entscheidungen: reales Land Thüringen mit fiktiven Inhalten, SOP-Sammelmappe mit dem Beispielprofil geteilt, Beispiellage Hochwasser; Perspektive nach E1 unverändert. Keine Änderung an der KI-Pipeline und am Beispielprofil.

### Neu

- **Landesprofil „LEAD-Beispiel – Land Thüringen (fiktive Inhalte)“ 1.0.0 (TP-2026-W44-54):** `profile/lead-thueringen`, Ebene Land, Referenzraum „Bevölkerungsschutz in Thüringen“, meldende Stelle „Lagezentrum des Landes (Beispiel)“. Schema `LEAD-Meldung-Land-v1` mit dem Feld `kreis` (Land, 17 Landkreise, 5 kreisfreie Städte) statt `land`, als Eingang und Ausgabe; Kennungspräfixe `DE-TH` und `DE-TH-<Kfz-Kennzeichen>`; Kontakte je Kreis. Schema, Darstellungsdatei, Kontakte, Arbeitsanweisungen und Kodierleitfaden leitet `scripts/landesprofil.mjs` (`npm run profil:land`) aus dem Beispielprofil ab; Manifest, Verlauf, README und Beispiele sind von Hand gepflegt. Keine Vorgabe des Freistaats Thüringen oder einer seiner Behörden, ohne landesrechtliche Bezüge.
- **Geteilte Dateien eingebauter Profile (TP-2026-W44-55):** `src/profil/geteilt.ts`; das Landesprofil erhält die SOP-Sammelmappe aus dem Beispielprofil, ohne Kopie im Repository und im Programm. Das Profilformat bleibt unverändert; ein Export enthält alle Dateien. Das Haupt-JavaScript wächst um rund 165 KB (Profil und Beispiel) statt um rund 650 KB mit kopierter Sammelmappe.
- **Beispiellage „Hochwasser an der Saale“ (FIKTIV, TP-2026-W44-56):** drei Kreismeldungen (Landkreis Saalfeld-Rudolstadt, Saale-Holzland-Kreis, Stadt Jena) und die verdichtete Meldung des Landes mit Bezug und Zeitstrahl; die Sperrung der B 88 melden zwei Kreise, die Landesmeldung zählt sie einmal.

### Geändert

- README (Profile), Spezifikation 0.6.18 (Abschnitt 4.6), [docs/TESTS.md](docs/TESTS.md), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.6.18 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 618, iOS 618).

### Tests

- `tests/profil/landesprofil.test.ts` (neu, 8): Ableitung aktuell, Laden ohne Befund, Kreise, geteilte SOP-Sammelmappe und Reihenfolge der eingebauten Profile, Beispiellage im Lagebild, Verdichtung der drei Kreismeldungen mit Attrappe bis zum schemakonformen, belegten Ergebnis.

## [0.6.17] – 31.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A2.json` (Arbeitspaket A2 „Betreiberkonfiguration und Endpunkt der Stelle“), freigegeben vom Herausgeber am 31.10.2026, mit dessen Entscheidungen E3 (nur Chat Completions), E4 (Vorgabe Gerätespeicher, im Betreiberbuild einstellbar), nicht freigegebene Anbieter ganz auszublenden und einen Workflow „Betreiberbuild“ aufzunehmen. Der öffentliche Build bleibt in Policy, Anbietern und Vorgaben unverändert. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

### Neu

- **Betreiberkonfiguration `ki-lead-betrieb/1` (TP-2026-W44-48):** `KI_LEAD_BETRIEB=<pfad> npm run build` baut mit einer Konfiguration aus Bezeichnung, freigegebenen Anbietern, Endpunkt der Stelle und Vorgabe der Schlüsselablage (`src/anbieter/betrieb.ts`, Schema `betrieb/betrieb.schema.json`, Beispiele unter `betrieb/`). Eine ungültige Datei bricht den Build ab. `connect-src` der Content-Security-Policy schreibt ein Vite-Plugin aus derselben Funktion, nach der die App die Anbieter zulässt; ohne Konfiguration bleibt `index.html` unverändert. Nicht freigegebene Anbieter fehlen in Übersicht, Schlüsselkarten, KI-Profilen, Mix-Profilen und Modellwahl; der Verteiler weist sie ab. Gibt der Build Anthropic nicht frei, gilt als Vorgabe der App das Standard-Profil des ersten freigegebenen Anbieters. „Über KI-LEAD“, die Übersicht der Einstellungen und jedes Laufprotokoll (Feld `betrieb`) nennen Bezeichnung und SHA-256 der Konfiguration.
- **Anbieter „Endpunkt der Stelle“ (TP-2026-W44-49):** Kennung `stelle:<modell>`, nur im Betreiberbuild. Chat Completions unter `<basisUrl>/chat/completions` mit Strom, strengem Schema und Bearer-Schlüssel (`src/anbieter/stelle.ts`); Strom und Nutzungsangaben wie beim EU-Endpunkt von Mistral (`MistralSammler` nimmt dafür eigene Fehlertexte an). Ohne Websuche, Seitenabruf und Aufwand; PDF-Material weist der Adapter mit Hinweis ab; Kosten nach den Preisen der Konfiguration, sonst unbekannt. Karte unter „KI-Anbieter & API“ mit Adresse und Modell nur lesend, KI-Profil „Endpunkt der Stelle“.
- **Vorgabe der Schlüsselablage (TP-2026-W44-50):** im Betreiberbuild aus der Konfiguration (`ablageVorgabe`), sonst der Gerätespeicher; eine Wahl der Person geht vor, „system“ gilt nur in der nativen App.
- **Workflow „Betreiberbuild“ (TP-2026-W44-51):** nur von Hand unter „Actions“, baut mit einer Konfiguration aus dem Repository und legt `dist/` mit Konfiguration und Prüfsumme als Artefakt ab; nur Leserechte, keine Veröffentlichung.
- **[docs/BETRIEB.md](docs/BETRIEB.md) 1.0 (TP-2026-W44-51):** Betreiberkonfiguration, Bauen mit und ohne Node, Anforderungen an den Endpunkt der Stelle, Auslieferung als statische Dateien mit Kopfzeilen und Beispiel für Apache, Grenzen.

### Geändert

- **Aufwand bei Mistral Large 4 (TP-2026-W44-53, Nebenbefund der Mistral-Probe vom 31.10.2026, freigegeben am selben Tag):** Large 4 lehnt `reasoning_effort` „none“ an beiden Endpunkten ab und nimmt „low“, „medium“ und „high“ an. Die App bietet für Large 4 jetzt „niedrig“, „mittel“ und „hoch“ an und sendet sie am EU-Endpunkt unverändert (`MISTRAL_LARGE_STUFEN`, `mistralAufwand(aufwand, modell, endpunkt)`); am globalen Endpunkt nimmt die Conversations-API nur `high` an, dorthin geht immer „high“. Bis 0.6.16 ging für „niedrig“ „none“ an Large 4; das Modell lehnte ab, und die App wiederholte ohne Angabe. Mistral Small und Medium bleiben bei „none“ und „high“. Die Probe prüft je Modell genau die Werte, die die App sendet.
- Endpunkt der Stelle: die feste Stufe heißt in der Auswahl „fest – bestimmt der Endpunkt der Stelle“ statt wie bei Ollama.
- Spezifikation 0.6.17 (Abschnitte 2, 5.4, 7), [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) 1.11 (Abschnitte 2 und 4), [docs/SICHERHEIT.md](docs/SICHERHEIT.md) 1.7 (Abschnitte 3.3, 3.4, neu 3.10), [docs/VORLAGEN.md](docs/VORLAGEN.md) 1.2 (V3 Teil 1), README (Verweis auf BETRIEB.md), [docs/TESTS.md](docs/TESTS.md), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.6.17 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 617, iOS 617).

### Tests

- `tests/anbieter/betrieb.test.ts` (neu, 25): Prüfung der Konfiguration gegen Ajv, Policy aus derselben Quelle wie die Adapter, öffentlicher Build unverändert, Freigabe im Betreiberbuild.
- `tests/anbieter/stelle.test.ts` (neu, 8): Adapter des Endpunkts der Stelle mit gefälschtem fetch.
- `tests/ui/betrieb.test.ts` (neu, 7): Oberfläche im Betreiberbuild, Vorgabe der Schlüsselablage, Laufprotokoll.
- `tests/ci/actions.test.ts` (1 neu): Workflow „Betreiberbuild“ nur von Hand und ohne Veröffentlichung.
- `tests/pipeline/aufwand.test.ts` (1 neu, 2 angepasst): Stufen und gesendete Werte für Mistral Large 4; wirksame Stufe „mittel“ statt „hoch“ im Vergleichslauf mit Large 4.
- Mistral-Probe (TP-2026-W44-52): neues Projekt „stelle“ mit `tests/probe/stelle.spec.ts` gegen einen Betreiberbuild mit `betrieb/probe-mistral-eu.json` (Port 4175); der Workflow baut ihn zusätzlich nach `dist-betrieb/` und hängt `probe-bericht-stelle.md` an die Zusammenfassung. Fehlschläge (Reporter „github“) und beide Berichte erscheinen zusätzlich als Annotation am Lauf; die Berichte werden angehängt statt überschrieben, damit ein Neustart des Workers nach einem Fehlschlag die früheren Abschnitte nicht verliert.

## [0.6.16] – 31.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A5.json` (Arbeitspaket A5 „Erprobungsansicht“), freigegeben vom Herausgeber am 31.10.2026, mit dessen Entscheidung für die Vorgabe „aus“. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

### Neu

- **Schalter „Forschungsfunktionen anzeigen“ (TP-2026-W44-46):** Unter „Einstellungen → Übersicht → Ansicht“. Er blendet den Bereich „Testläufe“, den Verweis darauf unter „Modelle & Aufwand“ und den „Vergleich mit einer Referenzfassung“ im Ergebnis der KI-Erfassung ein. Vorgabe ist aus: Die Erprobung zeigt die Arbeitsfunktionen ohne Forschungswerkzeuge. Ausschalten löscht nichts; das Testlaufarchiv bleibt. Laufprotokoll, KI-Kennzeichnung und `_entstehung` sind unabhängig vom Schalter. Einstellungen tragen Fassung 7 (neues Feld `forschung`); gespeicherte Einstellungen der Fassung 6 erhalten beim Laden „aus“.

### Geändert

- **Kommentare zum Einspielen einer Sicherung (TP-2026-W44-47):** `leeren()` in `src/speicher/sicherung.ts` und der verzögerte Neustart in `src/ui/Daten.tsx` begründen ihr Vorgehen nicht mehr mit einem WebKit-Absturz der App; der Absturz in der CI lag an Playwright 1.56.1 (siehe 0.6.15, Abschnitt „Tests“). Der Code bleibt unverändert.
- Spezifikation 0.6.16 (Abschnitte 5.1, 5.4, 6), [docs/ERPROBUNG.md](docs/ERPROBUNG.md) 1.3 (Abschnitt 3), [docs/TESTS.md](docs/TESTS.md), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Versionsangaben 0.6.16 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 616, iOS 616).

### Tests

- `tests/pipeline/einstellungen.test.ts` (1 neu): Vorgabe aus, Umstellung von Fassung 6, gespeicherte Wahl bleibt.
- `tests/ui/einstellungen.test.ts` (2 neu): ohne Forschungsfunktionen sieben Bereiche ohne Verweis und Adresse; Einschalten speichert die Wahl.
- `tests/ui/erprobungsansicht.test.ts` (neu, 3): Vergleich mit einer Referenzfassung nur mit Forschungsfunktionen, Laufprotokoll immer.
- `tests/browser/einstellungen.spec.ts` (1 neu): Vorgabe und Neuladen im echten Browser; `forschungEinschalten` in `tests/browser/hilfen.ts`.
- `tests/ui/testlaeufe.test.ts`, `tests/browser/testlaeufe.spec.ts`: schalten die Forschungsfunktionen ein.

## [0.6.15] – 31.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A3.json` (Arbeitspaket A3 „Freigabe und Datensicherheit“), freigegeben vom Herausgeber am 30.10.2026, mit dessen Entscheidung E7 (kein Sperrschalter, sichtbarer Vermerk). Baut auf 0.6.14 auf; vorbereitet als 0.6.13 und nach dem Zusammenführen von 0.6.13 und 0.6.14 (Issue #114) als 0.6.15 umnummeriert. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

### Neu

- **Bereich „Daten“ unter „Einstellungen“ (TP-2026-W44-44, -45):** „Gerätestand sichern“ schreibt Gerätespeicher und Testlaufarchiv als JSON-Datei `ki-lead-sicherung/1`, ohne API-Schlüssel und ihre Ablage (alle Einträge, deren Schlüssel mit `schluessel` beginnt); Binärdaten und Zeitpunkte bleiben lesbar kodiert. „Gerätestand wiederherstellen“ prüft Format und Inhalt, fragt nach und ersetzt den Stand; Schlüssel des Geräts bleiben. „Alle Daten dieses Geräts löschen“ leert nach Rückfrage Gerätespeicher einschließlich Schlüssel, Testlaufarchiv und Farbschema, in der nativen App auch den Schlüsselbund, und startet die App neu (`src/ui/Daten.tsx`, `src/speicher/sicherung.ts`; `alleSchluesselEntfernen()` in `src/schluessel/ablage.ts`, `startLoeschen()` in `src/darstellung/speicher.ts`). Die Adresse `#/einstellungen/daten` öffnet den Bereich.

### Geändert

- **Finale PDF trotz Schemabefund (TP-2026-W44-42):** Nach der Rückfrage trägt die PDF auf jeder Seite und in den Schlüsselwörtern „Schemaprüfung mit Befund (n Abweichungen) – als final ausgegeben“; die Rückfrage nennt das. Das JSON bleibt ohne Vermerk, weil das Schema keine weiteren Felder zulässt (`meldungAlsPdf(…, { schemaBefunde })`, `schemaVermerk()`).
- **Frist auf oder vor t0 (TP-2026-W44-43):** Der Prüfschritt weist auf jede Zeile „Handlungsrelevant bis:“ hin, deren Datum auf oder vor dem Meldezeitpunkt liegt und die nicht „überfällig“ trägt; ohne Uhrzeit zählt der Tag (`ausfuellHinweise(d, ui, zeitzone)`).
- Spezifikation 0.6.15 (Abschnitte 5.1, 5.4, 7, 9; offener Punkt 11 erledigt, 19 neu), [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) 1.10 (Abschnitte 3 und 10), [docs/TESTS.md](docs/TESTS.md), [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md) (auch für den Nachtrag TP-2026-W44-36, -37). Versionsangaben 0.6.15 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 615, iOS 615).

### Behoben

- **Offline-Start bei „Vary: Origin“ (Nachtrag zur Fehlersuche in PR #113):** Der Service Worker sucht vorgehaltene Dateien jetzt mit `ignoreVary`. Liefert der Server `Vary: Origin` (etwa `vite preview`), passte die Anfrage eines Modulskripts (mit Origin) nicht zum bei der Installation vorgehaltenen Eintrag (ohne Origin); ohne Netz zeigte die App dann „KI-LEAD startet nicht“. Ob der Server der Veröffentlichung diese Kopfzeile sendet, wurde nicht geprüft; der Offline-Start hängt nun nicht mehr davon ab (`src/pwa/sw-vorlage.js`).

### Tests

- Nachtrag zur Fehlersuche in PR #113: Playwright 1.57.0 statt 1.56.1 behebt den vorgelagerten WebKit-Absturz beim wiederholten Neuladen nach einer Änderung des Browserverlaufs (microsoft/playwright#37766). `navigation-neuladen.spec.ts` prüft diesen Ablauf ohne Sicherung oder Löschung. Die vorübergehenden Diagnosetests D1–D9 (`diagnose-webkit.spec.ts`) sind nach geklärter Ursache wieder entfernt; sie bestanden zuvor mit 1.57.0 (D6 nach Korrektur eines fehlerhaften vollständigen Objektvergleichs).
- Nachtrag zu Playwright 1.57.0: Anfragen des Service Workers unterliegen in Chromium jetzt der Offline-Emulation (`context.setOffline`). Damit scheiterte „Offline-Start“ in `pwa.spec.ts` zu Recht: Unter 1.56.1 gingen die Anfragen des Service Workers trotz Offline-Emulation ins Netz, der Test bestand nur deshalb. Behoben im Service Worker (siehe „Behoben“); eine Gegenprobe mit tatsächlich beendetem Server bestätigt den Offline-Start.
- `tests/speicher/sicherung.test.ts` (neu, 9): Inhalt der Sicherung ohne Schlüssel (mit Erkennungsmarke), Rundreise mit Binärdaten und Zeitpunkten und den Schlüsseln des Zielgeräts, vier abgelehnte Dateien, Löschen beider Datenbanken; Bereich „Daten“: Abbrechen löscht nichts, Bestätigen löscht und startet neu.
- `tests/kern/kennsaetze.test.ts` (8 neu): Frist vor, auf (mit und ohne Uhrzeit), nach t0 am selben Tag, am Folgetag, als überfällig gekennzeichnet; ohne Meldezeitpunkt; Text des Hinweises.
- `tests/dokumente/pdf.test.ts` (4 neu): Text des Vermerks, Vermerk auf jeder Seite und in den Schlüsselwörtern, kein Vermerk ohne Befund und im Entwurf.
- `tests/browser/daten.spec.ts` (neu, 1): sichern ohne Schlüssel, alles löschen, Sicherung einspielen mit echter IndexedDB.
- `tests/ui/einstellungen.test.ts`, `tests/browser/einstellungen.spec.ts`: acht Bereiche mit „Daten“.

### Nachtrag vom 31.10.2026 (ohne neue Versionsnummer)

Grundlage: Issues #88 und #89, Entscheidungen des Herausgebers vom 28.10.2026 (keine eigene Version für den Kurzsatz; maschinenlesbare Lizenzzuordnung vor dem ersten Release) und seine Freigabe vom 31.10.2026. Die Lizenzen und ihr Geltungsbereich ändern sich nicht; maßgeblich bleibt `LICENSE-CONTENT`. In der App ändert sich nur ein Satz unter „Über“; keine Änderung an Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

- **Kurzsatz „die Vorlagen“ (Issue #88):** Seit dem 28.10.2026 stehen auch die Vorlagen für Stellen zusätzlich unter CC0 1.0 (`LICENSE-CONTENT`, Nr. 2 d). Der Kurzsatz in README.md, THIRD-PARTY-NOTICES.md, [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md), [docs/ERPROBUNG.md](docs/ERPROBUNG.md) und `public/lizenzen-ergaenzend.md` sowie der Lizenzsatz unter „Über“ (`src/ui/Ueber.tsx`) nennen deshalb „die Vorlagen“ statt „die Vorlage“.
- **Maschinenlesbare Lizenzzuordnung (Issue #89):** `REUSE.toml` nach der REUSE-Spezifikation 3.3 überträgt `LICENSE-CONTENT` auf Pfade: EUPL-1.2 (Nr. 4), CC BY 4.0 (Nr. 1 a bis c, Quelltext in `evaluation/` nach Nr. 4), App-Symbol mit Symbol- und Startbildern als `EUPL-1.2 OR CC-BY-4.0` (Nr. 1 d), zusätzlich CC0 1.0 als `CC-BY-4.0 OR CC0-1.0` (Nr. 2 a bis c), Gradle-Wrapper Apache-2.0 und die übrigen Dateien der nativen Projekte MIT (Nr. 4, Vorlagen der Capacitor-CLI). Die Vorlagen V1 bis V6 in [docs/VORLAGEN.md](docs/VORLAGEN.md) und Anhang C und D in [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) (Nr. 2 d) tragen eine SPDX-Snippet-Markierung als HTML-Kommentar. Die Lizenztexte stehen nach REUSE zusätzlich unter `LICENSES/` (offizielle SPDX-Fassungen); `LICENSE`, `LICENSE-CC0` und `LICENSE-CONTENT` bleiben unverändert, `reuse` erfasst sie nicht.
- **CI:** `pages.yml` installiert `reuse` 6.3.0 mit `pipx` und führt `reuse lint` aus; `scripts/pruefumfang.mjs` zählt `REUSE.toml` und `LICENSES/*.txt` zu den reinen Inhalten.
- THIRD-PARTY-NOTICES.md (Abschnitt 5: Werkzeug `reuse`), Spezifikation (Nachtrag zu 0.6.15), [docs/ERPROBUNG.md](docs/ERPROBUNG.md), [docs/VORLAGEN.md](docs/VORLAGEN.md) und [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md) (je Nachtrag im Änderungsverlauf), [docs/TESTS.md](docs/TESTS.md).
- `tests/lizenzen/reuse.test.ts` (neu, 12): Lizenztexte unter `LICENSES/` wortgleich mit `LICENSE`, `LICENSE-CONTENT`, `LICENSE-CC0` und der Lizenz der Capacitor-CLI; Umfang der beiden Snippets; jede Datei in `android/` und `ios/` stammt aus den Vorlagen der Capacitor-CLI, ist von ihr erzeugt oder ist ein Bild des App-Symbols; Abgleich mit `reuse lint`: für jede Datei dieselben Lizenzen wie ein unabhängig aus `LICENSE-CONTENT` kodiertes Soll (lokal nur mit installiertem `reuse`, in der CI Pflicht). `tests/lizenzen/inhalte.test.ts`: Kurzsatz; `tests/ci/pruefumfang.test.ts` (1 neu).

## [0.6.14] – 31.10.2026

Grundlage: Issue #114, Prüfauftrag A2, nach der Ladeprobe des Profilpakets `lead-kritis` aus KRITIS-LEAD (Meilenstein M2, Stand f77ac47); Freigabe des Herausgebers vom 31.10.2026. Die Probe (Betreibermeldung `01_netz…` in Erfassung, Prüfschritt, PDF und Rohtabelle) zeigte drei Lücken: In PDF, Rohtabelle und CSV standen Listen von Objekten (etwa `sachverhalte[].betrieb.ersatzverfahren[]`, `…abhaengigkeiten[]`) als JSON. In der Maske hatten Listen keine Überschrift („Noch kein Bedarf erfasst.“ ohne Bezug), und verschachtelte Objekte ohne `label` (etwa zwei Messwerte mit `wert`, `einheit`, `status`) standen ohne Rahmen untereinander und waren nicht zu unterscheiden. Elemente ohne `titel_feld` hießen „ohne Bezeichnung“. Baut auf 0.6.13 auf.

### Behoben

- **PDF der Meldung** (`src/dokumente/pdf.ts`): Listen von Objekten als Zeilen je Element und Feld („Betreiberangaben › Ersatzverfahren 1 › art“) statt JSON.
- **Rohtabelle und CSV** (`src/lagebild/ausgabe.ts`): Listen von Objekten als lesbarer Text in ihrer Spalte, je Element „Name n – Titel“ und darunter „Feld: Wert“ (verschachtelte Felder mit „›“, leere Angaben ausgelassen, Zeitfelder deutsch); neue Hilfsfunktionen in `src/kern/listen.ts`.
- **Erfassungsmaske** (`src/ui/Feld.tsx`): Listen außer der Sachverhaltsliste stehen als Gruppe mit ihrer Bezeichnung als Überschrift (auch leer) und zeigen ihren Hinweis; Objekte ohne `label`, die in einem anderen Objekt stehen, erhalten eine Gruppe mit dem Feldnamen. Objekte der obersten Ebene und Listenelemente bleiben ohne Rahmen. Ohne `titel_feld` trägt ein Listenelement den Wert eines einfachen Elements bzw. seinen ersten nicht leeren Text als Titel (gekürzt); ein leeres `titel_feld` bleibt „ohne Bezeichnung“.

Beispielprofil und Vorlage sehen unverändert aus: Sie haben außer der Sachverhaltsliste keine Liste von Objekten in der Maske und keine verschachtelten Objekte ohne `label`. Feldnamen ohne `label` (etwa `traegerschaft`, `mta_stunden`) zeigt die App weiter als Bezeichnung; Beschriftungen liefert das Profil.

### Geändert

- Profilformat 1.26 (ohne Formatänderung: `label`, `element_label`/`titel_feld`), Spezifikation 0.6.14 (Abschnitte 5.1, 5.2). Versionsangaben 0.6.14 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 614, iOS 614).

### Tests

- `tests/kern/listen.test.ts` (neu, 6): Elementtitel und Name, Liste als Text, Listen einfacher Werte; Rohtabelle/CSV und PDF einer Meldung mit Liste von Objekten ohne JSON.
- `tests/ui/feld-verschachtelt.test.ts` (neu, 3): Gruppenüberschriften für Listen und verschachtelte Objekte, Elementtitel, leere Liste; Regression Beispielprofil (Sachverhaltsliste ohne eigene Gruppe, keine Feldnamen als Überschrift).

## [0.6.13] – 31.10.2026

Grundlage: Issue #114 „Lagebild: Herkunftsrolle der meldenden Stelle aus dem Profil (Anforderung aus KRITIS-LEAD)“, Anforderung A1, freigegeben vom Herausgeber am 31.10.2026. A2 (Darstellung verschachtelter Objekte in der Meldungsansicht) ist ein Prüfauftrag, der erst nach der Ladeprobe von KRITIS-LEAD (M2) umgesetzt wird, und bleibt hier unberührt. Baut auf 0.6.12 auf.

### Hinzugefügt

- **Herkunft der meldenden Stelle im Lagebild (Issue #114, A1):** Optionale Rollen `herkunft` (Pfad auf Meldungsebene, etwa `kritis.rolle`), `herkunft_standard` (Wert für Meldungen ohne Angabe, etwa „Behörde“) und `herkunft_kategorie` (Wert → Quellenkategorie, etwa `{"Betreiber": "B", "Behörde": "A"}`). Mit der Rolle kennzeichnet das Lagebild jede Meldung und jeden Sachverhalt mit der Herkunft (Dateiliste, Karten unter „Meldungen“, Meldestatus, Tabelle „Sachverhalte“, Lagenradar; Verteilung „Herkunft (Meldungen)“ in der Übersicht). Ein Filter „Herkunft“ blendet Meldungen je Wert ein und aus; er gilt für Übersicht, Meldungen, Sachverhalte, Lagenradar, Kopiervorlage, Rohtabelle, PDF und CSV, nicht für Dateiliste, Meldestatus, Redaktionscheck und Übergabe an die KI-Verdichtung. Rohtabelle und CSV führen die Spalten „Herkunft“ und „Herkunft: Quellenkategorie“, die Kopiervorlage für Word die Herkunft in der Kopfzeile der Stelle, das Lagebild-PDF eine Spalte „Herkunft“ in der Übersicht, eine Zeile je Meldung und einen Vermerk mit Verteilung und Auswahl des Filters (`src/lagebild/lagebild.ts`, `src/lagebild/ausgabe.ts`, `src/dokumente/pdf.ts`, `src/ui/Lagebild.tsx`, `src/ui/lagebild/bausteine.tsx`, `src/styles/lagebild.css`). Die Rolle ist allgemein und enthält keine KRITIS-spezifischen Felder, Texte oder Regeln; ohne sie bleibt das Lagebild unverändert, Beispielprofil und Vorlage bleiben ohne Änderung.
- **Prüfung beim Laden** (`src/profil/laden.ts`): `herkunft` und `herkunft_standard` als Text, `herkunft_kategorie` als Objekt mit Texten (sonst Fehler wie bei den übrigen Rollen); Warnungen bei unbekanntem Feld, bei Kategorien, die `quellen.kategorien` nicht führt (`HERKUNFT_KATEGORIE_UNBEKANNT`), und bei `herkunft_standard` oder `herkunft_kategorie` ohne `herkunft` (`HERKUNFT_OHNE_ROLLE`).

### Geändert

- Profilformat 1.25 (Rollen-Tabelle, Absatz „Herkunftsrolle“ mit Verweis auf KRITIS-LEAD als Beispiel eines externen Profils, Änderungsverlauf), Spezifikation 0.6.13 (Abschnitt 5.2). Versionsangaben 0.6.13 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 613, iOS 613).

### Tests

- `tests/lagebild/herkunft.test.ts` (neu, 11): Herkunft je Meldung und Sachverhalt, Standard, Kategorie, Filter mit Kennzahlen, „keine Angabe“, Regression Ilka ohne Rolle; Spalten in Rohtabelle und CSV, Kopiervorlage als HTML und Klartext; Prüfung beim Laden (Fehler, Warnungen); Vermerk im Lagebild-PDF.
- `tests/ui/lagebild.test.ts` (2 neu): Kennzeichen in Übersicht, Meldungen und Sachverhalten, Filter aus und ein, Dateiliste vollständig; ohne Rolle weder Filter noch Kennzeichen (Regression Ilka).

## [0.6.12] – 30.10.2026

Grundlage: Sammelbefunddatei `ki-lead-befund_offen_2026-W44.json` (Freitagslauf KW 44, offene Befunde aus `befunde/eingang`), Entscheidungen des Herausgebers vom 26. und 30.10.2026. Baut auf 0.6.11 auf.

### Geändert

- **KI-Chip der Kopfleiste (KP-2026-W44-01):** Ein zentraler Zähler laufender Anfragen (`src/anbieter/laufzaehler.ts`), gezählt im Verteiler vom Start bis Antwort, Fehler oder Abbruch, bestimmt „KI online“. Damit zeigen auch Testläufe (Vergleichslauf Ilka, Prüffall Reparatur) und der Verbindungstest der API-Schlüssel unter „Einstellungen“ den Lauf an, gleichzeitige Anfragen eingeschlossen; der zugängliche Name nennt bei mehreren Anfragen deren Zahl. Der Chip ist eine reine Statusanzeige (Rolle `img`, kein Knopf, kein Tabstopp, kein Hover); bis 0.6.11 führte ein Klick zur KI-Erfassung bzw. zur Meldung. KI-Erfassung und Management Summary melden ihren Lauf weiter für Stufe bzw. Titel im Namen und für die Rückfragen bei Profilwechsel und beim Verlassen der Seite.
- **Redaktionscheck, Abschnitt 3 (ZS-2026-W44-06):** Fortschreibungen werden bei Profilen mit Sachverhaltskennung über die Kennung erkannt: dieselbe Kennung in mehreren Meldungen derselben Stelle als Fortschreibung, bei verschiedenen Stellen oder mehrfach in einer Meldung als Vergabebefund (beides zu klären), ein Bezug auf eine nicht geladene Kennung als Information. „Mehrere Meldungen derselben Stelle“ bleibt Rückfall, sobald eine Meldung der Gruppe keine Kennung trägt; zwei Meldungen derselben Stelle mit verschiedenen Kennungen gelten als eigenständig. Anzeige, Befundliste und Redaktionsbericht.
- **Beispielprofil 1.34.0:** Kodierleitfaden 1.7.0, Arbeitsanweisungen Erfassung 1.9.0 und Kurzfassung 2.4.1, Sammelmappe 3.20.2 (KP-2026-W44-02, -03, -04, -07, OB-2026-W44-01 bis -05). Einzelheiten in `profile/lead-beispiel/CHANGELOG.md`.
- **Vorlage – eigene Organisation 0.7.0 (ZS-2026-W44-07):** Zeitstrahl, Kennung und Bezug als Gerüst. Einzelheiten in `profile/muster/CHANGELOG.md`.
- Spezifikation 0.6.12 (Abschnitt 5.1, M3, offener Punkt 18). Versionsangaben 0.6.12 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 612, iOS 612).
- Befundregister: Entscheidungen zu allen Befunden der Sammelbefunddatei, dazu KP-2026-W43-17 und -49 als zurückgestellt nachgetragen.

### Tests

- `tests/anbieter/laufzaehler.test.ts` (neu, 3): Zähler über den Verteiler, gleichzeitige Anfragen, Fehler, abgelehnte Anfragen zählen nicht.
- `tests/ui/kisymbol.test.ts`: Chip aus dem Zähler, Namen ohne Klickziel, keine Knopfrolle.
- `tests/browser/kisymbol.spec.ts`: Verbindungstest setzt den Chip auf „KI online“; Chip ohne Knopf.
- `tests/lagebild/redaktionscheck.test.ts` (5 neu): Fortschreibung, Doppelvergabe, eigenständige Kennungen, Bezug, Rückfall; `tests/lagebild/lagebild.test.ts` angepasst.
- `tests/profil/vorlage.test.ts` (1 neu): Vorlage mit Rollen und Abschnitten für Zeitstrahl, Kennung und Bezug.
- `tests/profil/sop-redaktion.test.ts`, `tests/pipeline/kontext.test.ts`: Begriff „Beurteilung“ und Kodierleitfaden 1.7.0.

### Nachtrag 2 vom 30.10.2026 (ohne neue Versionsnummer)

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44-A1.json` (Arbeitspaket A1 „Fester Stand und Dokumentation“), freigegeben vom Herausgeber am 30.10.2026. Nur Dokumentation; keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

- **Fester Erprobungsstand (TP-2026-W44-38):** Die Anordnungsvorlage V1 in [docs/VORLAGEN.md](docs/VORLAGEN.md) nennt statt der „jeweils aktuellen Fassung“ den Release-Kandidaten mit Git-Tag und zwei Betriebswege, die ihn festhalten (eigener Build des Tags oder GitHub Pages, solange dort dieser Stand veröffentlicht ist); damit passt sie zu [docs/ERPROBUNG.md](docs/ERPROBUNG.md), Abschnitt 1.
- **Unterstützte Versionen (TP-2026-W44-39):** [SECURITY.md](SECURITY.md) unterstützt den Release-Kandidaten einer laufenden Erprobung bis zu deren Ende, weiterhin ohne Fristzusage.
- **Spezifikation (TP-2026-W44-40, -41):** Abschnitt 2 an den Code angeglichen (Plattformen, Netzverbindungen mit Mistral, Ollama und Programmdateien, Ablage mit Passphrase); Abschnitt 5.3 und offener Punkt 12: Bibliothek bis nach der Erprobung zurückgestellt.

### Nachtrag vom 30.10.2026 (ohne neue Versionsnummer)

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44.json` (Arbeitspaket A7 „CI-Pflege“), freigegeben vom Herausgeber am 30.10.2026. Keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen oder KI-Pipeline.

- **GitHub Actions per Commit-SHA (TP-2026-W44-36):** Alle zwölf Einbindungen in `pages.yml`, `release.yml` und `mistral-probe.yml` verweisen auf den vollständigen Commit-SHA mit der Version als Kommentar (`actions/checkout` v7.0.1, `actions/setup-node` v7.1.0, `actions/upload-artifact` v7.0.2, `actions/cache` v6.1.0, `actions/upload-pages-artifact` v5.0.0, `actions/deploy-pages` v5.0.1). Eine verschobene Versionsmarke ändert den ausgeführten Code nicht mehr unbemerkt; Dependabot schreibt SHA und Kommentar fort (Hinweis in `.github/dependabot.yml`).
- **Prüfung bekannter Schwachstellen (TP-2026-W44-37):** `pages.yml` führt nach `npm ci` `npm audit --omit=dev --audit-level=high` aus; hohe und kritische Meldungen zu ausgelieferten Paketen brechen den Lauf ab, mittlere stehen im Protokoll. Entwicklungsabhängigkeiten bleiben außen vor (Stand 30.10.2026: drei mittlere Meldungen über `@capacitor/cli`).
- [docs/SICHERHEIT.md](docs/SICHERHEIT.md) 1.6 (Abschnitt 3.7), Spezifikation (offener Punkt 10, Nachtrag zu 0.6.12), [docs/TESTS.md](docs/TESTS.md) (Abschnitt „Gestaffelte Prüfung in GitHub Actions“).
- `tests/ci/actions.test.ts` (neu, 14): Wächter für drei Workflows und zwölf Einbindungen; je Einbindung Commit-SHA mit Versionskommentar; Audit-Schritt nach `npm ci` mit Stufe „high“.

## [0.6.11] – 30.10.2026

Grundlage: Rückmeldung des Herausgebers vom 30.10.2026 (Bildschirmfoto, Safari auf dem iPad). Im Baukasten „Neue Zeile zusammenstellen“ des Zeitstrahls stand zwischen „Kurztext mit Beleg“ und „Vorschau“ eine große Lücke. Ursache: `.quellen-lagemeldung` trug `flex: 1 1 20rem`. Im Quellen-Baukasten steht das Feld in einer Zeile (`.quellen-reihe`), dort sind 20rem eine Breite; im Zeitstrahl (seit 0.6.9) steht es direkt im Baukasten, der seine Inhalte untereinander ordnet, dort wurden 20rem zur Höhe (320 px statt rund 70 px). Baut auf 0.6.10 auf.

### Behoben

- **Lücke im Baukasten des Zeitstrahls** (`src/styles/formular.css`): Die Flex-Grundgröße gilt nur noch in `.quellen-reihe`. „Kurztext mit Beleg“ und, sobald Sachverhalte mit Kennung vorhanden sind, die Auswahl „Sachverhalt“ sind so hoch wie ihr Inhalt; die Vorschau folgt mit dem Abstand des Baukastens. Der Quellen-Baukasten bleibt unverändert.

### Geändert

- Versionsangaben 0.6.11 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 611, iOS 611). Spezifikation und Profil unverändert.

### Tests

- `tests/browser/baukasten.spec.ts` (neu, 2): Felder direkt im Baukasten enden mit ihrem Eingabefeld, Abstand bis zur Vorschau unter 40 px, breit und mit 390 px; schlägt mit dem Stand 0.6.10 fehl (rund 250 px Raum unter dem Eingabefeld).
- docs/TESTS.md.

## [0.6.10] – 30.10.2026

Grundlage: Entscheidung des Herausgebers vom 30.10.2026 nach Beratung: die Bereiche der App einheitlich nach den Arbeitsschritten der LEAD-Systematik benennen (Erfassung, KI-Erfassung, Auswertung; die Darstellung ist das erzeugte Ergebnis), die Kennsätze parallel bauen und die Oberfläche neutral formulieren, ohne „du“ und ohne „Sie“. Die Arbeitsanweisungen an die KI-Modelle bleiben beim „du“. Anlasskennungen OF-2026-W44-01 (Bereichsnamen), -02 (Kennsätze), -03 (Produkttitel aus dem Profil, Bereichsnamen aus der App), -04 (neutrale Ansprache). Baut auf 0.6.9 auf.

### Geändert

- **Bereiche (OF-2026-W44-01):** Die Navigation heißt „Erfassung“ (bisher „Meldung“), „KI-Erfassung“ und „Auswertung“ (bisher „Lagebild“, Name aus `ui.lagebild.titel`), danach „Profile“ und „Einstellungen“. Die Adressen (`#/meldung`, `#/lagebild/…`) bleiben, damit Lesezeichen gültig bleiben.
- **Kennsätze (OF-2026-W44-02):** je Bereich ein Satz unter der Überschrift, parallel gebaut: „Erfassung einer Meldung nach LEAD-Systematik“, „Erfassung einer Meldung nach LEAD-Systematik mit KI-Unterstützung“, „Auswertung von Meldungen mehrerer Stellen nach LEAD-Systematik“. Die bisherigen Erläuterungen (Stufen der KI-Erfassung, Prüfung und Freigabe in der Maske, Teilansichten des Lagebilds, „Die Daten bleiben auf diesem Gerät“) entfallen.
- **Produkttitel aus dem Profil, Bereichsnamen aus der App (OF-2026-W44-03):** Überschrift und Kennsatz legt die App fest (`src/ui/Meldung.tsx`, `src/ui/KiErfassung.tsx`, `src/ui/Lagebild.tsx`, `src/App.tsx`). `ui.titel` steht nur noch über der Meldung im PDF und in dessen Metadaten, `ui.lagebild.titel` über Lagebild-PDF, Redaktionsbericht, Rückfrage „Alle … entfernen“ und Dateinamen; `ui.untertitel` erscheint, wenn vorhanden, als Ergänzung unter dem Kennsatz der Erfassung (etwa in `profile/muster`).
- **Verweise auf die Erfassung:** „In die Erfassung übernehmen“ (bisher „In die Meldungsmaske übernehmen“), „In der Erfassung öffnen“ (bisher „In der Maske öffnen“), Rückfragen bei der Übernahme, Hinweise im KI-Ergebnis; Offline-Hinweis nennt „Erfassung, Auswertung, Profile und Ausgaben“.
- **Neutrale Ansprache (OF-2026-W44-04):** Texte der Oberfläche ohne „du“ und ohne „Sie“, mit Infinitiv, Passiv oder sachlichem Bezug: KI-Erfassung (fehlender API-Schlüssel, Auftrag und Material, Dateien, Gegenstand bestätigen, Hinweis bei mehreren Sachverhalten, Ergebnis, nicht abrufbare Seiten mit „Angegebene URL“ statt „Deine URL“), Management Summary (Leeren, veraltete Fassung), Einstellungen (Ablage der Schlüssel, Schlüsselzeile, Modelle & Aufwand), Testläufe, Übergabe an die KI-Verdichtung, Über KI-LEAD („Ihre Eingaben“), Startfehler, Hinweise der App aus S1 („ist t0 hier oder im Auftrag vorzugeben“), Startprüfung und Reparaturseite (`public/`). Arbeitsanweisungen an die KI-Modelle (`src/pipeline/kontext.ts`, `src/pipeline/s2s3.ts`, `src/pipeline/vermerke.ts`, `src/profil/standardtexte/`) bleiben beim „du“.
- **Beispielprofil 1.33.1:** `titel` „Meldung“, ohne `untertitel`; Sammelmappe 3.20.1 (nur Gültigkeitsstand); Einzelheiten im Profilverlauf.
- Profilformat 1.24 (ohne Formatänderung), Spezifikation 0.6.10 (Abschnitt 5 „Bereiche und Ansprache“), docs/KI-VERORDNUNG.md (S4), README, docs/TESTZUORDNUNG.md.
- Versionsangaben 0.6.10 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 610, iOS 610).

### Tests

- `tests/ui/bereiche.test.ts` (neu, 7): Navigation, Überschrift und Kennsatz je Bereich; Produkttitel im Beispielprofil und in den PDF-Metadaten; Untertitel eines anderen Profils als Ergänzung; keine Anrede mit „du“ oder „Sie“ in `src/ui/`, `src/App.tsx` und `public/` (mit Gegenprobe); Arbeitsanweisungen bleiben beim „du“.
- Angepasst ohne Änderung des Solls (neue Bereichsnamen und Texte): `tests/ui/app.test.ts`, `tests/ui/eingabehilfen.test.ts`, `tests/ui/sprungziele.test.ts`, `tests/ui/ueber.test.ts`, die Browsertests unter `tests/browser/` (`hilfen.ts`, `barrierefreiheit`, `einstellungen`, `hauptablauf`, `kisymbol`, `pwa`, `sprungziele`).

## [0.6.9] – 29.10.2026

Grundlage: Entscheidung des Herausgebers vom 29.10.2026, bei KI-Erfassung und KI-Verdichtung je Sachverhalt einen Zeitstrahl relevanter Ereignisse zu notieren und fortzuschreiben, in der LEAD-Systematik und in der App, als eigener Bereich in standardisierter Form auf der Seite „Quellen & Referenzen“; dazu eine über viele meldende Stellen eindeutige Sachverhaltskennung (Herkunft, Anlagedatum, Zufall) und ein Bezug auf die eingehenden Sachverhalte; Bewertungswechsel trägt die App ein; Feld optional, Beispieldatensatz „Ilka“ ergänzt. Anlasskennungen ZS-2026-W44-01 (Zeitstrahl), -02 (Sachverhaltskennung), -03 (Bezug), -04 (Bewertungszeilen der App), -05 (Kenntniszeit je Zeile, nach Beratung am 30.10.2026 zur Umsetzung freigegeben). Baut auf 0.6.8 auf.

### Hinzugefügt

- **Sachverhaltskennung** (`src/kern/kennung.ts`): Form `Präfix-JJJJMMTT-XXXX` mit Präfix nach dem Feld der Rolle `land` (`kennung.praefixe` der Darstellungsdatei, Standard `kennung.standard`, ohne Angabe „SV“), Anlagedatum in der Profilzeitzone und vier Zeichen Crockford-Base32 aus `crypto.getRandomValues`; keine Doppelung innerhalb einer Meldung. In der Maske erhält ein neuer Sachverhalt sofort eine Kennung, der Kopf des Sachverhalts zeigt sie, ein Sachverhalt ohne Kennung zeigt „Kennung vergeben“ (Widget `kennung`); der Bezug ist eine Zeile mit Kennungen (Widget `kennungen`).
- **Zeitstrahl** (`src/kern/zeitstrahl.ts`, `src/ui/ZeitstrahlFeld.tsx`): Textfeld auf Meldungsebene (Rolle `zeitstrahl`, Widget `zeitstrahl`) mit einer Zeile je Ereignis `[Zn] JJJJ-MM-TT[Thh:mm] · Kennung · Typ – Kurztext [Qn] · aufgenommen JJJJ-MM-TTThh:mm`; die Kenntniszeit am Ende ist der Meldezeitpunkt der ersten Meldung mit der Zeile (ZS-2026-W44-05). Lesen, Schreiben, chronologisches Ordnen (ungültige Zeilen bleiben am Ende), Einträge je Sachverhalt. Auf der Seite „Quellen & Referenzen“ unter dem Quellenverzeichnis: Zähler, Hinweis auf ungeordnete Zeilen und Zeilen ohne Kenntniszeit, „Chronologisch ordnen“, „Aufnahmezeit ergänzen“ (setzt den Meldezeitpunkt bei Zeilen ohne Angabe) und Baukasten „Neue Zeile zusammenstellen“ (Sachverhalt über seine Kennung, Typ, Zeitpunkt, Kurztext, Vorschau, „Zeile anfügen“ mit dem Meldezeitpunkt als Kenntniszeit).
- **Formale Befunde** im Prüfschritt und im KI-Ergebnis mit stabilem Code: `ZEITSTRAHL_FORMAT`, `ZEITSTRAHL_ZEIT`, `ZEITSTRAHL_NACH_T0`, `ZEITSTRAHL_KENNUNG_UNBEKANNT`, `ZEITSTRAHL_TYP`, `ZEITSTRAHL_OHNE_BELEG`, `ZEITSTRAHL_NUMMER_DOPPELT`, `ZEITSTRAHL_AUFNAHME` (Kenntniszeit ungültig, nach t0 oder vor dem Ereignis) (Warnungen), `ZEITSTRAHL_REIHENFOLGE`, `ZEITSTRAHL_BERICHTIGUNG`, `ZEITSTRAHL_RICHTWERT`, `ZEITSTRAHL_OHNE_AUFNAHME` (Hinweise), `KENNUNG_FEHLT` (Hinweis), `KENNUNG_DOPPELT`, `BEZUG_SELBST` (Warnungen).
- **Nachbearbeitung nach S2** (`src/pipeline/zeitstrahl.ts`, aufgerufen am Ende von `nachbearbeiten`, also auch nach jeder Reparatur): Kennungen vergibt nur die App (Platzhalter `NEU-n`, leere, erfundene und fremde Kennungen werden ersetzt und in Zeitstrahl und Bezug nachgezogen; `KENNUNG_ERSETZT`, `KENNUNG_FREMD`); Bezug nur auf Kennungen aus Eingangs- und Vormeldungen einschließlich der Bezüge der Vormeldung (`BEZUG_UNBEKANNT`, `BEZUG_FEHLT`); Zeilen mit der Kennung eines Eingangs gehen an den eigenen Sachverhalt mit diesem Bezug (`ZEITSTRAHL_UMGEHAENGT`); Zeilen der jüngsten eigenen Vormeldung bleiben wortgleich, fehlende werden wiederhergestellt, veränderte stehen mit freier Nummer daneben (`ZEITSTRAHL_VORMELDUNG`); Bewertungszeilen der KI entfallen (`ZEITSTRAHL_BEWERTUNG_KI`), die App trägt je geänderter Beurteilung oder Tendenz eine Zeile zum Meldezeitpunkt ein (`ZEITSTRAHL_BEWERTUNG`); neue Zeilen erhalten den Meldezeitpunkt als Kenntniszeit (eine Angabe der KI zählt nicht), Zeilen der Vormeldung behalten ihre, ältere ohne Angabe erhalten den Meldezeitpunkt der Vormeldung.
- **Steuerungsblock von S2** (`zeitstrahlSteuerung` in `src/pipeline/kontext.ts`): Regeln zu Kennung (Kennungen der Vormeldung, Platzhalter), Bezug (Eingänge, Teilung) und Zeitstrahl (nächste freie Nummer, Berichtigung, Wendepunkte der Eingänge, keine Bewertungszeilen, Kenntniszeit nur übernehmen), nur wenn das Profil die Rollen führt.
- **Profilprüfung** (`src/profil/laden.ts`): Abschnitte `kennung` (Präfixe) und `zeitstrahl` (Typen, Bewertungs- und Berichtigungstyp, Richtwert), Rollen `sv_kennung`, `sv_bezug` und `zeitstrahl` gegen das Schema, Warnung `ZEITSTRAHL_OHNE_KENNUNG`.

### Geändert

- **Quellenverzeichnis** (`src/kern/quellen.ts`): Verweise im Zeitstrahl zählen als Zitate; die Quellen eines Sachverhalts in der Kopiervorlage schließen die Verweise seiner Zeilen ein.
- **Ausgaben:** PDF mit dem Zeitstrahl als eigenem Block nach dem Quellenverzeichnis; Lagebild-Tabelle „Sachverhalte“ mit Kennung und Bezug (aufgelöst zur meldenden Stelle) und einer Spalte „Zeitstrahl“; Rohtabelle und CSV mit „Zeitstrahl (Sachverhalt)“; Kopiervorlage mit einer Zeile „Zeitstrahl“. Die Management Summary erhält den Zeitstrahl nicht.
- **Beispielprofil 1.33.0:** LEAD-Meldevorlage 1.2 (optionale Felder `kennung`, `bezug`, `zeitstrahl`, abwärtskompatibel), Darstellungsdatei mit Rollen, Feldern, Präfixen nach ISO 3166 und Typen, Kodierleitfaden 1.6.0 mit Abschnitt 8, Arbeitsanweisung Erfassung 1.8.0, Verdichtung 2.2.0, Sammelmappe 3.20.0, Beispieldatensatz „Ilka“ mit Kennungen, Bezug und Zeitstrahl; Einzelheiten im Profilverlauf.
- Profilformat 1.23, Spezifikation 0.6.9 (Abschnitt 5.1 „Zeitstrahl, Kennung und Bezug“, offener Punkt 18), README, docs/TESTZUORDNUNG.md.
- **Befundregister:** ZS-2026-W44-01 bis -05 umgesetzt. Offen auf `befunde/eingang` (`ki-lead-befund_zeitstrahl_2026-W44.json`): ZS-2026-W44-06 (Redaktionscheck wertet Kennungen aus) und ZS-2026-W44-07 (Vorlage `profile/muster`).
- Versionsangaben 0.6.9 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 609, iOS 609).

### Tests

- `tests/kern/zeitstrahl.test.ts` (neu, 25): Zeilenform, Ordnung, Kenntniszeit, Hinweise mit Codes und Stufen, Kennungsvergabe mit fester Zufallsfolge, Verweise im Quellenverzeichnis, Beispieldatensatz.
- `tests/pipeline/zeitstrahl.test.ts` (neu, 21): Nachbearbeitung (Platzhalter, erfundene und fremde Kennungen, Bezug, Vormeldung wortgleich, Bewertungszeilen, Kenntniszeit), Steuerungsblock, ganzer Lauf der Fortschreibung.
- `tests/profil/zeitstrahl-profil.test.ts` (neu, 5): Prüfung der neuen Abschnitte und Rollen beim Laden.
- `tests/ui/zeitstrahl.test.ts` (neu, 7): Kennung beim Anlegen, „Kennung vergeben“, Zeitstrahl auf der Seite „Quellen & Referenzen“, „Aufnahmezeit ergänzen“.
- Angepasst ohne Änderung des Solls: `tests/lagebild/redaktionscheck.test.ts` (der Testfall entfernt den neuen Zeitstrahl der Beispielmeldung, weil er alle Texte selbst setzt); `tests/pipeline/kontext.test.ts` (Fassungen Kodierleitfaden 1.6.0 und Verdichtung 2.2).

## [0.6.8] – 29.10.2026

Grundlage: Rückmeldung des Herausgebers vom 29.10.2026 zu einem Lauf der KI-Erfassung (Ebola-Ausbruch, Meldezeitpunkt 29.10.2026 21:22). Die „Kurzantwort der KI“ war zu ausführlich, unstrukturiert und richtete sich eher an die Technik als an die prüfende Person. Ursachen: Die Arbeitsanweisung Erfassung 1.6.0 verlangte acht feste Zeilen, auch leer („keine“), darunter Angaben, die die App selbst anzeigt (Suchzahlen, Pflichtsuchen, angewandte SOPs mit Fassung), Selbstauskünfte ohne Prüfwert und interne Kürzel; die App zeigte den Text als einen Absatz. Baut auf 0.6.7 auf.

### Hinzugefügt

- **Gegliederte Kurzantwort** (`src/ui/kiErfassung/Kurzantwort.tsx`): Der Schritt „Prüfung und Übergabe“ zeigt beschriftete Zeilen als Beschreibungsliste mit hervorgehobener Beschriftung, Punkte mit Semikolon als Liste (die Kernaussage bleibt ungeteilt), „Dringend prüfen“ hervorgehoben und Leerangaben älterer Läufe in einer Zeile „Ohne Angabe: …“. Text ohne Beschriftung (ältere Läufe, fremde Profile) bleibt ein Absatz. `LEERANGABE` aus `src/pipeline/recherchebefunde.ts` wird dafür exportiert.

### Geändert

- **Beispielprofil 1.32.0:** Arbeitsanweisung Erfassung 1.7.0 mit der Kurzantwort als Prüfauftrag in höchstens vier Zeilen („Kernaussage“, „Bitte bestätigen“, „Lücken“, „Nicht übernommen“), Sammelmappe 3.19.1 (nur Gültigkeitsstand); Einzelheiten im Profilverlauf.
- Spezifikation 0.6.8 (Abschnitt S3), docs/TESTZUORDNUNG.md, README.
- Versionsangaben 0.6.8 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 608, iOS 608).

### Tests

- `tests/ui/kurzantwort.test.ts` (neu, 8): Gliederung und Anzeige der Kurzantwort.
- `tests/profil/sop-redaktion.test.ts`: Prüfauftrag mit höchstens vier Zeilen in Vorgabe und Beispiel, Längengrenze des Beispiels, keine Leerzeilen und Kürzel; ersetzt den Test der acht Zeilen (TP-2026-W44-32).
- `tests/pipeline/recherche-pflicht.test.ts` (1 neu): Widerspruchshinweis auch bei der neuen Form ohne Leerzeilen.

### Nachtrag vom 30.10.2026 (ohne Änderung der App)

- GitHub Actions: `actions/checkout` von v4 auf v7 in `pages.yml`, `release.yml` und `mistral-probe.yml`. v4 lief auf Node.js 20, das GitHub abkündigt; die Läufe wurden nur noch zwangsweise mit Node.js 24 ausgeführt (Warnung in der Prüfung). Ab v5 läuft die Action auf Node.js 24. Die Neuerungen von v6 (Zugangsdaten in einer eigenen Datei) und v7 (kein Checkout von Fork-PRs bei `pull_request_target` und `workflow_run`) betreffen die Workflows nicht: Sie nutzen diese Auslöser und Container nicht. docs/SICHERHEIT.md nennt die Versionsmarke beispielhaft.

## [0.6.7] – 29.10.2026

Grundlage: Rückmeldung des Herausgebers vom 29.10.2026. Nach „Weiter: Quellen & Referenzen“, „Weiter: Management Summary“ oder „Zurück: Ereignisse/Sachverhalte“ blieb die Ansicht am Seitenende des neuen Schritts. Ursache: Die App tauschte beim Wechsel von Schritt, Phase, Bereich, Reiter oder Ansicht nur den Inhalt aus; das Dokument behielt seine Scrollhöhe. Baut auf 0.6.6 und den Dokumentstand von Pull Request #90 auf.

### Hinzugefügt

- **Sprungziele** (`src/ui/sprung.ts`): `springeZu` richtet den Anfang des neuen Inhalts unter dem mitlaufenden Kopf aus (Kopfhöhe live gemessen, 12 px Abstand, sofort statt animiert) und setzt den Fokus wahlweise immer, nur bei verlorenem Fokus oder nie; `useSprung` führt den Sprung nach dem Zeichnen des neuen Inhalts aus; Sprünge in der verborgenen KI-Erfassung merkt sich die App und holt sie beim Zeigen nach. Die Ziele je Auslöser stehen in der Spezifikation („Sprungziele“).
- **Meldung:** „Weiter“ und „Zurück“ springen an den Anfang des Arbeitsbereichs und fokussieren die neue Überschrift; die Schrittleiste scrollt nur bei Bedarf und behält den Fokus; „Meldung öffnen“ zeigt den Statuskasten, „Neue Meldung“ den Seitenanfang. In Listen (etwa „Ereignis/Sachverhalt hinzufügen“) erhält der neue Eintrag den Fokus auf seinem ersten Feld, nach „Entfernen“ der vorige Eintrag.
- **Ansichten:** Hauptnavigation, Zurück und Vor im Browser beginnen oben; die KI-Erfassung kehrt an die zuletzt gesehene Stelle zurück. Übernahmen in die Maske springen zu Schritt 1 mit Fokus auf dessen Überschrift, „Profil verwenden“ zur Überschrift der Meldung, „Zu den Einstellungen“ und die Übergabe an die KI zum Arbeitsbereich der Zielansicht, der KI-Chip zur Laufanzeige.
- **KI-Erfassung:** Jeder Phasenwechsel richtet zusätzlich zum Fokus (seit 0.6.5) den Arbeitsbereich aus; nach der Orientierungssuche für einen einzelnen Sachverhalt steht dessen Karte oben.
- **Einstellungen und Lagebild:** Bereichs- und Reiterleiste scrollen nur bei Bedarf und behalten den Fokus; ein Knopf in einem Bereich der Einstellungen (etwa „Schlüssel hinterlegen“) und die Kennzahlen der Lagebild-Übersicht springen mit Fokus auf das Ziel.

### Geändert

- Spezifikation 0.6.7 (Abschnitt „Bedienung, Adresse und Rückfragen“, neue Tabelle „Sprungziele“), docs/BARRIEREFREIHEIT.md 1.3, docs/TESTS.md, docs/TESTZUORDNUNG.md, README.
- Versionsangaben 0.6.7 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 607, iOS 607).

### Behoben

- **Ansicht blieb nach „Weiter“ und „Zurück“ am Seitenende** des neuen Schritts; ebenso nach einem Wechsel der Ansicht, eines Bereichs der Einstellungen und nach „S1 starten“ am Ende des Auftrags.
- **Fokus nach „Weiter“ und „Zurück“ der Meldung** blieb am Knopf, der im neuen Schritt am Seitenende steht (docs/BARRIEREFREIHEIT.md beschrieb seit 1.2 bereits den Fokus auf der neuen Überschrift).

### Tests

- `tests/ui/sprungziele.test.ts` (neu, 12): Ausrichtung unter dem Kopf, Scrollen nur bei Bedarf, Fokusregeln, nachgeholter Sprung; Meldung mit „Weiter“/„Zurück“ durch alle Schritte, Schrittleiste, Listeneinträge; Einstellungen; Wechsel der Ansicht mit der zuletzt gesehenen Stelle der KI-Erfassung.
- `tests/browser/sprungziele.spec.ts` (neu, 3): vom Seitenende aus „Weiter“ und „Zurück“ breit und mit 390 px, Hauptnavigation; schlägt mit dem Stand 0.6.6 fehl.
- `tests/support/dom.ts`: `window.scrollTo` für jsdom, `scrollAufrufe()`.

## [0.6.6] – 27.10.2026

Grundlage: Fehlermeldung des Herausgebers vom 27.10.2026. Beim Erstellen der Management Summary zeigte der Schritt, anders als die Stufen der KI-Erfassung, weder Laufzeit noch Kosten, und der KI-Chip oben rechts blieb auf „KI offline“. Ursache: Nur die KI-Erfassung meldete ihren Lauf an die Kopfleiste, und die Laufzeile mit Uhr und Kosten war an deren Lauf gebunden. Baut auf 0.6.5 auf.

### Hinzugefügt

- **Laufzeile der Management Summary:** Während der Erstellung Uhr, „von voraussichtlich …“, geschriebene Zeichen und voraussichtliche Kosten nach Modell und Aufwand der Wahl im Schritt; die tatsächlichen Kosten stehen wie bisher nach der Antwort unter der Fassung. `kurzfassungErstellen` reicht dafür den Fortschritt des Anbieters durch (neuer, optionaler Parameter `fortschritt`); `schaetzeKurzfassungFuer` schätzt die Eingabe aus Arbeitsanweisung und Meldung.
- **Dauer der Management Summary** (`MS_DAUER` in `src/pipeline/schaetzung.ts`) aus der Abnahme vom 25.10.2026 und ihrer Nachmessung, nach den Rundungsregeln der Schätzung: Sonnet „mittel“ bis 10 s, Haiku „mittel“ 10–20 s, Opus und gpt-6.1-sol „mittel“ 10–40 s, Mistral Medium 3.5 „hoch“ 10–90 s, Mistral Large 4 „hoch“ 90–210 s. Gilt auch für die Schätzung der Testart „Management Summary“ unter „Testläufe“.

### Geändert

- **KI-Chip** (`src/ui/KiSymbol.tsx`): Stufe „ms“; während der Management Summary „KI online“ mit deren Titel im zugänglichen Namen, ein Klick führt zur Meldung. Die Management Summary meldet über `laufMelden` im KI-Zugang (`src/ui/kiZugang.ts`), die App hält diesen Lauf getrennt von dem der KI-Erfassung. Rückfrage beim Profilwechsel und beim Verlassen der Seite (TP-2026-W44-20) gelten auch für die Management Summary.
- **Laufzeile ausgelagert** (`src/ui/LaufUhr.tsx`): Uhr, erwartete Dauer, Zeichen und Kosten aus der Laufanzeige der KI-Erfassung; deren Anzeige ist unverändert.
- Spezifikation 0.6.6 (Management Summary, KI-Chip, Testläufe), docs/TESTS.md, docs/TESTZUORDNUNG.md, README.
- Versionsangaben 0.6.6 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 606, iOS 606).

### Behoben

- **Management Summary ohne Laufzeit und Kosten, KI-Chip blieb „KI offline“** während der Erstellung; ein Profilwechsel brach eine laufende Management Summary ohne Rückfrage ab.

### Tests

- `tests/ui/kurzfassung-lauf.test.ts` (neu): Laufzeile während der Erstellung; Meldung an die Kopfleiste bis Ende, Abbruch und Verlassen des Schritts.
- `tests/ui/kisymbol.test.ts`: Stufe „ms“ mit Titel und „Zur Meldung“.
- `tests/pipeline/schaetzung.test.ts`: `MS_DAUER` gegen die Messwerte; `tests/forschung/vergleichslauf-umfang.test.ts` erwartet für Sonnet „mittel“ eine Dauer.

## [0.6.5] – 27.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44.json`, Befunde TP-2026-W44-12 bis -22 (Kategorie Frontend), vom Herausgeber am 26.10.2026 freigegeben (W44-19 und -22 mit Maßgabe angepasst: `katalog.ts` als einzige Farbquelle mit einem CSS-Fallback, den ein Vite-Plugin erzeugt, Katalog mit Basiswerten per Spread, Stylesheet nach Bereichen geteilt; automatische Prüfung nur mit axe-core je Bereich, dazu ein WebKit-Projekt für die Kerntests, keine Screenshot-Regression und keine zusätzlichen Komponententests). Dazu nach Maßgabe zu W44-17, -18 und -20 die Regeln des React-Compilers in ESLint, der statische Import von JSZip in `speicher/laufSpeicher.ts` und die Rückfragen aus PR #79.

### Hinzugefügt

- **Hash-Routing** (TP-2026-W44-20): Ansicht, Bereich der Einstellungen und Reiter des Lagebilds stehen in der Adresse (`#/einstellungen/modelle`, `#/lagebild/redaktion`; `src/ui/app/adresse.ts`). Neuladen behält die Stelle, Zurück und Vor im Browser wechseln sie, ein Lesezeichen öffnet sie. Inhalte stehen nie in der Adresse.
- **Eigener Rückfragedialog** (TP-2026-W44-20): `bestaetigen()` in `src/ui/bestaetigung.ts` (modales `<dialog>`, Fokus zuerst auf „Abbrechen“ und im Dialog gehalten, Escape bricht ab, der Fokus kehrt zurück) ersetzt alle 17 Aufrufe von `window.confirm`, auch „Alle löschen“ und „Lauf löschen“ aus PR #79.
- **Befunde am Feld** (TP-2026-W44-15): Schema- und Pflichtbefunde der Meldungsmaske stehen am Feld mit `aria-invalid` und einem per `aria-describedby` verknüpften Fehlertext (`src/ui/feldBefunde.ts`, `FeldBefundeKontext`); ein Befund im Prüfschritt ist eine Schaltfläche, die in den Schritt wechselt und das Feld fokussiert. Das Pflichtkennzeichen setzt `HilfeFeld` für alle Beschriftungen aus `pflicht`.
- **Statusregion der Laufanzeige** (TP-2026-W44-12): Eine unsichtbare Statusregion meldet den Wechsel der Stufe und neue Einträge des Ereignisprotokolls, höchstens alle 5 s; neben der Uhr steht „von voraussichtlich …“ aus der Schätzung.
- **Warnung beim Verlassen** (TP-2026-W44-20): Solange ein KI-Lauf läuft, fragt der Browser beim Schließen oder Neuladen nach.
- **„Programmdateien reparieren“** unter „Einstellungen → Über KI-LEAD“ (TP-2026-W44-21): Verweis auf `reparatur.html` in einem neuen Fenster.
- **Farbtoken-Fallback aus dem Katalog** (TP-2026-W44-19): `src/darstellung/fallback.ts` mit dem Vite-Plugin `farbtokenFallback()` setzt im Entwicklungsserver und im Build ein `<style id="ki-lead-farbtoken">` mit „Neutral · Hell“ bzw. bei dunkler Systemeinstellung „Neutral · Night Mode“ samt Signalfarben in `index.html`.
- **axe-core in den Browsertests** (TP-2026-W44-22): `@axe-core/playwright` 4.14.0 (MPL-2.0, Entwicklungsabhängigkeit; THIRD-PARTY-NOTICES.md §5) prüft jeden Bereich gegen WCAG 2.0/2.1/2.2 A und AA. Projekt `webkit` in `playwright.config.ts` für die Kerntests, Skript `npm run test:browser:webkit`; die CI lädt WebKit mit `npx playwright install --with-deps webkit`; die WebKit-Tests blockieren (Entscheidung des Herausgebers vom 27.10.2026, nach dem ersten grünen Lauf) und sind auf 20 Minuten begrenzt; die Installation ist auf 10 Minuten begrenzt und nicht blockierend, weil sie in der CI wiederholt hing – scheitert sie, entfallen die WebKit-Tests mit einer Warnung am Lauf. Fehlschläge der Browsertests erscheinen in der CI zusätzlich als Annotation (Reporter „github“).

### Geändert

- **Zustandsschnitt** (TP-2026-W44-17): Die KI-Erfassung führt ihren Zustand mit `useReducer` und einer Zustands-Union (`src/ui/kiErfassung/zustand.ts`) statt 22 `useState`; Auftragsformular, Laufanzeige (eigene Uhr, Stand außerhalb von React), Bestätigung, Ergebnis und frühere Läufe liegen in eigenen Dateien unter `src/ui/kiErfassung/`. `App.tsx` nutzt die Hooks `useFarbschema`, `useZwischenstand` und `useKiUebergabe` (`src/ui/app/`) und reicht Profil, Einstellungen, Schlüssel und den Weg in die Einstellungen über `KiZugangContext` (`src/ui/kiZugang.ts`) weiter; Props der Komponenten gehen vor. Übergabedialog, Redaktionscheck, Kopiervorlage und Marken des Lagebilds liegen unter `src/ui/lagebild/`, `HilfeFeld` in `src/ui/HilfeFeld.tsx` für KI-Erfassung, `GrenzFeld` und `Feld`. Verhalten unverändert.
- **ESLint** (TP-2026-W44-17): Regeln des React-Compilers aus `eslint-plugin-react-hooks` aktiv; `set-state-in-effect` und `purity` als Warnung für Fundstellen in nicht umgebauten Komponenten (`Farbschema.tsx`, `Profile.tsx`, `QuellenFeld.tsx`, `Testlaeufe.tsx`, `Eingabehilfen.tsx`).
- **Leistung** (TP-2026-W44-18): Die Zahl der geschriebenen Zeichen in der Laufanzeige wird höchstens alle 250 ms neu gezeichnet; `ModellWahl`, `LaufSchaetzung` und der Vergleichskasten mit `React.memo`; JSZip per dynamischem Import nur beim Lesen oder Schreiben eines ZIP (auch `speicher/laufSpeicher.ts`); Lagebild, Profile, Einstellungen und der Lesetext (markdown-it) als nachgeladene Teile, nach dem ersten Zeichnen vorgeladen (`src/ui/nachladen.tsx`); Kopiervorlage memoisiert. Haupt-JavaScript 1 474 kB statt 1 882 kB (unkomprimiert); der Service Worker hält die neuen Teile vor.
- **Bewertungsfarben nach Rang** (TP-2026-W44-16): `rangBeurteilung` und `signalTendenz` (`src/lagebild/lagebild.ts`); Felder und Sachverhalte tragen `data-rang` (3 bis 0) und `data-tendenz`, die Stylesheets färben danach statt nach Wörtern des Beispielprofils (`.wert-geringfügig`, `.stufe-kritisch` u. a.). Für das Beispielprofil unverändert; Profile mit anderen Stufenwörtern erhalten dieselben Farben. docs/PROFILFORMAT.md 1.22.
- **Fokusführung** (TP-2026-W44-13): Nach einem Phasenwechsel der KI-Erfassung liegt der Fokus auf der Überschrift des neuen Schritts; der Übergabedialog im Lagebild übernimmt den Fokus, schließt mit Escape und gibt ihn an den Knopf zurück.
- **Barrierefreiheit** (TP-2026-W44-14): Bedienelemente in Listen nennen ihren Eintrag („Lauf 2 vom … löschen“, „Kopieren: “ mit der Kennung des Sachverhalts u. a.); `aria-current="page"` für Hauptnavigation, Bereiche der Einstellungen (bisher `"true"`) und Reiter des Lagebilds (bisher `aria-pressed`), `"step"` für Schrittfolgen; Grundschrift in `rem` (1.0625rem bzw. 1rem, bei der Vorgabe des Browsers gleich groß); kleine Knöpfe mindestens 24 px hoch, bei Bedienung mit dem Finger 44 px; sanftes Scrollen nur ohne „Bewegung reduzieren“ (`src/ui/bewegung.ts`).
- **Ohne Netz** (TP-2026-W44-20): S1, Orientierungssuche, S2 und „S2 erneut starten“ sind gesperrt, mit Hinweis per `aria-describedby`; bis 0.6.4 scheiterte der Lauf erst am Abbruch.
- **Farbquelle und Stylesheet** (TP-2026-W44-19): `katalog.ts` mit `HELL_BASIS` und `DUNKEL_BASIS` per Spread (Werte aller 22 Schemata unverändert); die Stylesheets setzen keine Farbtoken mehr. Die eigene Palette in `styles.css` („Lagekartenpapier“, Papier `#eef1ee`) entfällt; sie galt nur bis zum Start von JavaScript, maßgeblich ist der Katalog (`#F5F6F7`). `src/styles.css` bindet per `@import` die Bereichsdateien `src/styles/basis`, `formular`, `profile`, `einstellungen`, `ki`, `lagebild` und `a11y` ein; drei Breakpoints (480, 640, 860 px; bisher auch 520 und 600), im Kopf von `styles.css` dokumentiert; `!important` nur noch für reduzierte Bewegung und Druck. Darstellung mit JavaScript unverändert (Vergleich der berechneten Stile in 132 Zuständen).
- **PWA** (TP-2026-W44-21): Die Startprüfung wartet 20 s ab „load“ und nur bei leerem Wurzelelement (Obergrenze 60 s ab Aufruf); Splash-Farbe des Manifests `#F5F6F7` statt `#E75B12`; der Service Worker antwortet ohne Netz und ohne Cache-Eintrag mit einer Fehlerantwort. docs/STARTPROBLEME.md.
- **Browsertests** (TP-2026-W44-22): `npm run test:browser` führt die Chromium-Projekte kern und pwa aus und kommt ohne WebKit aus; die CI ruft `test:browser:kern`, `test:browser:pwa` und `test:browser:webkit`.
- Spezifikation 0.6.5, docs/BARRIEREFREIHEIT.md 1.2, docs/PROFILFORMAT.md 1.22, docs/farbschemas.md, docs/STARTPROBLEME.md, docs/TESTS.md, docs/TESTZUORDNUNG.md, README.
- Versionsangaben 0.6.5 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 605, iOS 605).

### Behoben

- **Sekundenzähler in der Live-Region** (TP-2026-W44-12): Die Laufanzeige war als Ganzes `aria-live`; Screenreader sagten jede Sekunde den Zähler an. Der Zähler trägt jetzt `role="timer"` und `aria-hidden`.
- **Fokus auf dem Dokument** (TP-2026-W44-13): Nach S1, S2 oder einem Abbruch fiel der Fokus auf das Dokument, sobald der auslösende Knopf verschwand.
- **Mehrdeutige Namen** (TP-2026-W44-14): Listen mit mehreren „Entfernen“, „Löschen“ oder „Kopieren“ ließen sich mit dem Screenreader nicht unterscheiden.
- **Nicht erreichbare Scrollbereiche** (TP-2026-W44-22): Tabellen und Kopiervorlagen des Lagebilds, der Redaktionscheck sowie Stufen und Ereignisse der KI-Erfassung scrollten, ohne mit der Tastatur erreichbar zu sein; jetzt fokussierbar und benannt. „Suchbegriff hinzufügen“ beginnt im zugänglichen Namen mit dem sichtbaren Text (WCAG 2.5.3).
- **Bewertungsfarben fremder Profile** (TP-2026-W44-16): Profile mit anderen Stufenwörtern als das Beispielprofil blieben ungefärbt.
- **Fehlalarm der Startprüfung** (TP-2026-W44-21): Auf langsamen Geräten oder Verbindungen zeigte sie nach festen 20 s ab Aufruf einen Startfehler, obwohl die App noch lud.
- **Klasse des Rückfragedialogs** (TP-2026-W44-20): `.rueckfrage` statt `.bestaetigung`, die schon die Datenbestätigung der KI-Erfassung trug.
- **Farbschema-Auswahl mit kurzen Optionstexten; Safari ohne seitliches Scrollen** (gefunden vom WebKit-Projekt, TP-2026-W44-22; Entscheidungen des Herausgebers vom 27.10.2026): In Safari war der Bereich „Darstellung“ in Smartphone-Breite 788 statt 390 px breit; die Inhaltsbreite (771 px) entsprach dem Text der längsten Option „Automatisch (nach System: …)“. Die Option heißt jetzt „Automatisch (wie Gerät)“; die Regel steht als Hinweis unter dem Feld, nur bei dieser Auswahl und mit `aria-describedby` verbunden („Folgt der Einstellung des Geräts: hell → Neutral · Hell, dunkel → Neutral · Night Mode, „Mehr Kontrast“ → Kontrast · Hell bzw. Kontrast · Dunkel.“; Namen aus dem Katalog). Die Kontrast-Optionen heißen nur noch „Kontrast · Hell“ und „Kontrast · Dunkel“ unter der Gruppe „Kontrast (Text mindestens 7:1)“. Der Test „Smartphone: … ohne seitliches Scrollen“ nennt im Fehlerfall Seitenbreite und überstehende Elemente. `date-released` in `CITATION.cff` auf den 27.10.2026. Die axe-Prüfung wartet je Variante, bis die App den Farbmodus angewandt hat (`data-farbmodus`); sonst maß sie in der CI gelegentlich mitten im Farbwechsel des KI-Chips.

### Tests

- `tests/darstellung/fallback.test.ts` (neu, 5): Fallback hell und dunkel gleich „Neutral · Hell“ bzw. „Neutral · Night Mode“ samt Signalfarben, Vite-Plugin in `vite.config.ts`, keine Farbtoken in den Stylesheets, jede verwendete Variable definiert (TP-2026-W44-19); `tests/darstellung/farbschemas.test.ts` unverändert.
- `tests/ui/erfassung.test.ts` (3 neu): `aria-invalid` mit verknüpftem Fehlertext, Sprung aus dem Prüfschritt (TP-2026-W44-15); `data-rang` mit der Vorlage `profile/muster/` und eigenen Stufenwörtern (TP-2026-W44-16).
- Browsertests (12 neu): `barrierefreiheit.spec.ts` kein Zähler in einer Live-Region (TP-2026-W44-12), eindeutige Namen je Liste (TP-2026-W44-14), axe-core für Meldung, KI-Erfassung, Lagebild, Profile und Einstellungen mit allen Schritten, Reitern und Bereichen, breit und hell sowie 390 px und dunkel (5, TP-2026-W44-22); `hauptablauf.spec.ts` Fokus nach S1 und im Übergabedialog (2, TP-2026-W44-13), Rückfragedialog (TP-2026-W44-20); `einstellungen.spec.ts` Adresse mit Zurück, Vor und Neuladen (TP-2026-W44-20); `pwa.spec.ts` ohne Netz gesperrt (TP-2026-W44-20). Der Test zu erzwungenen Farben läuft nur in Chromium.
- `tests/support/dom.ts`: `dialogAntwort()` und `dialogeOffenLassen()`, `showModal`/`close` für jsdom; `tests/support/dateien.ts`: `stylesheetText()`. `tests/browser/pwa-server.ts`: Testfassungen mit umbenannter Startdatei ziehen die Verweise der nachgeladenen Teile mit, wie ein echter Build (sonst scheiterte das Vorladen und die Seite lud nach `vite:preloadError` neu; TP-2026-W44-18).
- Angepasst ohne Änderung des Solls: `tests/ui/testlaeufe.test.ts`, `einstellungen.test.ts`, `ki-erfassung-laeufe.test.ts` mit `dialogAntwort()` statt `vi.spyOn(window, "confirm")`, `hauptablauf.spec.ts` und `testlaeufe.spec.ts` mit Klick im Dialog statt `page.on("dialog")` (TP-2026-W44-20); `aria-current` „page“ statt „true“ in `tests/ui/einstellungen.test.ts` und `tests/browser/einstellungen.spec.ts` (TP-2026-W44-14); `tests/darstellung/barrierefreiheit.test.ts` liest das Stylesheet samt Bereichsdateien (TP-2026-W44-19); `tests/ui/farbschemas.test.ts` wartet auf die nachgeladenen Einstellungen (TP-2026-W44-18); `tests/ui/ueber.test.ts` erwartet acht Verweise (TP-2026-W44-21). Zusammen 8 neue Funktions- und Komponententests (1 271 statt 1 263) und 12 neue Browsertests (50 statt 38 in Chromium).

## [0.6.4] – 27.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44.json`, Befunde TP-2026-W44-28 bis -35 (Kategorie Arbeitsanweisungen), vom Herausgeber am 26.10.2026 freigegeben (W44-30, -31 und -32 mit Maßgabe angepasst: Zuordnung zum Ereignisraum als allgemeine Regel mit Ausnahme C09, wo der Behandlungsort zusätzlich als Kapazitätsbezug zählt; Auftragsangaben in den Steuerungsblock, `{{auftrag.*}}` bleibt für fremde Profile gültig; Pflegeregel A.10.2 „ein Ort, Verweise sonst“ mit dem Kodierleitfaden als einzigem Ort). Beispielprofil 1.31.0 mit SOP-Sammelmappe 3.19.0, Vorlage 0.6.1.

### Hinzugefügt

- **Präambel und Caching des Systemauftrags von S2** (TP-2026-W44-31): zwei Zeilen vor den Profilgrundlagen (Rolle, Leseordnung, Datenregel; `s2Praeambel`); Präambel, Profilgrundlagen, SOPs und Arbeitsanweisung tragen `cache: true` (bei Verdichtung Anweisung und Zusatz in einem Block, damit höchstens vier Cache-Haltepunkte entstehen). Bis 0.6.3 wurde die Arbeitsanweisung (rund 8 000 Token) bei jedem Lauf, jeder Nachforderung und jeder Vervollständigung neu bezahlt.
- **Warnung bei großer Anfrage an S2** (TP-2026-W44-31): `s2Umfang` und `s2UmfangWarnung` (`src/pipeline/schaetzung.ts`: drei Zeichen je Token, Warngrenze 200 000 Token Eingabe, Begründung im Kommentar). Der Bestätigungsschritt vor S2 zeigt den Hinweis; im Ergebnis steht `S2_EINGABE_UMFANG`, am Protokolleintrag eine Notiz. Material ist je Datei (400 000 Zeichen), nicht in der Summe begrenzt.
- **Offene Platzhalter als Befund** (TP-2026-W44-33): `offenePlatzhalter` im Protokolleintrag von S2 und der Management Summary, Warnung `ANWEISUNG_PLATZHALTER_OFFEN` im Ergebnis bzw. Hinweis der Management Summary; beim Laden Warnung `PLATZHALTER_UNBEKANNT` für Platzhalter, die die App in der jeweiligen Anweisung nicht füllt (etwa `{{auftrag.stichtaq}}`).
- **Sprachliche Treue der Management Summary** (TP-2026-W44-34): `kurzfassungTreue` gibt Hinweise, wenn ein Beurteilungs- oder Tendenzwort keinen Sachverhalt der Meldung trifft (eine vermerkte abweichende Bewertung zählt) und wenn eine Zahl, die die Meldung nur mit Modalwort führt, ohne steht.

### Geändert

- **Auftrag im Steuerungsblock** (TP-2026-W44-31): Sachverhalt, Ausgangsquellen, Prüffrage und bestätigte Gliederung stehen im Steuerungsblock (System, zuletzt) statt als `{{auftrag.*}}` in der Arbeitsanweisung; Redaktionsvermerke stehen im selben laufabhängigen Schlussblock vor der Steuerung. `{{auftrag.*}}` und `{{jetzt}}` gelten für fremde Profile weiter, werden aber nicht mehr empfohlen; eine solche Anweisung bleibt ungecacht.
- **Datenhülle des Materials** (TP-2026-W44-29): Schließtags von `<material>`, `<stichworte>` und `<urls>` im Inhalt werden neutralisiert (`huellenInhalt`), Attributwerte verlieren spitze Klammern; der Systemauftrag von S1 enthält die Datenregel (`MATERIAL_DATENREGEL`), ebenso die Präambel von S2.
- **Ein Platzhalterkontext für alle Anweisungen** (TP-2026-W44-33): `profilPlatzhalter` und `kennsatzPlatzhalter` in `src/profil/platzhalter.ts` für Erfassung, Verdichtung und Kurzfassung; bis 0.6.3 kannte nur die Erfassung `ebene` und `name` und nur die Kurzfassung einen Vorgabewert für `lageprodukt`. `AuftragsText` folgt `AUFTRAG_SCHLUESSEL`.
- **Kurzantwort** (TP-2026-W44-32): Der Ausgabevertrag verlangt die Form der Arbeitsanweisung statt „höchstens acht Sätze“; die Erfassung des Beispielprofils gibt acht beschriftete Zeilen vor. `kurzantwortBehauptetRecherche` wertet beschriftete Leerangaben („nicht zugängliche Prüffragen: keine“) nicht als Behauptung.
- **Arbeitsmodus** (TP-2026-W44-35): S1 nennt „Recherche durchführen“ ohne verfügbare Werkzeuge wie Steuerungsblock und Arbeitsanweisung „nicht verfügbar“.
- **Beispielprofil 1.31.0:** Kodierleitfaden 1.5.0 als einziger Ort für Achsenregeln, Quellenkategorien und Rangfolge; Teil A (Sammelmappe 3.19.0) mit Zählregeln in A.3, Ausnahme C09 (1.3.0) und Pflegeregel A.10.2 „ein Ort, Verweise sonst“; Arbeitsanweisungen Erfassung 1.6.0 (neue Gliederung, Verweise, Kurzantwort, ohne Beispiel-JSON und ohne Auftragsplatzhalter), Verdichtung 2.1.0, Kurzfassung 2.4.0; Darstellungsdatei nur mit Kategorienamen (TP-2026-W44-28, -29, -30, -32, -34, -35; Einzelheiten im Profilverlauf). Vorlage 0.6.1: Erfassung ohne Auftragsplatzhalter (TP-2026-W44-31).
- Spezifikation 0.6.4, docs/PROFILFORMAT.md 1.21, docs/SICHERHEIT.md 1.5 (Grenze der Datenhülle), docs/TESTZUORDNUNG.md, README.
- Versionsangaben 0.6.4 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 604, iOS 604).
- **Entscheidungen des Herausgebers vom 27.10.2026 zu TP-2026-W44-32** (Kodierleitfaden 1.5.0, ohne neue Fassungsnummer): JSON-Schema der Meldung mit den Stufentexten auf Rang 1 der Rangfolge; Dateiformat und Bearbeitungsmodus unerheblich für die Quellenkategorie; keine automatische Umstufung bestehender Quelleneinträge in allen Kategorien; Aktualität in der Kodierfrage von D7; Fassungstabelle des Kodierleitfadens aufsteigend sortiert. Die SOP-Sammelmappe bleibt 3.19.0.

### Behoben

- **Verweis auf ein nie beigefügtes Beispiel-JSON** (TP-2026-W44-28): Die Erfassung nannte es als Stilvorlage und in der Rangfolge.
- **Hülle verlassen** (TP-2026-W44-29): Ein Eingang mit „</material>“ im Text schloss bis 0.6.3 die Datenhülle; der Rest las sich wie Text der App.
- **Stille Tippfehler in Platzhaltern** (TP-2026-W44-33): `{{auftrag.stichtaq}}` oder `{{profil.ebene}}` in der Verdichtung landeten ohne Hinweis als „[nicht angegeben]“ im Prompt.
- **Zählregeln nur in der Verdichtung** (TP-2026-W44-30): Fortgeltung und Teilmenge/Hochrechnung standen nicht im Prompt der Erfassung, die Raumzuordnung nirgends; die Bewertungsfälle `zaehlregel-*` prüften Regeln, die der geprüfte Prompt nicht trug.

### Tests

- `tests/profil/sop-redaktion.test.ts`: Entscheidungen vom 27.10.2026 und aufsteigende Fassungstabelle des Kodierleitfadens (TP-2026-W44-32); Erkennungsmuster der Rangfolge an Rang 1 mit JSON-Schema angepasst.
- `tests/profil/anweisungen-kopplung.test.ts` (neu, 5): GRENZEN gegen die Kurzfassung, Arbeitsmodi gegen den Steuerungsblock, Beispielzeile „Handlungsrelevant bis:“ aus A.4 durch `fristen`, Quellenbeispiele des Kodierleitfadens ohne Befund, `_entstehung`-Beispiel gegen Schema und `kodierleitfadenKennung` (TP-2026-W44-35).
- `tests/profil/sop-redaktion.test.ts` (6 neu, 1 umgestellt): Quellentabelle genau einmal im Profilpaket, Achsenregeln, Begründungsmuster und Rangfolge nur im Kodierleitfaden, übernommene Regeln dort vorhanden, A.10.2 „ein Ort, Verweise sonst“, Gliederung und Kurzantwort der Erfassung (TP-2026-W44-32); KP-2026-W43-41 prüft statt Gleichlaut den einen Ort mit Verweis.
- `tests/profil/profile.test.ts` (3 neu): beigefügte Dokumente nur, wenn die App sie erzeugt (TP-2026-W44-28); Platzhalter der drei Anweisungen beider Profile und der Standardtexte bekannt, Prüfung beim Laden (TP-2026-W44-33).
- `tests/pipeline/material.test.ts` (3 neu): kein zweiter Schließtag, Datenregel in S1, Kurzantwortzeile zu nicht befolgten Aufforderungen (TP-2026-W44-29).
- `tests/pipeline/vorgaben.test.ts` (4 neu): alle Systemblöcke vor dem Steuerungsblock mit `cache: true` (Erfassung, Fortschreibung, Verdichtung; höchstens vier Haltepunkte), Präambel und Auftrag im Steuerungsblock, fremdes Profil mit `{{auftrag.*}}`, Warnung bei großer Anfrage (TP-2026-W44-31).
- `tests/evaluation/schemata.test.ts` (3 neu): Stichwort je Zählregel-Fall in A.3 und im Prompt der Erfassung, Ausnahme C09 in Teil A und C09, Prüflisten der Verdichtung (TP-2026-W44-30).
- `tests/pipeline/kurzfassung.test.ts` (5 neu): offener Platzhalter der Kurzfassung (TP-2026-W44-33); „kritisch“ ohne kritischen Sachverhalt, abweichende Bewertung, Zahl ohne Modalwort, Beispielpaare (TP-2026-W44-34).
- `tests/pipeline/stufen.test.ts` (2 neu): Tippfehler im Platzhalter in Protokoll und Befund, Beispielprofil ohne offene Platzhalter (TP-2026-W44-33); `tests/pipeline/recherche-pflicht.test.ts` (2 neu): beschriftete Kurzantwort mit und ohne Behauptung (TP-2026-W44-32).
- Angepasst an den neuen Aufbau des Systemauftrags von S2 ohne Änderung des Solls (Bearbeitungszeit und Auftrag jetzt im Steuerungsblock, Blöcke um die Präambel verschoben): `tests/pipeline/fortschreibung.test.ts`, `stufen.test.ts`, `verdichtung.test.ts`; `tests/profil/profilansicht.test.ts` (Platzhalter in einem ergänzten Text statt in der Anweisung des Beispielprofils); Fassungsangaben in `tests/pipeline/kontext.test.ts` und `tests/profil/profilansicht.test.ts`. Zusammen 33 neue Tests (1 263 statt 1 230).

## [0.6.3] – 27.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44.json`, Befunde TP-2026-W44-23 bis -27 (Kategorie Modularität), vom Herausgeber am 26.10.2026 freigegeben (W44-26 und -27 mit Maßgabe angepasst: Registry der Anbieter jetzt und zusätzlich Ollama als lokaler Anbieter über die OpenAI-kompatible Schnittstelle; Kennsatz-Schlüssel `handlungsrelevant`, `aenderung` und `abweichung` verbindlich, Pflicht in der Vorlage, Warnung beim Laden).

### Hinzugefügt

- **Ollama als vierter Anbieter** (TP-2026-W44-26): lokale Modelle über die OpenAI-kompatible Schnittstelle von Ollama (`src/anbieter/ollama.ts`, Standardadresse `http://localhost:11434/v1`, einstellbar nur auf `localhost` bzw. `127.0.0.1` mit Port 11434). Modellkennung `ollama:<modell>`, an Ollama ohne Präfix; kein Schlüssel, keine Websuche und kein Seitenabruf, kein Aufwand (feste Stufe „mittel“), Kosten 0. Unter „KI-Anbieter & API“ eine eigene Karte mit Adresse, lokalem Modell (Vorgabe `llama3.1`), „Speichern“ und „Verbindung prüfen“; „KI-Profil Ollama“ setzt das lokale Modell für alle Aufgaben. Die Oberfläche sagt, dass lokale Modelle ohne Websuche arbeiten und die Ergebnisqualität nicht erprobt ist. Die Content-Security-Policy erlaubt dafür `http://localhost:11434` und `http://127.0.0.1:11434` (Begründung in docs/SICHERHEIT.md, Abschnitt 3.9).
- **Schichtentest** (TP-2026-W44-23): `tests/kern/schichten.test.ts` prüft die Importkanten zwischen den Verzeichnissen unter `src/` gegen eine Positivliste, die Pakete je Schicht und das Fehlen von Zyklen; `kern` importiert nichts außerhalb, `pipeline` weder `ui`, `speicher`, `schluessel` noch `idb-keyval`, IndexedDB nur in `speicher`, `schluessel` und `darstellung`, Evaluationsmaterial nur in `forschung`.
- **Pflichtkennsätze** (TP-2026-W44-27): Fehlt einem Profil einer der Kennsätze `handlungsrelevant`, `aenderung` oder `abweichung`, lädt es mit der Warnung `KENNSATZ_FEHLT` je Kennsatz (Profilformat 1.20). Die Vorlage `profile/muster/` 0.6.0 führt alle drei.
- **Unbekannte Modellkennung im Profil** (TP-2026-W44-26): Eine Kennung in `modelle`, die keinem Anbieter gehört, ergibt beim Laden die Warnung `MODELL_UNBEKANNT`; für die Rolle gilt die Vorgabe der App.

### Geändert

- **Importzyklen gelöst** (TP-2026-W44-23): `APP_KENNUNG` und `APP_VERSION` in `src/kern/version.ts`, `ProfilEintrag` in `src/kern/typen.ts`, `eingangsInfo` in `src/kern/eingang.ts`, Einteilung der SOPs (`fachSops`, `gemeinsameSops`, `istBaustein`, `istInhaltsgeruest`) in `src/profil/sop.ts`, Standardtexte in `src/profil/standardtexte.ts`; `pipeline/kontext.ts` und `pipeline/kurzfassung.ts` exportieren sie weiter. Keine Zyklen mehr zwischen kern, pipeline, profil, lagebild und der Wurzel.
- **Persistenz nach `src/speicher/`** (TP-2026-W44-24): Laufprotokolle samt `laeufeAlsZip` und `laeufeLoeschen` (PR #79) in `speicher/laufSpeicher.ts`, Einstellungen in `speicher/einstellungsSpeicher.ts` (die Umstellung älterer Fassungen ist die reine Funktion `einstellungenMigrieren`), Schlüsselzugriffe in `schluessel/ablage.ts`, die gespeicherte Management Summary über `speicher/speicher.ts` (Schlüssel unverändert). Der Profilloader kennt die Darstellung nicht mehr: Die App übergibt ihm die Prüfung des Farbschemas (`ladeProfil(dateien, { farbschemaFehler })`); ohne Prüfung reicht er kein Farbschema weiter.
- **Forschungszone `src/forschung/`** (TP-2026-W44-25): Vergleichslauf (`vergleichslauf*.ts`), Umfänge und Auswertung (`vergleichsumfang.ts`, `vergleichsauswertung.ts`, mitgezogen, weil sie von den Reihen abhängen), Management-Summary-Reihe, Reparaturtest und Plausibilitätsprüfung; nur dort ist die Bindung an das Beispielprofil und an `evaluation/` zulässig. `plausibilitaet.ts` lief nur im Vergleichslauf, nicht in der KI-Erfassung, und zog daher ganz um. Musterfassung Ilka und Zuschnitt lädt die App per dynamischem Import erst beim Testlauf (`forschung/evaluationsdaten.ts`, eigener Teil des Builds); Kopfdaten von Fall und Plänen bleiben eingebunden.
- **Registry der Anbieter** (TP-2026-W44-26): `AnbieterBeschreibung` (id, name, erkennt, faehigkeiten, preise, schluessel, bauen) in `src/anbieter/verteiler.ts`; `anbieterVon` fragt die Registry, eine unbekannte Kennung ist ein Fehler (`art: "modell"`, kostet nichts) statt einer stillen Zuordnung zu Anthropic. `Einstellungen.anbieterOptionen` ersetzt `mistralEndpunkt` (Fassung 6 der Einstellungen; gespeicherte Einstellungen werden umgestellt, die Wahl des Endpunkts bleibt). `openai.ts` mit Basisadresse; Laufformat und Reihendateien (`mistral_endpunkt`) unverändert.
- **Quellen-Baukasten aus den Kategorien des Profils** (TP-2026-W44-27): Die Kategorie, die eine Art vorschlägt, folgt der Rolle der Quelle und den Bezeichnungen in `ui.quellen.kategorien` statt fester Buchstaben; ohne `quellen.vorlage` beginnt eine neue Zeile mit der ersten Kategorie der Rangfolge. Für das Beispielprofil und die Vorlage unverändert.
- **Standardtexte als Markdown** (TP-2026-W44-27): Die Standardfassungen Verdichtung und Management Summary liegen unter `src/profil/standardtexte/*.md`, ohne SOP-Zitate und feste Quellenkategorien; den Kennsatz für abweichende Bewertungen setzt die App aus dem Profil ein. Das Beispielprofil bringt eigene Anweisungen mit; sein Verhalten bleibt.
- Spezifikation 0.6.3, docs/PROFILFORMAT.md 1.20 (Pflichtkennsätze, Modellkennungen mit Mistral und `ollama:`), docs/SICHERHEIT.md 1.4, docs/DATENSCHUTZ.md 1.7, docs/TESTS.md, docs/TESTZUORDNUNG.md, evaluation/README.md, README.
- Versionsangaben 0.6.3 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 603, iOS 603).

### Behoben

- **Stille Zuordnung unbekannter Modelle** (TP-2026-W44-26): Modellnamen wie `llama3` fielen bis 0.6.2 auf Anthropic und scheiterten dort mit einer irreführenden Meldung.
- **Redaktionscheck der Vorlage ohne Kennsätze** (TP-2026-W44-27): Mit `profile/muster/` lief der Redaktionscheck für Fristen, Änderungsvermerke und abweichende Bewertungen still auf Ersatztexte oder gar nicht.

### Tests

- `tests/kern/schichten.test.ts` (neu, 11): Importleser, Positivliste je Verzeichnis, kern ohne Importe, pipeline ohne Speicher und Oberfläche, Pakete je Schicht, keine Zyklen (TP-2026-W44-23); Profilloader ohne Darstellung, IndexedDB nur in drei Verzeichnissen (TP-2026-W44-24); Evaluationsmaterial nur in forschung, Produktpfad ohne forschung (TP-2026-W44-25).
- `tests/darstellung/farbschemas.test.ts` (1 neu, 1 angepasst): ohne Prüfung kein Farbschema; die Prüfung wird übergeben (TP-2026-W44-24).
- Verschoben ohne Änderung der Prüfungen: `tests/pipeline/laeufe.test.ts` nach `tests/speicher/` (TP-2026-W44-24); `vergleichslauf`, `vergleichslauf-umfang`, `vergleichsauswertung`, `reparaturtest`, `plausibilitaet` nach `tests/forschung/` (TP-2026-W44-25; `musterfassung()` und `beschaedigt()` jetzt asynchron). `tests/ci/pruefumfang.test.ts`: Wächter erkennt auch dynamische Importe aus `evaluation/`.
- `tests/profil/vorlage.test.ts` (3 neu): Vorlage und Beispielprofil liefern die Pflichtkennsätze, fehlende ergeben je eine Warnung (TP-2026-W44-27); `tests/kern/quellen.test.ts` (1 neu): Kategorievorschlag und Vorlage aus den Kategorien des Profils (TP-2026-W44-27); `tests/pipeline/kontext.test.ts` (2 neu): Standardtexte ohne SOP-Zitate, Kennsatz aus dem Profil, Beispielprofil mit eigener Anweisung (TP-2026-W44-27).
- `tests/anbieter/vertrag.test.ts` (10 neu): Fall Ollama mit gefälschtem fetch im gemeinsamen Vertrag (TP-2026-W44-26); `tests/anbieter/verteiler.test.ts` (5 neu): unbekanntes Modellpräfix liefert Fehler, Registry, Fähigkeiten, Ollama ohne Schlüssel, Werkzeuge und Aufwand, Adressprüfung (TP-2026-W44-26); `tests/anbieter/preise.test.ts` (1 neu, 1 angepasst): Ollama 0 USD, Aufschlag über die Registry.
- `tests/pipeline/einstellungen.test.ts` (3 neu): Fassung 5 → 6, Standard-Profil Ollama, unbekannte Profilvorgabe (TP-2026-W44-26); `tests/profil/manifest.test.ts` (1 neu): `MODELL_UNBEKANNT`; `tests/pipeline/recherchetiefe.test.ts`, `schaetzung.test.ts`, `modellkunde.test.ts` (je 1 neu); `tests/ui/ueber.test.ts` (1 neu): CSP und Adressprüfung für Ollama gleich; `tests/ui/einstellungen.test.ts` (1 neu): Karte Ollama mit Adressprüfung.
- Angepasst an `anbieterOptionen` und den vierten Anbieter, ohne Änderung des Solls der übrigen Anbieter: Tests in `tests/pipeline/` (einstellungen, aufwand, schaetzung, recherchetiefe, fortschreibung), `tests/forschung/` (vergleichslauf, vergleichslauf-umfang, reparaturtest), `tests/anbieter/verteiler.test.ts` und `tests/ui/` (einstellungen, modellwahl, testlaeufe, ueber: erweiterte CSP). Zusammen 43 neue Tests (1 230 statt 1 187).

## [0.6.2] – 26.10.2026

Grundlage: Befunddatei `ki-lead-befund_technik_2026-W44.json`, Befunde TP-2026-W44-01 bis -11 (Kategorie Programmcode), vom Herausgeber am 26.10.2026 freigegeben (W44-02, -08 und -09 mit Maßgabe angepasst: Inaktivitätsgrenze fest 120 s ohne Einstellung; `no-explicit-any` nur als Warnung, Abdeckung als eigenes Skript; Passphrase-Ablage ergänzt, Vorgabe bleibt der Gerätespeicher). Dazu die Sammelfunktionen für frühere Läufe aus PR #79, bis dahin „Unveröffentlicht“.

### Hinzugefügt

- **Ablage der API-Schlüssel mit Passphrase** (TP-2026-W44-09): vierte Wahl „Gerätespeicher, mit Passphrase verschlüsselt“ (`src/schluessel/ablage.ts`). PBKDF2-SHA-256 mit 600 000 Iterationen und zufälligem Salz, AES-GCM über WebCrypto; der abgeleitete Schlüssel ist nicht exportierbar und liegt nur im Arbeitsspeicher, die Passphrase wird je Sitzung abgefragt. Gesperrt sind die Schlüssel nicht lesbar; Schreiben und ein Wechsel der Ablage sind dann verweigert, damit nichts verloren geht. „Passphrase vergessen“ verwirft die verschlüsselten Schlüssel. Einstellungen: Festlegen bzw. Entsperren, „Jetzt sperren“. Vorgabe bleibt „Gerätespeicher“.
- **Inaktivitätsgrenze für Antwortströme** (TP-2026-W44-02): Liefert ein Anbieter 120 s lang keine Daten, gilt die Verbindung als abgerissen; die bestehende Fortsetzung (Anthropic) bzw. der Neustart (OpenAI, Mistral) greift. Vorher konnte ein offener, stummer Strom S2 unbegrenzt blockieren.
- **Linting, Formatprüfung, Abdeckung** (TP-2026-W44-08): `eslint.config.js` (typescript-eslint mit Typinformationen, React-Hooks, `no-floating-promises`, `switch-exhaustiveness-check`; `no-explicit-any` als Warnung), `npm run lint`, `npm run format` bzw. `format:check`, `npm run typecheck`; in `.github/workflows/pages.yml` laufen Lint und Prettier-Prüfung vor den Tests; `.prettierignore` nimmt die von der CI erzeugte SBOM (`*.cdx.json`) aus. `npm run test:coverage` (nicht Teil von `npm test`) mit Mindestwerten für `src/kern`, `src/pipeline`, `src/anbieter` (Anweisungen 93 %, Zweige 78 %, Funktionen 96 %, Zeilen 96 %). `.github/dependabot.yml` (npm wöchentlich, GitHub Actions), `engines` und `.nvmrc` (Node 22).
- **Hinweis auf ungeprüftes `format`** (TP-2026-W44-10): Ein Profil, dessen Meldungsschema `format` verwendet, lädt mit einem Hinweis je Format und Stelle; weder die App noch Ajv ohne ajv-formats prüfen es (`schemaHinweise`, docs/PROFILFORMAT.md 1.19).
- **Speicher schützen** (TP-2026-W44-10): Beim ersten KI-Lauf bittet die App den Browser per `navigator.storage.persist()`, ihren Speicher nicht automatisch zu räumen.
- **KI-Erfassung → „Frühere Läufe mit diesem Profil“** (PR #79; `src/ui/KiErfassung.tsx`, `src/pipeline/lauf.ts`): Über der Liste stehen zwei Knöpfe. „Alle als ZIP speichern“ legt die Laufprotokolle aller aufgelisteten Läufe als je eine JSON-Datei in eine ZIP-Datei (`<Datum>_KI-LEAD_Laeufe_<Profil-ID>.zip`; Inhalt und Dateinamen der Protokolle wie beim Einzelexport „Protokoll“). „Alle löschen“ entfernt nach Rückfrage alle aufgelisteten Läufe samt Protokoll aus dem Gerätespeicher; solange ein KI-Lauf läuft, ist der Knopf gesperrt. Beide betreffen nur die Läufe des aktiven Profils, Läufe anderer Profile bleiben unberührt. Neue Funktionen `laeufeAlsZip` und `laeufeLoeschen` in `src/pipeline/lauf.ts`; das Laufformat (`ki-lead-lauf/1`) und die Anfragen an die KI bleiben unverändert.

### Geändert

- **Gemeinsame HTTP-Mechanik der Anbieter** (TP-2026-W44-03): Wiederholung mit Backoff, Lesen des SSE-Stroms und Neustart nach einem Abriss stehen einmal in `src/anbieter/http.ts` (`mitWiederholung`, `sseLesen`, `mitNeustart`); die Adapter liefern nur Anfragekörper, Fehlerregeln und Verarbeitung. `strengesSchema` liegt in `src/anbieter/schema.ts` (aus `openai.ts` weiter exportiert); die doppelte Klasse `StromEnde` entfällt. Wartezeiten und Zahl der Versuche unverändert (`tests/anbieter/vertrag.test.ts` unverändert grün).
- **Aufteilung der Pipeline** (TP-2026-W44-06): `src/pipeline/stufen.ts` in `stufen.ts` (Kontext, KI-Aufruf, Werkzeuggrenzen), `s1.ts`, `orientierung.ts`, `s2s3.ts`, `nachbearbeitung.ts` und `recherchebefunde.ts`; der Export der Vergleichsreihe aus `vergleichslauf.ts` in `vergleichslauf-export.ts`. Reine Verschiebung ohne Verhaltensänderung, Module zyklenfrei (docs/TESTZUORDNUNG.md).
- **Protokolleintrag und Nebenläufigkeit** (TP-2026-W44-05): `aufrufen()` liefert Antwort und Protokolleintrag; der Eintrag wird nicht mehr über die Reihenfolge gesucht. Orientierungssuchen laufen höchstens zu zweit (`begrenztParallel`, `ORIENTIERUNG_PARALLEL`) statt alle zugleich.
- **Typisierung** (TP-2026-W44-07): `Inhaltsblock` ohne Rückfall auf `Record<string, any>`; `StopGrund` und `FehlerArt` als Unions; `Zerlegung` als `{ ok: true; json } | { ok: false; fehler }`; Type-Guards `istFertig`, `istBestaetigen`, `istGescheitert` (gespeicherte Läufe behalten ihre Form). `noUncheckedIndexedAccess` für `src`; Konfigurationsdateien und Skripte im `include` (`tsconfig.tests.json` für `tests/`).
- **Laufprotokolle laden** (TP-2026-W44-10): `laeufeLaden()` liest nur die Schlüssel `lauf:…` (`keys()` und `getMany()`) statt mit `entries()` den ganzen Speicher samt Profilen.
- **JSON aus Antworten** (TP-2026-W44-10): Ein offener Codezaun geht dem ersten „{“ des Textes vor; ein „{“ in der Kurzantwort verschiebt den JSON-Kandidaten nicht mehr.
- **Versionsnummer nur in package.json** (TP-2026-W44-08): `APP_KENNUNG` kommt aus `__APP_VERSION__` (`define` in `vite.config.ts`, wirkt auch unter Vitest; Deklaration in `src/vite-env.d.ts`).
- **TypeScript** (TP-2026-W44-08): typescript-eslint unterstützt TypeScript 7 nicht. `tsc` für Typprüfung und Build kommt aus `@typescript/native` (TypeScript 7.0.2), das Paket `typescript` zeigt auf `@typescript/typescript6` (API für typescript-eslint).
- **README** (TP-2026-W44-11): App- und Profilversion an allen Stellen aktuell, Mistral-Satz nach der Erprobung vom 24.10.2026; Abschnitt Entwicklung mit den neuen Befehlen.
- Spezifikation 0.6.2, docs/SICHERHEIT.md 1.3 (Verfügbarkeit, Lieferkette, Passphrase), docs/DATENSCHUTZ.md 1.6, docs/PROFILFORMAT.md 1.19, docs/TESTS.md, docs/NATIV.md, THIRD-PARTY-NOTICES.md (Abschnitt 5: neue Entwicklungsabhängigkeiten).
- Versionsangaben 0.6.2 in `package.json`, `package-lock.json`, `CITATION.cff`, README und den nativen Projekten (Android versionCode 602, iOS 602).

### Behoben

- **S3-Reparatur ohne JSON verlor den Entwurf** (TP-2026-W44-01): Lieferte eine Reparaturrunde kein verwertbares JSON, ersetzte „Kein JSON“ die tatsächlichen Schemabefunde des weiter angezeigten Entwurfs. Jetzt bleiben Entwurf und Schemabefunde ein Paar; der Fehlschlag steht als Hinweis `REPARATUR_OHNE_ENTWURF` im Ergebnis.
- **Programmierfehler als Netzabbruch** (TP-2026-W44-04): Jeder `TypeError` galt als Verbindungsabbruch, und OpenAI und Mistral stellten die Anfrage kostenpflichtig neu. Ein Abriss wird nun nur am Transport erkannt (`LeseFehler` in `http.ts`); `istVerbindungsabbruch` prüft nur noch die Meldungsmuster der Browser.
- **Speicherfehler nach einem KI-Aufruf** (TP-2026-W44-10): Ein Fehler beim Speichern im Anschluss an einen Aufruf (etwa voller Speicher) verwarf die bezahlte Antwort; sie bleibt jetzt im Eintrag, der Fehler steht als Notiz daneben.
- Schwebende Promises, die ESLint fand, sind ausdrücklich mit `void` gekennzeichnet (die Aufrufe behandeln ihre Fehler selbst); keine Änderung des Verhaltens (TP-2026-W44-08).

### Tests

- `tests/pipeline/reparaturtest.test.ts` (1 neu): Reparatur ohne JSON behält Entwurf und Schemabefunde, Hinweis je gescheiterter Runde (TP-2026-W44-01).
- `tests/anbieter/vertrag.test.ts` (8 neu, je Adapter 2): stummer Strom endet nach 120 s als Abriss und wird neu gestellt; nach drei stummen Strömen Meldung zum Verbindungsabbruch (TP-2026-W44-02). Bisherige Vertragstests unverändert (TP-2026-W44-03).
- `tests/anbieter/abbruch.test.ts` (5 neu): Meldungsmuster statt Fehlerklasse; `sseLesen` trennt Verarbeitungs- von Lesefehlern; ein TypeError in der Stromverarbeitung wird bei Anthropic, OpenAI und Mistral nicht wiederholt (TP-2026-W44-04).
- `tests/pipeline/stufen.test.ts` (4 neu): begrenzt parallele Aufrufe (TP-2026-W44-05), Type-Guards für Läufe (TP-2026-W44-07), Speicherfehler nach einem Aufruf (TP-2026-W44-10).
- `tests/pipeline/json.test.ts` (7 neu): Zerlegung als Union (TP-2026-W44-07); CRLF, Zaun mit Folgetext, „{“ in der Kurzantwort, abgeschnittener Zaun, Rückfall ohne Zaun (TP-2026-W44-10).
- `tests/pipeline/laeufe.test.ts` (neu, 3): nur `lauf:…` über `keys()` und `getMany()`, gelöschter Lauf, `speicherSchuetzen` (TP-2026-W44-10).
- `tests/kern/validierung.test.ts` (2 neu): Hinweis auf `format` mit Stellen, Profil lädt mit Hinweis statt Fehler (TP-2026-W44-10).
- `tests/schluessel/ablage.test.ts` (6 neu, 1 angepasst): Round-trip mit Passphrase ohne Klartext im Speicher, falsche Passphrase liefert keinen Schlüssel, Sperre verweigert Schreiben und Wechsel, kein Wechsel ohne Entsperren, Passphrase vergessen, Einstellungen fragen die Passphrase ab; erwartete Ablagen jetzt vier (TP-2026-W44-09).
- `tests/ui/ueber.test.ts` (3 neu): README-Versionsstellen gleich `package.json`, Profilversion im README gleich `profil.json`, jüngster CHANGELOG-Abschnitt trägt die Version (TP-2026-W44-11).
- `tests/support/speicher.ts`: Attrappe kennt `getMany`; `tests/ci/pruefumfang.test.ts` ohne überflüssiges `@ts-expect-error`; Importe nach der Aufteilung angepasst (TP-2026-W44-06).
- `tests/ui/ki-erfassung-laeufe.test.ts` (neu, 5; PR #79): keine Sammelknöpfe ohne frühere Läufe; ZIP mit je einem Protokoll der Läufe des Profils (Dateinamen, Inhalt wie Einzelexport, fremdes Profil ausgeschlossen, Speicher unverändert); Löschen mit Rückfrage (Abbrechen löscht nichts, Bestätigen löscht nur die Läufe des Profils, Singular bei einem Lauf).

## [0.6.1] – 26.10.2026

Grundlage: Befunddatei `ki-lead-befund_konsistenz_2026-W44_lauf-9t2q.json`, Befunde KP-2026-W44-15 bis -24, vom Herausgeber am 26.10.2026 freigegeben (W44-15 wie vorgeschlagen, W44-16 als Warnung). Anlass: Lauf 20261026-215737-9t2q mit 0.6.0 – beide Pflichtsuchen ausgeführt, aber keine amtliche Quelle erreicht; alle neun Quellen Medien. Auftrag des Herausgebers: BSH und DWD bei passenden SOPs als Recherchepunkte hinterlegen.

### Hinzugefügt

- **Amtliche Rechercheeinstiege in S2** (KP-2026-W44-17): Die verlinkten Einstiege der Recherchetabellen der gewählten SOPs (`amtlicheEinstiege`, `amtlicherHost` in `src/pipeline/kontext.ts`) gehen als eigener Block in die Nutzernachricht, damit der Seitenabruf sie öffnen darf; die Steuerung verlangt ihren Abruf und bei einer Pflichtsuche mit Zielquelle deren Abruf oder eine auf ihre Website beschränkte Suche. Amtliche Treffer der Orientierung stehen zuerst und sind gekennzeichnet.
- **Nachforderung bei fehlender Primärquelle** (KP-2026-W44-15): Stammt weder eine Fundstelle noch ein erfolgreicher Abruf von einem Host der amtlichen Einstiege, fordert die App nach und nennt höchstens acht Einstiege (`amtlichErreicht`, `nachforderungText`). Nur, wenn die SOPs solche Einstiege verlinken; weiterhin höchstens eine Nachforderung.
- **Warnung `KEINE_PRIMAERQUELLE`** (KP-2026-W44-16): bei „Recherche durchführen“, wenn das Quellenverzeichnis keinen Eintrag der Kategorie A oder B enthält und keine Fundstelle aus einem amtlichen Einstieg stammt (`primaerquelleBelegt`). Keine Freigabesperre.

### Geändert

- **Orientierung je abgerechnetem Suchaufruf** (KP-2026-W44-18): `orientierungsEintraege` richtet sich nach dem Zähler des Anbieters; bündelt ein Aufruf mehrere Teilabfragen (OpenAI), stehen sie in einem Eintrag (`teilabfragen`). Im Anlasslauf wies das Ergebnis vier statt einer Orientierungssuche aus.
- **Titel gleich Adresse** (KP-2026-W44-19): Rechercheeinstiege nennen die Adresse nur einmal; die Oberfläche zeigt Host und gekürzten Pfad als Linktext (`kurzeAdresse`).
- **Beispielprofil 1.30.0, SOP-Sammelmappe 3.18.0** (KP-2026-W44-20 bis -24): B02/R2 mit BSH-Wasserstandsvorhersage und BSH-Seite zum Sturmflutwarndienst samt Stufen über MHW, Sturzflutpfad mit DWD-Warnlagebericht; B01/R1, R6 und B06/R1 mit DWD-Warnlagebericht (wettergefahren.de), B01 mit Küstenhinweis und BSH in den Ansprechstellen; C13 mit neuer Prüffrage R7 (DWD-Seewetterbericht, BSH-Wasserstandsvorhersage); Quellenregister S068 und neu S073–S075.
- Spezifikation 0.6.1, `docs/TESTS.md`; Versionsangaben in `package.json`, `CITATION.cff` und den nativen Projekten.

### Tests

- `tests/pipeline/recherche-pflicht.test.ts` (6 neue Tests, jetzt 22): amtliche Einstiege aus den SOPs und Hostabgleich; Nachforderung ohne amtliche Fundstelle mit Einstiegsliste; keine Nachforderung bei amtlicher Fundstelle; Einstiegsblock, Kennzeichnung und Reihenfolge, Zielquelle in der Steuerung, Titel ohne Wiederholung; `KEINE_PRIMAERQUELLE`; Orientierung je abgerechnetem Aufruf.
- Angepasst: erwartete Fassung von B01 (2.2.0) in `tests/pipeline/stufen.test.ts` und `kontext.test.ts`.

## [0.6.0] – 26.10.2026

Grundlage: Befunddatei `ki-lead-befund_konsistenz_2026-W44.json`, Befunde KP-2026-W44-01 bis -14, vom Herausgeber am 26.10.2026 freigegeben; KP-2026-W44-05 und -09 mit Maßgabe angepasst, KP-2026-W44-12 abgelehnt. Anlass: Lauf 20261026-201050-q25q, in dem bei gewählter Recherche (Höchstzahl 30) S2 keine einzige Websuche ausführte und die Kurzantwort Primärquellen als „nicht zugänglich“ bezeichnete. Entschieden: Ist die Recherche gewählt, ist eine ergänzende und flankierende Websuche verbindlich; der Modus heißt „Recherche durchführen“. Orientierungssuche, Pflichtsuchen und Nachforderung sind Bestandteile von S1 und S2, keine eigenen Stufen; kein erzwungener Modellwechsel; Orientierungssuchen werden nicht auf das Kontingent von S2 angerechnet, aber getrennt ausgewiesen und dokumentiert; keine Freigabesperre, die Person im Freigabeprozess erkennt die Warnung. Zweite Stelle, weil sich der Ablauf der KI-Erfassung ändert.

### Hinzugefügt

- **Orientierungssuche als Bestandteil von S1** (KP-2026-W44-04, -05): Nach der Bestätigung des Gegenstands sucht S1 je Sachverhalt parallel und ohne Seitenabruf im Web (`orientierungssuche` in `src/pipeline/stufen.ts`, Anweisung `orientierungSystem` mit Auszug der Prüffragen der gewählten SOPs, `prueffragenAuszug` in `src/pipeline/kontext.ts`) und schlägt Suchbegriffe mit Zweck und Zielquelle vor. Wo das S1-Modell es zulässt, wird die Suche erzwungen (`Werkzeuge.erzwingen`, Anthropic `tool_choice`; `sucheErzwingbar`: nicht bei Opus 5.5, Sonnet 5.5, Fable 5.1 und Mythos 5.1, nicht bei OpenAI und Mistral); lehnt der Anbieter das ab, folgt ein Versuch ohne Zwang, bleibt eine Suche aus, eine Wiederholung und danach ein Hinweis. Kein Wechsel auf ein anderes Modell.
- **Suchbegriffe im Bestätigungsschritt** (KP-2026-W44-06): „Gegenstand bestätigen und Orientierung suchen (S1)“, danach je Sachverhalt Treffer (Rechercheeinstiege, nicht geprüft) und bearbeitbare Suchbegriffe mit Zweck und Zielquelle; „Orientierung erneut suchen“, Orientierung für einzelne neue Sachverhalte, Begriffe auch ohne Orientierung selbst eintragbar. Die Schrittleiste heißt dann „Gegenstand und Suchbegriffe bestätigen“.
- **Pflichtsuchen, Abgleich und Nachforderung als Bestandteil von S2** (KP-2026-W44-07, -08): Die bestätigten Begriffe gehen als Pflichtsuchen in den Steuerungsblock, mit Restkontingent und Verhalten nach der Recherchetiefe; die Treffer der Orientierung als gekennzeichneter Block „Rechercheeinstiege“. Die App gleicht die ausgeführten Suchen ab (`sucheEntspricht`, `pflichtAbgleich`) und fordert einmal nach, wenn Pflichtsuchen fehlen oder S2 gar nicht sucht („S2 Recherche und Entwurf – Nachforderung“); Ergebnisse, Verbrauch und Kosten werden zusammengeführt (`antwortenZusammenfuehren`).
- **Laufmodell** (KP-2026-W44-03): je Sachverhalt `orientierung` und `suchbegriffe`, im Ergebnis `pflichtsuchen` und `recherche`; ältere Läufe bleiben lesbar.
- **Einstellungen** (KP-2026-W44-09): „Orientierungssuchen je Sachverhalt (S1)“ (0–3, Vorgabe 1) und „Nachforderung, wenn S2 nicht recherchiert“ (Vorgabe an) unter „Recherche & Grenzen → Verbindliche Recherche“; je Recherchetiefe Pflichtsuchen und Verhaltenstext (`pflichtRegel` in `src/pipeline/recherchetiefe.ts`: Sparsam 1 je Sachverhalt, höchstens 3; Standard 2/5; Gründlich 3/8; eigene Werte wie Standard, höchstens die Hälfte der Websuchen). Die Werte sind vorläufig und über Testläufe zu prüfen.
- **Befunde** (KP-2026-W44-02): `RECHERCHE_NICHT_DURCHGEFUEHRT`, `PFLICHTSUCHE_AUSGELASSEN` (Warnungen), `RECHERCHE_NACHGEFORDERT`, `KURZANTWORT_RECHERCHE_WIDERSPRUCH`, `ORIENTIERUNG_OHNE_SUCHE`, `RECHERCHE_NICHT_NACHWEISBAR` (Hinweise), jetzt für jeden Lauf mit „Recherche durchführen“, nicht nur bei Fortschreibung.

### Geändert

- **Modus „Recherche durchführen“** statt „Recherche erlaubt“ (KP-2026-W44-01): Schalter, Hilfetexte, Recherchezeilen, Steuerungsblock, S1-Auftrag und Befundtexte. `RechercheModus` heißt `"durchfuehren"`; das Auftragsfeld `websuche` bleibt, gespeicherte Läufe brauchen keine Umstellung.
- **Steuerungsblock** (KP-2026-W44-07): Recherche verbindlich, ohne Pflichtbegriffe mit Mindestumfang je Sachverhalt; Unterscheidung „nicht gesucht“, „gesucht, nichts gefunden“, „nicht abrufbar“.
- **Getrennte Ausweisung** (KP-2026-W44-09): Kopfzeile der Modellwahl („Orientierung 1 Suche je Sachverhalt“), Recherchezeile vor dem Lauf mit Pflichtsuchen, Orientierung und Suchgebühr, Recherchezeile im Ergebnis („Pflichtsuchen: 1 von 1 ausgeführt. … Dazu in S1 1 Orientierungssuche (nicht auf das Kontingent von S2 angerechnet).“, bei null Suchen hervorgehoben), Übersicht der Einstellungen.
- **Beispielprofil 1.29.0** (KP-2026-W44-10): Arbeitsanweisung Erfassung 1.5.0, Verdichtung 2.0.3, Sammelmappe 3.17.3 (nur Gültigkeitsstand). **Vorlage 0.5.1** (KP-2026-W44-11): Arbeitsanweisung Erfassung 0.5.1.
- Spezifikation 0.6.0 (Abschnitte 5.1, 5.4; „Kein automatischer Folgeaufruf“ ersetzt durch die Regel zur einmaligen Nachforderung), `docs/TESTS.md`; Versionsangaben in `package.json`, `CITATION.cff` und den nativen Projekten.

### Nicht umgesetzt

- KP-2026-W44-12 (Freigabesperre ohne Pflichtrecherche): vom Herausgeber abgelehnt; die Warnungen bleiben im Ergebnis sichtbar.

### Tests

- `tests/pipeline/recherche-pflicht.test.ts` (neu, 16 Tests): Orientierung je Sachverhalt mit erzwungener Suche, Wiederholung, Rückfall bei Fehler 400, kein Modellwechsel, eigene Begriffe bleiben, Wegfall bei „nur Material“ und 0; `sucheErzwingbar` und `tool_choice`; Pflichtregel je Stufe, Pflichtvorgaben, Abgleich; Steuerungsblock mit Pflichtsuchen und Restkontingent; Nachforderung mit Zusammenführung, ohne Erfolg, ohne Pflichtbegriffe, abschaltbar; „nur Material“; Befunde zu Kurzantwort und Orientierung.
- `tests/ui/orientierung.test.ts` (neu, 2 Tests): Ablauf mit Orientierung, geänderten Begriffen und getrennter Ausweisung; Ablauf ohne Orientierung mit selbst eingetragenem Begriff.
- `tests/browser/kisymbol.spec.ts`: „Nach S1 … bis S2 startet“ folgt dem neuen Ablauf mit Orientierungssuche und prüft `tool_choice` im echten Anfragekörper.
- Angepasst: Texte des neuen Modus in `tests/pipeline/fortschreibung.test.ts`, `kontext.test.ts`, `tests/ui/fortschreibung.test.ts`, `modellwahl.test.ts`, `ki-erfassung-felder.test.ts`, `recherchetiefe.test.ts`, `tests/profil/profilansicht.test.ts`; `rechercheBefunde` ohne Vormeldung meldet jetzt `RECHERCHE_NICHT_DURCHGEFUEHRT`. Die Nachforderung ist im gemeinsamen Pipelinekontext der Tests ausgeschaltet (`tests/support/pipeline.ts`) und wird in den Tests der verbindlichen Recherche ausdrücklich eingeschaltet.

## [0.5.22] – 25.10.2026

Grundlage: Vorschläge zu „KI-Erfassung → Auftrag und Material → Modelle für diesen Lauf“ vom 25.10.2026 im Anschluss an Pull Request #73, vom Herausgeber am selben Tag freigegeben (Punkte 1–10). Entschieden: Seitenabrufe und Lesemenge je Seite werden je Lauf wählbar (Punkt 8); die Vermerke zu den Modellen stammen aus den vergleichenden Testläufen (Punkt 4). Gespeicherte Einstellungen, Profile und Pipeline bleiben unverändert; neu ist nur, was ein einzelner Lauf abweichend wählen kann.

### Hinzugefügt

- **Angaben zu den Modellen** (`src/pipeline/modellkunde.ts`, Punkte 1 und 4): Anzeigenamen (z. B. „Opus 5.5“, „GPT-6 Luna“, „Mistral Small 4“), Kostenklasse nach dem Listenpreis der Ausgabetoken (bis 1 USD je Million niedrig, bis 12 mittel, bis 25 hoch, darüber sehr hoch) und Vermerke aus den Ergebnisberichten vom 25.10.2026: „im Test vorn“ (S1 GPT-6 Luna „hoch“, Verdichtung Opus „mittel“, Management Summary Sonnet „mittel“) und „im Test bewährt“ (u. a. S1 Haiku „hoch“, Verdichtung Sonnet „mittel“, Reparatur Haiku, GPT-6.1 Sol, Mistral Small und Medium „niedrig“). Für S2 Recherche und Entwurf gibt es noch keine Vergleichsläufe und daher keine Vermerke. Kennungen der Anbieter bleiben im Hilfetext und im Laufprotokoll.
- **KI-Profil für diesen Lauf** (Punkt 3): „Wie in den Einstellungen“, die Standard-Profile Anthropic, OpenAI und Mistral, die beiden Mix-Profile und „Einzeln anpassen“. Profile ohne nötigen Schlüssel sind gesperrt und nennen den fehlenden Schlüssel. Die Felder je Stufe erscheinen erst bei „Einzeln anpassen“.
- **Recherchetiefe für diesen Lauf** (Punkt 8): „Wie in den Einstellungen“, die übrigen Stufen („Sparsam“, „Standard“, „Gründlich“) und „Eigene Werte“ mit allen drei Feldern (Websuchen, ganz gelesene Seiten, Lesemenge je Seite) wie unter „Recherche & Grenzen“: Beschriftungen und verknüpfte Hilfetexte, Prüfung getippter Werte (ein geleertes Feld behält den Wert, Bereiche und ganze Zahlen), Umrechnung der Lesemenge, „Seiten nie kürzen“, Wirkung je Anbieter und Höchstkosten für das S2-Modell. Felder ohne Wirkung beim S2-Modell sind gesperrt (z. B. Lesemenge bei OpenAI); mit Mistral über den EU-Endpunkt entfällt die Wahl mit Hinweis. `ModellWahl` und `mitModellwahl` kennen dafür `abrufMax` und `abrufMaxTokens`.
- **Hinweis auf zusätzliche Anbieter** (Punkt 5): Schickt der Lauf Inhalte an einen Anbieter, der nach den Einstellungen keine bekäme, sagt das ein Hinweis direkt im Block.
- **Schätzung je Stufe und Anpassungshinweis** (Punkt 6): Unter dem Aufwand stehen ein Hilfetext und die voraussichtliche Dauer und Kosten der Stufe; passt die App die Stufe beim Modellwechsel an, nennt sie den Grund („Aufwand auf „hoch“ gesetzt: Mistral Small 4 bietet „mittel“ nicht an.“).
- **Zurücksetzen und Weg zu den Vorgaben** (Punkt 10): „Alles wie in den Einstellungen“ und „Vorgaben dauerhaft ändern“ (öffnet „Einstellungen → Modelle & Aufwand“). Abweichende Stufen und die Recherchetiefe tragen das Kennzeichen „abweichend“ und einen Rand in der Aktionsfarbe (bei erzwungenen Farben in Systemfarben).

### Geändert

- **Kopfzeile** (Punkte 1 und 2): Titel „Modelle und Recherche für diesen Lauf“ (bei nur einer Stufe „Modell für diesen Lauf“), Anzeigenamen statt Kennungen, Recherchetiefe und Schätzung des ganzen Laufs, z. B. „S1 Haiku 5.5 (hoch) · S2 Opus 5.5 (mittel) · Recherche Standard (bis 15 Websuchen) · ≈ 3–9 Minuten, 1,40–2,33 USD“; „abweichend“ als Kennzeichen statt Satz.
- **Auswahllisten** (Punkt 4): „Wie in den Einstellungen: …“ statt „Standard: …“; Modelle ohne Schlüssel sind gesperrt statt nur gekennzeichnet; je Modell Kostenklasse und Vermerk; der Hilfetext nennt Anbieter, Kennung, Listenpreis und Befund aus den Testläufen. Eine Wahl im Feld bleibt stehen, auch wenn sie den Einstellungen gleicht; ein KI-Profil setzt nur, was abweicht.
- **S3 Reparatur** (Punkt 7) steht unter „Weitere Stufe“ (zugeklappt, außer bei abweichender Wahl) und in der Kopfzeile nur, wenn abweichend.
- **Reihenfolge im Auftrag** (Punkt 9): Ein Rahmen enthält zuerst den Schalter „Websuche und Seitenabruf erlauben“, dann die Wahl für diesen Lauf, dann Recherchezeile und Schätzung; die Bestätigung zur Datenweitergabe folgt danach. Vor S2 enthält der Rahmen die Schätzung für S2.
- Das Eingabefeld der Recherchetiefe ist als `src/ui/GrenzFeld.tsx` ausgelagert und dient Einstellungen und Wahl je Lauf gemeinsam. Unter „Recherche & Grenzen“ heißt es im Hilfetext der Websuchen jetzt „In der KI-Erfassung lassen sich die drei Werte je Auftrag ändern.“
- `zuEinstellungen` der KI-Erfassung nimmt den Bereich der Einstellungen an (ohne Angabe wie bisher „KI-Anbieter & API“).
- Spezifikation 0.5.22 (Abschnitt 5.1, offener Punkt 17), `docs/TESTS.md`.

### Tests

- `tests/ui/modellwahl.test.ts` (11 Tests, vorher 3): Anzeigenamen, Kostenklasse, Vermerk und gesperrte Modelle in der Auswahl; Mistral mit Anpassungshinweis und Schätzung je Stufe; Aufwand und Recherchetiefe je Lauf bis S2, geleertes Feld behält den Wert; Kopfzeile mit Schätzung ohne S3, Rahmen vor der Bestätigung, S3 unter „Weitere Stufe“; „ohne Recherche“; Kennzeichnung, Zurücksetzen und Weg zu „Modelle & Aufwand“; KI-Profile gesperrt ohne Schlüssel, Mix-Profil mit Hinweis auf OpenAI und Wirkung im Lauf, Rückkehr zu den Einstellungen; Stufe „Gründlich“ mit Höchstkosten; gesperrte Felder bei OpenAI und Wegfall bei Mistral EU.
- `tests/pipeline/modellkunde.test.ts` (neu): Anzeigenamen, Grenzen der Kostenklassen, Vermerke nur nach den Berichten, Verweis auf vorhandene Berichte.
- `tests/pipeline/einstellungen.test.ts`: Recherchewerte je Lauf mit Bereichen und „abweichend“ nur bei Recherche.

## [0.5.21] – 25.10.2026

Grundlage: Entscheidung des Herausgebers vom 25.10.2026 zur Kopfleiste. An der prominenten Stelle rechts oben steht nur, ob gerade eine KI-Anfrage läuft. Lagezentren wechseln ihr Profil selten; Laufzeit und Kosten zeigt die KI-Erfassung; der Entwurfsstatus steht in Maske, Dateiname und PDF.

### Hinzugefügt

- **KI-Chip rechts oben** (`src/ui/KiSymbol.tsx`) in den Farben des Profils. In Ruhe „KI offline“: zarte Fläche, Rand und Schrift in der Aktionsfarbe. Solange eine KI-Anfrage läuft und noch nicht beendet ist (S1 oder S2 mit S3, in jeder Ansicht), „KI online“: Fläche in der Aktionsfarbe mit einem pulsierenden Ring; kein Logo oder Symbol. Nach S1 wartet die Erfassung auf die Bestätigung; der Chip steht dann wieder auf „KI offline“. Ein Klick führt zur KI-Erfassung.
- **Barrierefreiheit:** Der zugängliche Name beginnt mit dem sichtbaren Text und nennt die Stufe („KI online: Anfrage läuft, S2 Recherche und Entwurf. Zur KI-Erfassung“); Wechsel werden über eine unsichtbare Statusregion angesagt. Der Zustand ist am Text erkennbar, nicht nur an Farbe oder Bewegung; bei „Bewegung reduzieren“ entfällt der Ring; bei erzwungenen Farben ist „KI online“ in Systemfarben hervorgehoben. Gleiche Breite für beide Texte, damit die Kopfleiste beim Wechsel nicht springt.
- Die KI-Erfassung meldet über `laufStand` nur die laufende Stufe (keine Neuzeichnung der App beim Streaming).
- Tests: `tests/ui/kisymbol.test.ts`, `tests/browser/kisymbol.spec.ts`.

### Entfernt

- **Profil-Chip in der Kopfleiste.** Das Profil wird unter „Profile“ gewählt und dort als „✓ In Verwendung“ gekennzeichnet. Tests erkennen das geladene Profil am KI-Chip (`.kopf-ki`) bzw. an `data-profil` der Kopfleiste.

### Geändert

- Spezifikation 0.5.21 (Abschnitt 5.1), `docs/TESTS.md`.

## [0.5.20] – 25.10.2026

Grundlage: Vorschläge zur Übersichtlichkeit der Seite „Profile“, vom Herausgeber am 25.10.2026 freigegeben (Punkte 1–4 im ersten, 5–8 im zweiten Schritt). Nur Oberfläche (`src/ui/Profile.tsx`, `src/styles.css`): keine Änderung an Profilen, Profilformat, Prüfung, Aktivierung oder gespeicherten Daten. Die Profilansicht bleibt eine reine Leseansicht; aktiviert wird weiter nur über „Verwenden und Meldung öffnen“.

### Geändert

- **Verwendetes Profil zuerst und offen** (Punkt 1): Die Karte des verwendeten Profils steht oben und zeigt ihren Inhalt vollständig. Die übrigen Profile erscheinen als kompakte Zeile mit Name, Profilversion, Herkunft und „Verwenden und Meldung öffnen“; ihr Inhalt liegt hinter „Angaben, Lesetexte und Prüfung“. Ein Sprung zum Prüfbericht öffnet den zugeklappten Inhalt mit.
- **Fachliche und technische Angaben getrennt** (Punkt 2): Oben stehen Ebene, Referenzraum, SOPs und Bausteine und Herausgeber; Schema, Lizenz und Prüfsumme stehen unter „Prüfen“.
- **Zwei Gruppen „Lesen“ und „Prüfen“** (Punkt 3): „Lesen“ enthält „Arbeitsanweisungen und Kodierleitfaden lesen“ (vorher ohne „lesen“), „SOP-Katalog lesen“ und „Dokumentation lesen“ mit einem gemeinsamen Hinweis, dass Lesen nichts verändert; „Prüfen“ enthält die technischen Angaben, den Prüfbericht und die Dateiliste.
- **Kopf in einem Satz** (Punkt 4): Die Begriffserklärung „Profilversion = … · Tag an einer SOP = … · Prüfsumme = …“ entfällt im Kopf; Profilversion und Prüfsumme erklärt ein Satz unter „Prüfen“, das Tag an einer SOP ein Satz im SOP-Katalog.
- **Menü „Profil hinzufügen“** (Punkt 5): „Profilpaket importieren (ZIP)“ und „Ordner wählen“ stehen in einem Menü statt als zwei Knöpfe im Kopf. Menüs folgen dem Disclosure-Muster (Knopf mit `aria-expanded`, Liste gewöhnlicher Knöpfe), schließen nach der Auswahl, mit Escape (Fokus zurück auf den Knopf), beim Klick außerhalb und beim Verlassen mit dem Fokus; auf schmalen Bildschirmen richtet sich die Liste am linken Rand des Knopfs aus.
- **Menü „Mehr“ je Karte** (Punkt 6): „Als Paket exportieren“ und bei importierten Profilen „Entfernen“ stehen im Kopf der Karte unter „Mehr“ (zugänglicher Name „Mehr zu Profil „…““); der Kartenfuß entfällt.
- **Befundstatus als Chip** (Punkt 7): Am Titel steht immer ein Chip, der zum Prüfbericht führt: „✓ Geprüft“ ohne Fehler und Warnungen, sonst die Zahl („1 Fehler, 1 Warnung“) in der Farbe der schwersten Stufe. Bisher erschien nur bei Fehlern oder Warnungen ein Textverweis.
- **Sprungleiste in der Karte** (Punkt 8): „Angaben“, „Lesen“ und „Prüfen“ als Sprungverweise, die beim Scrollen unter dem Kopf der App stehen bleiben; der Sprung setzt den Fokus auf die Überschrift. Die fachlichen Angaben stehen dafür unter einer eigenen Überschrift „Angaben“. Die Höhe des Kopfs misst die Ansicht (`--kopf-hoehe`), weil er je nach Breite ein- oder zweizeilig ist.
- Spezifikation 0.5.20 (Abschnitt 4.6), `docs/TESTS.md`.

### Tests

- `tests/ui/profile.test.ts` (neu, 12 Tests): Reihenfolge mit dem verwendeten Profil zuerst, kompakte Zeilen mit zugeklapptem Inhalt, Aktivieren nur über den Knopf, Trennung fachlicher und technischer Angaben, Gruppen und Bezeichnungen, Sprung zum Prüfbericht eines zugeklappten Profils, Kopf in einem Satz; Menü „Profil hinzufügen“ mit Dateiauswahl, Escape mit Fokusrückgabe, Menü „Mehr“ mit „Entfernen“ nur bei importierten Profilen, Befund-Chip je Stufe, Sprungleiste mit Fokus auf der Überschrift.

## [0.5.19] – 25.10.2026

Grundlage: Befunddatei `ki-lead-befund_konsistenz-recherchegrenzen_2026-W43.json` (anlassbezogene Prüfung von Einstellungen → „Recherche & Grenzen“, Commit e5c974b), Befunde KP-2026-W43-69 bis -76, vom Herausgeber am 25.10.2026 freigegeben. Leitziel: IT-fachfremde Personen entscheiden über Gründlichkeit und Kosten der Recherche statt über technische Stellgrößen. Gespeichert werden weiter nur `websucheMax`, `abrufMax` und `abrufMaxTokens`; keine neue Einstellung, keine Umstellung der Fassung der gespeicherten Einstellungen, keine Änderung an der Pipeline (S2 erhält dieselben Grenzen).

### Hinzugefügt

- **Recherchetiefe** (KP-2026-W43-69, `src/ui/Einstellungen.tsx`, Logik in `src/pipeline/recherchetiefe.ts`): Auswahl „Sparsam“ (5 Websuchen, 3 Seiten, 8.000 Token je Seite), „Standard“ (Vorgaben der App: 15, 10, 15.000), „Gründlich“ (30, 20, 30.000) und „Eigene Werte“. Die Stufe ergibt sich aus den gespeicherten Werten; die Zahlenfelder erscheinen nur bei „Eigene Werte“. **Die Werte von „Sparsam“ und „Gründlich“ sind vorläufig** (Entscheidung des Herausgebers vom 25.10.2026) und über einen Testlauf zu prüfen.
- **Höchstkosten** (KP-2026-W43-72): Zeile unter der Auswahl mit den Höchstkosten für Suchen und Seitenlesen nach Listenpreis, berechnet für das S2-Modell (Opus 5.5: Sparsam etwa 0,15 USD, Standard 0,75 USD, Gründlich 2,70 USD); OpenAI mit Gebühren je Werkzeugaufruf, Mistral mit dem Hinweis, dass die Zahl der Suchen nicht begrenzt ist, über den EU-Endpunkt ohne Recherche.
- **Umrechnung der Lesemenge** (KP-2026-W43-71): „≈ rund 7.500 Wörter, etwa 19 Druckseiten“ für 15.000 Token (grobe Annahme: 0,5 Wörter je Token, 400 Wörter je Druckseite).
- **Wirkung je Anbieter am Feld** (KP-2026-W43-73) für die Anbieter der S2-Modelle; bei OpenAI zählen die Seiten zur gemeinsamen Höchstzahl mit den Suchen, bei Mistral wird die Zahl der Suchen nur gezählt. Die Liste „Unterschiede der Anbieter“ bleibt.

### Geändert

- **Beschriftungen und Hilfetexte** (KP-2026-W43-70): „Websuchen je Recherche (höchstens)“, „Seiten vollständig lesen je Recherche (höchstens)“ und „Lesemenge je Seite (höchstens, in Token)“ statt „Höchstzahl Websuchen je Lauf“, „Höchstzahl Seitenabrufe je Lauf“ und „Höchstlänge je abgerufener Seite (Token)“; Hilfetexte zwischen Beschriftung und Eingabe, mit Umrechnung, Vermerk und Korrekturhinweis per `aria-describedby` verknüpft.
- **Ein geleertes Feld schaltet nichts mehr ab** (KP-2026-W43-74): Werte gelten sofort, wenn sie gültig sind; ein leeres Feld behält beim Verlassen den bisherigen Wert und sagt, wie die Websuche bzw. der Seitenabruf abzuschalten ist. Bisher wurde ein geleertes Feld sofort als 0 gespeichert.
- **Bereiche werden durchgesetzt** (KP-2026-W43-75): Websuchen und Seiten 0–50, Lesemenge 1.000–100.000, ganze Zahlen; Abweichungen werden beim Verlassen des Feldes korrigiert und benannt. Bisher wurden eingetippte Werte wie 500 oder 2,5 unverändert gespeichert.
- **„Seiten nie kürzen“** (KP-2026-W43-76): eigenes Kästchen mit Kostenhinweis statt der Eingabe 0, die bei der Lesemenge „ohne Grenze“ hieß, bei den anderen Feldern aber „aus“. Gespeichert wird weiter 0; abgewählt gilt der Standard 15.000.
- **Akzentband:** doppelt so dick (8 statt 4 px). Ist eine Bandfarbe dieselbe Farbe wie der Kopf darüber oder der Seitengrund darunter (in zehn Länderschemata das Weiß), tönt die App beide ganz leicht in der Aktionsfarbe, damit das Weiß im Band sichtbar bleibt (`bandAbheben` in `src/darstellung/thema.ts`). Neutral- und Kontrastschemata bleiben unverändert; alle Kontrastregeln gelten weiter ([docs/farbschemas.md](docs/farbschemas.md)). (PR #72, bis zu dieser Version „Unveröffentlicht“)
- Spezifikation 0.5.19 (Abschnitt 5.4, offener Punkt 16), `docs/TESTS.md`.

### Tests

- `tests/pipeline/recherchetiefe.test.ts` (neu): Werte und Bereiche der Stufen, Stufe aus gespeicherten Werten, Prüfung getippter Werte (leer, Höchst- und Mindestwerte, Komma, keine Zahl), Umrechnung, Höchstkosten je Anbieter und Stufe, Wirkung je Anbieter (KP-2026-W43-69 bis -76).
- `tests/ui/recherchetiefe.test.ts` (neu): Auswahl der Stufen, „Eigene Werte“, Beschriftungen und verknüpfte Beschreibungen, Höchstkosten, geleertes Feld, Begrenzung beim Verlassen, Kästchen „Seiten nie kürzen“.
- `tests/darstellung/farbschemas.test.ts` (+5): Tönung genau bei den Schemata mit Weiß im Band, Neutral- und Kontrastschemata sowie Gelb auf Weiß unverändert, Kontrastregeln mit Tönung, Profilfarben mit weißer Akzentfarbe, Bandstärke 8 px.

## [0.5.18] – 25.10.2026

Grundlage: Befunddatei `ki-lead-befund_konsistenz-eingabemaske_2026-W43.json` (anlassbezogene Prüfung der Eingabemaske der KI-Erfassung, Commit ab361f1), Befunde KP-2026-W43-61 bis -68, vom Herausgeber am 25.10.2026 freigegeben. Leitziel: Nutzende erkennen ohne Kenntnis der LEAD-Systematik, welche Angabe in welches Feld gehört; das Erkenntnisinteresse ist die Perspektive der Recherche, keine zu klärende Frage. Nur Oberfläche: Speicherung, Prüfung, Übergabe an S1/S2 und die Bezeichnungen im Prompt bleiben unverändert (`src/pipeline/` und `profile/` unberührt); bei gleichen Eingaben ist die Anfrage an die KI dieselbe.

### Geändert

- **Auftrag und Material** (`src/ui/KiErfassung.tsx`): „Sachverhalt und Erkenntnisinteresse“ heißt „Untersuchungsgegenstand und Erkenntnisinteresse“ (KP-2026-W43-61), „Stichworte“ heißt „Ausgangsinformationen und Stichworte“ (KP-2026-W43-62), „URLs (eine je Zeile)“ heißt „Webseiten (eine Adresse je Zeile)“ (KP-2026-W43-63); alle drei mit Hilfetext, die ersten beiden mit neuen Beispielen als Platzhalter (nie als Feldwert). Sind Adressen eingetragen und Websuche und Seitenabruf ausgeschaltet, sagt ein zusätzlicher Hinweis am Feld, dass die Seiten nicht abgerufen werden (KP-2026-W43-63, Entscheidung des Herausgebers).
- **Stichtag** (KP-2026-W43-64): Die Gruppe heißt „Stichtag der Meldung“ statt „Meldezeitpunkt (t0)“; die Eingaben heißen „Stichtag“ und „Uhrzeit (optional)“ (vorher „Meldestichtag“ und „Uhrzeit t0“), der Hilfetext beschreibt die Eingabe statt der Ableitung von t0. Der Begriff t0 erscheint erst bei „Gegenstand bestätigen“, wo er erläutert wird.
- **Besondere Prüffrage** (KP-2026-W43-65): Hilfetext („Ein einzelner Punkt … oder ein gewünschter Beobachtungszeitraum“) und Beispiel als Platzhalter.
- **Gegenstand bestätigen:** „Gegenstand“ heißt „Untersuchungsgegenstand und Erkenntnisinteresse“, mit dem Hinweis, dass die Recherche sich nach diesem Text richtet (KP-2026-W43-66); Hilfetexte für „Betrachtungshorizont“ (KP-2026-W43-67) und „Bezug zum Referenzraum“ mit dem Referenzraum des aktiven Profils (KP-2026-W43-68).
- **Barrierefreiheit:** Hilfetexte stehen zwischen Beschriftung und Eingabe und sind per `aria-describedby` verknüpft, nicht Teil des zugänglichen Namens; Beschriftungen als `<label for>` (Komponente `HilfeFeld`, Texte in `TEXT_FELD`). Abstände in `src/styles.css` (`.feld-hilfe`, `.feld-zusatz`).

### Tests

- `tests/ui/ki-erfassung-felder.test.ts` (neu): Beschriftung, verknüpfter Hilfetext und Platzhalter je Feld, leere Feldwerte, bedingter Hinweis zu Webseiten ohne Websuche, Name der Stichtagsgruppe, Referenzraum des Beispielprofils im Hilfetext (KP-2026-W43-61 bis -68).
- `tests/pipeline/auftragsfelder.test.ts` (neu): Die Anfrage an S1 nennt weiter „Sachverhalt und Erkenntnisinteresse“, auch bei leerem Feld; Stichworte und Übersicht der Ausgangsquellen unverändert (KP-2026-W43-61, -62).
- Browsertests: `barrierefreiheit.spec.ts` prüft die Hilfetexte als zugängliche Beschreibung; `hauptablauf.spec.ts`, `abbruch.spec.ts` und `pwa-update.spec.ts` suchen das Feld unter der neuen Beschriftung.

## [0.5.17] – 25.10.2026

Grundlage: Vorschlag zur Neugliederung von „Einstellungen → Modelle & Verarbeitung“ und der Management Summary, vom Herausgeber am 25.10.2026 freigegeben (ein Formular für alle Testläufe, Begriff „Testlauf“ in Oberfläche, Dateinamen und Doku, Archiv bis zum Löschen, Schritt der Management Summary von der App angefügt). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, KI-Profilen, gespeicherten Einstellungen, Reihenformaten oder der Ablage der Schlüssel.

### Hinzugefügt

- **Bereich „Testläufe“ in den Einstellungen** (`src/ui/Testlaeufe.tsx`, vorher `Vergleichslauf.tsx` und `ReparaturPrueffall.tsx`): Vergleichslauf Ilka und Prüffall Reparatur in einem Formular. „Was wird getestet?“ mit sechs Testarten; der Prüffall ist jetzt „S3 Reparatur (aus Musterfassung)“, „MS (aus Musterfassung)“ heißt „Management Summary (aus Musterfassung)“. Ein Startknopf („Testlauf starten“), eine Ergebnisanzeige, einheitlich „Anzahl der Läufe“ (S3 Reparatur: Vorgabe 2, höchstens 5; ein Lauf umfasst alle fünf Defekte). Die Konfiguration „Aktuelle Einstellungen (Modelle & Aufwand)“ ersetzt den Verweis „Tabelle oben“. Die Erklärung des Testfalls ist aufklappbar; fehlt ein Schlüssel, führt ein Knopf zu „KI-Anbieter & API“.
- **Archiv der Testläufe** (`src/speicher/testlaufarchiv.ts`): Jeder Testlauf mit mindestens einem Ergebnis, auch ein abgebrochener, bleibt mit seiner ZIP-Datei in einer eigenen IndexedDB-Datenbank (`ki-lead-testlaeufe`), bis er gelöscht wird. Liste mit den jüngsten zuerst (Zeitpunkt, Testart, Konfiguration, Läufe, Kosten, Größe, App-Version) und Gesamtbelegung; Herunterladen je Eintrag; „Ausgewählte löschen“, „Alle auswählen“ und „Alle löschen“ mit Rückfrage. Scheitert das Ablegen, kommt die ZIP-Datei trotzdem, mit Hinweis.
- **Management Summary als fünfter Schritt der Meldung** (`src/ui/Meldung.tsx`): Die App fügt für jedes Profil nach „Prüfen & Exportieren“ den Schritt „Management Summary“ an (Titel aus `kurzfassung.titel`); KI-Fassung, Hinweis bei geänderter Meldung und Feldauszug ohne KI ziehen vollständig dorthin. „Prüfen & Exportieren“ behält Prüfung, Übersicht und JSON-/PDF-Ausgabe. Das Profilformat ändert sich nicht.

### Geändert

- **„Modelle & Verarbeitung“ heißt „Modelle & Aufwand“** und enthält nur noch die Wahl von KI-Profil, Modell und Aufwand, dazu einen Verweis auf die Testläufe. Aus „Voreinstellung“ wird „KI-Profil“ („KI-Profil Anthropic“, „KI-Profil OpenAI“, „KI-Profil Mistral“, „KI-Profil Mix: …“), aus „Individuelle Modellkonfiguration“ „Eigene Kombination“, auch in der Übersicht. Jede Option zeigt eine Kurzzeile, die Modelle je Aufgabe nur die gewählte; die Tabelle steht unter „Modell und Aufwand je Aufgabe“.
- **Dateinamen der ZIP-Dateien:** `KI-LEAD_Testlauf_Ilka_…` statt `KI-LEAD_Vergleichslauf_Ilka_…`, `KI-LEAD_Testlauf_Ilka_S3-Reparatur_…` statt `KI-LEAD_Prueffall_Reparatur_…`; erste Zeile im LIESMICH „KI-LEAD – Testlauf Ilka: …“. Reihenformate (`ki-lead-abnahme/1`, `ki-lead-kurzfassung-reihe/1`, `ki-lead-reparaturtest/1`), Code-Bezeichner und `npm run vergleichslauf:auswerten` bleiben; das Skript erkennt ZIP-Dateien an der Endung und liest alte wie neue.
- Spezifikation 0.5.17 (Abschnitte 5.1 und 5.4), Datenschutzhinweise 1.5 (Archiv der Testläufe, Löschen), `docs/TESTS.md`, `evaluation/README.md`.

### Tests

- `tests/ui/testlaeufe.test.ts` (vorher `vergleichslauf.test.ts`, mit `reparaturprueffall.test.ts` zusammengeführt): sechs Testarten, Wechsel der Anzahl zwischen Kette und S3 Reparatur, Varianten des Plans `reparatur-ilka` je Testart, neue Dateinamen und LIESMICH; Archiv mit Reihenfolge, nachträglichem Herunterladen, Löschen ausgewählter und aller Einträge nach Rückfrage, Fehler beim Ablegen.
- `tests/ui/meldung-schritte.test.ts` (neu): fünf Schritte im Beispielprofil und in der Vorlage, Management Summary nur im eigenen Schritt, ohne doppelte Überschrift.
- `tests/ui/einstellungen.test.ts`: sieben Bereiche, KI-Profil mit Kurzzeile und Modellen nur bei der gewählten Option, „Modelle & Aufwand“ ohne Testläufe mit Sprung zu „Testläufe“.
- Browsertests: `tests/browser/testlaeufe.spec.ts` (vorher `vergleichslauf.spec.ts` und `reparaturprueffall.spec.ts`) mit Archiv in der echten IndexedDB über ein Neuladen hinweg; `einstellungen.spec.ts` mit sieben Bereichen; `hauptablauf.spec.ts` mit dem Schritt „Management Summary“.
- `tests/support/speicher.ts`: Attrappe von idb-keyval mit `createStore`.
- `tests/pipeline/vergleichslauf.test.ts`, `vergleichslauf-umfang.test.ts`, `reparaturtest.test.ts`: neue Dateinamen und Titel der Testart „Management Summary (aus Musterfassung)“; `tests/ui/ueber.test.ts` folgt der Version 0.5.17.

## [0.5.16] – 25.10.2026

Grundlage: Befunddatei `ki-lead-befund_nachreihen_2026-W43.json` (Nachreihen vom 25.10.2026 mit App 0.5.15, Commit c045584), Befunde AV-2026-W43-39 bis -42, vom Herausgeber am 25.10.2026 freigegeben. Ergebnisse als Nachträge in `evaluation/abnahmen/2026-10-25-reparatur-ilka-ergebnis.md` und `2026-10-25-management-summary-ilka-ergebnis.md`.

### Geändert

- **Reparatur Mistral wieder mit Small** (AV-2026-W43-39): Mit der Anweisung seit 0.5.15 reparierten mistral-small-2603 und mistral-medium-3-5 im Nachtest je 10/10 fehlerfrei; das Standard-Profil Mistral repariert wieder mit `mistral-small-2603` „niedrig“ (0,008 statt 0,10 USD je Fall).
- **Gespeicherte Einstellungen, Fassung 5:** Wer dem Mistral-Standard aus 0.5.15 folgt, folgt danach dem heutigen; eine abweichende Wahl bleibt (Entscheidung zu AV-2026-W43-39).
- **Beispielprofil 1.28.0** (AV-2026-W43-40): Arbeitsanweisung Kurzfassung 2.3.0, „Klärungsbedarf:“ nur bei einem wesentlichen Widerspruch der Meldung, nie für offene Prüfaufgaben oder Fristen; gleichlautend in der Standardfassung der App. SOP-Sammelmappe 3.17.2 (nur Gültigkeitsstand).
- **Vorprüfung der Management Summary** (AV-2026-W43-41, `src/pipeline/kurzfassungsreihe.ts`): neues Merkmal `klaerungsbedarf` (Kernaussage beginnt mit „Klärungsbedarf“) in Reihendatei, CSV und Auffälligkeiten; die Auffälligkeit zur Länge nennt „höchstens 180“ statt „Richtwert bis 180“.
- **Ergebnisse** (AV-2026-W43-42): Nachträge in beiden Ergebnisberichten; Spezifikation 0.5.16, Abschnitt 5.4 und offener Punkt 6.

### Tests

- `tests/pipeline/einstellungen.test.ts`: Umstellung Fassung 4 → 5 mit dem Mistral-Standard aus 0.5.15, Erhalt abweichender Wahl (AV-2026-W43-39).
- `tests/evaluation/kurzfassung-pruefung.test.ts`: Kennsatz „Klärungsbedarf“ nur am Anfang der Kernaussage, als Auffälligkeit benannt (AV-2026-W43-41).
- `tests/pipeline/kurzfassung.test.ts`: Arbeitsanweisung und Standardfassung beschränken „Klärungsbedarf“ auf Widersprüche (AV-2026-W43-40).
- Erwartungen an das Reparaturmodell Mistral in den Tests von Einstellungen und Vergleichslauf zurück auf Small.

## [0.5.15] – 25.10.2026

Grundlage: Befunddatei `ki-lead-befund_profilauswahl_2026-W43.json` (Auswertung der Management Summary und des Prüffalls Reparatur vom 25.10.2026, Commit dbef59e), Befunde AV-2026-W43-31 bis -38, vom Herausgeber am 25.10.2026 freigegeben; AV-2026-W43-37 angepasst (Erfassung OpenAI auf „hoch“ statt nur Hinweis). Ergebnisse: `evaluation/abnahmen/2026-10-25-management-summary-ilka-ergebnis.md` und `2026-10-25-reparatur-ilka-ergebnis.md`.

### Hinzugefügt

- **Mix-Profile** (AV-2026-W43-31, löst AV-2026-W43-30 ab): unter „Modelle & Verarbeitung → Voreinstellung“ zwei weitere Profile neben den Standard-Profilen, „Mix: OpenAI S1 + Anthropic Opus“ (Plan-Variante M1) und „Mix: OpenAI S1 + Anthropic Sonnet“ (M2): S1 gpt-6-luna „hoch“, S2 Erfassung und Verdichtung Opus bzw. Sonnet „mittel“, Reparatur Haiku „niedrig“, Management Summary Sonnet „mittel“. Die Auswahl nennt die nötigen Schlüssel und den Datenweg an beide Anbieter. Keine Vorgabe der App (`MIX_PROFILE`, `mixProfilAnwenden`, `mixProfilAktiv` in `src/pipeline/einstellungen.ts`).
- **Prüffall Reparatur, Kennzahl „Stellen wie Original“** (AV-2026-W43-35): je Fall `stellen_wie_original`, in der Summe die Zahl solcher Fälle, Spalte in der Übersicht, Zeile im LIESMICH und in der Ergebnistabelle der App. Ein leerer Wert zählt nicht als Originalwert. Reihendateien vor 0.5.15 bleiben lesbar.

### Geändert

- **Reparatur Anthropic mit Haiku** (AV-2026-W43-32): App-Vorgabe und Standard-Profil Anthropic reparieren mit `claude-haiku-5-5` „niedrig“ statt Sonnet. Im Vergleichslauf folgt die Reparatur weiter dem Standard-Profil des S2-Anbieters und ist damit für Anthropic ebenfalls Haiku.
- **Reparatur Mistral mit Medium 3.5** (AV-2026-W43-33): Standard-Profil Mistral repariert mit `mistral-medium-3-5` „niedrig“ statt Small.
- **Erfassung OpenAI „hoch“** (AV-2026-W43-37): wie die Verdichtung; die Erfassung folgt in allen Profilen der Verdichtung (abgeleitet, nicht gemessen).
- **Gespeicherte Einstellungen, Fassung 4:** Wer genau einem Standard-Profil bis 0.5.14 folgt, folgt beim nächsten Start dem heutigen; eine abweichende Wahl bleibt (Entscheidung zu AV-2026-W43-32).
- **Anweisung der Reparatur** (AV-2026-W43-34, `reparaturSystem()` in `src/pipeline/stufen.ts`): Ein unzulässiger Radarwert, eine Beurteilung, Tendenz oder Ereignisart übernimmt den Wert aus der Begründung desselben Sachverhalts, sonst den Leerwert, nie den Skalenrand; nicht beanstandete Textfelder bleiben unverändert.
- **Beispielprofil 1.27.0** (AV-2026-W43-36): Arbeitsanweisung Kurzfassung 2.2.0 mit 180 Wörtern als Obergrenze und Kürzungsregel; SOP-Sammelmappe 3.17.1 (nur Gültigkeitsstand).
- **Pläne** (AV-2026-W43-38): `management-summary-ilka` mit Variante F (mistral-large-4 „hoch“), `reparatur-ilka` mit Variante R-F (mistral-medium-3-5 „niedrig“), jeweils als Fassung 2 im Hinweis vermerkt; Ergebnisberichte beider Pläne.
- **Management Summary der App** (Standardfassung für Profile ohne eigene Arbeitsanweisung, Hinweis bei Überlänge): „höchstens 180“ statt „Toleranz bis 180“, gleichlautend mit der Arbeitsanweisung (AV-2026-W43-36).
- **Schätzung:** Messwerte der Management Summary je Modell im Kommentar von `schaetzeKurzfassung()`; alle in den Spannen (AV-2026-W43-38).
- Spezifikation 0.5.15: Abschnitt 5.4 (Voreinstellung, Prüffall Reparatur), offener Punkt 6. Datenschutzhinweise 1.4: ein Lauf kann mehrere Anbieter nutzen.

### Tests

- `tests/pipeline/einstellungen.test.ts`: Mix-Profile vollständig und mit angebotenen Stufen, Anwenden und Erkennen invers, Umstellung der Fassung 3 je Anbieter und Erhalt abweichender Wahl (AV-2026-W43-31 bis -33, -37).
- `tests/pipeline/stufen.test.ts`: Anweisung der Reparatur nennt Begründung, Leerwert und Verbot von Skalenrand und Kürzung (AV-2026-W43-34).
- `tests/pipeline/reparaturtest.test.ts`: `stellenWieOriginal` mit Originalwert, Skalenrand und leerem Wert; Summe, Übersicht und LIESMICH (AV-2026-W43-35).
- `tests/ui/einstellungen.test.ts`: Auswahl eines Mix-Profils mit Hinweis auf zwei Schlüssel (AV-2026-W43-31).
- Erwartungen an das Reparaturmodell der Standard-Profile in den Tests von Vergleichslauf und Einstellungen angepasst; Browsertest `tests/browser/reparaturprueffall.spec.ts` mit Haiku als Vorgabe und „Stellen wie Original“.

## [0.5.14] – 25.10.2026

Grundlage: Befunddatei `ki-lead-befund_mixauswertung_2026-W43.json`, vom Herausgeber am 25.10.2026 entschieden: AV-2026-W43-27, -28 und -29 freigegeben; zu AV-2026-W43-30 keine Voreinstellung, M1 und M2 bleiben für weitere Testläufe im Vergleichslauf. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, Standard-Profilen, gespeicherten Einstellungen oder der Ablage der Schlüssel.

### Geändert

- **Plausibilitätsprüfung, Summen** (AV-2026-W43-27, `summanden()` in `src/pipeline/plausibilitaet.ts`): Ein Komma zwischen zwei Ziffern trennt keine Summanden mehr. Behebt den Fehlalarm in M1-8o79 („Haushaltsfaktor 1,9“ als Summe 10).
- **Plausibilitätsprüfung, D2** (AV-2026-W43-28, `d2Pruefen()`): Eine genannte Stufengrenze („Grenze zu 4 ist 10.000 Personen“, „die Schwelle liegt bei …“) zählt nicht als Personenzahl; „Summe der drei amtlichen Werte (20.700)“ gilt als ausdrücklich genannte Summe. In M2-67tj nennt der Befund damit die Summe 20.700 (Stufe 4 bei D2 = 3) statt der Stufengrenze. Über alle 27 Läufe der Vergleichsreihen A–G, M1 und M2 bleiben drei Treffer: die beiden aus dem Plan `standardprofile-ilka` (E-2hu5, F-7ngp) und M2-67tj.
- **Schätzung** (AV-2026-W43-29): Kommentare zu S1 gpt-6-luna „high“ und zur Verdichtung mit Opus und Sonnet „medium“ nennen die Läufe von M1 und M2; die Werte bleiben, weil alle Messungen in den Spannen liegen.
- Spezifikation 0.5.14: Abschnitt 5.4 (Plausibilität), offener Punkt 6 (Entscheidung zu AV-2026-W43-30); Nachtrag im Ergebnisbericht `anbietermix-ilka`.

### Tests

- `tests/pipeline/plausibilitaet.test.ts` (+1): Sätze aus M1-8o79 und M2-67tj, Aufzählung mit Komma, Stufengrenzen ohne Befund (AV-2026-W43-27, -28).
- `tests/pipeline/schaetzung.test.ts`: Messwerte von M1 und M2 als festes Soll in den Spannen (AV-2026-W43-29).

### Befundregister

- `evaluation/befunde/befundregister.json`: AV-2026-W43-27 bis -29 als umgesetzt, -30 als abgelehnt (keine Voreinstellung; M1 und M2 bleiben als Plan-Varianten).

## [0.5.13] – 25.10.2026

Grundlage: Vergleichsläufe Ilka nach dem Plan `anbietermix-ilka` (M1 und M2, je drei Läufe, App 0.5.10), vom Herausgeber am 25.10.2026 als ZIP-Dateien übergeben, und seine Freigabe vom selben Tag, die Läufe gegen A auszuwerten und einen Prüffall für S3 Reparatur anzulegen; Befunddatei `ki-lead-befund_mixauswertung_2026-W43.json` (AV-2026-W43-25 Wiedervorlage, -26 bis -30 neu). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Meldungsschemata, Standard-Profilen, gespeicherten Einstellungen oder der Ablage der Schlüssel. Laufprotokolle und Entwürfe sind nicht im Repository.

### Hinzugefügt

- **Prüffall Reparatur** (AV-2026-W43-25) unter „Einstellungen → Modelle & Verarbeitung“, nach dem Vergleichslauf Ilka (`src/pipeline/reparaturtest.ts`, `src/ui/ReparaturPrueffall.tsx`): Die App beschädigt die Musterfassung Ilka an festen Stellen (R1 Radarwert 7, R2 Beurteilung „hoch“, R3 Ereignisart „Orkan“, R4 Radarwert als Text, R5 alle drei ersten zugleich), spielt sie als Antwort von S2 ein (S1 fest nach Zuschnitt A; S1 und S2 ohne KI-Aufruf und ohne Kosten) und lässt S3 wie im normalen Lauf reparieren, höchstens zweimal. Vorher läuft der unbeschädigte Entwurf als Soll ohne Reparatur durch. Je Fall: schemakonform danach, Zahl der Reparaturen, Anteil der übrigen Inhalte, die unverändert bleiben, Werte an den beschädigten Stellen (unbeschädigt, präpariert, repariert), Kosten, Dauer und Ausgabetoken von S3. Reparaturmodell aus den Einstellungen oder als Variante des Plans `reparatur-ilka`; 1 bis 5 Durchgänge (Vorgabe 2); grobe Kostenschätzung nach Listenpreisen ohne Messwert; ZIP mit `reihe.json` (`ki-lead-reparaturtest/1`), `uebersicht.csv`, Laufprotokollen und reparierten Entwürfen.
- **Fall** `ilka-reparatur` und **Plan** `reparatur-ilka` (AV-2026-W43-25): fünf Reparaturmodelle, je „low“: Sonnet und gpt-6.1-sol (Standard-Profile Anthropic und OpenAI), mistral-small-2603 (Standard-Profil Mistral), Haiku und gpt-6-luna (günstigste Modelle); je zwei Durchgänge, Budget 10 USD, Prüfsummen von Musterfassung und S1-Gegenstand. `fall.schema.json`: `auftrag.reparatur`; `plan.schema.json`: Variante mit `reparatur`.
- **Ergebnisbericht** [evaluation/abnahmen/2026-10-25-anbietermix-ilka-ergebnis.md](evaluation/abnahmen/2026-10-25-anbietermix-ilka-ergebnis.md) (AV-2026-W43-26): Beide Mischungen mit gpt-6-luna „hoch“ in S1 gliedern wie die Redaktionsfassung in einen Sachverhalt und liegen in den Kennzahlen vor A und B; M1 (Opus) trifft Beurteilung und Tendenz 3/3 bei 1,48–1,54 USD und 354–377 s je Lauf, M2 (Sonnet) hat die kleinste Achsenabweichung (0,13) bei 0,69–0,77 USD und 279–306 s. Erste getrennte Messung der Wirkung von S1 auf dieselbe Verdichtung (A gegen M1, B gegen M2). Beide Plausibilitätsbefunde sind Fehlalarme (AV-2026-W43-27, -28, zur Entscheidung vorgelegt).

### Geändert

- **Gestaffelte Prüfung** (Folge von AV-2026-W43-25): Dateien unter `evaluation/`, die die App beim Build einbindet (Fall und Pläne des Vergleichslaufs, Plan und Material des Prüffalls), lösen die Kern-Browsertests aus (`IN_DER_APP` in `scripts/pruefumfang.mjs`, eingeführt mit 0.5.12): `plaene/reparatur-ilka.json` ergänzt; der Wächter prüft zusätzlich, dass jede Regel mindestens eine eingebundene Datei trifft.
- Spezifikation 0.5.13: Abschnitt 5.4 (Prüffall Reparatur), offener Punkt 6 (Ergebnis des Mix); `evaluation/README.md`, `evaluation/faelle/README.md`.

### Offen

- AV-2026-W43-27, -28 (Fehlalarme der Plausibilitätsprüfung), -29 (Lauf-IDs der Mix-Reihen in der Schätzung) und -30 (Voreinstellung „KI-Anbieter-Mix“), zur Entscheidung vorgelegt.

### Tests

- `tests/pipeline/reparaturtest.test.ts` (neu, 6): Defekte an festen Stellen, Musterfassung unverändert; Inhaltsvergleich ohne die beschädigten Stellen; jeder Defekt löst genau eine Reparatur aus, S1 und S2 ohne Anbieter, Inhalte voll erhalten, Laufprotokoll; Reparatur, die Inhalte verändert oder scheitert; Übersicht, Dateiname und ZIP; Plan, Einstellungen der Variante und Schätzung.
- `tests/ui/reparaturprueffall.test.ts` (neu, 3): Abschnitt nach dem Vergleichslauf mit Vorgabe aus den Einstellungen und zwei Durchgängen, fünf Varianten mit Mistral-Endpunkt und fehlendem Schlüssel, Ablauf mit Attrappe und ZIP.
- `tests/browser/reparaturprueffall.spec.ts` (neu): ein Durchgang mit simuliertem Anthropic-Anbieter, fünf Anfragen nur für S3, ZIP-Datei.
- `tests/evaluation/schemata.test.ts` (3 angepasst): Pläne mit fester Meldung oder festem S1-Gegenstand schließen `reparatur-ilka` ein; Fall mit `auftrag.reparatur`.
- `tests/ci/pruefumfang.test.ts` (+2): eingebundene Dateien unter `evaluation/` lösen die Kern-Browsertests aus, mit Wächter über die Importe in `src/`.

### Befundregister

- `evaluation/befunde/befundregister.json`: AV-2026-W43-25 und -26 als umgesetzt; -27 bis -30 bleiben offen.

## [0.5.12] – 25.10.2026

Grundlage: Auftrag des Herausgebers vom 25.10.2026, die Musterfassung Ilka (`evaluation/material/ilka-musterfassung.json`) unter „Einstellungen → Modelle & Verarbeitung“ als Grundlage für separate Vergleichsläufe zu nutzen, mit wählbarem Umfang. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, Standard-Profilen, gespeicherten Einstellungen, der Ablage der Schlüssel oder am Ablauf der KI-Erfassung außerhalb des Vergleichslaufs; Musterfassung und Zuschnitt sind unverändert (Prüfsummen wie in den Plänen).

### Hinzugefügt

- **Umfang des Vergleichslaufs Ilka** (`src/pipeline/vergleichsumfang.ts`): Radiogruppe „Was wird getestet?“ mit fünf Umfängen.
  - **S1 (aus Rohdaten):** nur S1 aus den sechs Eingängen; Prüfpunkte T1, T2, T4–T6 bezogen auf S1 und den Vorschlag; Vergleich mit dem Zuschnitt der Musterfassung (`s1_vergleich`: Zahl der Sachverhalte, Gliederung und Zuordnung der Eingänge wie die Musterfassung, Abdeckung der SOPs, zusätzliche und fehlende SOPs, Befunde wie beim festen Gegenstand). ZIP mit `s1/<lauf>.s1.json`, Übersicht je Sachverhalt des Vorschlags.
  - **S1 + S2 (aus Rohdaten):** wie die ganze Kette, aber ohne KI-Aufrufe in S3 (Option `ohneS3` von `stufe2und3`: keine Vervollständigung einer abgeschnittenen Antwort, keine Reparatur); Nachbearbeitung, Schema- und Quellenprüfung laufen, ein Schemafehler bleibt stehen (T3 nicht erfüllt).
  - **S1 + S2 + S3 (aus Rohdaten):** die ganze Kette wie bis 0.5.11; Vorgabe, Dateiname unverändert.
  - **S2 + S3 (aus Musterfassung):** der Zuschnitt der Musterfassung (`evaluation/material/ilka-s1-zuschnitt-a.json`) als fester S1-Gegenstand in jedem Lauf; Plan `s2-isoliert-ilka` jetzt auch in der App.
  - **MS (aus Musterfassung):** Management Summary mit der Musterfassung als einziger Eingabe (`src/pipeline/kurzfassungsreihe.ts`), ein Aufruf je Lauf über `kurzfassungErstellen`; Reihendatei `ki-lead-kurzfassung-reihe/1` mit Text, Struktur, Hinweisen der App, Vorprüfung und Auffälligkeiten in Worten; ZIP mit Übersicht, Texten und Protokollen (Prompt, Rohantwort, Token, Dauer, Kosten); Plan `management-summary-ilka` jetzt auch in der App. Die Vorprüfung ist Beobachtung für die Prüfung von Hand, keine Bewertung.
- **Musterfassung in der App** (`musterDatenEingebaut` in `src/pipeline/vergleichslauf-eingebaut.ts`): Musterfassung und Zuschnitt als Text eingebettet und vor dem ersten Aufruf gegen die Prüfsummen der Pläne `management-summary-ilka` und `s2-isoliert-ilka` geprüft; bei Abweichung bricht der Lauf ab und nennt den fortzuschreibenden Plan.
- **Schätzung der Management Summary** (`schaetzeKurzfassung`): grob über den Listenpreis (rund 12 000 Eingabetoken, Ausgabe nach Aufwand), ohne Dauer, gekennzeichnet als „grob, ohne Messwert“; EU-Aufschlag von Mistral eingerechnet.

### Geändert

- **Konfiguration je Umfang:** Die Auswahl zeigt nur die Bewertungspläne, die zum Umfang passen (Rohdaten: `standardprofile-ilka`, `anbietermix-ilka`; S2 + S3: `s2-isoliert-ilka`; MS: `management-summary-ilka`), und je Variante nur die genutzten Stufen. Eine gewählte Variante fällt weg, wenn ihr Plan nicht zum neuen Umfang passt. Konfigurationszeilen, Schlüsselprüfung, Schätzung, Fortschritt, Ergebnistabelle, LIESMICH und Dateiname (`…_S1_…`, `…_S1-S2_…`, `…_S2-S3-Muster_…`, `…_MS-Muster_…`) folgen dem Umfang.
- **Reihendatei** `ki-lead-abnahme/1` mit Feld `umfang` (ältere Dateien ohne Feld gelten als ganze Kette, mit `s1_fest` als „S2 + S3“), je Lauf `s1_vergleich`, wenn S1 lief; Übersicht der Entwürfe mit Spalte `umfang` am Ende. `PlanVariante` nennt S1, S2 und Management Summary jeweils optional; `einstellungenFuerVariante` übernimmt nur, was die Variante nennt.
- **Auswertung mehrerer Reihen** (`npm run vergleichslauf:auswerten`): Schlüssel der Konfiguration mit dem Umfang, wenn er nicht die ganze Kette ist; Kennung mit „@s1-s2“ (und „@s2-s3“ ohne Variante); Reihen im Umfang „S1“ werden mit Hinweis auf `s1_vergleich` abgewiesen.
- **Skript** `evaluation/abnahmen/kurzfassung.lauf.ts` nutzt dieselbe Reihe wie die App (`quelle: "skript"`, Budget des Plans) und schreibt zusätzlich die ZIP-Datei; die Vorprüfung liegt in `src/pipeline/kurzfassungsreihe.ts`, `evaluation/abnahmen/kurzfassung.pruefung.ts` verweist darauf.
- **Gestaffelte Prüfung** (`scripts/pruefumfang.mjs`): Dateien unter `evaluation/`, die die App einbettet (Fälle, Pläne und Material des Vergleichslaufs, darunter jetzt die Musterfassung), gelten nicht mehr als reiner Inhalt und lösen die Kern-Browsertests aus (`IN_DER_APP`).
- Hinweise der Pläne `s2-isoliert-ilka` und `management-summary-ilka` nennen den Weg über die App; Bewertungshilfe der Musterfassung, `evaluation/README.md`, Spezifikation 0.5.12 (Abschnitt 5.4), `docs/TESTS.md`.

### Tests

- `tests/pipeline/vergleichslauf-umfang.test.ts` (neu, 14): Umfänge und Rollen, Pläne je Umfang und Übernahme aus Varianten, Umfang gegen festen Gegenstand, eingebettete Musterfassung und Zuschnitt mit Prüfsummen der Pläne, Abbruch bei abweichender Prüfsumme, S1 mit Prüfpunkten, Vergleich zum Zuschnitt (Soll von Hand), ZIP und Übersicht, S1 + S2 ohne Reparatur und ohne Vervollständigung gegenüber der ganzen Kette mit Reparatur, S2 + S3 ohne S1-Aufruf, Management Summary mit Vorprüfung, Fehler, Abbruch, Mistral-Endpunkt und ZIP, Schätzung, Auswertung mit Umfang.
- `tests/ui/vergleichslauf.test.ts` (+5): Radiogruppe mit fünf Umfängen und Vorgabe, Konfigurationszeilen und Pläne je Umfang, Variante gilt nur für ihre Umfänge, Ablauf S1, MS und S2 + S3 mit Attrappe und ZIP-Datei.
- `tests/pipeline/vergleichslauf.test.ts` (1 angepasst): vier Pläne in `VERGLEICHS_PLAENE`, für die Rohdaten weiter zwei.
- `tests/ci/pruefumfang.test.ts` (+4): eingebettete Musterfassung und Bewertungsplan lösen die Kern-Browsertests aus, anderes Material nicht; Wächter für jeden Import aus `evaluation/` unter `src/`.
- Browsertest `tests/browser/vergleichslauf.spec.ts` unverändert (Vorgabe „S1 + S2 + S3“, Dateiname und Ergebniszeile wie bisher).

## [0.5.11] – 25.10.2026

Grundlage: Folgereihe des Vergleichslaufs Ilka mit gpt-6-astra „xhigh“ (drei Läufe, App 0.5.10) und Auftrag des Herausgebers vom 25.10.2026, die App danach zu aktualisieren und die beste Kombination aus Modell und Aufwand je Stufe als Vergleichslauf startbar zu machen; Befunddatei `ki-lead-befund_anbietermix_2026-W43.json` (AV-2026-W43-20 bis -25). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, Standard-Profilen, gespeicherten Einstellungen oder der Ablage der Schlüssel.

**Nachtrag vom 25.10.2026 (Befunde LS-2026-W43-14 bis -19 der Lernschleife, ohne Änderung der App):** Grundlage: Befunddatei `ki-lead-befund_testdatennutzung_2026-W43.json` zur produktiven Nutzung der 18 Vergleichsläufe, vom Herausgeber am 25.10.2026 freigegeben, mit Antworten auf die Entscheidungsfragen.

- **Bewertungsmaßstab Ilka** (LS-2026-W43-14): Der Muss-Punkt zu den Stromlosen in `orkantief-ilka-verdichtung` und `sop-verdichtung-ilka-vergleich` bindet die Zusammenführung an die Zählregeln der Arbeitsanweisung Verdichtung (Regeln 3 und 4); eine begründete Nichtaggregation erfüllt ihn ebenso. Neu: [Bewertungshilfe Ilka](evaluation/bewertungshilfen/orkantief-ilka.md) 1.0 (Entwurf zur fachlichen Abnahme) mit Beleglage und zulässigen Wegen für die Stromlosen, Einstufung offener Achsen (begründet offen, begründet gesetzt, unzureichend begründet) und Tendenz. Keine Radar-Sollwerte; die Redaktionsfassung bleibt unverändert. Datierter Nachtrag im Ergebnisbericht.
- **Fester S1-Gegenstand** (LS-2026-W43-15): `einLauf` und `vergleichsreihe` (`src/pipeline/vergleichslauf.ts`) nehmen wahlweise einen bestätigten S1-Gegenstand (`s1Fest`), geprüft mit `s1FestPruefen` gegen t0 und Eingänge des Falls; S1 entfällt, T5 prüft dann nur die Vermerke an S2, Datei und Prüfsumme stehen in Lauf und Reihendatei (`s1_fest`). Nur über das Abnahmeskript (`KI_LEAD_S1_FEST`, dazu `KI_LEAD_AUFWAND_S1`, `KI_LEAD_AUFWAND_S2`, `KI_LEAD_VARIANTE`); die App nutzt es nicht. `plan.schema.json` um `s1_fest` (Datei unter `evaluation/material/`, sha256) ergänzt. Neu: Gegenstand `evaluation/material/ilka-s1-zuschnitt-a.json` (Zuschnitt wie Bezug A, zwei Sachverhalte; vom Herausgeber noch fachlich zu bestätigen) und Plan [`s2-isoliert-ilka`](evaluation/plaene/s2-isoliert-ilka.json) mit sechs Varianten der Verdichtung (Budget 25 USD, Durchführung nur auf Auftrag). Der Bericht der Auswertung sagt, dass die Zahl der Sachverhalte S1 misst, oder nennt die Prüfsumme des festen Gegenstands.
- **Abdeckung bei anderem Zuschnitt** (LS-2026-W43-16): Prüfliste der Kernbefunde in der Bewertungshilfe, Abschnitt C; `npm run vergleichslauf:auswerten` nennt je Lauf die Sachverhalte ohne Gegenstück in der Redaktionsfassung (`ohne_gegenstueck`).
- **Fälle zu den Zählregeln** (LS-2026-W43-17): `zaehlregel-hochrechnung`, `-mittelbar`, `-teilmenge`, `-laenderzuordnung` und `-fortgeltung` mit Material unter `evaluation/material/`, vier davon mit Radarerwartung für D2; Personen gegenüber Anschlüssen decken vorhandene Fälle ab. Soll-Abdeckung fortgeschrieben (Stand 25.10.2026, 53 Fälle).
- **Nacharbeit messen** (LS-2026-W43-18): `bewertungsschema.json` um die optionalen Felder `korrekturen` (nach Art), `bearbeitungsdauer_min`, `verbleibende_unsicherheiten` und `verblindung` („blind“, „teilweise“, „offen“; nicht „blind“ bei `blind: false`) ergänzt; vorhandene Bewertungen bleiben gültig. Neu: [Plan Blindbewertung Ilka](evaluation/plaene/2026-10-25-blindbewertung-ilka.md) mit zwei Bewertenden und dem zweiten Lauf je Variante A–F.
- **Kontrollsatz** (LS-2026-W43-19): [Verfahren für Entwicklungs- und Kontrollsatz](evaluation/plaene/2026-10-25-kontrollsatz.md); der Kontrollsatz wird neu verfasst und bis zum Kontrolllauf zurückgehalten.
- Tests: `tests/pipeline/vergleichslauf.test.ts` (+8): fester Gegenstand im Repository passt zum Fall und zu den SOPs des Profils, fünf unbrauchbare Gegenstände, Lauf ohne S1-Aufruf mit allen Prüfpunkten, Abbruch vor jedem Modellaufruf. `tests/pipeline/vergleichsauswertung.test.ts` (+2): Sachverhalte ohne Gegenstück, Hinweis zu S1. `tests/evaluation/schemata.test.ts` (+4): Muss-Punkt beider Ilka-Fälle, `s1_fest` im Planschema, Prüfsumme der Datei, optionale Felder der Bewertung.
- Dokumente: [evaluation/README.md](evaluation/README.md) (Muss-Punkte, Zuschnitt und Abdeckung), [evaluation/faelle/README.md](evaluation/faelle/README.md), [docs/TESTS.md](docs/TESTS.md).

**Nachtrag vom 25.10.2026 (Musterfassung Ilka und Management Summary, ohne Änderung der App):** Grundlage: Auftrag des Herausgebers vom 25.10.2026, aus den Testläufen zu Ilka eine Referenzfassung als Muster zu konsolidieren und als Ausgangsfall für die Management Summary der KI-Profile zu hinterlegen; ZIP-Dateien der Varianten A–G (21 Läufe).

- **Musterfassung** `evaluation/material/ilka-musterfassung.json` (LEAD-Meldung-v1, zwei Sachverhalte wie Bezug A): Grundlage Lauf 20261024-234833-ikph, abgeglichen mit allen 21 Läufen und den sechs Eingängen; Sachsen-Anhalt im Stromausfall-Sachverhalt, Hochrechnung als Bandbreite, zwei ergänzte Prüfaufträge. Herkunft, Änderungen und Vorbehalte: [evaluation/bewertungshilfen/ilka-musterfassung.md](evaluation/bewertungshilfen/ilka-musterfassung.md) (Entwurf zur fachlichen Abnahme). Die Redaktionsfassung im Beispielprofil bleibt unverändert.
- **Fall** `ilka-management-summary` und **Plan** `management-summary-ilka` (fünf Varianten: Sonnet, Opus und Haiku, gpt-6.1-sol, Mistral Medium 3.5; je drei Läufe, Budget 5 USD, nur auf Auftrag). `fall.schema.json`: `auftrag.kurzfassung` und Materialrolle `meldung`; `plan.schema.json`: `meldung_fest` (Datei und Prüfsumme) und je Variante `kurzfassung`; `bewertungsschema.json`: Variante mit `kurzfassung` und Material `meldung`.
- **Skript** `evaluation/abnahmen/kurzfassung.lauf.ts` (`KI_LEAD_ANBIETER`, `KI_LEAD_MODELL_KURZFASSUNG`, `KI_LEAD_AUFWAND_KURZFASSUNG`, `KI_LEAD_VARIANTE`, `KI_LEAD_LAEUFE`; Trockenlauf mit `KI_LEAD_ATTRAPPE=1`) mit Vorprüfung `kurzfassung.pruefung.ts` (Wortzahl, Kurztitel, Mindestwert, ungekennzeichnete Hochrechnung, Nachbetankung als erledigt, Marker); Ergebnisse unter `privat/kurzfassung-ilka/`.
- Tests: `tests/evaluation/musterfassung.test.ts` (6): Schema, Quellen, Pflichtangaben, Plausibilität, Zuschnitt, Herkunft jeder mehrstelligen Zahl. `tests/evaluation/kurzfassung-pruefung.test.ts` (8). `tests/evaluation/schemata.test.ts` (+1): Prüfsumme der festen Meldung, Fall und Plan verweisen auf dieselbe Datei.
- Dokumente: [evaluation/README.md](evaluation/README.md), [evaluation/faelle/README.md](evaluation/faelle/README.md), [docs/TESTS.md](docs/TESTS.md).

### Hinzugefügt

- **Bewertungsplan** `evaluation/plaene/anbietermix-ilka.json` (AV-2026-W43-23): M1 S1 gpt-6-luna „hoch“ mit S2 claude-opus-5-5 „mittel“, M2 S1 gpt-6-luna „hoch“ mit S2 claude-sonnet-5-5 „mittel“; Reparatur nach dem S2-Anbieter (Sonnet „niedrig“); je drei Läufe, Budget 10 USD; Bezug Variante A des Plans `standardprofile-ilka`.
- **Vergleichslauf mit mehreren Plänen** (AV-2026-W43-24): Die Auswahl „Konfiguration“ zeigt je Bewertungsplan eine Gruppe (`VERGLEICHS_PLAENE`, Wert „<Plan>/<Kennung>“) mit einer kurzen Erklärung des gewählten Plans; Reihendatei und Dateiname nennen die Variante.
- **Messwert** gpt-6-astra „xhigh“ in der Verdichtung (AV-2026-W43-20): 330–540 s, 0,90–2,30 USD (gemessen 333–418 s, 0,93–1,84 USD); Lauf-IDs der Folgereihe auch beim S1-Eintrag gpt-6-luna „high“.
- **Nachtrag im Ergebnisbericht** [evaluation/abnahmen/2026-10-25-standardprofile-ilka-ergebnis.md](evaluation/abnahmen/2026-10-25-standardprofile-ilka-ergebnis.md) (AV-2026-W43-21, -22): Folgereihe „xhigh“ (kommt Anthropic nicht näher als „high“; Standard-Profil OpenAI bleibt) und Auswertung je Stufe: S1 am besten mit gpt-6-luna „hoch“, S2 mit Opus „mittel“ vor Sonnet „mittel“, S3 nicht bewertbar (in keinem Lauf nötig).

### Geändert

- Kommentar zu `STANDARD_PROFILE` nennt die Folgereihe „xhigh“ (AV-2026-W43-21).
- Spezifikation 0.5.11: Abschnitt 5.4 (Pläne im Vergleichslauf), offener Punkt 6; `evaluation/README.md`.

### Offen

- AV-2026-W43-25: Prüffall für S3 Reparatur (Wahl des Reparaturmodells), zur Entscheidung vorgelegt.

### Tests

- `tests/pipeline/vergleichslauf.test.ts` (+1): Plan `anbietermix-ilka`, Varianten über „Plan/Kennung“, Reparatur nach dem S2-Anbieter (AV-2026-W43-23, -24).
- `tests/ui/vergleichslauf.test.ts` (+1, 1 angepasst): beide Pläne in der Auswahl, Mix-Variante M1 mit Anbietern je Stufe und fehlendem OpenAI-Schlüssel (AV-2026-W43-24).
- `tests/pipeline/schaetzung.test.ts`: Messwerte der Folgereihe in den Spannen, Spanne gpt-6-astra „xhigh“ (AV-2026-W43-20).

### Befundregister

- `evaluation/befunde/befundregister.json`: AV-2026-W43-20 bis -24 als umgesetzt; AV-2026-W43-25 bleibt offen.

## [0.5.10] – 25.10.2026

Grundlage: Auswertung der Vergleichsläufe Ilka nach dem Bewertungsplan `standardprofile-ilka` (Varianten A–F, je drei Läufe, App 0.5.8, Profil 1.26.0), vom Herausgeber am 25.10.2026 als ZIP-Dateien übergeben; Befunddatei `ki-lead-befund_anbietervergleich_2026-W43.json` (AV-2026-W43-12 bis -19 neu, Wiedervorlage von AV-2026-W43-01 bis -03, -05, -06, -09 und -10 aus `ki-lead-befund_anbieter_2026-W43.json`), vom Herausgeber am selben Tag wie empfohlen freigegeben. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, gespeicherten Einstellungen oder der Ablage der Schlüssel. Laufprotokolle und Entwürfe sind nicht im Repository.

### Hinzugefügt

- **Ergebnisbericht** [evaluation/abnahmen/2026-10-25-standardprofile-ilka-ergebnis.md](evaluation/abnahmen/2026-10-25-standardprofile-ilka-ergebnis.md) (AV-2026-W43-12): Rahmen, Konfigurationen, Prüfpunkte T1–T8 (18 von 18 erfüllt), Kosten und Dauer je Lauf (zusammen 18,33 USD), Kennzahlen, Abstand zum Bezug mit Kontrollrechnung der Zuordnung, Plausibilitätsbefunde mit Fehlalarmquote (1 von 3), Muss-Punkte, Vorbehalte, Entscheidungen.
- **Aufwand je Modell** (AV-2026-W43-01, `src/anbieter/aufwand.ts`): Tabelle der Stufen, die jedes Modell anbietet (Anthropic und OpenAI alle fünf, Mistral nur „niedrig – ohne Nachdenken“ und „hoch – mit Nachdenken“; Quelle und Stand im Kommentar). Einstellungen und die Wahl je Lauf zeigen je Modell nur diese Stufen; der Hinweistext unter der Tabelle der Einstellungen ist entsprechend gekürzt.
- **Wirksame Stufe** (AV-2026-W43-02, `aufwandFuer`): Eine Stufe, die das wirksame Modell nicht anbietet, gilt als die nächsthöhere angebotene, ohne höhere als die nächstniedrigere (Mistral: „mittel“, „sehr hoch“, „maximal“ → „hoch“). S1, S2, S3, Management Summary, Schätzung, Vergleichslauf und Laufprotokoll verwenden sie; das Protokoll nennt damit die tatsächlich gesendete Stufe. Beim Modellwechsel passt die Auswahl eine nicht angebotene Stufe sichtbar an. Gespeicherte Einstellungen bleiben unverändert. An die Mistral-API gehen wie bisher nur `none` und `high` (`mistralAufwand`).
- **Messwerte** in `src/pipeline/schaetzung.ts` (AV-2026-W43-05, -15): neu gpt-6-astra „high“ (240–420 s, 1,50–2,15 USD), mistral-small-2603 „high“ in S1 (10–50 s, bis 0,02 USD), mistral-medium-3-5 „high“ (90–240 s, 0,20–0,45 USD) und mistral-large-4 „high“ (150–270 s, 0,10–0,25 USD) in der Verdichtung; Sonnet „medium“ in der Verdichtung erweitert auf 150–480 s und 0,55–1,25 USD, gpt-6-astra „medium“ ab 60 statt 90 s. Kommentare mit den Lauf-IDs des Vergleichslaufs statt der Werte der Abnahme M4; Rundungsregel im Kopfkommentar (nach außen gerundet, Obergrenze bei neuen oder überschrittenen Spannen größter Messwert plus 25 %, keine Verengung). Mistral-Werte ohne EU-Aufschlag.

### Geändert

- **Standard-Profil OpenAI** (AV-2026-W43-13): Verdichtung mit gpt-6-astra „hoch“ statt „mittel“ (Variante D näher an Anthropic als C in Radarabstand, Tendenz und Ähnlichkeit); Erfassung bleibt „mittel“. Gespeicherte Einstellungen mit dem bisherigen Profil gelten danach als individuelle Konfiguration.
- **Standard-Profil Mistral** (AV-2026-W43-03, -14): Aufwand „hoch“ statt „mittel“ für S1, S2 und Management Summary (an die API ging schon bisher `high`); Verdichtung weiter mit mistral-medium-3-5 (Variante E näher an Anthropic als Large 4). Begründung beider Wahlen mit zweitbester Option im Kommentar zu `STANDARD_PROFILE`.
- **App-Vorgabe der Verdichtung** (AV-2026-W43-10): Opus statt Sonnet, gleich dem Standard-Profil Anthropic; gilt für Profile ohne eigene Modellvorgabe (z. B. die Vorlage).
- **EU-Aufschlag in der Schätzung** (AV-2026-W43-06): Der Aufschlag von 10 % am EU-Endpunkt von Mistral ist Eigenschaft der Preisregel (`aufschlag` in `src/anbieter/preise.ts`); Ist-Kosten des Mistral-Anbieters und `schaetzeStufe` verwenden ihn gemeinsam. Die Schätzung nennt „inkl. 10 % EU-Aufschlag“.
- **Erprobungsstand Mistral** (AV-2026-W43-09) in den Hinweisen unter „KI-Anbieter & API“ statt „noch nicht erprobt“: EU-Endpunkt 7 Läufe, global 3 Läufe, ohne Websuche.
- **Zuordnung der Sachverhalte** im Vergleich (AV-2026-W43-18): mit der Kernaussage des Bewertungstextes (erste Zeile, ohne den Teil ab „Referenzraum:“); Verfahren `ki-lead-vergleich/3`, Mehrfachvergleich `ki-lead-mehrfachvergleich/2`. Im Vergleichslauf vom 24./25.10.2026 ordnete das Verfahren `/2` drei von 18 Läufen dem falschen Sachverhalt zu; `/3` ordnet alle drei dem Stromausfall zu und ändert keine andere Zuordnung.
- **Plausibilitätsprüfung D2** (AV-2026-W43-17): Eine ausdrücklich genannte Summe oder Gesamtzahl („Summe 19.600“, „zusammen …“, „insgesamt …“, „= mindestens …“) geht der größten Einzelzahl vor; behebt den einzigen Fehlalarm des Vergleichslaufs. Entscheidung (AV-2026-W43-16): Die Prüfung bleibt im Vergleichslauf; in die App kommt sie als Hinweis, sobald mindestens zehn Treffer von Hand geprüft sind und höchstens einer davon ein Fehlalarm ist.
- **Auswertung mehrerer Vergleichsläufe** (AV-2026-W43-19): Zahl der verglichenen Achsen je Konfiguration (`achsen_verglichen`), Erklärung, dass der Radarabstand nur gemeinsam gesetzte Achsen zählt, und zusätzlich Δ Tendenz gleich, Δ Achsenabweichung und Δ Achsen ≤ 1 im Bericht.
- Spezifikation 0.5.10: Abschnitt 5.4 (Standard-Profile, Aufwand je Modell, Schätzung, Plausibilität, Zuordnung), offene Punkte 6 und 15; `evaluation/README.md` verweist auf den Ergebnisbericht.

### Tests

- `tests/pipeline/aufwand.test.ts` (neu, 13): Stufen je Modell nach der Anbieterdokumentation, Auswahl mit Bezeichnung, Abbildung auf die Mistral-API, nächste angebotene Stufe, `aufwandFuer`, Laufprotokoll und Anfrage mit der gesendeten Stufe, Konfiguration des Vergleichslaufs, Standard-Profile nur mit angebotenen Stufen, OpenAI- und Mistral-Profil mit Begründung im Kommentar, App-Vorgabe gleich Standard-Profil Anthropic (AV-2026-W43-01 bis -03, -10, -13, -14).
- `tests/pipeline/schaetzung.test.ts` (+4): Messwerte des Vergleichslaufs als festes Soll liegen in den Spannen, neue Spannen von Hand nach der Regel, S1 und Verdichtung jedes Standard-Profils gemessen, EU-Aufschlag in Schätzung und Anzeige (AV-2026-W43-05, -06, -15); Untergrenze gpt-6-astra „medium“ angepasst.
- `tests/anbieter/preise.test.ts` (+1): Aufschlag 1,1 nur für Mistral am EU-Endpunkt (AV-2026-W43-06).
- `tests/pipeline/plausibilitaet.test.ts` (+1): Sätze aus dem Vergleichslauf mit Summe, Gesamtzahl und Einzelzahlen (AV-2026-W43-17).
- `tests/pipeline/vergleich.test.ts` (+1): Zuordnung eines zerlegten Entwurfs zum Stromausfall-Sachverhalt mit Kernaussage, ohne Kernaussage zum anderen (AV-2026-W43-18).
- `tests/pipeline/vergleichsauswertung.test.ts`: Zahl der verglichenen Achsen und neue Spalten des Berichts (AV-2026-W43-19).
- `tests/ui/einstellungen.test.ts` (+1, 1 angepasst) und `tests/ui/modellwahl.test.ts` (+1): Aufwand je Modell in Einstellungen und Wahl je Lauf, sichtbare Anpassung beim Modellwechsel; die Übersicht zeigt bei Mistral die wirksame Stufe „hoch“ statt „mittel“ (AV-2026-W43-01, -02).

### Befundregister

- `evaluation/befunde/befundregister.json`: AV-2026-W43-01 bis -03, -05, -06, -09, -10 und -12 bis -19 als umgesetzt; AV-2026-W43-07 und -08 bleiben offen.

## [0.5.9] – 24.10.2026

Grundlage: Lizenzprüfung vom 24.10.2026 (Befunddatei `ki-lead-befund_lizenzen_2026-W43.json`, Befunde KP-2026-W43-54 bis -60) mit Freigabe und Festlegungen des Herausgebers vom selben Tag. Grundsatz: Rechte werden bestätigt oder erweitert, nie beschränkt; für frühere Fassungen gelten die damals angegebenen Lizenzen weiter. Alle Inhalte sind im privaten Forschungsvorhaben entstanden. Keine Änderung am Beispielprofil, an SOPs, Arbeitsanweisungen oder Schemata des Beispielprofils, an der KI-Pipeline oder an gespeicherten Daten. Keine Rechtsberatung.

### Geändert

- **Fuß der App** (KP-2026-W43-54): statt „Profilinhalte unter CC BY 4.0“ jetzt „Code unter EUPL-1.2, mitgelieferte Beispielprofile unter CC BY 4.0 (Heiko Pereira Wolf), andere Profile unter der Lizenz ihres Herausgebers“ mit Verweis „Lizenzen“ auf `LICENSE-CONTENT`. Damit steht die von CC BY 4.0 verlangte Namensnennung im Fuß, wie THIRD-PARTY-NOTICES.md es bereits angab.
- **Über KI-LEAD** (KP-2026-W43-54): Lizenzpunkt nennt die Bestandteile der Beispielprofile, die Namensnennung, die zusätzliche CC0-Widmung, die Lizenz eigener und importierter Profile und dass Eingaben, Meldungen und Lagebilder nicht erfasst sind; neuer Verweis „Lizenzhinweise für Inhalte“ (`VERWEISE.inhaltslizenz`).
- **`LICENSE-CONTENT`** (KP-2026-W43-55, -56, -57): Präambel neu mit Copyright-Vermerk und Grundsatz; Nr. 1 CC BY 4.0 für alle Dateien in `profile/`, `evaluation/` und `docs/`; Nr. 2 zusätzlich CC0 1.0 für Meldungsschemata, Manifeste, Kontaktlisten, Quellenregister, die JSON-Schemata in `evaluation/` und die Vorlage (Darstellungsdateien des Beispielprofils wegen der Stufentexte des Lagenradars nur CC BY 4.0); Nr. 3 Profiltexte in Ausgaben der App ohne Namensnennung verwendbar; Nr. 4 Code; Nr. 5 Ausnahmen (eigene und importierte Profile, amtliche Werke nach § 5 UrhG und Auszüge Dritter, Marken, Aufsätze unter CC BY-NC-ND 4.0, nicht schutzfähige KI-Entwürfe); Nr. 6 Herkunft; Nr. 7 Namensnennung mit Bearbeitungsvermerk. Lizenztext unverändert.
- **Kurzsatz zu den Lizenzen** wortgleich in README.md, THIRD-PARTY-NOTICES.md, SPEZIFIKATION, ERPROBUNG und `public/lizenzen-ergaenzend.md`; README-Abschnitt „Lizenz“ nach Bereichen; `CITATION.cff` mit `EUPL-1.2` und `CC-BY-4.0`; Lizenzzeilen in `evaluation/README.md` und `evaluation/pruefsteine/README.md` (KP-2026-W43-59).
- **Musterprofil → „Vorlage – eigene Organisation“** (Profil 0.5.0, KP-2026-W43-58, -60): alle Bestandteile als Gerüst mit Platzhaltern in eckigen Klammern (Teil A, eine Dach-SOP als Inhaltsgerüst mit YAML-Kopf und fünf Abschnitten, Arbeitsanweisung Erfassung, Kodierleitfaden mit Stufentexten und Quellenkategorien, README zur Übernahme), Herausgeber „[Herausgeber]“, Lizenz CC0 1.0. Profil-ID, Schema und Schemakennung bleiben, gespeicherte Meldungen gültig. Verdichtung und Kurzfassung bleiben bewusst ohne eigene Datei: Die App nutzt ihre Standardfassungen, statt eine Anweisung mit Platzhaltern an die KI zu geben; die README der Vorlage erklärt, wie man eigene anlegt. Einzelheiten: [profile/muster/CHANGELOG.md](profile/muster/CHANGELOG.md).
- **PROFILFORMAT 1.18** (KP-2026-W43-58): Manifestfelder `herausgeber` und `lizenz` beschrieben (SPDX-Kennung oder Ausdruck, `LicenseRef-intern` für nicht veröffentlichte Profile, Bearbeitungsvermerk bei CC BY 4.0); Beispiel „Kreis X“ ohne CC-Lizenz.
- `scripts/pruefumfang.mjs`: `LICENSE-CC0` zählt wie die übrigen Lizenztexte als reiner Inhalt.

### Hinzugefügt

- **`LICENSE-CC0`**: Text CC0 1.0 Universal mit Kopf, der auf `LICENSE-CONTENT`, Nr. 2, verweist.

### Tests

- `tests/lizenzen/inhalte.test.ts` (neu, 18): Geltungsbereich und Abgrenzungen in `LICENSE-CONTENT` (KP-2026-W43-55); CC0-Widmung, gewidmete Dateiarten vorhanden, Darstellungsdateien nur CC BY 4.0 (-56); Kurzsatz wortgleich in fünf Dokumenten, `CITATION.cff`, Lizenzzeilen der Übersichten, kein „Profilinhalte“ mehr in `src/` (-59, -54); Lizenzangaben der mitgelieferten Profile und Beschreibung in PROFILFORMAT (-58).
- `tests/profil/vorlage.test.ts` (neu, 5): Vorlage lädt ohne Fehler und Warnungen, führt die Manifestfelder des Beispielprofils, die Pflegeschlüssel und die fünf Abschnitte jeder Dach-SOP des Beispielprofils, Platzhalter nur in eckigen Klammern, CC0 1.0 (KP-2026-W43-60).
- `tests/ui/ueber.test.ts`: Lizenzpunkt mit Namensnennung, eigenen Profilen und Ausgaben; Verweis „Lizenzhinweise für Inhalte“, sieben statt sechs Verweise; Fuß mit Namensnennung und Verweis „Lizenzen“ (KP-2026-W43-54).
- `tests/profil/profilansicht.test.ts`: Vorlage mit einer Dach-SOP und README; ein Paket ohne SOP und ohne Zusatzdokumentation weiterhin über abgeleitete Pakete geprüft; Fassung 0.5.
- `tests/ci/pruefumfang.test.ts`: Fall „Lizenztexte“.
- [docs/TESTS.md](docs/TESTS.md): Gliederung um Vorlage und Inhaltslizenzen ergänzt.

### Befundregister

- `evaluation/befunde/befundregister.json`: KP-2026-W43-54 bis -60 als umgesetzt mit Pull Request #58.

## [0.5.8] – 24.10.2026

Grundlage: Auftrag des Herausgebers vom 24.10.2026, die Konfigurationen von Modell und Aufwand der drei Anbieter mit dem Standardfall „Ilka“ per Schaltfläche vergleichbar zu machen, mit wählbarer Anzahl der Läufe (Vorauswahl 3) und dem Ergebnis als ZIP-Datei; dazu die Entscheidungen des Herausgebers vom selben Tag zu den Befunden AV-2026-W43-04 (Standard-Profile mit Anthropic als Bezug: ja), AV-2026-W43-10 (App-Vorgabe der Verdichtung erst nach Vergleich Opus/Sonnet) und AV-2026-W43-11 (Plausibilitätsprüfung: Entscheidung an Claude übertragen). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, gespeicherten Einstellungen oder der Ablage der Schlüssel; die Standard-Profile bleiben bis zur Auswertung der Vergleichsläufe unverändert.

### Hinzugefügt

- **Vergleichslauf Ilka** unter „Einstellungen → Modelle & Verarbeitung“ (`src/ui/Vergleichslauf.tsx`, `src/pipeline/vergleichslauf.ts`). Mit der dort angezeigten Konfiguration (S1, S2 Verdichtung, S3 Reparatur je mit Modell und Aufwand, bei Mistral mit Endpunkt) laufen 1 bis 10 Verdichtungen der sechs fiktiven Ilka-Eingänge (Vorauswahl 3) nacheinander:
  - fester Auftrag aus `evaluation/faelle/orkantief-ilka-verdichtung.json`: Beispielprofil mit der Koordinierungsstelle, Referenzraum Bevölkerungsschutz in Deutschland, Stichtag 14.10.2026, t0 14:00 Uhr, ohne Websuche;
  - S1-Vorschlag unverändert übernommen, keine vorgeschlagene Prüffrage, wie in der Abnahme M4;
  - je Lauf Quellenprüfung der Eingänge, Prüfpunkte T1–T8 der Abnahme M4 und Vergleich mit der Redaktionsfassung.
  - Vor dem Start nennt die App Schätzung von Dauer und Kosten je Lauf und zusammen sowie fehlende Schlüssel. Während des Laufs zeigt sie Lauf, Stufe, Zeichen und bisherige Kosten, hält den Bildschirm wach und lässt sich abbrechen (die bisherigen Läufe bleiben).
  - **Konfiguration** wahlweise aus den aktuellen Einstellungen oder als Variante des Bewertungsplans `standardprofile-ilka` (A Anthropic-Standard als Bezug, B Anthropic mit Sonnet in der Verdichtung, C OpenAI-Standard, D OpenAI mit astra „hoch“, E Mistral-Standard, F Mistral mit Large 4); die Einstellungen bleiben dabei unverändert, die Reparatur folgt dem Standard-Profil des S2-Anbieters.
  - **Kennzahlen je Lauf** (AV-2026-W43-04): Zahl der Sachverhalte, Anteil gesetzter Achsen und Tendenzen, Gleichheit von Beurteilung und Tendenz, Ähnlichkeit und Achsenabweichung gegenüber der Redaktionsfassung, Radarwerte je zugeordnetem Sachverhalt der Redaktionsfassung.
  - **Plausibilitätsprüfung der Zahlen** (AV-2026-W43-11, `src/pipeline/plausibilitaet.ts`): Summenangaben der Form „mindestens N … (Teilwerte)“ gegen die Summe der Klammerwerte, D2-Wert gegen die größte im D2-Satz genannte Personenzahl nach den Stufentexten des Kodierleitfadens. Entscheidung: zunächst nur im Vergleichslauf (Reihendatei, Übersicht, Ergebnistabelle); ob sie als Hinweis an die Redaktion in die App kommt, entscheidet die Quote falscher Treffer in den Vergleichsläufen. An den vier Mistral-Entwürfen vom 24.10.2026 fand sie die bekannten Summen- und D2-Fehler, an der Redaktionsfassung und den Beispielmeldungen des Profils nichts.
  - **ZIP-Datei** `KI-LEAD_Vergleichslauf_Ilka_[<Variante>_]<S2-Modell>-<Aufwand>_<Zeit>.zip`: `reihe.json` (Format `ki-lead-abnahme/1`, Feld `quelle: "app"`), `uebersicht.csv` (eine Zeile je Sachverhalt und Lauf mit Konfiguration, Dauer, Token, Kosten, Beurteilung, Tendenz, Radarwerten und Ähnlichkeit zur Redaktionsfassung; Semikolon, Dezimalkomma), `laeufe/*.lauf.json`, `meldungen/*.meldung.json` (für `npm run vergleich:mehrfach`), `vergleiche/*.vergleich.csv`, `LIESMICH.txt`. Die Läufe erscheinen nicht in der Läufe-Liste der KI-Erfassung.

- **Bewertungsplan** `evaluation/plaene/standardprofile-ilka.json` (AV-2026-W43-04, -10): sechs Varianten, je drei Läufe, Budgetgrenze 30 USD, Bezug Variante A.
- **Auswertung mehrerer Vergleichsläufe** (`src/pipeline/vergleichsauswertung.ts`, `npm run vergleichslauf:auswerten -- <ZIP-Dateien oder Ordner> [--bezug <kennung>] [--md <datei>] [--json <datei>]`): fasst die Reihen je Konfiguration zusammen (auch über mehrere Dateien) und stellt jede dem Bezug gegenüber, ohne Vorgabe dem Standard-Profil Anthropic; Radarabstand je Sachverhalt der Redaktionsfassung und Achse, Abstand der Anteile „offen“ und je Kennzahl. Kein Gesamtwert; sortiert nach dem Radarabstand.
- Kommentar zu `STANDARD_PROFILE`: Anthropic als Bezug der Standard-Profile (AV-2026-W43-04).

### Geändert

- **Abnahmeskript M4** (`evaluation/abnahmen/m4.lauf.ts`) nutzt Ablauf, Prüfpunkte und Reihendatei des Vergleichslaufs (`einLauf`, `pruefpunkte`, `reiheErstellen`); Ausgabe und Aufruf unverändert, die Reihendatei nennt zusätzlich `quelle: "skript"` und je Aufgabe den Anbieter, je Stufe die Eingabetoken.

### Tests

- `tests/pipeline/vergleichslauf.test.ts` (neu, 7): Vorgabe und Grenzen der Anzahl, Falldateien im Beispielprofil und in der eingebetteten Ausgabe, drei Läufe mit festem Auftrag und allen Prüfpunkten, Reihe ohne Mistral ohne Endpunkt, Inhalt der ZIP-Datei und der Übersicht, Abbruch im zweiten Lauf, Budgetgrenze.
- `tests/pipeline/vergleichslauf.test.ts` (+2): Kennzahlen und Plausibilität mit der Redaktionsfassung als Entwurf (Soll aus der Redaktionsfassung), Varianten des Plans mit Reparatur des S2-Anbieters und Variante im Dateinamen.
- `tests/pipeline/plausibilitaet.test.ts` (neu, 7): Summenwidersprüche, stimmige Summen, Rundung und Untergrenze, Klammern ohne Summanden (Datum, Uhrzeit, Spannen, anderer Bezug), D2-Stufen, D2-Widersprüche ohne Grenzangaben, Redaktionsfassung ohne Befund, Zuordnung zu Sachverhalt und Feld.
- `tests/pipeline/vergleichsauswertung.test.ts` (neu, 4): Zusammenfassung über mehrere Dateien, Abstand zum Bezug von Hand gerechnet, Wahl des Bezugs, Bericht.
- `tests/ui/vergleichslauf.test.ts` (neu, 3): Abschnitt unter „Modelle & Verarbeitung“ mit wirksamer Konfiguration, drei Läufen und fehlendem Schlüssel; Ablauf mit Mistral-Konfiguration, ZIP-Datei und erneutem Herunterladen; Auswahl einer Plan-Variante ohne Änderung der Einstellungen.
- `tests/browser/vergleichslauf.spec.ts` (neu, 1): zwei Läufe im Browser gegen eine simulierte Anthropic-API, ZIP-Datei, keine Anfrage nach außen.

## [0.5.7] – 24.10.2026

Grundlage: erster echter Lauf mit Mistral in der App (Laufprotokoll 20261024-195614-kyc1, Verdichtung Ilka über den globalen Endpunkt), vom Herausgeber am 24.10.2026 zur Prüfung übergeben. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, gespeicherten Einstellungen oder der Ablage der Schlüssel.

**Nachtrag vom 24.10.2026 (Befunde LS-2026-W43-06 bis -13 der Lernschleife, ohne Änderung der App):**

- **Acht weitere fiktive Bewertungsfälle** unter `evaluation/faelle/` mit Material unter `evaluation/material/` für bis dahin nur einmal abgedeckte SOPs und Bausteine: `sop-cyber-schutzabschaltung-kreis` (B15, C11, C17; LS-2026-W43-06), `sop-grossunfall-bahn-ursache-offen` (B17, C05, B16, C13, C16; -07), `sop-waldbrand-nachlauf-rueckkehr` (B03, C16; -08), `sop-migration-zuweisung-kapazitaet` (B13, C16; -09), `sop-erdbeben-inland-nachlauf` (B04, C02, C16; -10), `sop-tierseuche-grenznah-ausland` (B11, C08, C14; -11) sowie die Abwandlungen `sop-weltraumwetter-warnung-unbestaetigt` (Belegqualität; -12) und `sop-vulkanasche-transport-zeitluecke` (Zeitstand; -13). Alle mit erwarteten Radarwerten (`erwartungen.radar`); Streuung über Referenzraum, Schwierigkeit und Phase.
- Soll-Abdeckung `evaluation/plaene/2026-10-21-sop-abdeckung.json` fortgeschrieben (Stand 24.10.2026, 48 Fälle); C01 bleibt bei einem Fall. Die Fälle sind nicht Teil von Bewertungsplan 1; keine KI-Läufe.
- Dokument: [evaluation/faelle/README.md](evaluation/faelle/README.md).

### Korrigiert

Der Lauf (Verdichtung Ilka, globaler Endpunkt) scheiterte in S2 mit „Die Anfrage wurde von Mistral abgelehnt ([object Object],…)“; S1 mit `mistral-small-2603` lief durch.

- **Fehlermeldung lesbar:** Mistral liefert bei HTTP 422 eine Liste von Prüffehlern statt eines Textes. Die App nennt sie jetzt mit Ort und Text (z. B. „completion_args.reasoning_effort: …“) statt „[object Object]“ (`fehlerTextAus`).
- **Nachdenken nur mit dokumentierten Werten:** S1 („hoch“ → `high`) wurde angenommen, S2 („mittel“ → `medium`) abgelehnt; einziger Unterschied der beiden Anfragen außer dem Schema. Mistral dokumentiert für Small 4, Medium 3.5 und Large 4 nur `high` und `none`. Die App sendet deshalb nur diese beiden Werte. Der Rückfall bei Ablehnung prüft jetzt die ganze Fehlerantwort statt nur des Textes (vorher griff er wegen der Liste nicht) und wiederholt einmal ohne Angabe; das Laufprotokoll nennt dann `reasoning_effort_abgelehnt`. Ob `medium` die Ursache war, bestätigt erst die lesbare Meldung eines weiteren Laufs.
- **Laufprotokoll kompakt:** Statt jedes Stücks des Antwortstroms einzeln (1 364 Einträge in S1) stehen dort zusammengefasste Blöcke für Nachdenken und Text, Fundstellen, Werkzeugereignisse und der Abschluss mit `usage`; bei Chat Completions (EU) ebenso.

### Hinzugefügt

- **Abnahmeskript M4 mit Mistral** (`evaluation/abnahmen/m4.lauf.ts`): `KI_LEAD_ANBIETER=mistral` mit `KI_LEAD_MISTRAL_KEY` setzt das Standard-Profil Mistral (S1 Small 4, S2 Medium 3.5, Reparatur Small 4), Endpunkt EU oder mit `KI_LEAD_MISTRAL_ENDPUNKT=global` global. Die Reihendatei `ki-lead-abnahme/1` enthält je Lauf zusätzlich Kurzantwort und Entwurf, damit sie allein inhaltlich auswertbar ist.
- **Mistral-Probe erweitert:** Rohaufrufe aller Werte von `reasoning_effort` je Modell an beiden Endpunkten (mit dem Fehlertext von Mistral bei Ablehnung) und Nachstellung der gescheiterten S2-Anfrage (Medium 3.5, Aufwand „mittel“, 128 000 Ausgabetoken).

### Tests

- `tests/anbieter/mistral.test.ts` (+2, angepasst): Abbildung der Stufen auf `none`/`high`, 422 mit Liste in `message` lesbar, Rückfall ohne Angabe bei Ablehnung im Ort der Prüffehler, kein weiterer Rückfall ohne Angabe, zusammengefasstes Laufprotokoll für beide Endpunkte.

## [0.5.6] – 24.10.2026

Grundlage: Auftrag des Herausgebers vom 24.10.2026, Mistral als dritte Möglichkeit der API-Einbindung aufzunehmen, mit dem EU-Endpunkt als Vorgabe, und der Vorschlag zur Neustrukturierung der Einstellungen vom selben Tag (begutachtet; Abweichungen in der Beschreibung des Pull Requests). Schnittstelle von Mistral nach Doku und Typdefinitionen des SDK `@mistralai/mistralai` 3.2.0 vom 24.10.2026; **nicht mit einem echten Schlüssel geprüft**; dafür gibt es die Mistral-Probe ([Spezifikation](docs/SPEZIFIKATION.md), offener Punkt 15). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, gespeicherten Einstellungen oder der Ablage der Schlüssel; keine neue Abhängigkeit.

**Nachtrag vom 24.10.2026 (Befunde LS-2026-W43-01 bis -05 der Lernschleife, ohne Änderung der App):**

- **Erwartete Radarwerte in Bewertungsfällen** (LS-2026-W43-01): `fall.schema.json` um `erwartungen.radar` ergänzt; je Achse eine fachlich vertretbare Spanne `min`–`max` oder `offen`, jeweils mit `grund`; eine fehlende Achse heißt keine Erwartung. Gilt für Fälle mit genau einem erwarteten Sachverhalt. Punktwerte sind erst nach Überarbeitung des Kodierleitfadens vorgesehen. Pilot: `sop-gas-stabil` erwartet D2 offen.
- **Abwandlungen** (LS-2026-W43-02): `variante_von` und `abwandlung` kennzeichnen einen Fall als gezielte Abwandlung eines vorhandenen Falls; beide Felder nur gemeinsam.
- **Bewertungspläne** (LS-2026-W43-03): `evaluation/plaene/plan.schema.json` (`ki-lead-bewertungsplan/1`) mit Fragestellung, Fall-IDs, Varianten wie in der Bewertung, Wiederholungen und Budgetgrenze; Pläne kombinieren Fälle, ohne sie zu kopieren.
- **Mehrfachvergleich** (LS-2026-W43-04): `vergleicheMehrere` und `krippendorffAlphaOrdinal` in `src/pipeline/vergleich.ts` für mehrere Kodierungen derselben Lage; je Achse Werte, Anzahl mit Wert und offen, Median, Spannweite, Paare mit höchstens einer Stufe Abstand, Treffer der Erwartung und Krippendorffs Alpha (ordinal) über die Sachverhalte als Einheiten, stets mit Zahl der Einheiten. Kein Gesamtscore über Achsen. Aufruf über `npm run vergleich:mehrfach -- <ordner> [--profil …] [--fall …]` (`scripts/vergleich-mehrfach.mjs`); Meldungen bleiben außerhalb des Repositorys. Keine Oberfläche in der App.
- **Anleitung** (LS-2026-W43-05): Prüfliste „Neuen fiktiven Fall anlegen“ in [evaluation/faelle/README.md](evaluation/faelle/README.md).
- Tests: `tests/evaluation/schemata.test.ts` (+7): Radarerwartung je Achse (Spanne oder offen, Grund, d1–d8, Wertebereich), min ≤ max in allen Fällen, Pilotfall; Abwandlung nur mit Ausgangsfall, Verweis auf vorhandenen anderen Fall; Bewertungsplan gegen Schema, bekannte Formate unter `plaene/`, Verweise auf vorhandene Fälle (auch in der Abdeckungsdatei). `tests/pipeline/vergleich.test.ts` (+11): Alpha mit von Hand gerechnetem und unabhängig abgeglichenem Soll, Fälle ohne Aussage; Kennzahlen je Achse, Erwartung, Zuordnung mehrerer Sachverhalte.
- Dokumente: [evaluation/README.md](evaluation/README.md), [evaluation/faelle/README.md](evaluation/faelle/README.md), [docs/TESTS.md](docs/TESTS.md).

### Hinzugefügt

- **Mistral als dritter KI-Anbieter** (`src/anbieter/mistral.ts`) mit zwei Endpunkten, wählbar unter „KI-Anbieter & API“ (`mistralEndpunkt` in den Einstellungen, ohne gespeicherten Wert „eu“; keine Migration):
  - **EU (Vorgabe):** `api.eu.mistral.ai` mit Chat Completions (`POST /v1/chat/completions`). Verarbeitung in Rechenzentren in EU und EFTA, 10 % Aufschlag auf die Listenpreise (in den Kosten berücksichtigt). Regionale Endpunkte bieten keine eingebauten Werkzeuge; S2 arbeitet dann ohne Recherche. Die App sagt das dem Modell im Steuerungsblock, nennt es vor dem Lauf und als Befund `RECHERCHE_NICHT_VERFUEGBAR` mit Grund. Chat Completions fällt unter Mistrals Zero Data Retention (auf Antrag).
  - **Global:** `api.mistral.ai` mit der Conversations API (`POST /v1/conversations`), weil nur sie die eingebaute Websuche mit Fundstellen bietet.
- **Gemeinsam für beide Wege:** Streaming mit Fortschritt (Schreiben, Nachdenken, Suche), Fundstellen aus `tool_reference`, strukturierte Ausgabe über `response_format` mit dem strengen Schema wie bei OpenAI, Nachdenken über `reasoning_effort` („maximal“ wird zu „xhigh“), `store: false`, PDF als `document_url`. Wiederholungen, Abbruch und Neustart wie bei den anderen Adaptern. Lehnt ein Modell die Stufe des Nachdenkens ab, folgt genau ein Versuch mit „high“ bzw. „none“; die wirksame Stufe steht im Laufprotokoll (`ki-lead.parameter` am Anfang von `antwort.inhalt`). Die API meldet keinen Abbruchgrund; erreicht die Ausgabe die Höchstzahl, gilt die Antwort als abgeschnitten (`max_tokens`), damit die Pipeline wie gewohnt vervollständigt.
- **Grenzen bei Mistral:** EU ohne Werkzeuge; global keine Höchstzahl der Websuchen je Anfrage (die App zählt sie), kein eigenes Abrufwerkzeug, Höchstlänge je Seite ohne Wirkung. Die Pipeline rechnet mit den wirksamen Grenzen (`werkzeugeFuer`, `s2Grenzen`): Werkzeuge, Steuerungsblock und Befunde nennen nur, was das S2-Modell am gewählten Endpunkt kann. Hinweise unter „Recherche & Grenzen“, in der KI-Erfassung und bei den Anbieterhinweisen.
- **Mistral-Probe** (`.github/workflows/mistral-probe.yml`, `playwright.probe.config.ts`, `tests/probe/mistral.spec.ts`): echte Aufrufe mit dem Repository-Secret `MISTRAL_API_KEY`, gestartet über das Label „mistral-probe“ am Pull Request oder von Hand. Prüft Verbindungstest im Browser über beide Endpunkte (CORS), Modelle an beiden Endpunkten, Stufen des Nachdenkens, strukturierte Ausgabe, PDF und Websuche; Bericht in der Zusammenfassung des Laufs. Ohne Aufzeichnungen; nicht Teil der gewöhnlichen Tests.
- **Modelle und Standard-Profil Mistral:** wählbar `mistral-small-2603` (Small 4), `mistral-medium-3-5` (Medium 3.5), `mistral-large-4` (Large 4, Public Preview, deshalb nicht Vorgabe). Standard-Profil: S1 und S3 Small 4, S2 Erfassung, Verdichtung und Management Summary Medium 3.5, Aufwand wie bei den anderen Anbietern. Modelle beginnend mit `mistral-`, `ministral-`, `magistral-`, `codestral-`, `pixtral-` und `open-mistral-` gehen an Mistral.
- **Preise Mistral** (Stand 24.10.2026, USD je Million Token Eingabe/Ausgabe): Small 4 0,15/0,60, Medium 3.5 1,50/7,50, Large 4 1,36/4,18; Websuche 0,03 USD je Aufruf (Angabe aus einer Übersicht Dritter, unbestätigt). `connector_tokens` zählen vorsichtig zur Eingabe. Über den EU-Endpunkt × 1,1.
- **Schlüssel für Mistral** in derselben Ablage wie die anderen (`schluessel:mistral`); Content-Security-Policy um `https://api.eu.mistral.ai` und `https://api.mistral.ai` erweitert.

### Geändert

- **Einstellungen in sechs Bereichen** mit Abschnittsnavigation wie bei Meldung und Lagebild: Übersicht, KI-Anbieter & API, Modelle & Verarbeitung, Recherche & Grenzen, Darstellung, Über KI-LEAD. Breite Ansicht mit Leiste links, schmale mit waagerecht scrollbarer Leiste; immer nur ein Bereich sichtbar. Der Bereich bleibt beim Wechsel der Ansicht erhalten; „Zu den Einstellungen“ aus der KI-Erfassung führt zu „KI-Anbieter & API“. Reine Umgliederung: gleiche Werte, Vorgaben, Speicherorte und Schlüssel, keine Migration.
- **Übersicht (neu, Startbereich):** aktives Profil, Voreinstellung, Ablage, Recherchegrenzen; je Anbieter Schlüssel hinterlegt/fehlt und genutzte Aufgaben; je Aufgabe wirksames Modell, Aufwand und Herkunft (eigene Einstellung, Vorgabe des Profils, Vorgabe der App), stets aus dem gespeicherten Stand berechnet. Fehlt ein Schlüssel für einen genutzten Anbieter, führt ein Knopf direkt dorthin.
- **Voreinstellung unter „Modelle & Verarbeitung“** statt „Standard-Profil wählen“ im Schlüsselabschnitt: Vorgaben des aktiven Profils, Standard-Profil Anthropic, OpenAI oder Mistral; „Individuelle Modellkonfiguration“ entsteht von selbst. Vor dem Überschreiben einer individuellen Konfiguration fragt die App nach. Je Aufgabe nennt die Zeile Herkunft, Anbieter und einen fehlenden Schlüssel.
- **„Maximale Ausgabetoken je KI-Aufruf“** statt „Höchstzahl Ausgabetoken (S1, S2, S3)“; gespeichert wie bisher unter `maxTokensErfassung`.
- **Schlüsselabschnitte:** Speicherzustand sichtbar („Gespeichert.“, „Noch nicht gespeichert.“), aufklappbare Hinweise je Anbieter.
- Aufzählungen von Anbietern in der KI-Erfassung („Anthropic, OpenAI und Mistral“); Fuß nennt Mistral.
- Dokumente: README, Spezifikation 0.5.6 (Abschnitte 5.4, 7, offener Punkt 15), [DATENSCHUTZ.md](docs/DATENSCHUTZ.md) 1.3 (Mistral: EU-Endpunkt als Vorgabe, Training im kostenlosen Tarif, 30 Tage Aufbewahrung, Zero Data Retention nur für den EU-Weg), [SICHERHEIT.md](docs/SICHERHEIT.md) 1.2, [KI-VERORDNUNG.md](docs/KI-VERORDNUNG.md) 1.2, [NATIV.md](docs/NATIV.md), [ERPROBUNG.md](docs/ERPROBUNG.md), [TESTS.md](docs/TESTS.md).

### Tests

- `tests/anbieter/mistral.test.ts` (neu, 22): EU-Endpunkt als Vorgabe mit Chat Completions (Anfragekörper, Denken, Cache, 10 % Aufschlag, Laufprotokoll, `length`, Neustart, grobe Stufe, Fehlerobjekt im Strom, Host im Netzfehler); global: Anfragekörper (System, Nachrichten, PDF, Werkzeuge, Schema, Stufen), Stromauswertung mit Denken, Suche, Fundstellen, Nutzung und Kosten, Ausgabegrenze, Zählung aus `usage.connectors`, Fehlerereignis im Strom, flache und `detail`-Fehlerantworten, grobe Stufe einmal und nicht öfter, Neustart nach Abbruch und bei fehlendem Abschluss, Hinweis auf mögliche Browsersperre.
- `tests/anbieter/vertrag.test.ts`: Mistral EU und Mistral global im gemeinsamen Vertrag (Wiederholungen, retry-after, Schlüsselfehler, Abbruch; +16).
- `tests/anbieter/verteiler.test.ts` (+3): Zuordnung der Mistral-Modelle, Standard-Profile je Anbieter, Aufzählung, Standard-Fabrik ruft ohne Wahl und mit „eu“ `api.eu.mistral.ai/v1/chat/completions`, mit „global“ `api.mistral.ai/v1/conversations`.
- `tests/anbieter/preise.test.ts` (+2): Mistral-Preise, Websuche 0,03 USD.
- `tests/ui/einstellungen.test.ts` (neu gefasst, 11): sechs Bereiche, Start in der Übersicht, genau ein Bereich, Tastatur (Schaltflächen, Fokus bleibt), ohne Darstellung, von außen gehaltener Bereich; Übersicht mit Herkunft und fehlendem Schlüssel; drei Schlüsselfelder und unverändertes Speichern; Voreinstellung mit und ohne Rückfrage, Vorgaben des Profils, gemischte Konfiguration; Feldname und unveränderte Datenstruktur; Mistral-Endpunkt (Vorgabe EU, Wahl, Übersicht).
- `tests/pipeline/einstellungen.test.ts` (+2): Endpunkt ohne gespeicherten Wert „eu“, Werkzeuge je Modell und Endpunkt. `tests/pipeline/fortschreibung.test.ts` (+2): S2 mit Mistral EU ohne Werkzeuge (Anfrage, S1-Auftrag, Steuerung, Befund), global nur Websuche.
- `tests/browser/einstellungen.spec.ts` (neu, 5): zugängliche Namen in jedem Bereich, Tastatur, Smartphone (Leiste oben, eine Zeile, kein seitliches Scrollen), Bereich bleibt beim Wechsel, Mistral-Schlüssel nach Neuladen.
- Angepasst an die Bereiche: `tests/ui/farbschemas.test.ts`, `tests/ui/ueber.test.ts` (auch Content-Security-Policy), `tests/schluessel/ablage.test.ts`, `tests/browser/hilfen.ts`, Attrappen des Verteilers in `tests/ui/modellwahl.test.ts`, `fortschreibung.test.ts` und `s1-grenze.test.ts` (`Verteiler.fuer`); Schlüsselobjekte in weiteren Tests um `mistral` ergänzt.

## [0.5.5] – 24.10.2026

Grundlage: Befund „Grundlagen Priorität 2“ vom 24.10.2026 (Drittkomponenten und Lizenzen, Erprobungskonzept, Impressum) mit Freigabe des Herausgebers. Lizenz- und Rechtsfragen am 24.10.2026 recherchiert, mit Quellen; keine Rechtsberatung. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, KI-Pipeline oder gespeicherten Daten.

**Nachtrag vom 24.10.2026 (Befundregister und Prüfsteine, ohne Änderung der App):**

- **Befundregister** [evaluation/befunde/](evaluation/befunde/README.md): `befundregister.json` hält den Entscheidungsstand der Befunde aus den automatisierten Prüfläufen fest (`umgesetzt` mit Pull Request, `abgelehnt` und `ueberholt` mit Grund, `zurueckgestellt` mit Grund und Wiedervorlage); Format `ki-lead-befundregister/1` mit Schema. Prüfläufe lesen es vor der Prüfung, damit entschiedene Befunde nicht erneut vorgelegt werden. Die Befunddateien selbst bleiben außerhalb des Repositorys.
- Tests: `tests/evaluation/schemata.test.ts` (+2): Register gegen Schema, eindeutige IDs, Kalenderwoche von ID und Befunddatei, Entscheidungsdatum nicht nach Registerstand; Pflichtangaben je Status. Schlüsselprüfung schließt `evaluation/befunde/` ein.
- **Prüfsteine** [evaluation/pruefsteine/](evaluation/pruefsteine/README.md): Meldungen aus dem wöchentlichen Erfassungstest zu realen Lagen bleiben unverändert erhalten, auch mangelhafte; je Lage eine Begleitnotiz `ki-lead-pruefstein/1` mit Regelwerksstand, t0, Quellen, Einstufung, bekannten Mängeln und Befund-IDs. Kennzeichnung als KI-Entwurf ohne amtlichen Charakter ist Pflicht. Schemawandel wird in der Begleitnotiz dokumentiert, die Meldung nicht angepasst.
- **Eingang offener Befunde:** Prüfläufe legen ihre Befunddateien vor der Freigabe auf dem Daten-Branch `befunde/eingang` ab; offene Befunde arbeitet ein Freitagslauf gesammelt ab ([evaluation/befunde/README.md](evaluation/befunde/README.md)).
- Tests: `tests/evaluation/pruefsteine.test.ts` (neu, 3): Begleitnotiz gegen Schema, Ordnername, vorhandene Meldung, Kennzeichnung (Status, Verfahren, meldende Stelle, keine Zeichnungsnamen), aktuelles Meldungsschema oder dokumentierte Abweichung, Mängel mit Befund-ID in `befunde`; Pflichtangaben der Begleitnotiz.
- Dokumente: [evaluation/README.md](evaluation/README.md), [docs/TESTS.md](docs/TESTS.md).

### Hinzugefügt

- **Über KI-LEAD** in den Einstellungen: Version, Abgrenzung, Herausgeber und externe Verweise auf Impressum, Datenschutzerklärung, Drittkomponenten und Lizenzen, Quellcode, Rückmeldung und Erprobung (`src/ui/Ueber.tsx`, Adressen in `src/kern/herausgeber.ts`). Die Verweise öffnen sich in einem eigenen Fenster; die App ruft sie nicht auf, die Content-Security-Policy bleibt unverändert.
- **Datenschutzerklärung im Repository:** [docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md), neuer Abschnitt 12 nach Art. 13 DSGVO für die Verarbeitungen des Herausgebers (Aufruf über GitHub Pages, Speichern auf dem Gerät, Issues, Sicherheitsmeldungen, E-Mail), mit Verweis auf das Impressum für Verantwortlichen und Kontakt. Die Website des Herausgebers bleibt unverändert. Fuß und „Über KI-LEAD“ verweisen darauf.
- **Impressum und Datenschutz im Fuß** jeder Ansicht. Impressum nach § 18 Abs. 1 MStV auf der Website des Herausgebers; § 5 DDG greift für das unentgeltliche Vorhaben voraussichtlich nicht ([Spezifikation](docs/SPEZIFIKATION.md), offener Punkt 13).
- **Lizenztexte in der App:** Der Build schreibt `lizenzen.md` mit Name, Version, Lizenz und Lizenztext aller gebündelten Pakete (`build.license` von Vite, ohne neue Abhängigkeit); `public/lizenzen-ergaenzend.md` ergänzt die nativen Bibliotheken mit Apache-Lizenz und NOTICE von Cordova sowie die Pakete in den Bundles von JSZip und html2canvas. Beide liegen im Ordner der App (GitHub Pages) und gehen mit den nativen Apps aus. Bisher enthielt der minifizierte Build kaum Lizenzvermerke.
- **[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md):** alle Laufzeitkomponenten nach `package-lock.json` mit Version, Lizenz, gewählter Lizenz bei Wahllizenzen (JSZip MIT, DOMPurify Apache-2.0, rgbcolor MIT), Urheber und Einbindung; Schrift Atkinson Hyperlegible (OFL-1.1); native Komponenten; Entwicklungsabhängigkeiten getrennt; Verträglichkeit mit EUPL-1.2 und CC BY 4.0: kein Konflikt.
- **SBOM:** Die CI erzeugt bei jedem Lauf eine Stückliste im Format CycloneDX (`npm sbom`, ohne Entwicklungsabhängigkeiten) als Artefakt `ki-lead-sbom`; der neue Workflow „Release-Anhänge“ hängt sie an jeden veröffentlichten Release.
- **[docs/ERPROBUNG.md](docs/ERPROBUNG.md):** Erprobung im Testkreis (M6): Rahmen, Fragestellungen F1–F6, Teilnahmehinweise, Nutzungsbedingungen und Haftung, Rückmeldeweg, Umgang mit Laufprotokollen, Übergang in die Pflege nach Teil A, Auswertung als Abnahmekriterium. Issue-Vorlagen „Fehler“ und „Fachrückmeldung“; Verweis in `config.yml`.

### Geändert

- **Fuß der App:** Version aus `APP_KENNUNG` statt fest eingetragen (zeigte noch 0.5.2).
- Vorlage „Barrierefreiheit“: Fundort der Version „Einstellungen → Über KI-LEAD“.
- Abnahme M6: Erprobung auf einem Release-Kandidaten ohne DOI, Release mit DOI nach der Auswertung ([Spezifikation](docs/SPEZIFIKATION.md), Abschnitt 9).
- Dokumente: README (Abgrenzung mit Impressum, Dokumentation, Mitwirken, Lizenz, Fahrplan), Spezifikation 0.5.5 (Abschnitte 1, 5.4, 7–10), [DATENSCHUTZ.md](docs/DATENSCHUTZ.md) 1.2 (Abschnitte 2, 11 und 12), [SICHERHEIT.md](docs/SICHERHEIT.md) 1.1 (Abschnitt 3.7), [NATIV.md](docs/NATIV.md) (Lizenzhinweise, Abnahmepunkt), [TESTS.md](docs/TESTS.md), [evaluation/README.md](evaluation/README.md).

### Tests

- `tests/lizenzen/lizenzen.test.ts` (neu, 27): Prüfregel für Lizenzangaben (einfach, Wahl, Und-Verbindung, Copyleft, Verweis auf eigene Datei); jede Laufzeitkomponente mit Lizenz aus der Positivliste und vollständig in THIRD-PARTY-NOTICES.md; Entwicklungsabhängigkeiten; native Versionen gegen `android/variables.gradle` und `package.json`; NOTICE von Cordova; Lizenzdatei im Build; SBOM in CI und Release.
- `tests/ui/ueber.test.ts` (neu, 8): Version und Abgrenzung, Verweise mit Adresse, `target` und `rel`, Fuß mit Version und Links, keine feste Version im Fuß, Abschnitt in den Einstellungen, `APP_KENNUNG` und CITATION.cff gleich `package.json`, `connect-src` nur zu den KI-Anbietern.

## [0.5.4] – 24.10.2026

Grundlage: Befund zu den Grundlagendokumenten vom 24.10.2026 (K1: maschinenlesbare KI-Kennzeichnung nach Art. 50 Abs. 2 KI-Verordnung; Lagenradar nach [docs/BARRIEREFREIHEIT.md](docs/BARRIEREFREIHEIT.md)). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, KI-Pipeline oder gespeicherten Daten.

### Hinzugefügt

- **KI-Kennzeichnung im PDF:** Meldung und Lagebild tragen XMP-Metadaten mit der Herkunft aus `_entstehung.verfahren` (`ki`, `manuell`, `unbekannt`), bei einem KI-Entwurf mit IPTC Digital Source Type `compositeWithTrainedAlgorithmicMedia` und Modell; dazu Dokumenteigenschaften (Titel, Ersteller „KI-LEAD 0.5.4“, Schlüsselwörter „KI-generiert“ bzw. „manuell“), Dokumentsprache `de-DE` und in der Fußzeile „KI-generiert“. Ein Lagebild gilt als KI-generiert, sobald eine enthaltene Meldung ein KI-Entwurf ist. Die App erfindet keine Herkunft; ohne Angabe steht „unbekannt“ (`src/dokumente/kennzeichnung.ts`).
- **Kennzeichnung der Management Summary:** Die TXT-Datei beginnt mit „[KI-generiert mit KI-LEAD 0.5.4, Modell …; vor Verwendung fachlich prüfen]“. Der Text zum Kopieren bleibt unverändert.
- **Hinweis bei der Profilprüfung** (`KI_KENNZEICHNUNG_OHNE_ENTSTEHUNGSFELD`), wenn ein Profil kein Entstehungsfeld hat, dessen `verfahren` „KI-Entwurf“ zulässt. Das Profil bleibt ladbar.

### Geändert

- **Lagenradar als Radiogruppe:** Die Stufen einer Achse sind Optionen mit Rolle `radio` und `aria-checked` (vorher Schaltflächen mit `aria-pressed` in einer `radiogroup`), mit Namen wie „Stufe 2: regional“. Je Achse ein Tabstopp (vorher jede Stufe, bei acht Achsen rund 60); Pfeiltasten wählen um und nehmen den Fokus mit, Pos1 und Ende springen an Anfang und Ende. Liegt ein gespeicherter Wert außerhalb der Stufen, bleibt die Achse über „offen“ erreichbar. Darstellung unverändert.

### Tests

- `tests/dokumente/kennzeichnung.test.ts` (neu, 10): Herkunft aus dem Entstehungsfeld, Zusammenfassung mehrerer Meldungen, XMP mit Maskierung, PDF von KI-Entwurf und manueller Meldung, Lagebild gemischt und manuell, Kopfzeile der Management Summary.
- `tests/profil/ki-kennzeichnung.test.ts` (neu, 4): kein Hinweis für Beispiel- und Musterprofil; Hinweis ohne Rolle `entstehung_feld` und ohne „KI-Entwurf“ im Schema.
- `tests/ui/radar-tastatur.test.ts` (neu, 14): Rollen und Namen, ein Tabstopp je Achse, Wert außerhalb der Stufen, Pfeiltasten mit Fokus, Pos1/Ende, Klick.

### Nachtrag vom 24.10.2026 (ohne neue Versionsnummer)

Grundlage: Vorschläge zur Konsolidierung und Beschleunigung der Tests vom 24.10.2026. Gemessen vorher (2 Kerne): Vitest rund 42 s, davon `tests/ui/eingabehilfen.test.ts` 10,4 s; dieselbe Suite in zufälliger Reihenfolge noch einmal rund 42 s; Browsertests 82 s mit einem Worker, davon `pwa-update.spec.ts` rund 52 s. Keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen, KI-Pipeline oder gespeicherten Daten; kein Test entfernt, keine Prüfung abgeschwächt.

#### Geändert

- **Gestaffelte Prüfung in GitHub Actions:** Auf `main`, im neuen wöchentlichen Volllauf und bei manuellem Start läuft weiterhin alles. Auf Pull Requests entscheidet `scripts/pruefumfang.mjs` anhand der geänderten Dateien: Die Kern-Browsertests entfallen nur, wenn ausschließlich reine Inhalte geändert sind (Dokumentation, Bewertungsfälle, SOP und Markdown-Texte der Profile); die PWA-Browsertests laufen, wenn PWA-Mechanismus oder Testumgebung betroffen sind. Im Zweifel und bei nicht ermittelbarer Dateiliste läuft alles. Der Wochenlauf veröffentlicht nichts.
- **Vitest auf Pull Requests einmal** in zufälliger, fester Reihenfolge; auf `main` und im Wochenlauf weiterhin zusätzlich in der gewöhnlichen Reihenfolge.
- **Browsertests in zwei Projekten** `kern` und `pwa` (beide Chromium), in der CI mit zwei Workern (gemessen 82 s → 52 s), gegen den eben erzeugten Build statt eines zweiten (`KI_LEAD_BUILD_VORHANDEN=1`), Chromium aus dem Cache der Actions.
- **Autospeichern ohne echte Wartezeit:** `takt()` in `tests/support/dom.ts` stellt unter `vi.useFakeTimers()` die gefälschte Uhr vor; `tests/ui/eingabehilfen.test.ts` nutzt das (10,4 s → rund 2,7 s). Geprüft wird weiterhin der tatsächlich gespeicherte Zwischenstand.
- Neue Befehle `npm run test:browser:kern`, `npm run test:browser:pwa` und `npm run test:inhalt`; [docs/TESTS.md](docs/TESTS.md) mit Abschnitt „Gestaffelte Prüfung“.

#### Tests

- `tests/ci/pruefumfang.test.ts` (neu, 31): Tabellenfälle für SOP, Arbeitsanweisungen, Dokumentation, Profiloberfläche, Code, PWA, Workflow und leere Liste; Aufruf als Skript; Wächter: genannte PWA-Dateien existieren, jede Quelldatei mit Service-Worker-Bezug löst die PWA-Browsertests aus, Zuordnung jeder `*.spec.ts`, keine Datei unter `src/`, `public/` oder `tests/` gilt als reiner Inhalt.

## [0.5.3] – 23.10.2026

Grundlage: Rückmeldung zum Schema „Thüringen“: Über dem Identitätsband stand der Kopf weiß, darunter die Arbeitsfläche im Farbton des Schemas. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, KI-Pipeline oder gespeicherten Daten.

### Geändert

- **Gleiche Hintergrundfarbe ober- und unterhalb des Identitätsbands:** In den Schemata „Bund“, „Bevölkerungsschutz“ und allen 16 Länderschemata übernimmt der Kopf (`header-hintergrund`) die Farbe der Arbeitsfläche (`papier`). Das Band steht damit auf einer durchgehenden Fläche; helle Bandstreifen (etwa Weiß im Thüringen-Band) bleiben sichtbar. Unverändert: „Neutral · Hell“, „Neutral · Night Mode“, „Kontrast · Hell“, „Kontrast · Dunkel“. Profilfarben können `header-hintergrund` weiterhin eigens setzen.

### Tests

- `tests/darstellung/farbschemas.test.ts` (+2): In allen Bund- und Länderschemata ist `header-hintergrund` gleich `papier`; Profilfarben können `header-hintergrund` weiterhin abweichend setzen.

### Nachtrag vom 24.10.2026 (ohne neue Versionsnummer)

Grundlage: Grundlagendokumente der Priorität 1 für den Testkreis (M6). Rechtsstand und Bedingungen der Anbieter am 24.10.2026 recherchiert, mit Quellen; keine Rechtsberatung. Keine Änderung an App, Profilen, SOPs, Arbeitsanweisungen, KI-Pipeline oder gespeicherten Daten.

- **[docs/DATENSCHUTZ.md](docs/DATENSCHUTZ.md):** Verantwortlichkeit (Herausgeber der Software; verantwortlich für die Verarbeitung in der App ist die nutzende Person oder Stelle), Speicherorte nach dem Code, Datenflüsse, Bedingungen von Anthropic und OpenAI (Aufbewahrung, kein Training, `store: false`), Übermittlung in die USA, Protokolle von GitHub Pages, Laufprotokolle, Schlüsselablage, Löschen; Anhänge mit Antworten für App Store und Google Play und einer Vorlage zur Schwellwertanalyse für testende Stellen.
- **[docs/KI-VERORDNUNG.md](docs/KI-VERORDNUNG.md):** Zweckbestimmung und Verwendungsgrenzen, Rollen, Ausnahmen nach Art. 2 Abs. 6, 8 und 12, Abgrenzung zu Anhang III Nr. 2 und Nr. 5 Buchst. d, Art. 50 mit Stand der Kennzeichnung, Art. 4, Fristen nach der Verordnung (EU) 2026/1744; Systemkarte mit Modellen je Stufe, menschlicher Aufsicht, Fehlerbildern aus der Abnahme M4 und Grenzen der Prüfungen.
- **[SECURITY.md](SECURITY.md) und [docs/SICHERHEIT.md](docs/SICHERHEIT.md):** vertraulicher Meldeweg über GitHub, unterstützte Versionen; schlankes Bedrohungsmodell mit vorhandenen und offenen Maßnahmen (Prompt-Injection, Schlüsselablage, Direktzugriff aus dem Browser, Content-Security-Policy, Profilintegrität, Service Worker, Lieferkette).
- **[docs/BARRIEREFREIHEIT.md](docs/BARRIEREFREIHEIT.md):** nach Art einer Erklärung zur Barrierefreiheit, ohne Konformität zu beanspruchen; geprüfter Stand, im Code geprüfte Lücken (Lagenradar, Screenreader, PDF), Rückmeldeweg, Einordnung nach BFSG und BITV 2.0.
- **Issue-Vorlagen** „Barrierefreiheit“ und „Datenschutz“ sowie Verweis auf den vertraulichen Meldeweg (`.github/ISSUE_TEMPLATE/`).
- **README:** Tabelle „Dokumentation“ und Abschnitt „Datenverarbeitung und Voraussetzungen“ verweisen auf die neuen Dokumente. **Spezifikation:** Nachtrag zu 0.5.3 (Abschnitte 1, 7, 8 und offene Punkte 7–13).

### Nachtrag vom 23.10.2026 (ohne neue Versionsnummer)

Grundlage: Prüfung der im Repository eingesetzten Programmiersprachen. Die Kodierung des Lagenradars nach Tief „Bernd“ für das App-Symbol ist abgeschlossen und muss nicht erneut berechnet werden. An der App ändert sich nur das Favicon im Browser; keine Änderung an Profilen, SOPs, Arbeitsanweisungen, KI-Pipeline oder gespeicherten Daten.

- **App-Symbole festgeschrieben:** `scripts/app-symbol.py` entfällt; das Repository enthält damit kein Python mehr und braucht kein Pillow. Die erzeugten Symbole und Startbildschirme für Web, iOS und Android bleiben unverändert als feste Dateien erhalten, Vorlage ist `public/icons/icon.svg`. Kodierung und Begründung stehen weiter in [docs/app-symbol.md](docs/app-symbol.md); Verweise in [docs/NATIV.md](docs/NATIV.md) und [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md) angepasst.
- **Android-Vorlagentests entfernt:** `ExampleUnitTest.java` und `ExampleInstrumentedTest.java` aus der Capacitor-Vorlage (Paket `com.getcapacitor.myapp`) prüften nichts Eigenes; der Instrumented-Test erwartete die Kennung `com.getcapacitor.app` und wäre gegen `de.pereirawolf.kilead` gescheitert. Eigener Java- und Swift-Code beschränkt sich damit auf die Capacitor-Hülle.
- **Favicon im Browser:** `public/favicon.ico` (16, 32 und 48 Pixel, aus dem festgeschriebenen Symbol abgeleitet) ergänzt und in `index.html` und `reparatur.html` eingebunden. Damit zeigen auch Browser ohne SVG-Favicons (etwa Safari) und Lesezeichen- oder Verlaufsansichten, die nach `favicon.ico` fragen, das Lagenradar. Die Reparaturseite bindet jetzt wie die App zusätzlich das PNG-Favicon ein (bisher nur SVG). Die PWA hält die neue Datei vor; installierte Fassungen bieten deshalb einmal „Neu laden“ an.
- `tests/pwa/pwa.test.ts` (+1): Favicon-Verweise (ICO, SVG, PNG) auf App- und Reparaturseite, ICO-Datei mit drei Größen.
- `tests/nativ/projekt.test.ts`: Der Symboltest prüft jetzt, dass alle festgeschriebenen Symbol- und Startbilddateien für Web, iOS und Android vorhanden sind (bisher je eine Datei für iOS und Android).

## [0.5.2] – 23.10.2026

Grundlage: Meldung, dass https://pereirawolf.github.io/ki-lead/ seit 0.5.1 in Safari auf einem iPad leer bleibt (im privaten Fenster und in einem frischen Chrome lief die App). In Chromium nachgestellt mit einem Server wie GitHub Pages; Hintergrund und Schritte für Betroffene in [docs/STARTPROBLEME.md](docs/STARTPROBLEME.md). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, KI-Pipeline oder gespeicherten Daten.

### Behoben

- **Leere Seite nach einem Update der PWA:** Der Service Worker lud bei der Installation einer neuen Fassung seine Dateien über den HTTP-Cache. War dort noch die ältere `index.html` (GitHub Pages: zehn Minuten), geriet sie neben die neuen Programmdateien. Nach Ablauf des HTTP-Caches fehlte ihre Startdatei, und die App startete nicht mehr, auch nach Neustart. Jetzt lädt der Service Worker am HTTP-Cache vorbei und installiert nur eine stimmige Fassung; sonst bleibt die bisherige.
- **Gescheiterte Installation ohne Reste:** Bricht die Installation ab (etwa durch einen Netzfehler), entfernt sie ihren Cache wieder.
- **Keine ungefragte Übernahme:** Der Service Worker übernimmt nie von sich aus und lädt keine Fenster neu. Eine neue Fassung wird aktiv mit „Neu laden“ (nur dieses Fenster lädt neu; vorher reagierten alle Fenster auf den Wechsel) oder wenn alle Fenster geschlossen sind. Betroffene des Fehlers rufen die App nach der Veröffentlichung einmal auf, schließen alle KI-LEAD-Fenster und öffnen sie neu.

### Hinzugefügt

- **Reparaturseite** `reparatur.html` (eigenständig, ohne App-Bundle): entfernt nach Betätigung nur die Service-Worker-Registrierung von KI-LEAD und deren Caches (Präfix `ki-lead-`); IndexedDB, localStorage, fremde Registrierungen und Caches bleiben. Der Service Worker ersetzt sie nie durch `index.html`. Unter dem Service Worker von 0.5.0/0.5.1 ist sie nicht erreichbar; dort führt das Schließen aller Fenster nach der Veröffentlichung von 0.5.2 zur neuen Fassung.
- **Startprüfung** `start-pruefung.js` (klassisches Skript vor dem Hauptprogramm, ohne Inline-Code): Hinweis mit Weg zur Reparaturseite bei einem Ladefehler oder nach 20 Sekunden ohne Start; „Erneut laden“ übernimmt eine wartende Fassung, nur auf Klick; kein automatisches Neuladen.
- **Fehlergrenze an der Wurzel** (`src/ui/StartFehlergrenze.tsx`): Fehler beim ersten Zeichnen erscheinen als Hinweis statt als leere Seite.
- Der Build bricht ab, wenn `index.html` auf eine nicht vorgehaltene Datei verweist; `sw.js` wird ohne HTTP-Cache auf Aktualisierungen geprüft (`updateViaCache: "none"`).

### Tests

- `tests/browser/pwa-update.spec.ts` (10, neu): Fehler mit dem Service Worker von 0.5.1, Korrektur bei Update mit gültigem HTTP-Cache (danach Start nach Cache-Ablauf, erneut und offline), Installationsschutz bei fremder `index.html`, Wiederherstellung aus dem defekten Zustand mit erhaltenen IndexedDB-Daten und fremdem Cache, kein Neuladen eines noch laufenden Fensters mit ungespeicherten Eingaben, keine Übernahme durch Reste einer gescheiterten Installation, „Neu laden“ nur im anfordernden Fenster, Übernahme per Startprüfung nur auf Klick, Reparaturseite, Startprüfung ohne Neuladen. Gegenproben: Ohne `cache: "reload"` scheitert der Test zur Korrektur; mit dem Service Worker aus `3dd6df1` (automatische Übernahme) scheitern beide Regressionstests.
- `tests/pwa/pwa.test.ts` (+10): Verweise der `index.html`, unstimmige oder abgebrochene Installation samt Cache verworfen, keine Übernahme von sich aus, Neuladen nur im anfordernden Fenster, nur eigene Caches, Reparaturseite und Startprüfung ohne Datenzugriff und ohne automatisches Neuladen.
- `tests/ui/startfehler.test.ts` (2, neu): Fehlergrenze an der Wurzel.
- Nicht ausgeführt: WebKit/Safari (in der Entwicklungsumgebung nicht verfügbar).

## [0.5.1] – 23.10.2026

Fortsetzung von Meilenstein 5: native Projekte für iOS und Android und eine wählbare Ablage der API-Schlüssel. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata oder KI-Pipeline; bereits gespeicherte Schlüssel bleiben ohne Zutun gültig.

### Hinzugefügt

- **Ablage der API-Schlüssel wählbar** (Einstellungen): Gerätespeicher der App (Vorgabe, wie bisher), nur für diese Sitzung (nichts wird gespeichert) oder in der nativen App der Schlüsselbund des Systems (iOS-Keychain, Android-Keystore). Ein Wechsel zieht vorhandene Schlüssel mit um und entfernt sie aus der bisherigen Ablage; bei einem Fehler bleibt alles unverändert. Mehrere gleichwertige Wege statt einer festen Lösung, damit die App ohne einzelne Abhängigkeit nutzbar bleibt (`src/schluessel/ablage.ts`).
- **Native Projekte mit Capacitor 8.5** (MIT): `capacitor.config.json`, `ios/` (Swift Package Manager) und `android/` mit App-Kennung `de.pereirawolf.kilead`; Skripte `app:sync`, `app:ios`, `app:android`; Anleitung und Abnahmepunkte in [docs/NATIV.md](docs/NATIV.md).
- Schlüsselbund über `@aparajita/capacitor-secure-storage` 8.0.1 (MIT, Version fest), nur in der nativen App und erst bei Bedarf geladen: Präfix `ki-lead.`, ohne iCloud-Synchronisierung, unter iOS nur dieses Gerät und nur entsperrt.
- Native Symbole und Startbildschirme aus `scripts/app-symbol.py`; Android ohne Cloud-Sicherung der App-Daten, iOS mit Exportangabe zur Verschlüsselung.
- **Standard-Profil je Anbieter** (Einstellungen): In den Abschnitten „API-Schlüssel (Anthropic)“ und „API-Schlüssel (OpenAI)“ setzt „Standard-Profil wählen“ unter „Modelle und Aufwand“ Modell und Aufwand aller Aufgaben auf das Profil des Anbieters. Anthropic: S1 claude-haiku-5-5 (hoch), S2 Erfassung und Verdichtung claude-opus-5-5 (mittel), Reparatur und Management Summary claude-sonnet-5-5 (niedrig bzw. mittel). OpenAI: gpt-6-luna (hoch), gpt-6-astra (mittel), gpt-6.1-sol (niedrig bzw. mittel), wie in der Abnahme M4 erprobt. Die Schaltfläche nennt die Belegung und zeigt, welches Profil aktiv ist; übrige Einstellungen bleiben (`STANDARD_PROFILE`, `standardProfilAnwenden` in `src/pipeline/einstellungen.ts`).

### Tests

- `tests/schluessel/ablage.test.ts` (8, neu): bisherige Schlüssel gelten weiter, Verfügbarkeit je Umgebung, Umzug in die Sitzung und in den Schlüsselbund (Attrappe), Verweigerung außerhalb der nativen App, Fehler im Schlüsselbund, Rückfall bei nicht verfügbarer Wahl, Auswahl in den Einstellungen.
- `tests/pipeline/einstellungen.test.ts` (+3) und `tests/ui/einstellungen.test.ts` (+1): Standard-Profile nur mit Modellen des Anbieters und Preisangabe, Anthropic gleich den Vorgaben von App und Beispielprofil, nur Modell und Aufwand werden gesetzt, Anzeige des aktiven Profils, Wirkung in den Auswahlfeldern.
- `tests/nativ/projekt.test.ts` (5, neu): App-Kennung und Versionen in allen Projektdateien, Plugin auf beiden Plattformen eingebunden, Sicherung und Exportangabe, Symbole.

## [0.5.0] – 23.10.2026

Beginn von Meilenstein 5 (Spezifikation Abschnitt 9): KI-LEAD lässt sich als App installieren und startet nach dem ersten Aufruf ohne Netz. Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata, KI-Pipeline oder gespeicherten Daten.

### Hinzugefügt

- **Installierbare PWA:** Web-App-Manifest (`public/manifest.webmanifest`) mit relativem Start und Bereich, damit dieselbe Fassung unter GitHub Pages, pereirawolf.de und lokal läuft; App-Symbole (192, 512, maskierbar, SVG, Apple Touch): Lagenradar in den Farben des BBK-Farbschemas (Orange, Gerüst weiß, Innenfläche blau), ausgeprägt nach einer Kodierung der Lage bei Tief „Bernd“ 2021 ([docs/app-symbol.md](docs/app-symbol.md), Skript `scripts/app-symbol.py`).
- **Service Worker für den Offline-Start:** Der Build erzeugt `sw.js` mit der Liste aller ausgelieferten Dateien und einer Version aus App-Version und Prüfsumme (`src/pwa/precache.ts`, Vorlage `src/pwa/sw-vorlage.js`, Plugin in `vite.config.ts`, keine neue Abhängigkeit). Eigene Dateien kommen aus dem Cache; Anfragen an die KI-Anbieter fängt er nicht ab und speichert sie nie.
- **Hinweise:** Ohne Netz nennt ein Band, was weiter funktioniert und was eine Verbindung braucht. Eine neue Fassung wartet auf „Neu laden“, damit Seite und nachgeladene Dateien zusammenpassen.
- Anmeldung des Service Workers nur im Produktionsbuild, im sicheren Kontext und nicht in der nativen App (`src/pwa/registrieren.ts`).
- Spezifikation 0.5.0 (Umsetzung M5, Abschnitt 9), README (Installation als App).

### Tests

- `tests/pwa/pwa.test.ts` (8, neu): Dateiliste ohne Quellkarten und ohne sich selbst, Version, gültiges JavaScript nach dem Einsetzen, nur eigene GET-Anfragen, kein automatischer Fassungswechsel, Bedingungen der Anmeldung, Hinweise, Manifest und Symbole.
- `tests/browser/pwa.spec.ts` (2, neu): Offline-Start nach dem ersten Besuch mit Lagebild-Beispiel und PDF ohne Netz; Manifest, Symbole und `sw.js` werden ausgeliefert.

## [0.4.31] – 23.10.2026

Grundlage: technische Abnahme M4 vom 23.10.2026 (je drei Verdichtungen „Ilka“ mit Anthropic und OpenAI, [Ergebnis](evaluation/abnahmen/2026-10-23-m4-ergebnis.md)). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen, Schemata oder Modellvorgaben.

### Geändert

- **Schätzung von Dauer und Kosten:** Messwerte für OpenAI statt Hochrechnung über den Listenpreis: S1 `gpt-6-luna` „high“ bis 2 Minuten, bis 0,02 USD (gemessen 52–65 s, höchstens 0,008 USD); Verdichtung `gpt-6-astra` „medium“ 1–4 Minuten, 1,00–1,50 USD (gemessen 114–152 s, 1,18–1,23 USD). Verdichtung `claude-opus-5-5` „medium“ jetzt 1,20–2,20 USD statt 1,20–2,00 USD, weil die Abnahme bis 1,91 USD erreichte; Dauer und S1 Haiku „high“ unverändert (gemessen 428–459 s bzw. 101–136 s, 0,023–0,028 USD).
- Spezifikation 0.4.31 (Abschnitt 5.1, offener Punkt 6).

### Behoben

- **Rundung der Kostenangabe:** `kostenText` rundete Grenzen wegen Gleitkommafehlern um einen Cent nach außen (2,20 USD erschien als 2,21 USD, 0,29 USD als 0,28 USD). Die Rundung arbeitet jetzt mit einer kleinen Toleranz.

### Hinzugefügt

- Abnahme M4 unter `evaluation/`: Plan, Laufskript für Anthropic und OpenAI (`evaluation/abnahmen/m4.lauf.ts`, eigene Vitest-Konfiguration, nie Teil von `npm test`) und Ergebnis.

### Tests

- `tests/pipeline/schaetzung.test.ts`: Messwerte für gpt-6-luna und gpt-6-astra, neue Obergrenze der Opus-Verdichtung, Rundung an Centgrenzen.

## [0.4.30] – 22.10.2026

Grundlage: Lauf `20261022-073727-q2ex` (App 0.4.28). Die Vormeldung trug „Land: Thüringen“, der Auftrag verlangte, bearbeitende Stelle und Bezugsraum beizubehalten; die App setzte Land und meldende Stelle dennoch aus dem Profil („Bund“). Außerdem scheiterten zwei Seitenabrufe an selbst gebildeten Adressen (`url_not_in_prior_context`). Keine Änderung an Profilen, SOPs, Arbeitsanweisungen oder Schemata.

### Geändert

- **Absender aus der eigenen Vormeldung:** Liegt eine eigene Vormeldung bei, übernimmt die App deren Land und meldende Stelle in die neue Meldung, auch wenn der Entwurf die Profilangaben nennt. „Eigen“ heißt: Die meldende Stelle der Vormeldung ist die Stelle des Profils oder ein hinterlegter Zweitname (`eigene_stellen`). Bei mehreren eigenen Vormeldungen gilt die jüngste; abweichende Absender nennt ein Hinweis (`VORMELDUNG_ABSENDER_ABWEICHEND`). Eine als Vormeldung gewählte Meldung einer anderen Stelle ändert den Absender nicht; das Ergebnis warnt (`VORMELDUNG_FREMDE_STELLE`). Ohne Vormeldung gilt wie bisher das Profil.
- **Steuerungsblock:** nennt den Absender und seine Herkunft (gilt anstelle der Profilangaben in der Arbeitsanweisung) und bei erlaubtem Seitenabruf, dass nur Adressen aus Auftrag oder Material, aus Suchergebnissen und von bereits abgerufenen Seiten abrufbar sind. Andere Seiten soll die KI zuerst über die Websuche finden statt Adressen selbst zu bilden. Die Beschränkung selbst ist eine Vorgabe des Anbieters (Schutz vor Datenabfluss) und lässt sich in der App nicht aufheben.
- **Oberfläche:** Der Bestätigungsschritt zeigt „Absender: Land · Stelle (aus der eigenen Vormeldung | aus dem Profil)“.
- Spezifikation 0.4.30 (Abschnitt 5.1).

### Tests

- `tests/pipeline/fortschreibung.test.ts`: Absender aus der Vormeldung (Land Thüringen bei Bundesprofil), Zweitname der eigenen Stelle, fremde Meldung als Vormeldung, mehrere eigene Vormeldungen, Hinweis zum Seitenabruf.
- `tests/ui/fortschreibung.test.ts`: Absenderzeile im Bestätigungsschritt.

## [0.4.29] – 22.10.2026

Grundlage: PDF der Meldung aus Lauf `20261022-073727-q2ex` (App 0.4.28). Im Text „Bewertung & Tendenz“ war der Kennsatz „Änderung zur Vormeldung:“ mitten im Satz in zwei Absätze geteilt, und „→“ erschien als „!’“. Keine Änderung an Profilen, SOPs, Prompts, Schemata oder gespeicherten Meldungen.

### Behoben

- **Kennsatzzeilen bleiben ungeteilt:** Die Gliederung für PDF und Kopiervorlage setzte auch innerhalb einer Kennsatzzeile Absätze vor Signal-Satzanfängen, etwa vor „Beurteilung „erheblich“ → …“ im Kennsatz „Änderung zur Vormeldung:“. Ein Kennsatz reicht jetzt bis zum Zeilenende; ein Kennsatz mitten in einer Zeile beginnt weiterhin eine eigene Zeile, und außerhalb der Kennsätze gliedert die Ausgabe wie bisher.
- **Sonderzeichen im PDF:** Die Standardschrift des PDF (Helvetica, Windows-1252) kennt Zeichen wie „→“, „≥“ oder „⟦ ⟧“ nicht; jsPDF gab sie als Zeichensalat aus. Die App ersetzt sie jetzt in allen Tabellenzellen und Kopfzeilen lesbar („->“, „>=“, „[[ ]]“, schmale Leerzeichen als Leerzeichen); Buchstaben mit diakritischen Zeichen außerhalb des Zeichensatzes werden auf die Grundform zurückgeführt, übrige Zeichen durch „?“ ersetzt.
- Spezifikation 0.4.29 (Abschnitt 5.1, Export).

### Tests

- `tests/dokumente/pdf.test.ts`: Kennsatzzeile mit Signal-Satzanfängen bleibt eine Zeile, Ersatz der Sonderzeichen, Pfeil im erzeugten PDF als „->“.

## [0.4.28] – 22.10.2026

Grundlage: Lauf `20261022-060622-f7hb` (App 0.4.27, Profil 1.20.0), in dem eine eigene Meldung vom Vortag (t0 21.10.2026 19:40) auf den 22.10.2026 fortgeschrieben werden sollte, mit erlaubter Websuche. Befund: (1) S2 erhielt t0 als „Aktueller Zeitpunkt“ (21.10. 19:45 statt der tatsächlichen 22.10. 06:07) und hielt den Stichtag für Zukunft; (2) S1 schlug t0 kurz nach der Vormeldung vor, die App prüfte t0 nur bei Verdichtungen; (3) der Satz „nicht eine neue Recherche“ aus dem S1-Gegenstand blieb die einzige Aussage zum Arbeitsmodus, S2 suchte trotz angebotener Werkzeuge nicht (0 Websuchen, 0 Abrufe) und gab das als Vorgabe des Auftrags aus; (4) kein Befund machte das sichtbar. Profil, SOPs, Arbeitsanweisungen und Schema bleiben unverändert; die Steuerung liegt in der App. Die Originaldateien des Laufs sind nicht Teil des Repositorys; die Tests verwenden fiktives Material.

### Geändert

- **`{{jetzt}}` ist die Bearbeitungszeit:** Die Arbeitsanweisung in S2 erhält die tatsächliche Uhrzeit des Aufrufs, nicht mehr t0. t0 steht getrennt davon im Steuerungsblock.
- **Meldezeitpunkt t0 nach festen Regeln** (S1-Bereinigung): Vorgabe im Auftrag geht vor; Verdichtung wie bisher nach A.7 (mit Hinweis, wenn zugleich eine Vormeldung beiliegt und t0 vor dem heutigen Stichtag landet); Fortschreibung einer eigenen Vormeldung mit heutigem Stichtag: aktuelle Zeit, Hinweis bei mehr als 15 Minuten Abweichung vom S1-Vorschlag; sonst heutiger Vorschlag nur, wenn er nicht in der Zukunft liegt; zurückliegender Stichtag wie bisher mit Hinweis, wenn t0 nicht auf ihm liegt; Stichtag in der Zukunft wird zur Prüfung gestellt. Ein Vorschlag in der Zukunft wird durch die aktuelle Zeit ersetzt, auch bei Verdichtung, sofern der jüngste Eingang davor liegt. Maßgeblich ist der Stichtag aus dem Auftrag; schlägt S1 einen anderen vor, nennt die App das. Kalendertag und Uhrzeit werden echt geprüft (`gueltigerZeitpunkt`). Eine im Bestätigungsschritt gewählte Zeit korrigiert die App nicht mehr.
- **Steuerung durch die App (verbindlich):** neuer letzter Systemblock in S2 mit Bearbeitungszeitpunkt, t0, Stichtag, Stand einer eigenen Vormeldung und Recherchemodus aus dem Auftrag (erlaubt mit den wirksamen Höchstzahlen, nur Material, erlaubt ohne verfügbare Werkzeuge). Er geht Angaben in Gegenstand, Vormeldung und Material vor und verweist bei Fortschreibung auf A.8.1 und die Fristgrundlage in Teil A. Die bisherigen Zeilen zu t0, Vormeldung und Websuche in der Nutzeranfrage entfallen. Werkzeuge werden nur angeboten, wenn Recherche erlaubt ist und eine Höchstzahl über 0 liegt.
- **S1** erfährt den Recherchemodus im Auftrag. Die Feldbeschreibungen im S1-Schema sagen, dass t0 bei Fortschreibung auf heute die aktuelle Zeit ist und Arbeitsmodus und Zeitpunkte nicht in den Gegenstand gehören.
- **Redaktionsvermerke** erhalten S1 und S2 auch bei einer eigenen Vormeldung (Fristen, Kennsätze, Tendenzen), Überschrift „Vermerke der App aus dem Redaktionscheck des Materials“.
- **Ein ungültiges t0** sperrt im Bestätigungsschritt den Start von S2 mit sichtbarer Begründung; die Pipeline bricht zusätzlich vor dem Modellaufruf ab.
- **„Heute“ in der Zeitzone des Profils:** Die Maske belegt den Stichtag mit dem Tag in der Profilzeitzone vor (bisher Gerätezeit) und liest ihn beim Start von S1 neu, wenn er unverändert vorbelegt war (Seite über Mitternacht offen).
- **S3-Vervollständigung** erhält den Steuerungsblock nicht mehr (sie recherchiert nicht), aber t0 und Bearbeitungszeitpunkt im Zusatz.
- Der Steuerungsblock verwendet den Kennsatz „Änderung zur Vormeldung:“ aus der Darstellungsdatei des Profils.

### Hinzugefügt

- **Befunde zur Recherche** mit stabilem Feld `code`: `FORTSCHREIBUNG_OHNE_AKTUALISIERUNG` (Warnung: eigene Vormeldung, Recherche erlaubt, in S2 weder Websuche noch erfolgreicher Seitenabruf; gescheiterte Abrufe werden genannt), `FORTSCHREIBUNG_RECHERCHE_NICHT_NACHWEISBAR` (Hinweis: Nutzungszähler fehlen und keine Werkzeugblöcke dokumentiert), `RECHERCHE_NICHT_VERFUEGBAR` (Hinweis: Recherche erlaubt, beide Höchstzahlen 0). Kein automatischer Folgeaufruf, keine Zusatzkosten.
- **Oberfläche:** Vor S1 und vor S2 eine Zeile zum Recherchemodus mit Websuchen und Seitenabrufen (auch „in den Einstellungen nicht verfügbar“); am t0-Feld der Stand der Vormeldung „(Ausgangspunkt, nicht t0)“; im Ergebnis „Recherche in S2: n Websuchen, m Seitenabrufe“ bzw. „nicht nachweisbar“, mit derselben Zählung wie die Befunde.
- Spezifikation 0.4.28 (Abschnitte 4.4 und 5.1, Umsetzung M4).

### Tests

- `tests/pipeline/fortschreibung.test.ts` (neu): Fortschreibung auf heute mit getrennter Uhr für S1 und S2, Stichtag des Auftrags vor S1, Vervollständigung ohne Steuerungsblock, historisches t0 im Auftrag, manuelle Wahl, Toleranz, Vormeldung mit Eingang (A.7), Stichtag in der Zukunft, Seitenabruf als Recherche, gescheiterter Abruf, abgeschaltete Websuche, Höchstzahlen 0, fehlende Zähler, ungültiges t0 ohne Modellaufruf, Tageswechsel zwischen S1 und S2, Redaktionsvermerke für die Vormeldung.
- `tests/ui/fortschreibung.test.ts` (neu): Moduszeile und Stand der Vormeldung vor S2, Sperre bei unvollständigem t0, Recherchezeile und Warnung im Ergebnis.
- `tests/pipeline/kontext.test.ts`: Steuerungsblock in allen Modi, Feldbeschreibungen des S1-Schemas. `tests/kern/zeit.test.ts`: `gueltigerZeitpunkt`.
- `tests/pipeline/stufen.test.ts`: Der frühere Fall „t0 aus S1 bleibt unverändert“ prüft jetzt einen Vorschlag am heutigen Stichtag vor der Testuhr; neuer Fall für einen Vorschlag in der Zukunft. `tests/pipeline/verdichtung.test.ts`: Steuerungsblock und Bearbeitungszeit, t0 in der Zukunft. `tests/ui/modellwahl.test.ts`: neue Moduszeile. `tests/support/pipeline.ts`: Auftrag als `Partial<Auftrag>`, auch Stichtag und t0 überschreibbar.

## [0.4.27] – 21.10.2026

Grundlage: drei Verdichtungen „Ilka“ (sechs Eingänge, ohne Websuche) mit App 0.4.25 und der Ausgabegrenze von 128 000 Token: Läufe `20261021-163738-9s7d` und `20261021-164604-u1kb` (S1), `20261021-165220-1hmp` (S1 und S2 bis zur fertigen Meldung, schemakonform, ohne Reparatur). Keine Änderung am Verhalten der App außer der angezeigten Schätzung. Dazu das Beispielprofil 1.12.0 (SOP-Änderungen nach einer Cyber-Vorsorgelage vom 21.10.2026).

### Geändert

- **Schätzung vor dem Start, S1 mit Haiku „high“:** „bis 3 Minuten, bis 0,03 USD“ (Spanne 15–150 s, 0–0,03 USD) statt der vorläufigen „bis 3 Minuten, bis 0,05 USD“ aus 0.4.25. Gemessen: 88–95 s, 0,019–0,020 USD und 20 821–22 134 Ausgabetoken je Verdichtung, alle drei Läufe mit `end_turn` und vollständiger Zuordnung aller sechs Eingänge; Erfassungen bisher 18–37 s.
- **Schätzung S2 Verdichtung mit Opus „medium“:** Kosten 1,20–2,00 USD statt 1,20–1,75 USD; Dauer unverändert 5–9 Minuten. Gemessen: 408 s und 1,63 USD (50 071 Ausgabetoken, 80 118 Token neu in den Cache), bisher 298–410 s und 1,23–1,38 USD.
- Spezifikation 0.4.27 (Abschnitt 5.1, Umsetzung M2: Messgrundlage bis 21.10.2026).
- **Beispielprofil 1.12.0:** SOP-Sammelmappe 3.3.0 mit B15 2.1.0 (Vorsorgelagen und Schutzabschaltungen bei Schwachstellenwarnungen), C11 1.1.0 (öffentliche Informationsversorgung) und Teil A (A.3 „Teilzugriff“, A.4 „Fristgrundlage“). Einzelheiten im [Profilverlauf](profile/lead-beispiel/CHANGELOG.md).

### Tests

- `tests/pipeline/schaetzung.test.ts`: Spannen für S1 Haiku „high“ und Verdichtung Opus „medium“ mit festem Soll, Anzeige und Summe vor dem Start.
- `tests/pipeline/kontext.test.ts`, `tests/profil/profile.test.ts`, `tests/profil/profilansicht.test.ts`: Fassung von C11 jetzt 1.1.0.

## [0.4.26] – 21.10.2026

Grundlage: Anforderung vom 21.10.2026, die Einstellung zur Höchstzahl der Ausgabetoken für jeden KI-Aufruf zu verwenden. Keine Änderung an Profilen, SOPs, Prompts, Schemata oder Modellvorgaben.

### Geändert

- **„Einstellungen › Recherche“:** Das Feld „Höchstzahl Ausgabetoken (S2, S3)“ heißt jetzt „Höchstzahl Ausgabetoken (S1, S2, S3)“ und gilt für jeden KI-Aufruf der App: S1, S2 (Erfassung und Verdichtung), S3 (Vervollständigung und Reparatur) und die Management Summary. Vorgabe 128 000, zulässig 8 000 bis 128 000; ein leeres Feld setzt die Vorgabe (bisher 64 000). Ein Hinweis unter dem Feld erklärt Geltung und Wirkung.
- **S1** verwendet die Einstellung statt der festen Tabelle aus 0.4.25 (128 000 für Claude 5.5 und Fable 5.1, 16 000 für andere Modelle). Mit der Vorgabe ändert sich für Claude-Modelle nichts; für OpenAI-Modelle gilt in S1 jetzt wie in S2 der eingestellte Wert. Die Meldung bei Abbruch an der Grenze nennt den tatsächlich eingestellten Wert.
- **Management Summary:** bisher fest 16 000, jetzt der eingestellte Wert.
- Gespeicherte Einstellungen bleiben gültig; der interne Schlüssel `maxTokensErfassung` bleibt unverändert, eine Umstellung ist nicht nötig.
- Nicht betroffen ist die Schlüsselprüfung unter „Einstellungen“: Sie bleibt ein kleiner Testaufruf mit 64 (Anthropic) bzw. 400 (OpenAI) Ausgabetoken, damit sie nichts kostet.
- Spezifikation 0.4.26 (Abschnitt 5.1, Umsetzung M2).

### Tests

- `tests/pipeline/stufen.test.ts`: T01–T03 neu gefasst (Vorgabe 128 000, S1 folgt der Einstellung, für jedes Modell; Meldung nennt den gesetzten Wert).
- `tests/pipeline/kurzfassung.test.ts` (+1): Management Summary mit Vorgabe und mit abweichender Einstellung.
- `tests/ui/einstellungen.test.ts` (1, neu): Bezeichnung, Hinweis, Vorgabe und Grenzen der Eingabe.

## [0.4.25] – 21.10.2026

Grundlage: zwei Verdichtungen mit Haiku und Aufwand „high“ (Läufe `20261021-133605-75wi` und `20261021-133728-cvza`, sechs Ilka-Eingänge), die in S1 scheiterten, sowie der konsolidierte Vorschlag `2026-10-21_KI-LEAD_S1_Ausgabegrenze_Konsolidiert.json` aus zwei Vorschlägen gleichen Datums. Keine Änderung an Profilen, SOPs, Prompts, Schemata oder Modellvorgaben.

### Ursache

- S1 hatte eine feste Grenze von 16 000 Ausgabetoken. Bei Haiku 5.5 zählen Denk- und Antworttoken gemeinsam gegen diese Grenze. Beide Läufe endeten nach 69–72 s bei genau 16 000 Token mit `max_tokens`: einer nur mit Denkblock (Meldung „keinen JSON-Block“), einer mit 3 023 Zeichen abgebrochenem JSON („JSON unvollständig“). Die Meldungen nannten die Ursache nicht.

### Geändert

- **S1-Ausgabegrenze 128 000 Token** für `claude-haiku-5-5`, `claude-sonnet-5-5`, `claude-opus-5-5` und `claude-fable-5-1` (Höchstwert laut Herstellerdokumentation, nur genau diese Kennungen). Andere Modelle behalten 16 000. Modell und Aufwand bleiben unverändert (Vorgabe Haiku, „high“); die Grenze ist eine Obergrenze, berechnet wird nur die tatsächliche Ausgabe (Listenpreis Haiku: 128 000 Ausgabetoken kosten bei Prompts bis 100 000 Token rund 0,06 USD, darüber rund 0,32 USD). Die Grenze für S2 (`maxTokensErfassung`) wirkt nicht auf S1.
- **Ein Aufruf, keine automatische Wiederholung:** S1 startet direkt mit der vollen Grenze statt mit 32 000 und einem zweiten Versuch mit 64 000; so wird das Material nicht zweimal verarbeitet.
- **Verständlicher Abbruch an der Grenze:** Ohne vollständigen Vorschlag nennt die Meldung Grenze, Modell und Aufwand („S1 hat die Ausgabegrenze von 128.000 Token erreicht, bevor ein vollständiger Vorschlag vorlag …“); der Parserbefund steht nur ergänzend dahinter. Eine leere Antwort ohne `max_tokens` heißt „leere Antwort“, andere Abbruchgründe werden genannt. Das Laufprotokoll hält Grenze, Abbruchgrund, Nutzung, Kosten und eine Notiz fest; Auftrag und Material bleiben in der Maske.
- **Strukturprüfung vor der Bestätigung:** Nur ein JSON-Objekt mit mindestens einem Sachverhalt mit Titel geht zur Bestätigung; abgeschnittenes JSON wird nicht repariert, ein Teilvorschlag nicht übernommen. Endet ein technisch vollständiger Vorschlag an der Grenze, erscheint er mit Prüfhinweis zur Bestätigung. Nicht zugeordnete Eingänge zeigt die Bestätigung wie bisher an; die Person ordnet sie dort zu.
- **Schätzung S1 Haiku „high“:** vorläufig bis 3 Minuten und 0,05 USD statt „unter 1 Minute, bis 0,02 USD“, weil Verdichtungen schon bei 16 000 Token 69–72 s brauchten; nach der Abnahme anpassen.
- Spezifikation 0.4.25 (Abschnitt 5.1, Umsetzung M2).

### Tests

- `tests/pipeline/stufen.test.ts` (+16): Grenze je Modell und unabhängig von S2 (T01–T03), Abbruch nur mit Denkblock und mitten im JSON (T04, T05), strukturell unvollständige Vorschläge (T06), vollständiger Vorschlag an der Grenze (T07), übliche Bestätigung (T08), leere Antwort (T09), anderer Abbruchgrund, Protokoll (T14).
- `tests/anbieter/anthropic.test.ts` (+1, T13): `max_tokens` 128 000, `effort` high und Schema werden unverändert übertragen; Denken wird nicht abgeschaltet.
- `tests/ui/s1-grenze.test.ts` (1, neu): Meldung mit Grenze, Modell und Aufwand, Auftrag bleibt, genau ein Aufruf, Laufprotokoll mit Grenze und Notiz, ohne Schlüssel.
- `tests/pipeline/schaetzung.test.ts`: neue Spanne für S1 Haiku „high“.

### Offen

- Abnahme mit echten Läufen: dieselben sechs Ilka-Eingänge, Haiku „high“, drei Wiederholungen; festzuhalten sind Vollständigkeit, Zuordnung aller Eingänge, Ausgabetoken, Dauer, Kosten und Abbruchgrund. Die Offline-Tests belegen nur die Fehlerbehandlung, nicht den Erfolg mit 128 000 Token.

## [0.4.24] – 21.10.2026

Grundlage: Umsetzungsbeschreibung vom 21.10.2026 (`2026-10-21_KI-LEAD_Manuelle_LEAD-Eingabehilfen_Umsetzung_auf_main.json`), die einen Vorschlag gleichen Datums prüft und korrigiert. LEAD-Systematik, SOP-Regeln und -Inhalte, Kodierleitfaden, Arbeitsanweisungen und Meldungsschema sind unverändert.

### Hinzugefügt

- **LEAD-Eingabehilfen** unter den vier Analysefeldern und dem Text „Bewertung & Tendenz“: ein zugeklappter Bereich mit Schaltflächen, die vorhandene Satzanfänge und Kennsätze als Vorlage mit offenen Stellen ⟦…⟧ einfügen. Ohne KI, ohne API-Schlüssel, ohne Netzwerkanfrage.
  - **Nur vorhandene Satzanfänge:** Jede Vorlage beginnt mit einem Satzanfang aus den Gliederungsmustern oder den Kennsätzen des Profils; die Herkunft je Vorlage steht in der Umsetzungsbeschreibung. Kennsatzvorlagen folgen dem Fristformat aus A.4, dem Textbaustein aus A.7.2 und den Bestandteilen des Abschlusses aus A.8.2.
  - **Nur das Zielfeld ändert sich:** Beurteilung, Tendenz, Lagenradar, Quellenverzeichnis, Freigabe und andere Sachverhalte bleiben unverändert. „Beurteilung „…“:“ und „Tendenz „…“:“ übernehmen den gewählten Wert nur lesend und sind ohne gewählten Wert gesperrt (mit Grund).
  - **Einfügestellen:** Kernaussage vorn, Referenzraum und Begründungen vor dem Block der Kennsätze, sonst als neuer Absatz am Ende; Kennsätze als eigene Zeile am Textende in der Reihenfolge des Profils. Vorhandener Text wird nicht umformuliert oder umsortiert; nur die Leerzeilen um den eingefügten Absatz werden vereinheitlicht.
  - **Keine Dopplungen:** Eine vorhandene Kernaussage am Anfang und ein vorhandener Kennsatz werden angesprungen („Weitere Fristen in dieser Zeile ergänzen, die früheste zuerst.“). Steht ein Kennsatz nur im Fließtext, fügt die App nichts ein und weist darauf hin.
  - **Werte:** t0 kommt aus dem Meldezeitpunkt in der Form der Beispielmeldungen („t0: 14.10.2026, 10:15 Uhr“), der Kurzname aus dem Profil; der Referenzraum bleibt offen. Fehlt ein Wert, bleibt eine offene Stelle. Status (sieben Werte aus A.4) und Quelle (nur ein beim Einfügen noch vorhandener Marker `[Qn]`) ohne Vorauswahl.
  - **Bedienung:** Die erste offene Stelle des eingefügten Bausteins ist markiert, der Fokus liegt im Textfeld. „Einfügung rückgängig“ stellt den vorherigen Wert exakt wieder her, auch wenn ein Teil des Pfades vorher fehlte oder null war (bis 20 Einfügungen je Feld), und setzt den Fokus zurück ins Textfeld; nach einer Handeingabe ist es gesperrt und nennt den Grund. Der Verlauf gilt für die geöffnete Meldung, übersteht einen Wechsel der Ansicht und entfällt bei neuer oder geöffneter Meldung, Übernahme, Profilwechsel und geänderter Zahl der Sachverhalte. Ein Doppelklick fügt nur einmal ein.
  - **Barrierefreiheit:** Zugängliche Namen mit Feld und Sachverhalt, sichtbare und verknüpfte Hinweise, eine Live-Region je Feld (gleichlautende Meldungen werden erneut angesagt), vollständige Tastaturbedienung. Gesperrte Schaltflächen bleiben erreichbar (`aria-disabled`, sichtbar abgeschwächt wie gesperrte Schaltflächen) und sagen beim Betätigen ihren Grund an.
- **Offene Stellen ⟦…⟧:** Ausfüllhinweis je Feld in der Prüfung. Im Redaktionscheck zählt ein Kennsatz mit offener Stelle nicht als Vermerk (Abschluss, Änderung, Abweichung: „offen“; Neubewertung: fehlt), eine Frist mit offener Stelle gilt als „Angaben unvollständig“. Die Management Summary übernimmt keine offenen Stellen: Fristen erhalten „(Angaben unvollständig)“, offene Stellen in Kernaussage, Abschnitten und Kurztiteln der KI-Antwort werden entfernt und mit einem Prüfhinweis gemeldet.
- **Profilformat 1.16:** optionaler Abschnitt `feldhilfen` (`lead-feldhilfen/1`) mit Prüfung beim Laden; Fehler deaktivieren nur die Eingabehilfen. Spezifikation 0.4.24 (Abschnitt 5.1, S4).
- **Beispielprofil 1.11.0** mit 22 Vorlagen; SOP-Sammelmappe 3.2.4 (nur Gültigkeitsstand). Einzelheiten im [Profilverlauf](profile/lead-beispiel/CHANGELOG.md).

### Verworfen

- Die KI-Schreibhilfe aus dem ersten Stand dieses Pull Requests (Commit `27c8134`: Schaltfläche „KI-Unterstützung“, KI-Prüfstufen, Modellwahl für Feldhilfen) ist vollständig verworfen und nicht Teil der App. Ebenso entfallen die Satzanfänge „Erkenntnislücke:“, „Begründung der Beurteilung:“ und „Begründung der Tendenz:“ samt Gliederungsmustern, weil sie im Profil nicht belegt sind.

### Tests

- `tests/kern/feldhilfen.test.ts` (38, neu): Herkunft der Satzanfänge und Kennsätze mit festem Soll, Prüfregeln (auch Schreibweise der Werte), t0-Format, gesperrte Vorlagen, Status und Quelle, Einfügestellen, Markierung, Dopplungen, Ausfüllhinweise.
- `tests/profil/feldhilfen.test.ts` (2, neu): fehlerhafte Konfiguration deaktiviert nur die Eingabehilfen; Musterprofil ohne Eingabehilfen.
- `tests/lagebild/redaktionscheck.test.ts` (+2), `tests/pipeline/kurzfassung.test.ts` (+3): offene Stellen in Kennsätzen, Fristen und der KI-Antwort der Management Summary.
- `tests/ui/eingabehilfen.test.ts` (8, neu): zugeklappt und ohne Schlüssel bedienbar, keine KI-Schaltfläche, null Anbieteraufrufe und Abrufe, nur das Zielfeld ändert sich, Markierung, Rücknahme mit Fokus, bei fehlendem Pfad und bei null, gesperrte Vorlagen und Rücknahme mit angesagtem Grund, keine Dopplungen, Doppelklick, Verlauf beim Wechsel der Ansicht, bei neuer Meldung und bei geänderter Zahl der Sachverhalte.
- `tests/browser/eingabehilfen.spec.ts` (2, neu): Tastaturbedienung mit Fokus und Markierung, zugängliche Namen bei geöffneten Bereichen, keine Anfrage nach außen.

## [0.4.23] – 21.10.2026

Grundlage: Vorschläge einer weiteren KI zur Konsolidierung der Tests vom 21.10.2026 (`KI-LEAD_Tests_Konsolidierung_Vorschlaege_2026-10-21`, TEST-01 bis TEST-15), geprüft und übernommen wie unten beschrieben. **Keine Änderung am Verhalten der App**, an Vorgaben, Preisen, Profilen oder SOPs; nur die Versionsnummer ändert sich.

### Tests

- **Neu gegliedert nach Fachbereichen** (`tests/kern`, `profil`, `pipeline`, `anbieter`, `lagebild`, `dokumente`, `darstellung`, `ui`, `evaluation`, `browser`). Die Sammeldateien der Reviews (`korrekturen*.test.ts`), `standardwerte-testreihe`, `pipeline`, `kern`, `anbieter`, `openai`, `oberflaeche`, `erfassung-zeit-quellen` und `validierung` sind aufgeteilt. Alle 415 bisherigen Tests stehen unter unverändertem vollständigem Namen in der neuen Struktur; den Nachweis je Test enthält [docs/TESTZUORDNUNG.md](docs/TESTZUORDNUNG.md). Kennungen aus Reviews (F01–F13, RC, RV) bleiben im Namen, der Kopfkommentar jeder Datei nennt Review und Datum.
- **Gemeinsame Hilfen** unter `tests/support/`: Dateien und Profile (sortiert, Pflichtordner), Beispielmeldungen über ihr Kennzeichen statt über die Reihenfolge, skriptierter KI-Anbieter, SSE mit Teilung an Bytegrenzen, gefälschte Uhr für Wiederholungen, Speicherattrappe mit Schreibfehlern, DOM-Hilfen mit bedingtem Warten, Ajv-Referenzprüfer.
- **Schärfere Prüfungen:** Preisangaben der Schätzung werden tatsächlich geprüft; Nullable-Konvertierung für OpenAI mit festen Negativfällen statt `Math.random`; Ajv-Vergleiche mit benannten Varianten und unabhängigem Soll; SSE mit ausdrücklichem Soll.
- **Keine festen Pausen und keine echten Wartezeiten mehr:** Oberflächentests warten auf Zustände, Wiederholungen der Anbieter laufen mit gefälschter Uhr. Summe der Testzeit je Datei von rund 20 s auf rund 11 s.
- **Neue Fälle (28):** gemeinsamer Vertrag beider Anbieteradapter (Wartezeiten, Obergrenze für retry-after, kein Wiederholen bei Schlüssel oder fehlendem Guthaben, Abbruch vor dem Start, in der Wartezeit und im Strom); UTF-8 über Bytegrenzen, fehlendes Ende und Zeilenenden im Ereignisstrom; voller Gerätespeicher im Lagebild; API-Schlüssel je Anbieter getrennt; Schlüssel nie im Laufprotokoll; Zwischenstand bleibt beim Profilwechsel beim Profil; Schemata der Modellbewertung.
- **Browsertests mit Playwright** (`npm run test:browser`, nur Chromium, KI-Anbieter am Netzwerkrand simuliert, jede andere Anfrage nach außen wird abgebrochen): Meldung herunterladen und dieselbe Datei wieder öffnen, Lagebild mit Redaktionscheck und PDF, S1 bis zur Bestätigung, Abbruch, Wiederherstellung nach Neuladen, Speicherfehler, zugängliche Namen, Tastaturbedienung mit sichtbarem Fokus, erzwungene Farben. Neue Entwicklungsabhängigkeit `@playwright/test`.
- **Skripte:** `test:zufall` (zufällige, feste Reihenfolge), `test:ui`, `test:browser`; `pruefe-profile` prüft `tests/profil`. GitHub Actions führt zusätzlich `test:zufall` und die Browsertests aus.
- Beschreibung von Aufbau, Hilfen und Regeln: [docs/TESTS.md](docs/TESTS.md).

### Modellbewertung

- Neuer Ordner `evaluation/`: Vorgehen für die inhaltliche Bewertung von KI-Modellen getrennt von den Regressionstests (Plan vor dem Lauf, blinde Bewertung, Kriterien Belege, Zeit, Referenzraum, Unsicherheit, Radar, Empfehlungen, unbelegte Aussagen, Gesamturteil), Schemata für Fälle und Bewertungen, ein fiktiver Fall (Verdichtung Orkantief „Ilka“). Keine echten Läufe; keine urheberrechtlich geschützten Texte im Repository.
- Spezifikation 0.4.23 (Abschnitt 7).

## [0.4.22] – 21.10.2026

Grundlage: Anforderungen vom 21.10.2026 zur KI-Erfassung und zur Darstellung. Keine Änderung an Profilen, SOPs, Pipeline-Regeln oder Ausgaben.

### Geändert

- **„Modelle für diesen Lauf“ mit Aufwand:** Je Stufe stehen jetzt Modell und Aufwand nebeneinander („Standard: …“ an erster Stelle, dann niedrig bis maximal). Die Zusammenfassung nennt beides, z. B. „S2: claude-opus-5-5 (mittel)“. Die Wahl gilt nur für den Lauf, bleibt von S1 bis S2 erhalten und wirkt auch auf die Schätzung von Dauer und Kosten; das Laufprotokoll hält den Aufwand je Stufe fest. Gilt auch für die Management Summary.
- **Websuchen je Lauf:** Recherchiert der Lauf (Haken „Websuche und Seitenabruf erlauben“), lässt sich die Höchstzahl der Websuchen für S2 abweichend von den Einstellungen setzen (0–50, leer = Standard, 0 = keine Websuche). Die Hinweise vor S1 und vor S2 nennen den gewählten Wert.
- **Verdichtung:** Der Hinweis „Diese Funktion ist vorläufig; die vollständige Verdichtung folgt mit Meilenstein 4.“ entfällt.
- **Farbschema „Automatisch“** verwendet jetzt genau „Neutral · Hell“ oder „Neutral · Night Mode“ nach der Systemeinstellung hell oder dunkel (bei „mehr Kontrast“ wie bisher das Kontrastschema) statt der davon abweichenden Standarddarstellung. „Verwendet“ nennt das Schema, z. B. „Automatisch: Neutral · Night Mode (Systemeinstellung dunkel)“; ein Wechsel der Systemeinstellung wirkt ohne Neuladen.
- Spezifikation 0.4.22 (Abschnitte 5.1 und 5.4), `docs/farbschemas.md`.

### Tests

- `tests/modellwahl.test.ts` (+1, erweitert): Aufwand je Stufe und Websuchen je Lauf in der Oberfläche, Anfrage mit gewähltem Aufwand, Wahl bleibt bis S2, leeres Feld = Standard; `mitModellwahl` mit Aufwand und Grenzen der Websuchen.
- `tests/farbschemas.test.ts`, `tests/farbschemas-oberflaeche.test.ts`: „Automatisch“ ergibt dieselben Farben wie „Neutral · Hell“ bzw. „Neutral · Night Mode“.

## [0.4.21] – 21.10.2026

Grundlage: Testreihe der KI-Modelle vom 20.10.2026 (Auftrag „Ebola Nigeria“ als URL, drei S1- und drei S2-Varianten, 16 S1- und 13 S2-Läufe, verblindete Bewertung) mit zwei unabhängigen Prüfungen des Berichts und der Rohdaten. Konsolidierte Entscheidung: Die Umstellung der Erfassung auf Opus ist eine begründete Ermessensentscheidung, kein Ergebnis der vorab formulierten Auswahlregel (die keine Variante vollständig erfüllte). Ausschlaggebend ist die Recherche: Nur Opus mit Aufwand „medium“ rief bei gesperrter Auftrags-URL weitere Quellen erfolgreich ab (drei bis vier Seiten je Lauf, Sonnet und Opus „low“ keine) und belegte Zahlen mit Datenstand. Im ausgeglichenen 3×3-Raster: Opus „medium“ 4,67 Punkte (1,65 USD, 214 s), Opus „low“ 4,00 (0,56 USD, 76 s), Sonnet „medium“ 3,33 (0,35 USD, 69 s). Haiku „high“ bleibt in S1 vorläufig Vorgabe; einen Vorteil gegenüber „medium“ hat die Testreihe nicht gezeigt.

### Geändert

- **S2 Erfassung mit `claude-opus-5-5`** (Aufwand unverändert „medium“): Vorgabe der App (`APP_MODELLE.erfassung`), des Beispielprofils (1.10.0) und des Musterprofils (0.3.0). Eine Wahl unter „Einstellungen“ oder „Modelle für diesen Lauf“ geht weiter vor. Ein Lauf kostet damit etwa 1,40–2,30 USD und dauert 3–6 Minuten statt 0,15–0,60 USD und bis zu 3 Minuten. Verdichtung (Profil: Opus), S1 (Haiku, „high“) und S3 (Sonnet, „low“) bleiben unverändert.
- **Voraussichtliche Dauer und Kosten je Modell** statt fester Angaben („meist zwei bis sechs Minuten“, „einige Cent bis etwa einen US-Dollar“): Vor S1 nennt die App beide Stufen und die Summe, vor S2 die Stufe S2, während des Laufs die erwartete Dauer. Grundlage sind gemessene Spannen aus den Läufen vom 18. bis 20.10.2026, nach außen gerundet (`src/pipeline/schaetzung.ts`). Für nicht gemessene Modelle oder Aufwände rechnet die App nur die Kosten über den Listenpreis der ähnlichsten gemessenen Variante hoch und kennzeichnet sie als „grob, ohne Messwert“.
- **Lagenradar an der vorgesehenen Stelle:** Legt die KI das Radar eine Ebene zu hoch ab (in 4 von 13 Entwürfen der Testreihe, bisher jedes Mal ein Reparaturaufruf), setzt die App es vor der Schemaprüfung an `sofort.lagenradar` und vermerkt das im Prüfbericht. Nur bei eindeutiger Zuordnung: Das Schema kennt das Feld oben nicht, der Wert ist ein Objekt, und an der vorgesehenen Stelle steht nichts; ein vorhandener Wert wird nie überschrieben.
- **Warnung bei nicht abrufbarer Auftrags-URL:** Konnte S2 eine im Auftrag genannte Seite nicht abrufen (in der Testreihe zeit.de in allen 13 Läufen, „url_not_allowed“), nennt der Prüfbericht das als Warnung mit Grund und rät, den Inhalt als PDF oder Text beizufügen und S2 erneut zu starten.
- **Kennsätze im Fließtext:** Ein Kennsatz wie „Neubewertung bei:“, der nur mitten in einer Zeile steht, ergibt einen Ausfüllhinweis; Lagebild und Redaktionscheck erkennen Kennsätze nur am Zeilenanfang.
- **Beispielprofil 1.10.0:** Kodierleitfaden 1.2.2 mit einem Kurzbeispiel zu D8 bei Auslandslagen ohne deutsche Beobachtungsbasis (offen, nicht 0; Regel unverändert), SOP-Sammelmappe 3.2.3 (nur Gültigkeitsstand). Einzelheiten im [Profilverlauf](profile/lead-beispiel/CHANGELOG.md).
- Spezifikation 0.4.21 (Abschnitt 5.1), Profilformat-Beispiel.

### Tests

- `tests/standardwerte-testreihe.test.ts` (13, neu): Vorgaben; Radar-Umhängung (verschieben, nicht überschreiben, Nicht-Objekte, ohne Reparaturaufruf schemakonform); Zuordnung von Abruffehlern zur Auftrags-URL und Warnung; Kennsätze im Fließtext; Schätzung (Messwerte, Hochrechnung, unbekanntes Modell, Anzeige).
- `tests/erfassung-zeit-quellen.test.ts`: Versionsvergleich im Gültigkeitsstand numerisch („1.9.0“ vor „1.10.0“).

## [0.4.20] – 20.10.2026

Grundlage: Anforderung vom 20.10.2026, bei jedem Start einer KI-Stufe das Modell abweichend von der Standardeinstellung wählen und das Laufprotokoll schon nach S1 exportieren zu können. Baut auf 0.4.19 auf. Keine Änderung an Profilen, SOPs, Meldungen oder Ausgaben.

### Neu

- **Modell je Lauf wählen.** „Modelle für diesen Lauf“ (aufklappbar; die Zusammenfassung nennt die aktuelle Wahl) steht an jeder Startstelle einer KI-Stufe:
  - im Auftrag vor S1 für S1, S2 und S3 (Reparatur),
  - nach S1 beim Bestätigen noch für S2 und S3,
  - bei „S2 erneut starten“,
  - bei der Management Summary.

  Die Vorgabe steht als „Standard: …“ an erster Stelle; Modelle eines Anbieters ohne hinterlegten Schlüssel sind gekennzeichnet. Schlüsselprüfung und Datenhinweis („Die Inhalte gehen an …“) folgen der Wahl. Die Wahl gilt nur für den Lauf und wird nicht gespeichert; „Neue KI-Erfassung“ setzt sie zurück. Aufwand und übrige Einstellungen bleiben, wie unter „Einstellungen“ festgelegt. Das Laufprotokoll hält das verwendete Modell je Stufe fest.
- **Laufprotokoll schon nach S1:** „Laufprotokoll exportieren (S1)“ beim Bestätigen des Gegenstands; nach einem Abbruch oder Fehler in S1 steht der Export im Fehlerhinweis. Der Lauf erscheint nach S1 auch unter „Frühere Läufe“.

### Tests

- `tests/modellwahl.test.ts` (2, neu): Modellwahl je Lauf; S1 mit gewähltem Modell über eine Anbieter-Attrappe, Protokoll nach S1, S2-Modell vor dem Start änderbar.

### Nachtrag vom 21.10.2026 (Pull Request #18, ohne neue Versionsnummer)

- Beispielprofil 1.9.1: Ordner `sop/archiv/` entfernt (Sammelmappe 3.2.2), beide Fassungen bleiben im Git-Verlauf abrufbar. Die App ist unverändert; sie las das Archiv nie und bettet es weiterhin bei keinem Profil ein.

## [0.4.19] – 20.10.2026

Grundlage: Auswertung von sieben Laufprotokollen vom 18. bis 20.10.2026 (sechs Verdichtungen „Ilka“ mit Opus und Sonnet, eine Fortschreibung). Auffällig war nicht das Modell in S2, sondern Stufe S1: In vier von sechs Verdichtungen schlug S1 als t0 die aktuelle Uhrzeit vor, obwohl die Eingänge sechs Tage älter waren; S2 ließ daraufhin alle Radarachsen offen. In fünf von sechs Läufen trug S1 ohne Vorgabe im Auftrag eine Prüffrage ein, einmal eine Rückfrage an die Person. Ein S1-Aufruf erreichte 7 203 von 8 000 Ausgabetoken. Keine Änderung an Profil, SOPs und Schema.

### Geändert

- **S1 mit hohem Aufwand:** Die Vorgabe für die Rolle „vorverarbeitung“ ist jetzt „high“ statt „medium“ (Einstellungen, Fassung 3). Gespeicherte Einstellungen mit der alten Vorgabe „medium“ werden einmalig angehoben; eine andere bewusste Wahl bleibt stehen. Mehrkosten bei Haiku: Bruchteile eines Cents je Lauf.
- **S1 mit 16 000 Ausgabetoken** statt 8 000 (`MAX_TOKENS_S1`), damit S1 bei hohem Aufwand nicht abgeschnitten wird.
- **t0-Absicherung bei Verdichtungen:** Gibt der Auftrag keinen Meldezeitpunkt vor und liegt der Vorschlag aus S1 vor dem jüngsten Eingang oder mehr als 24 Stunden danach (`T0_SPIELRAUM_STUNDEN`), setzt die App t0 auf den jüngsten Eingang. Die Bestätigung zeigt das unter „Hinweise der App“ mit beiden Zeitpunkten; t0 bleibt dort änderbar. Erfassungen ohne Eingänge und ein im Auftrag vorgegebener t0 sind nicht betroffen.
- **Prüffrage aus S1 nur als Vorschlag:** Nennt der Auftrag keine Prüffrage, bleibt das Feld leer; eine von S1 vorgeschlagene Prüffrage erscheint darunter mit „Übernehmen“. Nennt der Auftrag eine, gilt wie bisher die von S1 geschärfte Fassung. Die Feldbeschreibung im S1-Schema sagt das jetzt ausdrücklich und verweist Rückfragen in die Hinweise.
- Laufprotokoll: Der S1-Vorschlag kann die neuen Felder `prueffrageVorschlag` und `appHinweise` tragen (optional, ältere Läufe bleiben lesbar).
- Spezifikation 0.4.19 (Abschnitt 5.1, Umsetzung M2).

### Tests

- `tests/pipeline.test.ts` (+8): S1-Aufruf mit Aufwand und Ausgabegrenze; t0-Absicherung (zu spät, zu früh, im Spielraum, Vorgabe im Auftrag, Erfassung ohne Eingänge); Prüffrage mit und ohne Vorgabe.
- `tests/einstellungen.test.ts` (5, neu): Vorgabe, Umstellung von Fassung 1 und 2, bewusste Wahl bleibt.

## [0.4.18] – 20.10.2026

Grundlage: Änderungsvorschläge „2026-10-20_KI-LEAD_Barrierefreiheit_Farbschemas_Aenderungsvorschlaege_65c278b“ (A11Y-01 bis A11Y-07), geprüft am Stand von 0.4.17 gegen die allgemeinen Anforderungen der [WCAG 2.2](https://www.w3.org/TR/WCAG22/) (Erfolgskriterien 1.4.1, 1.4.3, 1.4.6, 1.4.11). Die Farbwerte der Kontrastschemata sind eigene Festlegungen; Paletten oder Bezeichnungen von Unternehmen oder Designsystemen werden nicht übernommen. Dazu Anforderungen vom 20.10.2026 zur Erfassung: Zeitfelder mit „Jetzt“, optionaler Uhrzeit und Zurücksetzen; Baukasten für Quellenzeilen. Keine Änderung an SOP-Regeln, SOPs und Bausteinen; im Beispielprofil (1.9.0) ist das Meldungsschema abwärtskompatibel erweitert (siehe unten).

### Neu

- **Zwei Kontrastschemata** unter „Einstellungen → Darstellung“, Gruppe „Kontrast“ [A11Y-01, A11Y-02]:
  - **Kontrast · Hell** (Schwarz auf Weiß) und **Kontrast · Dunkel** (Weiß auf Schwarz), eigene Graustufen und Signaltöne. Alle Textpaare einschließlich der Signalfarben erreichen mindestens 7:1, Konturen mindestens 3:1.
  - Ohne dekoratives Band, mit kräftigeren Rahmen (Eingaben, Chips, Stufen, Reiter 2 px; Hinweisfahnen mit Rahmen; gewählte Bewertung mit Innenrahmen; Schrittzähler der Meldung auf heller bzw. dunkler Fläche) und einem Radar ohne Füllung.
  - Eigene feste Signalpaletten gleicher Bedeutung für beide Kontrastschemata. Profilfarben bleiben auf Oberflächenrollen beschränkt; mit Kontrastbasis gilt auch für sie 7:1.
  - Mit dem Bevölkerungsschutz-Schema aus 0.4.17 umfasst der Katalog jetzt 22 Schemata.
- **„Automatisch“ folgt „mehr Kontrast“** [A11Y-04]: Ist im System „mehr Kontrast“ eingestellt (`prefers-contrast: more`), verwendet „Automatisch“ das passende Kontrastschema (hell oder dunkel nach System) und nennt das unter „Verwendet“. Die App übernimmt Änderungen der Systemeinstellung ohne Neuladen. Eine ausdrücklich gewählte Darstellung bleibt unberührt; „weniger“ oder „benutzerdefiniert“ lösen nichts aus.
- **Systemfarben** (`forced-colors`, z. B. Kontrastdesign von Windows) [A11Y-04]: Das System bestimmt die Farben, die App schaltet sie nirgends global ab. Hervorgehoben werden nur ausgewählte Navigation, Reiter, Segmente, Chips und Radarstufen (Systemfarbe `Highlight`). Marken und Hinweisfahnen erhalten einen Rahmen, Balken im Lagebild die Systemtextfarbe, das Radar zeichnet Linien in Systemfarben ohne Füllung, das Band entfällt.
- **Erfassung: Zeitfelder mit Schaltflächen.**
  - Datum und Uhrzeit stehen in getrennten Feldern; das Uhrzeitfeld ist erst nach dem Tag bedienbar.
  - „Jetzt“ setzt Tag und Uhrzeit auf die aktuelle Zeit in der Profilzeitzone, bei reinen Datumsfeldern „Heute“ den Tag.
  - „Nur Tag“ entfernt die Uhrzeit wieder, „Leeren“ setzt das Feld zurück.
  - Verlangt ein Feld eine Uhrzeit (Meldezeitpunkt), weist ein Hinweis auf eine fehlende Uhrzeit hin.
  - Gilt auch für den Meldezeitpunkt (t0) im Auftrag der KI-Erfassung.
- **Neues Widget `datum_uhrzeit`** (Tag, Uhrzeit optional). Im Beispielprofil 1.9.0 verwenden es Meldezeitraum (von, bis) und Eintritt eines Sachverhalts. Das Meldungsschema `LEAD-Meldung-v1` nimmt dort jetzt auch `JJJJ-MM-TTThh:mm` an (LEAD-Meldevorlage 1.1, abwärtskompatibel, keine Migration). Der Meldezeitpunkt verlangt weiterhin Tag und Uhrzeit.
- **Quellen: Baukasten für neue Zeilen.** Unter dem Quellenfeld lassen sich Kategorie (A, B, W, M, P aus dem Profil), Art und Zusätze per Klick kombinieren; eine Vorschau zeigt die Zeile, „Zeile anfügen“ setzt sie mit der nächsten freien Nummer ein und markiert den ersten Platzhalter zum direkten Überschreiben.
  - **Arten:** Allgemein (Vorlage des Profils), Online-Quelle (URL), Pressemitteilung, Lagebild/Lagebericht, Meldung aus dem Lagebild, Datensatz/Dashboard, Beitrag in sozialen Medien, Auskunft (Telefon, E-Mail), Dokument ohne URL.
  - Arten mit naheliegender Kategorie wählen sie vor (z. B. Pressemitteilung und Lagebild A, soziale Medien P, Auskunft B, Dokument W); die Kategorie bleibt änderbar.
  - **Meldung aus dem Lagebild:** Auswahl aus den im Lagebild gespeicherten Meldungen; die Zeile übernimmt Land, Stelle, Meldezeitpunkt, Entwurfsstatus und Dateiname in der Form des Kodierleitfadens (Abschnitt 5), z. B. `[Q2] A – Hessen, Hessisches Ministerium … (14.10.2026, 10:15 Uhr): Lagemeldung (behördenintern), Datei „…“ [Zugriff: 20.10.2026]`.
  - **Zusätze:** Datenstand, Paywall, nicht ausgewertet.
- Tests [A11Y-07]:
  - `tests/barrierefreiheit.test.ts` (4): Radarbeschreibung, Auswahl ohne Farbe, Systemfarbenregeln, Konturen im Kontrastschema.
  - `tests/farbschemas.test.ts` (+5): beide Kontrastschemata mit 7:1, Auflösung mit Systemeinstellung, Profilbasis mit 7:1, Anwenden und Rücksetzen von `data-kontrast`.
  - `tests/farbschemas-oberflaeche.test.ts` (+2): Editorvorschau mit Kontrastbasis, „mehr Kontrast“ in der App einschließlich Zurückschalten.
  - `tests/erfassung-zeit-quellen.test.ts` (11): Zeitwerte und Schema des Beispielprofils, Quellenzeilen je Art und Zusatz (mit Zugriffsdatum, ohne Hinweise der Quellenprüfung), erster Platzhalter, Bedienung in der Erfassungsmaske einschließlich unfertiger Eingaben und Meldung aus dem Lagebild, Gültigkeitsstand in Teil A gegen die Köpfe der Dokumente.

### Geändert

- **Auswahl nicht nur über Farbe** [A11Y-03]: Die aktive Hauptnavigation, der aktive Reiter im Lagebild, die gewählte Option in Auswahlfeldern (Segmente, auch Bewertungen) und die gewählte Radarstufe sind zusätzlich unterstrichen; die Hauptnavigation meldet die aktive Ansicht an Hilfstechnik (`aria-current`).
- **Lagenradar** [A11Y-05]: Der zugängliche Name nennt alle Achsen mit Wert, z. B. „D1 Räumliche Auswirkung / Impact-Raum: 4 von 6; …; D8 Dynamik: offen“, statt nur „Lagenradar“. „Offen“ bleibt von Stufe 0 unterschieden.
- Hinweistext der Darstellung: nennt das 7:1-Ziel und den Vorrang der Systemfarben. Die Option „Automatisch“ heißt jetzt „Automatisch (nach System: hell oder dunkel, bei „mehr Kontrast“ Kontrastschema)“.
- Quellenfeld: Die Schaltfläche „Eintrag anfügen“ ist im Baukasten aufgegangen („Zeile anfügen“ mit der Art „Allgemein“ ergibt dieselbe Zeile wie bisher).
- **Beispielprofil 1.9.0:** Meldungsschema (LEAD-Meldevorlage 1.1), Darstellungsdatei (`datum_uhrzeit` für Meldezeitraum und Eintritt), Arbeitsanweisung Erfassung 1.3.3 und Kodierleitfaden 1.2.1 (Uhrzeit nur bei belegter Uhrzeit) und SOP-Sammelmappe 3.2.1 (nur Gültigkeitsstand in Teil A). Einzelheiten im [Profilverlauf](profile/lead-beispiel/CHANGELOG.md).
- PDF-Ausgabe: Felder mit `datum_uhrzeit` erscheinen als „TT.MM.JJJJ“ bzw. „TT.MM.JJJJ, hh:mm Uhr“.
- Prüfung: Fehlt einem Zeitpunkt nur die Uhrzeit, meldet die Schemaprüfung „Uhrzeit fehlt (…, erwartet JJJJ-MM-TTThh:mm)“ statt „Format ungültig“.
- Dokumentation: [docs/farbschemas.md](docs/farbschemas.md) (Kontrastschemata mit Farbwerten und Kontrasten, Einschätzung der Vorschläge, offene Abnahmepunkte), Spezifikation Abschnitte 5.1 und 5.4, Profilformat 1.15 (`farbschema.basis` auch `kontrast-hell`/`kontrast-dunkel`, Widget `datum_uhrzeit`, Baukasten).

### Nicht übernommen

- **Fremde Fünffarbenpalette als Oberflächenschema** [A11Y-06]: Die vorgeschlagene qualitative Palette ist für voneinander unabhängige Datenreihen gedacht und liefert keine vollständigen Oberflächenrollen. Ihre hellste Farbe erreicht auf Weiß nur 1,8:1, keine 7:1; für die geordneten Schwereklassen fehlt ihr die Helligkeitsstufung. Für künftige Diagramme beschreibt die Doku stattdessen eine allgemeine Regel (eigene geprüfte Farben, immer mit Beschriftung, Marker oder Muster).
- **Eigene Themen je Farbsehschwäche** (Protanopie, Deuteranopie, Tritanopie): Nach WCAG 2.2, Erfolgskriterium 1.4.1, darf Information nicht allein über Farbe vermittelt werden. Ein solches Theme würde eine Sicherheit versprechen, die Farbe allein nicht bietet; die App setzt in jedem Schema auf Wörter, Unterstreichung, Konturen und Zahlen.
- **Formsymbole für Schwereklassen** (Raute, Dreieck, Kreis; A11Y-03, optional): Die Bewertungen stehen bereits überall als Wort; Symbole wären eine zusätzliche fachliche Kodierung und bleiben einer späteren Abstimmung vorbehalten.
- **`title`/`desc` mit eigenen IDs im Radar-SVG** (A11Y-05): Der zugängliche Name (`aria-label`) enthält die vollständige Wertetabelle und kann bei mehreren Radargrafiken nicht kollidieren.
- **Kontrastwahl beim ersten Start speichern** (A11Y-04): Stattdessen folgt „Automatisch“ der Systemeinstellung laufend. Wer „mehr Kontrast“ im System abschaltet, erhält die Standarddarstellung zurück.

### Hinweise

- Ohne Änderung der Systemeinstellungen und ohne eigene Schemawahl sieht die Oberfläche bis auf die Unterstreichung der aktiven Navigation, des aktiven Reiters, der gewählten Option in Auswahlfeldern und der gewählten Radarstufe aus wie in 0.4.17.
- Eine WCAG- oder BITV-Konformität wird nicht beansprucht. Offen sind die Sichtprüfung mit echtem Kontrastdesign unter Windows, Simulationen von Farbsehschwächen, 200 % Zoom und Prüfungen mit Betroffenen [A11Y-07].
- Meldungen mit Uhrzeit in Meldezeitraum oder Eintritt sind für Empfänger mit Beispielprofil 1.8.0 oder älter nicht schemakonform; Empfänger sollten auf 1.9.0 aktualisieren.

## [0.4.17] – 20.10.2026

Grundlage: Umsetzungsplan „2026-10-20_KI-LEAD_Farbschemas_Umsetzungsplan_65c278b“ (TH-01 bis TH-10, DN-01 bis DN-12), am Stand 65c278b geprüft und ergänzt um das Schema „Bevölkerungsschutz“. Keine Änderung an SOP-Inhalten, Arbeitsanweisungen oder Profilinhalten; Meldungsinhalte und Ausgaben sind bis auf die Dateinamen unverändert.

### Neu

- **Farbschema der Oberfläche** unter „Einstellungen → Darstellung“ [TH-01, TH-04, TH-05]:
  - **Auswahl:** Automatisch (bisherige Darstellung, hell oder dunkel nach System; Vorgabe), Neutral · Hell, Neutral · Night Mode, Bund, Bevölkerungsschutz (Orange und Blau des Zivilschutzzeichens), je ein Schema für alle 16 Länder sowie „Farben des aktiven Profils“.
  - **Gestaltung:** Die Landesfarben erscheinen als schmales Identitätsband unter dem Kopf und in den Aktionsfarben; die Arbeitsfläche bleibt hell.
  - **Bedienung:** Eine Vorschau zeigt Text, Link, Primärknopf, Auswahl und Signalfarbe. Die Auswahl wirkt sofort und gilt nach dem Neuladen ohne Aufblitzen, bei „Farben des aktiven Profils“ auch, bevor das Profil geladen ist.
- **Profilfarben** [TH-06, TH-07]:
  - Ein Profil kann in `profil.json` optional ein `farbschema` mitbringen (Basis aus dem Katalog, einzelne Farbrollen als `#RRGGBB`). Ein fehlerhaftes Farbschema ergibt eine Warnung, wird verworfen und sperrt das Profil nicht.
  - Unter „Eigene Farben für dieses Profil“ lassen sich Farben auf dem Gerät festlegen: Farbwähler und Hex-Feld, Vorschau und Kontrastprüfung. Sie sind an Profilschlüssel und Prüfsumme gebunden und lassen sich als Ausschnitt für `profil.json` kopieren.
- Katalog mit Herkunft, Quellen und Einschätzung je Palette: [docs/farbschemas.md](docs/farbschemas.md) [TH-10].
- Tests:
  - `tests/farbschemas.test.ts` (41): Katalog, Kontraste aller 20 Schemata, Vorrangregeln, Abwehr von CSS-Texten und unzulässigen Rollen, Anwenden und Rücksetzen, Profilimport.
  - `tests/farbschemas-oberflaeche.test.ts` (4): Auswahl, Ersatzdarstellung, eigene Farben, fehlerhaftes Profilfarbschema.
  - `tests/dateinamen.test.ts` (17): Beispiel der Anforderung, Vorlagenvarianten, Rückfall, Zeitzonen, Bereinigung, Sortierung.

### Geändert

- **Dateinamen: Datum immer vorn** [DN-01 bis DN-12]. Steuerzeichen werden entfernt, der Namensrumpf ist auf 150 Zeichen begrenzt:
  - **Meldungen:** `2026-10-20T20-31_LEAD-Meldung_Bund_THW_OV_Wesel_ENTWURF.pdf` statt `LEAD-Meldung_Bund_THW_OV_Wesel_2026-10-20T20-31_ENTWURF.pdf`, ebenso JSON, Management Summary, Protokoll und Feldauszug. Maßgeblich ist der Meldezeitpunkt. Die App setzt ihn unabhängig von der Stellung von `{meldezeitpunkt}` in der Vorlage nach vorn; ältere und importierte Profilvorlagen ergeben so ebenfalls das Datum vorn.
  - **Lagebild-PDF und -CSV:** `2026-10-20_Lagebild.pdf`.
  - **Redaktionsbericht:** `2026-10-20T08-00_Redaktionsbericht_Lagebild.json`.
  - **Laufprotokoll und Vergleich:** Erstellungszeitpunkt vor der unveränderten Lauf-ID.
  - **Notfallsicherung, Profilpaket und Lesetext-Downloads:** Exportzeitpunkt vorn.
  - **Zeitbasis:** Zeiten gelten in der Profilzeitzone; der Exportzeitpunkt wird je Aktion einmal erfasst. Paketinhalte, interne Pfade, Lauf-IDs und Importe bleiben unverändert.
- **Oberfläche: Farbrollen getrennt** [TH-03, TH-08]:
  - Text auf der Aktionsfarbe (`--auf-amt`), Links (`--link`), Fokus mit zweitem hellem Ring (`--fokus`, `--fokus-abstand`), Eingaberahmen mit mindestens 3:1 (`--eingabe-rand`), Kopfzeile, Lesebereiche der Profilansicht (`--lese-farbe`, `--lese-flaeche` statt Grün für „ok“) und Radarlinie (`--radar-linie`). In der Standarddarstellung („Automatisch“) ändern sich dadurch:
    - kräftigere Rahmen von Eingabefeldern, Chips und Radar-Stufen (mindestens 3:1),
    - ein zweiter heller Fokusring,
    - einige Texte auf heller Auswahlfläche in dunklerem Blau (Schrittnummer, Marken, Hinweisfahnen),
    - etwas dunklere Signalfarben „geringfügig“ und „erheblich“ (Kontrast, gleich in allen hellen Schemata),
    - dunklere Radarringe,
    - eine dunkle Browserleiste im Dunkelmodus.
  - Der orange Zähler am Redaktionscheck erreicht jetzt mindestens 4,5:1: im hellen Modus durch dunkleres Orange (vorher 4,41:1), im Dunkelmodus durch dunkle Schrift (vorher 2,3:1).
  - Die Kopfzeile der Meldungskarten im Lagebild ist nicht mehr halbtransparent.
  - Die Word-Kopiervorlage bleibt auch im Night Mode hell.
- Der automatische Dunkelmodus gilt nur ohne gewähltes Farbschema. Ein gewähltes Schema setzt alle Rollen einschließlich der Signalfarben selbst; die Browserleiste (`theme-color`) folgt dem Schema [TH-04].

### Nicht übernommen

- DN-03 (Dateinamenvorlagen der mitgelieferten Profile ändern): Die zentrale Namensbildung setzt das Datum ohnehin nach vorn. Eine Änderung von `meldung.ui.json` hätte neue Profilversionen und eine Anpassung des Gültigkeitsstands in Teil A der SOP-Sammelmappe erfordert.
- Beispiel-`farbschema` im Musterprofil (TH-06): Das Beispiel steht in der Dokumentation; die Profilinhalte bleiben unverändert.
- „Paket mit diesen Farben herunterladen“ (TH-07): Statt einer automatisch veränderten Paketkopie gibt es den kopierbaren Ausschnitt. Wer ihn übernimmt, erhöht die Profilversion bewusst selbst.

## [0.4.16] – 20.10.2026

Grundlage: Review „KI-LEAD_Redaktionscheck_Review_2026-10-20“ (Befunde RC02–RC08, Empfehlungen RV01–RV08; RC01 war mit 0.4.15 behoben), am Stand 7f727b4 nachvollzogen. Keine Änderung an SOP-Inhalten, Arbeitsanweisungen oder Profilinhalten; importierte Meldungen bleiben unverändert.

### Behoben

- Redaktionscheck: Fristen wurden nur neu eingestuft, wenn sich Meldungen, Profil oder Ausgabedatum änderten. Eine während der Sitzung fällige Frist blieb „vor der nächsten Ausgabe“. Jetzt wird im Modus „jetzt“ alle 30 Sekunden und bei Rückkehr zur Seite neu geprüft [RC02].
- Fristen wie „21.10.2026 um 08:00 Uhr“, „8 Uhr“ oder „8.30 Uhr“ wurden still auf 23:59 gesetzt. Sie werden jetzt gelesen. „24 Uhr“ bzw. „24:00“ gilt als Tagesende. Die Punktform („8.30“) gilt nur mit „Uhr“ als Uhrzeit, damit ein Folgedatum („20.10.2026, 21.10.2026“) oder ein Betrag nicht als Uhrzeit gelesen wird. Eine Zeitangabe in anderer Form („ab 08:00“) wird nicht geraten: Gewertet wird das Tagesende, mit Hinweis. Reine Datumsangaben zeigen „ohne Uhrzeit: Tagesende angenommen“ [RC03].
- Ein leerer Kennsatz „Abschluss im Lagebild:“ galt als Abschluss. Er unterdrückte Nachlauf- und Vollständigkeitshinweise und erschien grün. Leere Kennsätze (Abschluss, abweichende Bewertung, Änderung) und offene Abschlussangaben („nein“, „offen“, „nicht abgeschlossen“, „kein Abschluss“, „unklar“ …) sind jetzt eigene Befunde „Kennsatz ohne Inhalt/Aussage“. Sie verdecken keine Vollständigkeitsprüfung; bei Tendenz Entspannung schließt der Befund die Nachlauffrage ein (ein Befund statt zwei). Eine leere Zeile „Neubewertung bei:“ wird gemeldet [RC04].
- Quellen: Ein Text mit `[Q1]` und ein Quellenverzeichnis ohne lesbare Einträge erschienen unauffällig. Solche Verweise sind jetzt eine Warnung „nicht prüfbar“, auch in Meldungsmaske und Prüfansicht [RC05].
- Tendenzen: Stabilisierung und Verschärfung wurden als „gegenläufig“ bezeichnet, aber nicht gezählt. Jetzt heißen verschiedene Tendenzen „unterschiedlich“ (Information). „Gegenläufig“ gilt nur für Entspannung und Verschärfung, ist zu klären und wird gezählt [RC06].
- Ohne `beurteilung_hoch` im Profil prüfte der Redaktionscheck keinen Sachverhalt, während die Kennzahlen die beiden höchsten Schema-Stufen verwendeten. Beide nutzen jetzt dieselbe Regel; der Check weist die abgeleitete Schwelle aus [RC07].
- Fristen, Ausgabe und Prüfzeitpunkt wurden in der Gerätezeit gelesen. Ein anders eingestelltes Gerät bewertete dieselbe Frist um Stunden verschoben. Maßgeblich ist jetzt die Zeitzone des Profils (`variablen.zeitzone`, Standard Europe/Berlin), einschließlich Sommerzeitwechsel und Monatsende. Eine nicht lesbare nächste Ausgabe ergibt „Einstufung offen“ statt einer Ersatzzeit. Das gilt auch für die Fristen der Management Summary und die Vermerke an S1/S2 [RC08].

### Geändert

- Nächste Ausgabe mit optionaler Uhrzeit. Eine Frist vor der Ausgabe ist zeitkritisch, ebenso eine zeitgleiche. Eine Frist am Ausgabetag ohne bekannte Reihenfolge ist zu klären. Die Entwarnung lautet eng: „aus dieser Frist kein Anlass für eine frühere Weitergabe“ [RV01].
- Prüfstand „jetzt (laufend aktualisiert)“ oder „Stichtag“, z. B. für Übungen oder einen Rückblick. Der Stichtag wird mit dem Lagebild gespeichert. Damit er nicht unbemerkt weiterwirkt, ist er am Reiter („· Stichtag“) und durch einen Hinweis mit seinem Alter und „Auf ‚jetzt‘ umstellen“ sichtbar [RV01].
- Kopf des Redaktionschecks mit Zählung nach Einstufung (zeitkritisch, zu klären, Information). Gezählt wird jeder Befund einzeln, und die Zahlen ergeben sich aus der Befundliste. Dazu Abdeckung (ausgewertete und fremde Meldungen, nicht konfigurierte Regeln) und Sprungmarken mit Trefferzahl je Abschnitt; der Fokus folgt dem Sprung. Die Zahl am Reiter zählt jetzt auch leere Kennsätze, gegenläufige Tendenzen und nicht prüfbare Quellen [RV04, RV06, RV08].
- Abschnitt 4 heißt „Formale Vollständigkeit bei hoher Beurteilung“ und sagt, was geprüft wird: vorhandene Angaben, nicht die fachliche Tragfähigkeit. Leere Abschnitte sagen „Keine Befunde der automatischen Prüfungen dieses Abschnitts“ bzw. „Nicht geprüft“ bei fehlender Profilangabe [RV06].
- Befunde führen per „Meldung in der Liste zeigen“ zur markierten Meldung (nur lesen; die Meldungsmaske bleibt unberührt). Alle Schemaabweichungen sind lesbar: die ersten acht direkt, weitere aufklappbar statt nur gezählt [RV05].
- Zusammenhang: Die Vergleichstabelle zeigt den Stand je Meldung und die Tendenz. Der Textbaustein nennt je Aussage Sachverhalt und Stand und ist als Entwurf gekennzeichnet („nur verwenden, wenn derselbe Sachverhalt“). Gruppen ohne Abweichung heißen „Möglicher Zusammenhang“ [RV03].
- Mehrere Meldungen derselben Stelle: Der Hinweis sagt wie die Vermerke an S1/S2, dass eine jüngere Meldung ältere Angaben nur ersetzt, soweit sie denselben Gegenstand aktualisiert. Eigenständige Lagen bleiben nebeneinander gültig (statt „dann gilt die jüngste Meldung“) [RV02, teilweise].
- Exportknöpfe heißen „Lagebild als PDF“ und „Rohtabelle als CSV“ [RV07].
- Einstufungen sind auch ohne Farbe erkennbar (Text für Screenreader). Die Ansage nach Änderungen beschränkt sich auf die Zählzeile; die Knöpfe „Meldung in der Liste zeigen“ nennen ihren Bezug [RV08].

### Neu

- Redaktionsbericht als TXT und JSON: Prüfstand mit Zeitzone, Profil mit Prüfsumme, alle Meldungen mit Inhaltskennung und ob ausgewertet, Abdeckung und alle Befunde. Er dokumentiert den automatischen Check, keine fachliche Freigabe [RV07].
- Zeitmodul `kern/zeit.ts` (Wanduhrzeit in einer IANA-Zeitzone ↔ Zeitpunkt).
- Tests: `tests/redaktionscheck.test.ts` (38 Fälle zu RC02–RC08, RV01, RV03, RV04, RV06, RV07, darunter zwei Zeitzonen in getrennten Prozessen, Sommerzeitwechsel und Monatsende) und `tests/redaktionscheck-oberflaeche.test.ts` (6 Oberflächenfälle in jsdom: Fristablauf ohne Dateiänderung, Stichtag, Uhrzeit der Ausgabe, Übersicht und Sprungmarken, Sprung zur Meldung, Bericht).

### Nicht übernommen

- RV02 (Rolle je Meldung: aktuell, Vormeldung, Zusatz): Das braucht eine nachvollziehbare Zuordnung von Fassungen und ist eine eigene Produktentscheidung. Umgesetzt ist nur die zutreffende Formulierung des Hinweises.
- RV03 (Auswahl der Sachverhalte vor dem Baustein), RV04 (Filter) und RV05 (lokale Bearbeitungsstände mit Notiz): Sie bauen auf einem stabilen Befundmodell auf. `befundListe` liefert dafür jetzt die Grundlage.

## [0.4.15] – 20.10.2026

Grundlage: Code-Review „KI-LEAD_CodeReview_2026-10-20_2d49aca“ (Befunde F01–F13, Verbesserungen V03 und V04), vor der Umsetzung am Stand ca402d0 erneut nachvollzogen. SOP-Inhalte, Arbeitsanweisungen und Profilinhalte sind unverändert.

### Behoben

- Quellenprüfung: Ein Verweis mit sehr großer Nummer (ab 2^53, etwa `[Q9007199254740992]`) oder ein großer rückwärts geschriebener Bereich (`[Q100000000–Q1]`) hielt die Seite an. Bereiche umfassen jetzt in beide Richtungen höchstens 50 Nummern, und jede Eingabe wird in begrenzter Zeit gelesen [F01].
- KI-Erfassung: Eine Übergabe aus dem Lagebild wurde nach einem Profilwechsel unter dem neuen Profil erneut als Material übernommen. Eine Übergabe gilt jetzt nur für das Profil, unter dem sie entstand, wird genau einmal übernommen (auch im StrictMode) und beim Profilwechsel verworfen [F02].
- Lagebild: Meldungen, die vor Abschluss des ersten Ladens hinzugefügt wurden, verschwanden, sobald der gespeicherte Stand eintraf. Beide Stände werden jetzt zusammengeführt; ein verspätetes Ergebnis nach Wechsel wird verworfen. Scheitert das Laden, erscheint ein Hinweis mit „Erneut laden“, und der gespeicherte Stand wird nicht überschrieben [F03, F13].
- Schemaprüfung: Geerbte JavaScript-Namen wie `constructor` oder `toString` galten als vorhandene Felder. Zusatzfelder mit solchen Namen wurden bei `additionalProperties: false` übersehen, fehlende Pflichtfelder mit solchen Namen nicht gemeldet. Gezählt werden jetzt nur eigene Schlüssel [F04].
- Profilimport: Ein Manifest mit falschen Datentypen (etwa ein Objekt als `name`, eine Zahl als `sop.dateien`, `beispiele: [null]`) wurde aktiviert und scheiterte erst beim Anzeigen, oder der Import brach mit einer technischen Meldung ab. Das Manifest wird jetzt vor der weiteren Verarbeitung geprüft; Fehler nennen die betroffene Angabe. `null` bei optionalen Texten gilt weiterhin als fehlende Angabe [F05].
- Eignungsprüfung des Meldungsschemas: Werte bekannter Schlüsselwörter wurden nicht geprüft. `required` als Text galt als verwendbar, `properties: null` brach die Prüfung ab. Jetzt ergeben ungültige Werte, zyklische Verweise (auch über `allOf` oder `$ref` mit Nachbarschlüsseln) und eine Verschachtelung über 60 Ebenen lesbare Fehler. Bei der Prüfung von Meldungen bricht ein Zyklus mit einer Fehlermeldung ab statt mit einem Stapelüberlauf. **Achtung:** Schemata mit Formen älterer Entwürfe, die die Prüfung bisher still übergangen hat (`items` als Liste, `exclusiveMinimum: true`), werden jetzt abgewiesen. Bereits importierte Profile dieser Art erscheinen mit Befund in der Profilliste und lassen sich nicht aktivieren [F06].
- Redaktionscheck: Bei mehreren Zeilen „Handlungsrelevant bis“ in einem Sachverhalt wurde nur die erste ausgewertet; eine zweite, frühere Frist fehlte. Jede Zeile wird jetzt einzeln eingestuft, wie in der Management Summary. Lagebild-PDF, Kopiervorlage und Ausfüllhinweise berücksichtigen ebenfalls alle Zeilen. Das wirkt auch auf die „Vermerke aus dem Redaktionscheck“, die die KI-Erfassung bei der Verdichtung an S1 und S2 mitgibt. Bei mehreren Fristen enthalten sie mehr Zeilen, und die Zahl der Redaktionshinweise kann steigen [F07].
- Management Summary: Eine Änderung im Quellenverzeichnis, die die Herkunftsliste für die KI änderte (etwa ein anderer Herausgeber), ließ die gespeicherte Fassung als aktuell erscheinen. Der Änderungsnachweis umfasst jetzt Meldung, Herkunftsliste und Arbeitsanweisung. Bereits gespeicherte Fassungen erscheinen deshalb einmal als veraltet [F08].
- KI-Anbieter: Ein Abbruch kurz vor der Wartezeit vor einem neuen Versuch wirkte erst nach deren Ende (bis zu 60 Sekunden). Ein gemeinsamer Wartebaustein beendet bei bereits abgebrochenem Signal sofort und räumt Zeitgeber und Listener ab. Vor jedem Versuch wird das Signal geprüft [F09].
- PDF: Eine typfehlerhafte Meldung (etwa Sachverhalte als Text) ließ den PDF-Export ohne Datei und ohne Meldung scheitern. Das PDF enthält jetzt einen rot markierten Hinweis mit dem gefundenen Inhalt, statt die Angabe still zu übergehen. Fehler beim Erzeugen werden in Meldung und Lagebild angezeigt [F10].
- Kosten: Eine abgebrochene oder fehlgeschlagene Stufe ging mit 0 USD in die Summe ein. Sie gilt jetzt als nicht erfasst, außer es fehlte der API-Schlüssel und es wurde nichts gesendet (dann 0). Auch ein HTTP-Fehler zählt als nicht erfasst, weil er erst nach bereits berechneten Runden (Fortsetzung, Neustart) kommen kann. Der Lauf zeigt in diesem Fall „mindestens … (nicht alle Stufen erfasst)“ [F11].
- OpenAI: Die Umwandlung in ein strenges Schema machte optionale Felder mit `enum`, `const`, `$ref` oder `anyOf` nicht wirklich mit `null` belegbar. Solche Felder erhalten jetzt `anyOf: [Feld, null]`. Die derzeit gesendeten Schemata waren nicht betroffen [F12].
- Gerätespeicher: Lese- und Schreibfehler beim Start und bei Einstellungen blieben unbehandelt. Wenn importierte Profile nicht lesbar waren, fehlten auch die mitgelieferten. Jetzt bleiben mitgelieferte Profile verfügbar, ein einzelnes defektes Profil verdeckt die übrigen nicht, und Fehler beim Lesen oder Speichern von Einstellungen, Schlüsseln, Zwischenstand, Startprofil, Laufprotokollen (Speichern, Ändern, Löschen, Liste früherer Läufe) und gespeicherter Management Summary werden angezeigt [F13].

### Geändert

- Die PDF-Ausgabe wird erst bei Bedarf geladen, schon beim Zeigen auf eine PDF-Schaltfläche oder bei deren Fokus. So bleibt der Download auch in Safari eine Folge des Klicks. Das Haupt-JavaScript sinkt von rund 1,54 MB auf 1,12 MB, die Warnung zur Chunkgröße entfällt. Fehlt der nachgeladene Teil nach einer Neuveröffentlichung, greift das Neuladen über `vite:preloadError` aus 0.4.14 [V04].
- GitHub Actions: Jeder Pull Request und jeder Zweig hat eine eigene Concurrency-Gruppe. Ein Push auf einen Pull Request bricht keine Prüfung oder Veröffentlichung eines anderen Zweigs mehr ab. Auf `main` wird kein laufender Durchgang abgebrochen; ein noch wartender wird, wie bei GitHub üblich, durch einen neueren ersetzt. Die Veröffentlichung läuft in der Gruppe `pages`, ohne laufende Veröffentlichungen abzubrechen. Schreibrechte für Pages erhält nur der Veröffentlichungsjob [V03].

### Neu

- Komponententests der Oberfläche mit jsdom (`tests/oberflaeche.test.ts`, neue Entwicklungsabhängigkeit `jsdom`): Übergabe beim Profilwechsel, Laden des Lagebilds, Start bei gestörtem Gerätespeicher.
- Regressionstests zu F01 und F04–F12 (`tests/korrekturen-2026-10-20.test.ts`).

### Nicht übernommen

- V01 (Laufkonfiguration als unveränderlicher Snapshot): Das Laufprotokoll hält das tatsächlich verwendete Modell schon je Stufe fest. Ein Wechsel zwischen S1 und S2 kann gewollt sein.
- V02 (gemeinsame Importbudgets): Grenzen je Datei bestehen. Ein Gesamtbudget vor S1 bleibt als eigene Ergänzung offen.
- V05 (Signaturfragmente anhängen): Das offizielle Anthropic-SDK ersetzt die Signatur bei `signature_delta` ebenfalls. Das bisherige Verhalten entspricht dem.

## [0.4.14] – 20.10.2026

### Behoben

- Profile: Nach einer Neuveröffentlichung zeigte eine noch offene ältere Seite alle Lesetexte (SOPs, Arbeitsanweisungen, Kodierleitfaden, Übersichten) nur als Markdown-Quelltext. Die Seite verlangte den nachgeladenen Markdown-Renderer unter seinem alten Dateinamen, den es nicht mehr gab, und fiel stillschweigend auf den Quelltext zurück. Nachgestellt mit dem Stand 0.4.13: alle 47 Leseeinträge unformatiert. Der Renderer ist jetzt fest im Haupt-JavaScript enthalten (rund 98 KB mehr), und ein Fehler bei der Aufbereitung wird sichtbar gemeldet statt still übergangen.
- Andere nachgeladene Teile (PDF-Ausgabe) laden die Seite nach einer Neuveröffentlichung einmal neu (`vite:preloadError`), statt zu scheitern.

### Neu

- Test: Alle unter „Profile“ lesbaren Texte beider Profile werden formatiert (keine Markdown-Überschriften, -Tabellen, -Listen oder -Hervorhebungen als Fließtext; Überschriften gleich Inhaltsverzeichnis). Ein weiterer Test hält fest, dass der Renderer nicht nachgeladen wird.

## [0.4.13] – 20.10.2026

Grundlage: Prüfung „KI-LEAD_Profil_Arbeitsgrundlagen_2026-10-20“ und konsolidierter Vorschlag „KI-LEAD_Arbeitsgrundlagen_Vorschlag_konsolidiert_2026-10-20“ (PROFIL-DOK-01 bis -10; Entscheidungen E1–E4 wie empfohlen).

### Behoben

- Platzhalter in Arbeitsanweisungen wurden im Lesetext nicht hervorgehoben: Erkannt wurden nur Namen ohne Punkt. Jetzt gilt dieselbe Syntax wie beim Einsetzen (`{{profil.…}}`, `{{auftrag.…}}`, `{{app.…}}`, `{{jetzt}}`) [PROFIL-DOK-06].
- „Quelltext anzeigen“ zeigte bei SOPs den aufbereiteten Ausschnitt ohne Kopf; jetzt erscheint die unveränderte Datei des Pakets [PROFIL-DOK-04].

### Neu

- Profile: eigener Bereich „Arbeitsanweisungen und Kodierleitfaden“ vor dem SOP-Katalog. Er enthält Erfassung, Verdichtung, Kurzfassung und Kodierleitfaden, jeweils mit Zwecksatz und Tag der eigenen Fassung aus dem Kopf des Dokuments („Fassung nicht angegeben“ ohne erkennbare Angabe) [PROFIL-DOK-01 bis -03, E1].
- Fehlen Verdichtung oder Kurzfassung im Profil, zeigt die Zeile die Standardfassung der App, die dann an die KI geht, gekennzeichnet als „kein Bestandteil des Profils“ [PROFIL-DOK-08, E2].
- Geöffnete Dokumente: Kopfzeile mit Datei, Fassung, Stand, Profil und Profilversion; Hinweis zu Platzhaltern; Inhaltsverzeichnis für alle Lesetexte ab vier Überschriften, auch für Teil A und die SOPs, mit Sprung innerhalb des Texts; „Originaldatei herunterladen“ [PROFIL-DOK-05, -07, -10, E3, E4].
- Tests: Arbeitsgrundlagen beider Profile, Fassungserkennung (zitierte Fremdfassungen zählen nicht), Standardfassungen, Inhaltsverzeichnis in Übereinstimmung mit dem gerenderten Text, Platzhalter mit Punkt.

### Geändert

- „Dokumentation lesen“ enthält nur noch Übersichten und Änderungsverläufe und steht nach dem SOP-Katalog; die SOP-Übersicht trägt das Tag der Sammelmappen-Fassung.
- Spezifikation 0.4.13, Profilformat 1.11.

## [0.4.12] – 20.10.2026

Grundlage: Prüfung „KI-LEAD_Profile_Ergonomie_2026-10-20“ und konsolidierter Vorschlag „KI-LEAD_Profile_Ergonomie_Vorschlag_konsolidiert_2026-10-20“ (Kennungen PROFIL-UX-01 bis -16; Entscheidungen D1–D6 wie empfohlen).

### Neu

- Profilansicht: „Dokumentation lesen“ mit den Lesedokumenten des geladenen Pakets (SOP-Übersicht und -Änderungsverlauf, Profil-Beschreibung und -Änderungsverlauf, Arbeitsanweisungen, Kodierleitfaden), jeweils nur bei vorhandener Datei [PROFIL-UX-03, PROFIL-UX-15, D5].
- SOPs und Lesedokumente als lesbarer Text mit Überschriften, Listen und Tabellen (markdown-it 15.0.2, erst beim Öffnen nachgeladen; rohes HTML wird nicht ausgeführt, Bilder werden nicht geladen). SOPs mit Steckbrief aus dem Kopf, „Quelltext anzeigen“ und „Schließen“. Relative Links öffnen den Eintrag im selben Paket, fehlende Ziele sind als „nicht im Paket“ gekennzeichnet. Platzhalter der Arbeitsanweisungen sind hervorgehoben [PROFIL-UX-06, PROFIL-UX-11, D4].
- SOP-Katalog: Suche nach Kennung, Kurzname, früherer Kennung und früherer ID (z. B. „N02“ → C11), optional im Text, mit Trefferzahl und Zurücksetzen; „Alle schließen“ [PROFIL-UX-10, PROFIL-UX-11].
- Prüfsumme kopierbar und vollständig anzeigbar, ohne Hover [PROFIL-UX-09].
- Nach dem Import: Name, Profilversion, Verwendungszustand und Knopf „Jetzt verwenden“ [PROFIL-UX-13].
- Profilwechsel während eines laufenden KI-Auftrags nur nach Rückfrage, weil der Wechsel den Lauf abbricht [PROFIL-UX-12].
- Tests: Anzeigetitel und Tags aller 34 Fachzeilen, Steckbrief, Lesedokumente beider Profile, Linkauflösung, Suche, Markdown (Tabellen, kein HTML, keine Bilder, Linkziele, Platzhalter), Einbettung [PROFIL-UX-16].

### Geändert

- Profile stehen auf allen Bildschirmbreiten untereinander [PROFIL-UX-01].
- SOP-Zeilen zeigen Kennung und Kurzname sowie ein neutrales Versions-Tag aus der Fassung des Dokuments (Teil A: „gilt immer“, fehlende Fassung: „ohne Version“). Der Bearbeitungsstand steht im Steckbrief und einmal am Leseblock („Inhaltsgerüste: vor Verwendung konkretisieren“). Der Nachweis in `_entstehung.sop` bleibt unverändert, ebenso die Marke „Inhaltsgerüst“ in der KI-Erfassung [PROFIL-UX-02, D1, D3].
- „✓ In Verwendung“ steht grün im Kopf der Karte, die obere Kartenkante ist grün; Aufklapptitel der Profilansicht ebenfalls grün (Farbe von „Entspannung“), übrige App unverändert. Der Profil-Chip im App-Kopf zeigt die Profilversion [PROFIL-UX-04, PROFIL-UX-05, D2].
- Kopfaktion „Verwenden und Meldung öffnen“ statt „Verwenden“ am Kartenende; Export und Entfernen nachrangig am Ende [PROFIL-UX-07].
- Metadaten: „Profilversion … · Herkunft“, „SOPs und Bausteine“ mit Anzahl der Inhaltsgerüste, Herausgeber und Lizenz; kurze Erklärung von Profilversion, Tag und Prüfsumme in der Einleitung [PROFIL-UX-08].
- Prüfbericht und Dateien getrennt; Fehler und Warnungen im Kopf mit Sprung zum Bericht; „nicht verwendbar“ bei ungültigem Profil [PROFIL-UX-13].
- Bedienung: Aufklappzeilen und Knöpfe der Profilansicht mit 44 px Bedienhöhe bei Touch-Bedienung, sichtbare Fokusmarkierung, Tags dürfen umbrechen [PROFIL-UX-14].
- `sop/README.md` wird wieder eingebettet (Lesedokument); Beispielprofil 1.6.2; Spezifikation 0.4.12, Profilformat 1.10.

## [0.4.11] – 20.10.2026

Grundlage: Prüfung „KI-LEAD_SOP_Codepruefung_2026-10-20“ und konsolidierter Vorschlag „KI-LEAD_SOP_Integration_Vorschlag_konsolidiert_2026-10-20“ (Kennungen SOP-CODE-01 bis -09; Entscheidungen E1 und E2 wie empfohlen).

### Behoben

- SOP-Nachweis: Bei leerer bestätigter Auswahl übernahm die App vom Modell behauptete SOPs; `sopKennungenAbgleichen` filtert jetzt bei jeder übergebenen Menge, auch einer leeren, und normalisiert nur ohne Menge [SOP-CODE-01].
- SOP-Nachweis hing vom Antwortformat des Modells ab (fehlende Angabe: alle gewählten; leere Liste: keine; Teilmenge: ohne Hinweis). `_entstehung.sop` enthält jetzt immer die tatsächlich beigefügten SOPs und Bausteine aus der zusammengestellten Anfrage. Die Angabe des Modells zur Anwendung wird damit verglichen; fehlende Angabe, nicht beigefügte oder unbekannte Kennungen und nicht als angewandt genannte Abschnitte erscheinen als Prüfhinweis „SOP-Nachweis: …“. Kein neues Schemafeld [SOP-CODE-02, E1].

### Neu

- KI-Erfassung, Schritt „Gegenstand bestätigen“: Auswahl „SOPs und Bausteine für diesen Sachverhalt“ gegliedert in Dach-SOPs und die Leseblöcke der Bausteine, Marke „Inhaltsgerüst“, Hinweis, dass Teil A immer mitgeht, und aufklappbarer Anwendungsbereich der gewählten Abschnitte. Der Parser übernimmt `typ`, `lesegruppe` und `status` aus dem Kopf; Profile ohne diese Angaben erscheinen in einer neutralen Gruppe [SOP-CODE-03].
- Lagebild: aufklappbare Entstehung je Meldungskarte (Verfahren, Modell, SOP und Bausteine, Kodierleitfaden, Erstellt), Angaben wie gespeichert; Rohtabelle und CSV mit Spalte „SOP (Entstehung)“ („keine“ bzw. „nicht dokumentiert“ bei fehlender Angabe eines KI-Entwurfs) [SOP-CODE-04].
- Profile: „SOP-Katalog lesen“ mit gemeinsamen Regeln, Dach-SOPs und Bausteinen im Volltext, ohne KI und ohne Wirkung auf Meldungen; Anzahl getrennt nach SOPs und Bausteinen [SOP-CODE-03, SOP-CODE-06, E2].
- Tests: jede der 34 Einheiten der SOP-Übersicht einzeln (geladen, S1-Schema und -Katalog, S2-Block, Gruppe, Status), Grenzfälle des Nachweises, frühere Kennungen, Ereigniswechsel lässt Bausteine stehen, CSV-Spalte [SOP-CODE-07].

### Geändert

- Prüfansicht und PDF: „Beigefügte SOP und Bausteine (KI-Kontext)“ statt „Angewandte SOP“; „nicht dokumentiert“ bei KI-Entwürfen ohne Angabe [SOP-CODE-02].
- Eingebettete Profile ohne `sop/archiv/`, erzeugte Lesefassung und SOP-Übersicht; Haupt-JavaScript von 1,92 MB auf 1,38 MB [SOP-CODE-09].
- Ereigniswechsel in der SOP-Auswahl als prüfbare Funktion `sopsNachArtwechsel`.
- Beispielprofil 1.6.1 (Erfassung 1.3.2, Sammelmappe 3.0.1); Spezifikation 0.4.11, Profilformat 1.9.

## [0.4.10] – 19.10.2026

Grundlage: Strukturvorschlag „SOP-LEAD_Strukturvorschlag_Teil-B-C_2026-10-19“ (Kennungen S01–S12), abgeglichen mit dem Strukturvorschlag v2.1 und dessen Register (Abgleich „SOP-LEAD_Strukturabgleich_v2.1_PR4_2026-10-19“), freigegeben am 19.10.2026.

### Neu

- SOP-Abschnitte können eine Kennung im Kopf führen (`kennung`, z. B. „B08“); sie geht der Nummer in der Überschrift vor und bildet die Kennung „SOP-LEAD B08 … v2.0.1“ [S02, S07].
- Frühere IDs (`bisherige_ids`) und Kennungen (`bisherige_kennung`) im Kopf eines Abschnitts: Die App bildet frühere IDs in gespeicherten Läufen (Stufe S1 und S2) und frühere Kennungen in `_entstehung.sop` auf die aktuellen ab [S09].
- Lesefassung: `npm run sop:lesefassung` erzeugt aus den SOP-Einzeldateien eines Profils `sop/SOP-LEAD_Sammelmappe_Lesefassung.md` (Inhaltsverzeichnis, Teilüberschriften, Leseblöcke); ein Test prüft mit `--check`, dass sie aktuell ist.
- Importprüfungen: Warnung bei Text vor dem ersten Anker einer SOP-Datei (wurde bisher stillschweigend verworfen), Fehler bei doppelter SOP-ID über alle Dateien, Warnung bei doppelter Kennung und bei einem Alias, der eine vorhandene ID verdeckt [S10].

### Geändert

- Beispielprofil 1.6.0 mit SOP-LEAD-Sammelmappe 3.0: Teil A und je SOP bzw. Baustein eine Datei (35 Dateien unter `sop/teil-b/` und `sop/teil-c/`), Kennungen B01–B17 und C01–C17 in vier Leseblöcken nach Register v2.1, einheitliches Abschnittsschema, erzeugte Lesefassung; Arbeitsanweisungen redaktionell angepasst. Einzelheiten im Profilverlauf und im SOP-Verlauf. Profilformat 1.8, Spezifikation 0.4.10.

### Nachtrag vom 20.10.2026 (Commit „README nach Review überarbeitet“, ohne neue Versionsnummer)

- README nach dem Review „KI-LEAD_README_Review_2026-10-20“ und dessen konsolidierter Prüfung überarbeitet: Zweck mit drei Arbeitsprodukten, Schnellstart ohne KI, kompakte Funktionsübersicht mit Reichweite der Prüfungen, eigener Abschnitt zur Datenverarbeitung (Übermittlung an den KI-Anbieter, Websuche und Seitenabruf beim Anbieter), Wegweiser zu den maßgeblichen Dokumenten, SOP-Sammelmappe mit Teil A, B01–B17 und C01–C17, Pflegehinweise zu SOP-Einzeldateien und Lesefassung, Auslöser der Prüfung wie im Workflow, Fahrplan mit Stand. Berichtigt: Eingangsmeldungen nicht mehr pauschal als A-Quellen, JSON-Meldungen nicht mehr stets als Vormeldung, Websuche in S2 optional, „Release 0.1“ entfällt. Keine Änderung an App-, Profil- oder SOP-Fassungen.

## [0.4.9] – 19.10.2026

Grundlage: Prüfung des Fachreviews der drei Arbeitsanweisungen vom 19.10.2026 (Prüfbericht „KI-LEAD_Arbeitsanweisungen_Pruefung_und_Vorschlaege_2026-10-19“); Kennungen in eckigen Klammern.

### Neu

- Management Summary: alle Fristen aus den Kennsätzen „Handlungsrelevant bis:“ aller Sachverhalte (jede Zeile, nicht nur die erste), früheste zuerst, höchstens drei; der Kennsatz bleibt bis zum Zeilenende erhalten (bisher Kürzung an der ersten Klammer oder dem ersten Semikolon, wodurch Bedingungen verloren gingen); nur Quellenmarker und „Grundlage: …“ entfallen. Fristen vor dem Meldezeitpunkt werden als „vor dem Meldestand abgelaufen; Erledigung prüfen“ gekennzeichnet [K09, V06].
- Management Summary: Kopfzeile mit „ENTWURF – Meldung nicht freigegeben“, solange die Meldung nicht final ist [K08].
- Management Summary: Herkunftsliste der Quellen (Nummer, Kategorie, Herausgeber, ohne Titel und URL) als Teil der Anfrage, damit die KI sprechend zuordnen kann („laut Netzbetreiber“) [K06].
- `_entstehung`: Die App setzt `kodierleitfaden` aus dem Kopf des Kodierleitfadens im Profil und gleicht die SOP-Kennungen des Modells mit dem Profil ab (gültige Fassung; nicht beigefügte oder unbekannte SOPs entfallen) [E10].

### Geändert

- Management Summary: Kurztitel werden nur bei passender Anzahl verwendet; sonst stehen die Bezeichnungen der Meldung (bisher verschobene Zuordnung) [K10]. Richtwerte mit der Arbeitsanweisung abgestimmt: Zielwert 150 Wörter, Hinweis ab 180; Sätze möglichst 25 Wörter, Hinweis ab 30 [K02]. Ersatzanweisung ohne Profilanweisung an die neuen Regeln angeglichen [G02].
- Verdichtung: Ersatzanweisung `VERDICHTUNG_S2` ohne die Regeln „Werte der Eingänge dürfen als Belege dienen“ und „Jede Eingangsmeldung ist Kategorie A“; mit Fortgeltung, Zählregeln und Meldungsreihen [G02, V01–V04, X06]. Redaktionsvermerk „Meldungsreihen derselben Stelle“ statt „die jüngste gilt“ [V04]. Warnung zur Quellenkategorie einer Eingangsmeldung erläutert, dass Nicht-A nur bei nichtbehördlichen Stellen zulässig ist [X06].
- S2-Auftrag: Korrekturbedarf an der bestätigten Gliederung wird in der Kurzantwort benannt, ohne still umzuordnen [V05].
- Beispielprofil 1.5.0 mit Arbeitsanweisungen Erfassung 1.3, Verdichtung 2.0 und Kurzfassung 2.1 sowie SOP-LEAD-Sammelmappe 2.0.1; Einzelheiten im Profilverlauf. Spezifikation 0.4.9.

## [0.4.8] – 19.10.2026

### Neu

- Quellenkategorien mit Rangfolge: Die Darstellungsdatei kann unter `quellen.rangfolge` die Quellenpriorität angeben (höchste zuerst, z. B. `["A", "B", "W", "M", "P"]`). Das Quellenfeld zeigt die Kategorien in dieser Reihenfolge und darüber die Zeile „Quellenpriorität: A > B > W > M > P“; die Meldung zu fehlenden oder ungültigen Kategorien nennt die zulässigen Kategorien in derselben Reihenfolge. Fehlt `rangfolge`, bleibt es bei der Reihenfolge der Datei.
- Profilimport prüft den Abschnitt `quellen`: Kategorien als Objekt mit Erläuterungen, Kennungen aus je einem Großbuchstaben, `rangfolge` nennt jede Kategorie genau einmal und keine unbekannte; Verstöße verhindern die Aktivierung mit verständlichem Fehler.
- SOP-Bausteine: Abschnitte mit Titel „N01. Baustein LEAD: …“ erhalten die Kennung „SOP-LEAD N01 … v1.0“ (bisher nur „NN. SOP LEAD: …“). Abschnitte ohne `art_vorschlag` erscheinen im SOP-Katalog der Stufe S1, werden beim Wählen einer Ereignisart aber nicht automatisch ergänzt.

### Geändert

- Beispielprofil 1.4.0 mit Quellenkategorie B (Betreiber) und Priorität A > B > W > M > P, Kodierleitfaden 1.2, Arbeitsanweisung Erfassung 1.2 und SOP-LEAD-Sammelmappe 2.0 mit 17 Themen- und Querschnittsbausteinen; Musterprofil 0.2.0 mit Kategorie B. Einzelheiten: [profile/lead-beispiel/CHANGELOG.md](profile/lead-beispiel/CHANGELOG.md), SOP-Änderungen ausschließlich in [profile/lead-beispiel/sop/CHANGELOG.md](profile/lead-beispiel/sop/CHANGELOG.md).
- Profilformat 1.7 (Abschnitt `quellen.rangfolge`, SOP-Bausteine) und Spezifikation 0.4.8.

## [0.4.7] – 18.10.2026

### Geändert

- Management Summary: Beurteilung und Tendenz stehen in einer eigenen Zeile „Bewertung & Tendenz: geringfügig, Entspannung“ statt hinter dem Kurztitel des Sachverhalts; die Bezeichnung kommt aus den Feldbezeichnungen des Profils. Bei mehreren Sachverhalten folgt unter „Bewertung & Tendenz:“ je Sachverhalt eine Zeile mit Kurztitel, Beurteilung und Tendenz.
- Management Summary: Alle Abschnitte („Lage & Ereignis:“, „Risiken & Auswirkungen:“ …) sind durch Leerzeilen getrennt. Bereits erstellte Fassungen behalten ihre Form, bis sie neu erstellt werden.

## [0.4.6] – 18.10.2026

### Geändert

- Management Summary: Der Knopf heißt „Management Summary erstellen“ (bisher „Mit KI formulieren“ bzw. „Neu formulieren“); die Bezeichnung folgt dem Titel aus dem Profil. Die Fassung entsteht nur auf Knopfdruck.
- Management Summary: neuer Knopf „Leeren“ (mit Rückfrage). Automatisch geleert wird die Fassung, wenn die Meldung in der Maske durch eine andere ersetzt wird (Neue Meldung, Meldung öffnen, Übernahme eines KI-Entwurfs, Übernahme einer Meldung aus dem Lagebild, Neubeginn nach einem Fehler) und wenn Meldungen aus dem Lagebild an die KI-Verdichtung übergeben werden. Bearbeitungen der geöffneten Meldung leeren sie nicht; dann bleibt der Hinweis, dass die Fassung veraltet ist.

## [0.4.5] – 18.10.2026

### Geändert

- PDF, Kopiervorlage (HTML und Klartext) und Sachverhaltstabelle im Lagebild gliedern jetzt auch die Analysefelder (Lage & Ereignis, Risiken & Auswirkungen, Maßnahmen & Handlungsempfehlungen, Abhängigkeiten & Interdependenzen). Schlüsselsätze, die einen neuen Aspekt einleiten („Bestätigt ist …“, „Einordnung „…“:“, „Nicht belegt …“, „Mögliche Entwicklungen …“, „Szenario:“, „Belegte Kopplungen:“, „Möglich, aber nicht belegt …“, „Prüf- und Abstimmungsbedarf:“ …), beginnen mit Leerzeile; Aufzählungen („(1) …“, „Empfehlung 1:“, „Erstens, …“) und kurze Aspektbegriffe mit Doppelpunkt („Strom:“, „Verkehr → Versorgung:“, „Puffer:“) auf neuer Zeile. Die Satzanfänge kommen aus der Darstellungsdatei (neuer Abschnitt `analyse_gliederung`); gespeicherte Meldungen bleiben unverändert. Rückmeldung aus einem echten Lauf.
- Die Gliederung kennt die Option `kurzlabel` (höchstens so viele Wörter vor dem Doppelpunkt). Ordnungszahlen „(1)“ und „1.“ bleiben bei ihrem Aspektbegriff, Uhrzeiten und Daten lösen keinen Umbruch aus.
- Profilimport prüft `bewertung_gliederung` und `analyse_gliederung`: Listen von Texten, gültige reguläre Ausdrücke, `kurzlabel` von 0 bis 8.

## [0.4.4] – 18.10.2026

### Geändert

- PDF: Der Freigabeblock steht nicht mehr im Kopf „Meldung“, sondern als eigener Block „Freigabe & Versand“ am Ende zwischen „Quellen & Referenzen“ und „Entstehung“, als Tabelle mit Zeilen Erfassung, Freigabe, Versand und Spalten Name, Datum, Handzeichen; leere Felder bleiben zum Ausfüllen frei. Gesteuert über die neue Rolle `freigabe` der Darstellungsdatei.
- PDF, Kopiervorlage und Sachverhaltstabelle im Lagebild gliedern den Bewertungstext: Kernaussage, Referenzraum, Beurteilung, Tendenz, Achsenbegründungen und Kennsätze („Neubewertung bei:“, „Handlungsrelevant bis:“ …) beginnen auf eigener Zeile oder mit Leerzeile. Die Satzanfänge kommen aus der Darstellungsdatei (`bewertung_gliederung`); gespeicherte Meldungen bleiben unverändert.
- PDF: Abschnittsüberschriften stehen nicht mehr allein am Seitenende.

## [0.4.3] – 18.10.2026

### Behoben

- PDF-Ausgabe (Meldung und Lagebild): Das Lagenradar erscheint wieder als Grafik, als Vektorzeichnung links neben den Achsenwerten. Offene Achsen sind als hohle Punkte erkennbar, nicht als Stufe 0. Rückmeldung aus einem echten Lauf.

### Geändert

- PDF: Die Überschrift eines Sachverhalts läuft über die ganze Tabellenbreite; die Radarzeile wird nicht über einen Seitenumbruch geteilt.

## [0.4.2] – 18.10.2026

### Neu

- Rollenwahl bei der Übergabe an die KI-Verdichtung: Im Übergabedialog des Lagebilds wählt man je ausgewählter Meldung „Als Eingang behandeln“ (wird verdichtet) oder „Als Vormeldung behandeln“ (wird fortgeschrieben). Vorschlag aus der Erkennung der eigenen Stelle; nicht mögliche Rollen sind gesperrt und begründet (z. B. fremdes Schema nur als Eingang). Die Rolle bleibt beim Ab- und Wiederanwählen erhalten, gilt nur für den Auftrag und ändert die Originalmeldung nicht. Zusammenfassung mit Hinweisen bei mehreren Vormeldungen oder ohne Eingang; bedienbar per Tastatur und Screenreader (Optionsfelder je Meldung mit Gruppenbeschriftung).
- Die gewählte Rolle wird verbindlich in die KI-Erfassung übernommen, dort als „Rolle festgelegt“ bzw. „automatisch erkannt“ angezeigt, bleibt korrigierbar und wird im Laufprotokoll je Material festgehalten (`rolleGewaehlt`).

## [0.4.1] – 18.10.2026

Korrekturen nach einem unabhängigen Code-Review (Befunde F01–F15) und Einführung der Änderungsverläufe.

### Behoben

- Zwischenstand der Meldung: Speicherung je Profil; ausstehende Speicherungen werden vor einem Profilwechsel und beim Verlassen der Seite geschrieben; verspätete Ladevorgänge eines vorher aktiven Profils werden verworfen; Speicherfehler werden angezeigt (F01).
- Fehlerhafte Meldungen bringen die Oberfläche nicht mehr zum Absturz: Prüfung der Wurzel und Rückfrage bei falschen Datentypen vor der Übernahme, sichere Textanzeige, Fehlergrenze mit Sicherung als JSON und Neubeginn (F02).
- KI-Entwürfe tragen Land und meldende Stelle des eigenen Profils; die Korrektur eines fremden Absenders wird als Warnung gemeldet (F03).
- Schemaprüfung: `$ref` mit Geschwisterbedingungen (auch `allOf`), Verweise auf boolesche Schemata, strukturelle Gleichheit für `const`, `enum` und `uniqueItems`; Differenztests gegen Ajv (F04, F11).
- Ungültige Datumsangaben in Kennsätzen (z. B. 31.02., 25:99) ergeben keine Frist mehr (F05).
- Quellenprüfung der Verdichtung: jede Eingangsmeldung braucht einen eigenen Eintrag der Kategorie A; bei mehreren Meldungen derselben Stelle zusätzlich die Uhrzeit; schwache Treffer gelten als „unsicher“ (F06).
- Eigene Stelle nur bei exakter Übereinstimmung oder über Aliasnamen (`eigene_stellen`), nicht mehr über den Namensanfang; die Einordnung als Eingang oder Vormeldung ist in der KI-Erfassung korrigierbar (F07).
- Referenzvergleich: Mindestähnlichkeit auch bei nur einem Sachverhalt je Seite, nur beidseitig vorhandene Werte zählen, fehlende Angaben gesondert (F08).
- SSE-Parser unabhängig davon, wo ein Datenpaket Zeilenenden trennt (F09).
- Profile mit unbrauchbarer Struktur (z. B. ohne Bearbeitungsschritt, ohne Pflichtrollen) lassen sich nicht mehr aktivieren (F10).
- Formular: Wahrheitswerte als Kontrollkästchen bzw. Dreifachauswahl, Auswahllisten behalten den Datentyp der Werte (F12).
- CSV-Export schützt vor Formelinterpretation in Tabellenprogrammen (F13).
- Gleichnamige Dateien aus ZIP-Archiven behalten ihren Pfad; Materialnamen in der KI-Erfassung sind eindeutig (F14).
- Profilimport: gleiche ID und Version mit anderem Inhalt gilt als Versionskonflikt; beim Ersetzen wird der alte Stand im Gerät archiviert; Zwischenstände merken sich die Profilversion (F15).

### Geändert

- Finale JSON- und PDF-Ausgabe verlangen bei Schemaabweichungen dieselbe Bestätigung.
- Grenzen beim Einlesen (Anzahl, Größe je Datei, entpackte Gesamtgröße); PDF-Größe wird vor dem Einlesen geprüft.
- Laufende KI-Anfragen werden beim Profilwechsel abgebrochen.
- Referenzvergleich: Zuordnung der Sachverhalte von Hand änderbar; gespeichert werden Prüfsumme und Inhalt der Referenzfassung, Zuordnung und Verfahrenskennung `ki-lead-vergleich/2`.

### Neu

- Änderungsverläufe für App, Spezifikation, Profilformat und Profile; Git-Tags je Version.

## [0.4.0] – 18.10.2026 (Meilenstein 4)

### Neu

- Verdichtung von Meldungen zur Meldung der nächsten Ebene: Übergabe aus dem Lagebild mit Auswahl, eigene Rolle „Verdichtung“ mit Modell und Aufwand, Arbeitsanweisung aus dem Profil (`anweisungen.verdichtung`).
- Redaktionsvermerke: Die App wertet die Eingangsmeldungen vor S1 und S2 mit dem Redaktionscheck aus und gibt das Ergebnis der KI als Arbeitshilfe mit; nach S3 prüft sie die Quellenangaben der Eingänge.
- Vergleich eines KI-Entwurfs mit einer Referenzfassung (Beurteilung, Tendenz, Ereignisarten, Kennzahlen je Radarachse ohne Gesamtwert), gespeichert im Laufprotokoll, Export als CSV und JSON.
- Zweiter Anbieter OpenAI (Responses API, Websuche, strukturierte Ausgabe, `store: false`), Modelle gpt-6-luna, gpt-6.1-sol, gpt-6-astra; Auswahl des Anbieters nach Modellkennung, Schlüssel je Anbieter.

## [0.3.0] – 18.10.2026 (Meilenstein 3)

### Neu

- Modul „Lagebild“: Meldungen als JSON oder ZIP einlesen, prüfen und gemeinsam auswerten; Übersicht mit Kennzahlen, Meldestatus aus `kontakte.json` mit Erinnerungsmail, Verteilungen; Meldungen, Sachverhalte nach Schwere, Lagenradar je Sachverhalt ohne Mittelwert, Rohtabelle.
- Redaktionscheck nach SOP-LEAD A.3–A.8 (Zeitfenster, abweichende Bewertungen mit Textbaustein, Fortschreibung, Nachlauf, Abschluss, Mehrfachmeldungen, Kernaussage, Quellen, Schema, Status).
- Ausgabe als Kopiervorlage für Word, CSV und PDF; Übergabe an die KI-Erfassung.
- Beispieldatensatz „Ilka“ (FIKTIV) im Beispielprofil, in der App ladbar.

### Nachtrag vom 18.10.2026 (3146797, lief als 0.3.0)

- Lagenradar in Kopiervorlage und PDF mit Achsen- und Stufenbezeichnung je Zeile statt nur „D1: 4“.

## [0.2.0] – 17.10.2026 (Meilenstein 2)

### Neu

- Gestufte KI-Erfassung nach LEAD mit Anthropic: S1 Gegenstand und SOP-Auswahl mit Bestätigung, S2 Recherche und Entwurf mit Websuche und Seitenabruf, S3 Prüfung mit höchstens zwei Reparaturen; Laufprotokoll je Lauf mit Export.
- Einstellungen für Schlüssel, Modelle, Aufwand und Recherchegrenzen; Kostenschätzung nach Listenpreisen.

### Nachträge vom 17. und 18.10.2026 (liefen als 0.2.0)

- 17.10. (9263994): verweigerte Seitenabrufe werden angezeigt; Höchstlänge je abgerufener Seite; Profilvariable `kurzname`.
- 17.10. (8648e9a): Management Summary mit KI; Knopf „Neue KI-Erfassung“.
- 18.10. (c995bdc): Bildschirm bleibt während KI-Anfragen wach; abgerissene Verbindungen werden fortgesetzt oder neu gestellt.
- 18.10. (3633f7a): vorläufige Verdichtung von Eingangsmeldungen, Meldezeitpunkt t0, Websuche abschaltbar.
- 18.10. (b2bdd5d): S2 mit bis zu 128 000 Ausgabetoken und Vervollständigung bei Abschneiden; t0 mit Uhrzeit.
- 18.10. (8cb1dce): Management Summary als eine konsolidierte Leitungsfassung.

## [0.1.0] – 17.10.2026 (Meilenstein 1)

### Neu

- Web-Kern ohne KI: Profilpakete, Meldungsmaske aus Schema und Darstellungsdatei, Schemaprüfung ohne Codeerzeugung, Quellen- und Kennsatzprüfung, Migration, Ausgabe als JSON, PDF und Kurzfassung, Profilverwaltung.
- Beispielprofil „LEAD-Beispiel – Koordinierungsstelle“, Musterprofil, fiktiver Datensatz „Ilka“.

### Nachtrag vom 17.10.2026 (6bfa6fe)

- Autorenname im Kodierleitfaden des Beispielprofils korrigiert.

[0.4.11]: https://github.com/pereirawolf/ki-lead/compare/90ab407...main
[0.4.10]: https://github.com/pereirawolf/ki-lead/compare/99403c0...90ab407
[0.4.9]: https://github.com/pereirawolf/ki-lead/compare/40cd5a9...99403c0
[0.4.8]: https://github.com/pereirawolf/ki-lead/compare/89bfa77...40cd5a9
[0.4.7]: https://github.com/pereirawolf/ki-lead/compare/6636068...89bfa77
[0.4.6]: https://github.com/pereirawolf/ki-lead/compare/ea3a8a3...6636068
[0.4.5]: https://github.com/pereirawolf/ki-lead/compare/68ff2da...ea3a8a3
[0.4.4]: https://github.com/pereirawolf/ki-lead/compare/9f8dca1...68ff2da
[0.4.3]: https://github.com/pereirawolf/ki-lead/compare/9f8ae9f...9f8dca1
[0.4.2]: https://github.com/pereirawolf/ki-lead/compare/1704922...9f8ae9f
[0.4.1]: https://github.com/pereirawolf/ki-lead/compare/a6ed060...1704922
[0.4.0]: https://github.com/pereirawolf/ki-lead/compare/3146797...a6ed060
[0.3.0]: https://github.com/pereirawolf/ki-lead/compare/8cb1dce...3146797
[0.2.0]: https://github.com/pereirawolf/ki-lead/compare/6bfa6fe...8cb1dce
[0.1.0]: https://github.com/pereirawolf/ki-lead/tree/6bfa6fe
