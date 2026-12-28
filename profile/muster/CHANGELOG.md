# Änderungsverlauf Vorlage – eigene Organisation

Profil-ID `muster.einsatzstelle` (bis 0.4.0 „Musterprofil – Einsatzstelle (leer)“). Inhalte unter CC0 1.0 und CC BY 4.0 nach Wahl, siehe `LICENSE-CONTENT`, Nr. 2c; die Vorlage darf ohne Namensnennung übernommen werden. Versionierung wie im Beispielprofil beschrieben (Semantic Versioning, Prüfsumme je Stand). Bei Übernahme `herausgeber` und `lizenz` in `profil.json` selbst setzen.

## 1.8.1 – 29.12.2026

Grundlage: wie Beispielprofil 2.17.0. Dritte Stelle: nur Beschriftung und Hinweis.

- **Darstellungsdatei:** „Skalendivergenz und Einordnung“ statt „Einordnung des Radarbilds“, mit passender Frage.

## 1.8.0 – 28.12.2026

Grundlage: Rückmeldung des Herausgebers vom 28.12.2026 zu den vier Analysebereichen, Umfang am selben Tag freigegeben. Zweite Stelle: geänderte Darstellungsdatei; Schema unverändert, bestehende Meldungen bleiben gültig.

- **Darstellungsdatei:** die vier Analysebereiche als eigene Abschnitte hintereinander; Rolle `sv_analysefelder` mit dem Block `handlungsbedarf` (Profilformat 1.44).

## 1.7.0 – 27.12.2026

Grundlage: Entscheidungen des Herausgebers vom 21.11. und 27.12.2026 zur aufgeräumten Erfassung, zweiter Teil. Zweite Stelle: geänderte Darstellungsdatei; Schema unverändert.

- **Darstellungsdatei, Sachverhalt in Abschnitten:** Offen steht nur die Bezeichnung. Grunddaten, Lage und Auswirkungen, Art und Lageprofil, Bewertung, Maßnahmen und Empfehlungen sowie Kennzahlen und Zeitstrahl öffnen sich einzeln und nennen zugeklappt ihren Inhalt; Kennung, Bezug und Modulfassung stehen unter „Technische Angaben“. Freiwillige Felder in Analyse, Bewertung und Handlungsbedarf öffnen sich bei Bedarf (Blöcke nach Profilformat 1.43).
- **Darstellungsdatei, Hinweise:** Am Feld steht eine kurze Frage (`hinweis`), der übrige bisherige Text unverändert unter „Mehr dazu“ (`schreibhilfe`).
- **Darstellungsdatei, Fehlanzeige:** Sie folgt aus der Eingangsfrage „Gibt es etwas zu melden?“ statt aus einer eigenen Zeile; ihr Hinweis nennt deshalb nicht mehr, wann sie gilt.

## 1.6.0 – 27.12.2026

Grundlage: Entscheidungen des Herausgebers vom 27.12.2026 zur aufgeräumten Erfassung. Zweite Stelle: geänderte Darstellungsdatei; Schema unverändert.

- **Darstellungsdatei, Schritt 1 „Absender und Zeitpunkt“** (bisher „Meldungsmetadaten“): Blöcke nach Profilformat 1.42. Absender und Meldezeitpunkt stehen vorbelegt als Text mit „Ändern“; Meldezeitraum, Berichtsraum, Bezug zu einer früheren Meldung und Technische Angaben (Zeitzone, Stellenkennung, Kennung der Fassung) öffnen sich bei Bedarf.
- **Darstellungsdatei, Fehlanzeige:** steht im Schritt „Ereignisse und Sachverhalte“ über der Liste statt in Schritt 1.

## 1.5.1 – 25.12.2026

Grundlage: Befunddatei `ki-lead-befund_offen_2026-W52.json` (Sammellauf offener Befunde KW 52/2026, Commit `90472f3`), vom Herausgeber am 25.12.2026 freigegeben: GK-2026-W51-03, -04 und -10. Dritte Stelle: berichtigte Feldhinweise.

- **Darstellungsdatei:** Hinweise ohne Verweise auf Lagenradar, D6 und Bevölkerungsschutz, die die Vorlage nicht führt (GK-2026-W51-10); Hinweis zur Kennung mit sechs Zufallszeichen (GK-2026-W51-03); „leer = unbekannt“ entfällt an Pflichtzeiten (GK-2026-W51-04).

## 1.5.0 – 22.11.2026

Grundlage: Entscheidungen des Herausgebers vom 21.11.2026 zu Nummern und Verweisen (App 0.9.11, Profilformat 1.39). Zweite Stelle: neue Eingabehilfen.

- **Darstellungsdatei:** Verweise und Nummern wie in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json`, Belege des Moduls `muster-lageprofil` aus dem Quellenverzeichnis.

## 1.4.0 – 21.11.2026

Grundlage: Rückmeldung und Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“ (App 0.9.10, Profilformat 1.38). Zweite Stelle: geänderte Darstellung.

- **Darstellungsdatei:** Reihenfolge im Sachverhalt mit dem Fachmodul (Arten, Lageprofil) zwischen Analyse und Bewertung, Kodierleitfaden in der Einleitung des Schritts verlinkt; wie in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json`.

## 1.3.0 – 21.11.2026

Grundlage: Beratung und Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“ (App 0.9.9). Zweite Stelle: neue und geänderte Eingabehilfen.

- **Darstellungsdatei:** Leitfragen, Beschriftungen, Anzeigeform weiterer Auswahlwerte (`werte`) und Einleitung des Schritts „Ereignisse und Sachverhalte“ wie in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json` und im Beispielprofil 2.4.0; Modul `muster-lageprofil` unverändert.

## 1.2.0 – 21.11.2026

Grundlage: Entscheidungen des Herausgebers vom 21.11.2026 zur Gebietssuche (App 0.9.8). Zweite Stelle: neue Eingabehilfen.

- **Darstellungsdatei:** Gebietssuche wie in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json` (Widgets `gebiet` und `gebietsname`, Hinweise zum Schlüssel).

## 1.1.2 – 21.11.2026

Grundlage: Entscheidung des Herausgebers vom 21.11.2026 (neue Radarachsen offen, Grund leer; App 0.9.7). Dritte Stelle: technische Vorgabe ohne fachliche Wirkung.

- **Modul `muster-lageprofil` und Schema:** Vorgabe `"default": "offen"` für den Status einer Achse, Schema neu zusammengestellt.

## 1.1.1 – 16.11.2026

Grundlage: Entscheidung des Herausgebers vom 16.11.2026, Zeitfelder als Wanduhrzeit (App 0.9.5). Dritte Stelle: Hinweistexte ohne fachliche Wirkung.

- **Darstellungsdatei:** Hinweise der Zeitfelder und der Zeitzone wie in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json`, ohne Austauschformat; Platzhalter der Zeitfelder und der Zeitzone entfallen.

## 1.1.0 – 14.11.2026

Grundlage: SR-2026-W46-01 bis -04 (Befunddatei `ki-lead-befund_schwesterrepos_2026-W46.json`, App 0.9.3). Zweite Stelle: neue optionale Felder, bestehende Meldungen bleiben gültig.

- **Meldungsschema** neu erzeugt aus `zusammenstellung.json` (Kernschema Nachtrag 14: Art „verhaeltnis“, Erhebung „berechnet“, optional `beobachtungszeitraum`, `bezug` und `vorlaeufig` je Kennzahl).
- **Darstellungsdatei:** Bezeichnungen und Hinweise der neuen Felder wie in der Vorlage `formate/lead-meldung-v2/beispiel/meldung.ui.json`.

## 1.0.0 – 14.11.2026

Grundlage: UP-2026-W45-06 (Paket 6 des Umstellungsplans, Umstellung der Profile auf LEAD-Meldung-v2; Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`), Entscheidung des Herausgebers vom 14.11.2026: eigenes Fachmodul statt Lagenradar. Erste Stelle: inkompatible Schemaänderung; Meldungen nach `Muster-LEAD-Meldung-v1` werden nicht überführt (Abwärtskompatibilität ist kein Ziel, die Vorlage hat keine Beispielmeldungen).

- **Meldungsschema** `LEAD-Meldung-v2` statt `Muster-LEAD-Meldung-v1`, erzeugt aus der neuen Zusammenstellung `zusammenstellung.json` (Kernschema aus `formate/lead-meldung-v2/` und eigenes Pflichtmodul) mit `npm run meldung:v2 -- schema`.
- **Eigenes Fachmodul** `module/muster-lageprofil.schema.json` 0.1: Arten der Organisation (bisher `art`) und Lageprofil mit den Achsen Raum, betroffene Personen, Dynamik (Stufen 0–3, bisher `radar`) als Objekte mit Stufe, Status, Grund, Begründung und Belegen; Muster für ein eigenes Modul (LEAD-MELDUNG-V2.md Abschnitt 9).
- **Darstellungsdatei** aus der Vorlage für v2 (`formate/lead-meldung-v2/beispiel/meldung.ui.json`) mit den Pfaden des eigenen Moduls, Radar „profil“, Kennsätzen als Beschriftungen und Dateiname mit `{absender.stelle}`.
- **Manifest:** Schemakennung, Variablen des Absenders als Pfade (`absender.stelle`, `absender.ebene` „Einsatzstelle“, `absender.gebiet.name`), Beschreibung.
- **Kodierleitfaden, Arbeitsanweisung Erfassung, Teil A** 1.0: Achsen als Objekte mit Status, Begründung und Belegen; Quellen als Objekte; Handlungsbedarf als Block; Gültigkeitsstand. README zu Übernahme, Kennsätzen, Zeitstrahl und Kennung nachgezogen.

## 0.8.1 – 11.11.2026

Grundlage: Entscheidung des Herausgebers vom 11.11.2026 zur Darstellung der Schrittleiste (Grunddesign 1.7, Regel LD-T05; App 0.7.17). Dritte Stelle: nur Beschriftung der Oberfläche, Feldnamen, Schema, Arbeitsanweisungen, Kodierleitfaden und SOPs unverändert.

- **Darstellungsdatei** (`meldung.ui.json`): Schrittname „Prüfen und Exportieren“ (bisher „Prüfen & Exportieren“).

## 0.8.0 – 05.11.2026

Grundlage: Entscheidung des Herausgebers vom 05.11.2026 nach dem Anbietervergleich vom 04.11.2026 (AV-2026-W45-01 bis -03) und seiner Folgereihe vom 05.11.2026 (drei interne Erfassungsläufe mit demselben Material, sechs Sachverhalte, ohne Recherche: Läufe 20261105-141838-pyor, -143746-5iuf, -150440-l8af). Material, Laufprotokolle und Inhalte der Läufe bleiben intern; hier stehen nur Kenndaten. Zweite Stelle, weil sich die Modellvorgabe des Profils ändert; Regeln, Schema, Darstellungsdatei und Inhalte bleiben unverändert.

- **Modellvorgabe:** `modelle.vorverarbeitung` jetzt `claude-sonnet-5-5` (bisher `claude-haiku-5-5`), wie Standard-Profil und Vorgabe der App seit App 0.7.13; Aufwand nach der Vorgabe der App „mittel“. Erfassung und Verdichtung unverändert. Einzelheiten im [App-Verlauf](../../CHANGELOG.md).

## 0.7.0 – 30.10.2026

Anlass: Befund ZS-2026-W44-07 (Sammelbefunddatei `ki-lead-befund_offen_2026-W44.json`), vom Herausgeber am 30.10.2026 freigegeben (volles Gerüst).

- Schema: optionales Feld `zeitstrahl` auf Meldungsebene, je Sachverhalt optional `kennung` (Muster `Präfix-JJJJMMTT-XXXX` oder leer) und `bezug` (Liste gültiger Kennungen). Bestehende Meldungen bleiben gültig.
- Darstellungsdatei: Rollen `zeitstrahl`, `sv_kennung`, `sv_bezug`; Schritt „Quellen“ mit dem Zeitstrahl; Felder mit den Widgets `zeitstrahl`, `kennung`, `kennungen`; Abschnitte `kennung` (ohne Länderliste, Standardpräfix „SV“) und `zeitstrahl` mit den Typen des Beispielprofils (Profilformat 1.23).
- README: Abschnitt „Zeitstrahl, Kennung und Bezug“.

## 0.6.1 – 27.10.2026

Anlass: Befund TP-2026-W44-31 der technischen Prüfung, vom Herausgeber am 26.10.2026 mit Maßgabe freigegeben.

- Arbeitsanweisung Erfassung 0.5.2: Abschnitt „Auftrag“ ohne `{{auftrag.*}}` und `{{jetzt}}`; Auftragsangaben und Bearbeitungszeitpunkt setzt die App im Steuerungsblock, laufabhängige Aussagen gehören dorthin. Die Anweisung bleibt damit unverändert je Lauf und wird gecacht. Die Platzhalter gelten für eigene Fassungen weiter, werden aber nicht mehr empfohlen (docs/PROFILFORMAT.md). Gültigkeitsstand in Teil A fortgeschrieben.

## 0.6.0 – 27.10.2026

Anlass: Befund TP-2026-W44-27 der technischen Prüfung, vom Herausgeber am 26.10.2026 freigegeben (Kennsatz-Schlüssel verbindlich).

- Darstellungsdatei: Kennsätze `handlungsrelevant` („Handlungsrelevant bis:“), `aenderung` („Änderung zur Vormeldung:“) und `abweichung` („Abweichende Bewertung:“) ergänzt. Sie sind seit Profilformat 1.20 Pflicht; die App wertet sie für Fristen, Änderungsvermerke und abweichende Bewertungen aus und warnt beim Laden, wenn einer fehlt. Bisher lief der Redaktionscheck mit der Vorlage für diese Kennsätze still auf Ersatztexte der App oder gar nicht. Die Texte sind Vorschläge wie im Beispielprofil und können bei der Übernahme angepasst werden; dann auch Arbeitsanweisung und Kodierleitfaden angleichen.
- README: Abschnitt „Kennsätze“.

## 0.5.1 – 26.10.2026

Anlass: Befund KP-2026-W44-11, vom Herausgeber am 26.10.2026 freigegeben.

- Arbeitsanweisung Erfassung 0.5.1: Abschnitt 3 nennt den Ablauf bei „Recherche durchführen“ (zuerst die bestätigten Pflichtsuchen, dann Recherche im Rahmen der Recherchetiefe) und einen Platzhalter für den Mindestumfang je Sachverhalt; Gültigkeitsstand in Teil A fortgeschrieben.

## 0.5.0 – 24.10.2026

Anlass: Befunde KP-2026-W43-58 und -60 der Lizenzprüfung, vom Herausgeber am 24.10.2026 freigegeben.

- Umbau zur **Vorlage – eigene Organisation**: alle Bestandteile eines Profilpakets als Gerüst mit Platzhaltern in eckigen Klammern; Profil-ID, Schema und Schemakennung `Muster-LEAD-Meldung-v1` unverändert, gespeicherte Meldungen bleiben gültig.
- Manifest: `herausgeber` „[Herausgeber]“, `lizenz` „CC0-1.0“, `ebene`, `referenzraum` und Variablen als Platzhalter, neue Variablen `kurzname`, `meldetakt`, `lageprodukt`; SOP-Sammlung mit gemeinsamem Teil `teil-a`.
- Neu: `sop/A_Gemeinsame-Regeln.md` (Teil A mit Gültigkeitsstand, A.1–A.5), `sop/teil-b/B01_lageart.md` (Dach-SOP als Inhaltsgerüst mit YAML-Kopf und den fünf Abschnitten des Beispielprofils), `README.md` (Übernahme in vier Schritten, Hinweis auf die Standardfassungen für Verdichtung und Kurzfassung).
- Arbeitsanweisung Erfassung und Kodierleitfaden: Fassung 0.5, Gliederung wie im Beispielprofil mit Platzhaltern; Kodierleitfaden mit Stufentexten und Quellenkategorien aus der Darstellungsdatei.
- Darstellungsdatei: Titel „Lagemeldung (Vorlage)“, Untertitel angepasst; sonst unverändert.

## 0.4.0 – 23.10.2026

- Kodierleitfaden: Belegregel statt Vorsichtsregel bei zwei passenden Stufen, wie im Beispielprofil (KP-2026-W43-50).
- Kodierleitfaden und Arbeitsanweisung tragen eine Fassungszeile („Musterfassung · Fassung 0.4 vom 23.10.2026“); die Fassungsangabe ist für versionierte fachliche Regelwerke Pflicht (KP-2026-W43-51).

## 0.3.0 – 21.10.2026

- Modellvorgabe `modelle.erfassung` jetzt `claude-opus-5-5` wie im Beispielprofil 1.10.0 (Testreihe der KI-Modelle vom 20.10.2026, siehe App-Verlauf 0.4.21).

## 0.2.0 – 19.10.2026

- Darstellungsdatei: Quellenkategorie `B` (Betreiber, Angaben zum eigenen Betrieb) und Quellenpriorität `quellen.rangfolge` A > B > W > M > P; „P“ heißt jetzt „sonstige private Quellen“.

## 0.1.0 – 17.10.2026

- Erstfassung (07b9f29): schlankes Schema ohne Länderliste und Freigabeblock, Darstellungsdatei, Arbeitsanweisung und Kodierleitfaden als Mindestumfang eines Profilpakets.
