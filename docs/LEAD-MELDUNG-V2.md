# LEAD-Meldung v2 – Meldungsformat (Entwurf)

Formatfassung 2.0 vom 01.11.2026, **Entwurf zur fachlichen Abnahme** · Heiko Pereira Wolf · Änderungen am Ende unter „Änderungsverlauf“

Schemakennung `LEAD-Meldung-v2`. Dateien: [formate/lead-meldung-v2/](../formate/lead-meldung-v2/README.md). Werkzeug: `npm run meldung:v2` ([scripts/lead-meldung-v2.mjs](../scripts/lead-meldung-v2.mjs)); die Umsetzung teilen App und Werkzeug seit App 0.7.0 in [src/kern/meldung-v2.js](../src/kern/meldung-v2.js).

**Stand:** Seit App 0.9.0 (UP-2026-W45-06, Paket 6) arbeiten die mitgelieferten Profile `lead-beispiel` (2.0.0), `lead-thueringen` (2.0.0) und `muster` (1.0.0) mit v2 (Abschnitt 10); `LEAD-Meldung-v1` liest die App weiter und überführt es beim Einlesen. Seit App 0.7.0 (UP-2026-W45-02) liest die App v2: Überführung beim Einlesen, Grundform für Eingänge und Referenzprüfung in Lagebild, Prüfschritt und KI-Erfassung. Seit 0.7.3 (UP-2026-W45-03) erfasst und gibt sie v2 aus: Maske mit Listen von Objekten, Werten oder null und Radarachsen als Objekten; PDF, Kopiervorlage und Rohtabelle erzeugen Quellenverzeichnis, Zeitstrahl und Kennzahlen aus den Feldern; Vorlage der Darstellungsdatei in `formate/lead-meldung-v2/beispiel/meldung.ui.json`. Seit 0.8.0 (UP-2026-W45-04) erzeugt die KI-Pipeline v2: Ausgabeschema für die KI ohne Bedingungen (Abschnitt 9), Nachbearbeitung, Kennungsvergabe, Zeitstrahl und Entstehung durch die App, Übernahme aus Kennzahlen-Bausteinen über das Modul `lead-baustein` (Abschnitt 7). Seit 0.8.2 (UP-2026-W45-05) führen Lagebild und Verdichtung Kennzahlen-Bausteine als Material mit einer Rechenhilfe der App; bei der Übernahme kennzeichnet die App den Raum eines Bausteins, dessen Raum ein Land ist, als erfassten Ausschnitt. Seit 0.9.3 (SR-2026-W46-01 bis -06) kennen Kernschema und Referenzprüfung Verhältniswerte, berechnete Werte, Beobachtungszeitraum, Bezugsgröße und Vorläufigkeit einer Kennzahl (Abschnitt 4.3); die Rechenhilfe summiert Verhältniswerte und berechnete Werte nie und trennt Beobachtungszeiträume. Seit 0.8.3 (UP-2026-W45-06, Teil App) liest der Redaktionscheck die Felder (Fristen, abweichende Bewertungen, Abschluss, Änderung, Neubewertung, Handlungsbedarf, Hinweis „Kennzahl als Beleg prüfen“), das Kernschema kennt die sachverhaltsübergreifende Lage (Abschnitt 2), und ein Profil kann für eingehende Meldungen der eigenen Schemakennung ein weiter gefasstes Eingangsschema nennen (Abschnitt 9). Abwärtskompatibilität zu v1 ist ausdrücklich kein Ziel (Vorgabe des Herausgebers vom 01.11.2026); v1-Meldungen werden einmalig überführt (Abschnitt 11).

**Anlass:** Die Regeln der LEAD-Systematik (Kodierleitfaden, SOP-LEAD Teil A) sind differenzierter als das Datenmodell von v1. Quellenverzeichnis und Zeitstrahl sind dort Zeichenketten; Fristen, Bewertungsgründe, Radarbegründungen, abweichende Bewertungen und Änderungen stehen als Kennsätze im Fließtext und werden von der App aus Satzanfängen rekonstruiert (`src/kern/quellen.ts`, `zeitstrahl.ts`, `kennsaetze.ts`). Eine finale v1-Meldung besteht die Schemaprüfung auch mit leeren Analysefeldern, leerem Quellenverzeichnis und leerem Freigabeblock. v2 macht das, was die Regeln bereits verlangen, eindeutig darstellbar und prüfbar, ohne den Erfassungsaufwand über das fachlich Verlangte zu heben.

**Grundlagen des Entwurfs:** Vorschläge im Chat vom 31.10.2026, eine unabhängige Prüfung durch eine andere KI vom 31.10.2026 (Stand `4d148d1`) und der Austauschvertrag [AUSTAUSCH.md](AUSTAUSCH.md) 0.1. Was übernommen, angepasst oder verworfen wurde, steht in Abschnitt 12.

---

## 1. Grundsätze

1. **Ein Ort je Angabe.** Was strukturiert erfasst wird (Quellen, Zeitstrahl, Radar, Maßnahmen, Empfehlungen, Fristen, Kennzahlen, Kennsätze), steht nur dort. Lesbare Absätze und Kennsätze erzeugt die Darstellung daraus. Freitext ordnet ein, er trägt keine zweite Fassung von Status, Adressat oder Termin.
2. **Kern und Fachmodule.** Der Kern gilt für jede Meldung nach LEAD-Systematik (Identität, Absender, Zeit und Raum, Quellen, Sachverhalte mit Analyse, Bewertung und Handlungsbedarf, Freigabe, Entstehung). Fachliches wie Ereigniskatalog und Lagenradar steht in Modulen mit eigener Kennung und Fassung (Abschnitt 7).
3. **Wertzustände.** Ein leerer Wert vertritt nicht mehrere fachliche Zustände:

   | Zustand | Darstellung |
   |---|---|
   | nicht erhoben, nicht bearbeitet | optionales Feld fehlt |
   | unbekannt, keine tragfähige Angabe | `null` (Zeitangaben, Stufen, Richtungen, Zugang, Kennzahlwert) |
   | noch nicht geschrieben | leerer Text `""` (nur Textfelder, nur im Entwurf zulässig, wo der Text Pflicht ist) |
   | nicht zutreffend | nur wo fachlich definiert: Radarachse `offen` mit `offen_grund` `kein_bezugsgegenstand` |
   | belegter Nullwert | Zahl `0` bzw. Radarstufe 0 mit Beleg |
   | kein meldepflichtiger Sachverhalt | Block `fehlanzeige` mit Umfang, Zeitraum und Erklärung, ohne Sachverhalt |

4. **Zeit.** Zeitpunkte nach RFC 3339 mit UTC-Versatz (`2026-10-14T10:30+02:00`); ein Kalendertag ohne Uhrzeit (`2026-10-14`) gilt in der Zeitzone der Meldung (`zeitzone`, IANA). Eine Uhrzeit steht nur, wenn sie belegt ist. Getrennt geführt werden: Meldezeitpunkt (t0), Ereigniszeit (Zeitstrahl, Eintritt), Datenstand (Quelle, Kennzahl), `bekannt_seit` (erstes Bekanntwerden) und `erstmals_gemeldet` (erste eigene Meldung mit der Zeitstrahlzeile, bisher „Kenntniszeit“).
5. **Identität.** Jede Meldungsfassung hat eine `meldung_id` (UUID, empfohlen Version 7). Eine freigegebene Fassung bleibt unverändert; Fortschreibung und Berichtigung erzeugen eine neue Fassung mit eigener ID und `beziehungen`. Sachverhalte behalten ihre lesbare `kennung` über Fortschreibungen; ein `bezug` kann Kennung und Meldungsfassung gemeinsam nennen.
6. **Drei Prüfebenen.** (1) Schema: Struktur, Datentypen, Werte, Vollständigkeit je Status. (2) Referenzprüfung: Verweise und Konsistenz, die ein JSON-Schema nicht ausdrücken kann. (3) Mensch: Inhalt und Freigabe. Eine bestandene Prüfung auf Ebene 1 oder 2 belegt nicht den Inhalt (SOP-LEAD A.5).
7. **Lesbarkeit bleibt.** Die vier Analysebereiche der Meldevorlage bleiben erhalten: drei als Texte, „Maßnahmen & Handlungsempfehlungen“ als Block `handlungsbedarf`. Belege stehen im Text weiter als `[Qn]`; die Referenzprüfung löst jeden Verweis gegen das Quellenverzeichnis auf.

## 2. Aufbau einer Meldung

| Feld | Pflicht | Inhalt |
|---|---|---|
| `schema` | ja | `"LEAD-Meldung-v2"` (Hauptversion; gleiche Hauptversion ist ohne Umbau lesbar) |
| `fassung` | ja | Formatfassung, `"2.0"` |
| `meldung_id` | ja | UUID dieser Meldungsfassung |
| `beziehungen` | – | `[{art: "fortschreibung_von" \| "berichtigung_von", meldung_id}]`; Fortschreibung = neuer Stand derselben Stelle, Berichtigung = ersetzt eine Fassung desselben Stands |
| `status` | ja | `entwurf`, `zur_freigabe`, `freigegeben`, `zurueckgezogen` |
| `absender` | ja | `stelle`, optional `stelle_id`, `ebene` (Bund, Land, Kreis, Gemeinde, Einsatzstelle, Betreiber, Sonstige), `gebiet {name, schluessel}`; ersetzt `land` bzw. `kreis` und `meldende_stelle` |
| `berichtsraum` | – | Raum des Meldungsauftrags: `beschreibung`, `gebiete[]` |
| `meldezeitpunkt` | ja | t0 mit Versatz; im Entwurf `null` zulässig |
| `zeitzone` | ja | IANA, z. B. `Europe/Berlin` |
| `meldezeitraum` | ja | `von`, `bis` (Tag oder Zeitpunkt, `null` = unbekannt) |
| `quellen` | ja | Liste der Quellen (Abschnitt 5) |
| `sachverhalte` | ja | Liste der Sachverhalte (Abschnitt 3); leer nur bei `fehlanzeige` |
| `fehlanzeige` | – | `umfang`, `zeitraum {von, bis}`, `erklaerung`; schließt Sachverhalte aus |
| `uebergreifende_lage` | – | sachverhaltsübergreifende Lage (seit Nachtrag 11): `kernaussage` (Pflicht), `sachverhalte[]` (Kennungen dieser Meldung; fehlt die Liste, gilt sie für alle), `handlungsbedarf` (wie Abschnitt 4.2), `offene_fragen[]` (offene Fragen und Entscheidungsbedarfe), `erlaeuterung`; nur für Angaben, die keinem einzelnen Sachverhalt zuzuordnen sind, nicht neben einer Fehlanzeige |
| `module` | – | Meldungsmodule für Angaben, die für die ganze Meldung gelten, Schlüssel = Modulkennung (Abschnitt 7) |
| `freigabe` | ja | `erfasst`, `freigegeben`: je `{name, funktion?, hz?, zeitpunkt}` |
| `entstehung` | ja | Herkunftsnachweis (Abschnitt 6) |

**Gebietsschlüssel** (`schluessel`, optional): in Deutschland der amtliche Schlüssel in Ziffern nach dem Gemeindeverzeichnis GV-ISys der Statistischen Ämter des Bundes und der Länder: Land 2-stellig (`16`), Regierungsbezirk 3-stellig, Kreis 5-stellig (`16072`), Gemeinde 8-stellig als Amtlicher Gemeindeschlüssel (`16072018`). So liegt jedes Gebiet am Präfix erkennbar in seinem übergeordneten (16 ⊃ 16072 ⊃ 16072018). Staaten tragen ISO 3166-1 (`DE` für den Bund, `CZ`). Länder nach ISO 3166-2 (`DE-TH`) und der 12-stellige Regionalschlüssel bleiben zulässig und werden beim Vergleich umgerechnet (`DE-TH` → `16`; Regionalschlüssel ohne die Stellen des Gemeindeverbands); neu erfasste Meldungen tragen die Ziffern (Regel seit Nachtrag 16; die Beschreibung im Kernschema folgt mit der nächsten Änderung des Kernschemas, damit Thessa und KSNV nicht allein dafür neu pinnen). Nicht jeder Wirkungsraum folgt Verwaltungsgrenzen; dafür steht `raum.beschreibung`, und ein Gebiet darf ohne Schlüssel stehen.


**Auswertung im Lagebild (seit App 0.9.14, KL-2026-W49-01):** Das Lagebild erkennt Fortschreibung und Berichtigung an `beziehungen` und `meldung_id`, nicht am jüngsten Zeitstempel. Ein Sachverhalt einer Fassung ist überholt, sobald eine nachfolgende Fassung (auch über mehrere Glieder) denselben Sachverhalt (`kennung`) enthält; ein Sachverhalt ohne gültige Kennung, sobald die Fassung einen Nachfolger hat. Überholte Fassungen bleiben erhalten und eingeklappt sichtbar; Übersicht, Zählungen, Lagenradar, Ausgaben und Redaktionscheck beruhen auf den aktuellen Ständen, die Übergabe an die KI-Verdichtung wählt ganz überholte Fassungen nicht vor. Eine Fortschreibung ist eine vollständige Meldung; ein Gesamtstand aus Änderungen wird nicht zusammengesetzt. Was sich nicht eindeutig auflösen lässt, meldet der Redaktionscheck als Kettenbefund: gleiche `meldung_id` mit anderem Inhalt (der Zeitstempel `entstehung.erstellt` zählt nicht), zwei Fortschreibungen derselben Vormeldung, Fortschreibung einer berichtigten Fassung, beide Beziehungsarten in einer Meldung, Fortschreibung durch eine andere Stelle, Folgemeldung nach Abschluss, ein Sachverhalt, den die Folgemeldung nicht mehr enthält (er bleibt aktuell), und Kreisbezüge (`src/lagebild/fassungen.ts`).
## 3. Sachverhalt

| Feld | Pflicht | Inhalt |
|---|---|---|
| `kennung` | ja | `Präfix-JJJJMMTT-Zufall` (Kodierleitfaden 8.1; bei Betreibern Präfix `KRITIS-` mit Kürzel, [AUSTAUSCH.md](AUSTAUSCH.md) Abschnitt 9); Zufallsteil 4–8 Zeichen, neu vergebene Kennungen 6 Zeichen (KI-Erfassung und, seit App 0.9.14, Maske; OB-2026-W49-01); im Entwurf auch `""` oder Platzhalter `NEU-n` |
| `bezug` | – | `[{kennung, meldung_id?, art?: verdichtung \| teilung \| zusammenfuehrung}]` |
| `bezeichnung` | ja | Kurztitel |
| `eintritt` | ja | `{zeit, genauigkeit: belegt \| ungefaehr \| unbekannt}`; `unbekannt` verlangt `zeit: null` |
| `bekannt_seit` | – | erstes Bekanntwerden, nicht der Beginn |
| `raum` | ja | `beschreibung` (bisher `ort`), `gebiete[]` |
| `analyse` | ja | `lage_ereignis`, `risiken_auswirkungen`, `abhaengigkeiten_interdependenzen` (Texte mit `[Qn]`) |
| `bewertung` | ja¹ | Abschnitt 4.1 (bisher `sofort`) |
| `handlungsbedarf` | ja | Abschnitt 4.2 (bisher `analyse.massnahmen_empfehlungen` und Kennsatz „Handlungsrelevant bis:“) |
| `kennzahlen` | – | Abschnitt 4.3 |
| `zeitstrahl` | – | Abschnitt 5.2 (bisher meldungsweite Zeichenkette) |
| `module` | ja | Fachmodule, Schlüssel = Modulkennung (Abschnitt 7) |

¹ Außer bei `absender.ebene` „Betreiber“: Die Bewertung setzt die verarbeitende Stelle in ihrem eigenen Sachverhalt, dem sie die Betreibermeldung zuordnet ([AUSTAUSCH.md](AUSTAUSCH.md), Abschnitt 9). Fehlt der Block, ist keine Bewertung erhoben (Abschnitt 1 Nr. 3); ist er vorhanden, gelten die übrigen Regeln (seit KL-2026-W45-01).

## 4. Bewertung, Handlungsbedarf, Kennzahlen

### 4.1 Bewertung

| Feld | Inhalt | bisher |
|---|---|---|
| `kernaussage` | Bedeutung für den Bevölkerungsschutz, Veränderung, Prüf- oder Abstimmungsfrage (A.4) | erste Zeile `Kernaussage:` |
| `referenzraum` | Raum, für den bewertet und kodiert wird | Zeile `Referenzraum:` |
| `beurteilung` | `{stufe: geringfügig \| erheblich \| kritisch \| null, begruendung}` | `sofort.beurteilung` und Fließtext |
| `tendenz` | `{richtung: Entspannung \| Stabilisierung \| Verschärfung \| null, bezug, begruendung}`; `bezug` = Bezugsraum und Zeitfenster | `sofort.tendenz` und Fließtext |
| `erlaeuterung` | Achsendivergenzen, Einordnung | übriger Bewertungstext |
| `aenderung_zur_vormeldung` | wesentliche Änderung bei Fortschreibung (A.8.1) | Kennsatz `Änderung zur Vormeldung:` |
| `neubewertung_bei` | `[{indikator, stand?: neu \| veraendert \| unveraendert \| nicht_ueberpruefbar}]` | Kennsatz `Neubewertung bei:` |
| `abweichende_bewertungen` | `[{stelle, stufe, grund, ursache?, klaerend?, quellen}]` (A.7.2) | Kennsatz `Abweichende Bewertung:` |
| `erkenntnislage` | `{luecken[], widersprueche[{gegenstand, beschreibung, quellen}]}`; ungeklärte Widersprüche bleiben mit beiden Angaben sichtbar | Fließtext |
| `abschluss` | `{ende, offene_punkte, nachsorge}` (A.8.2) | Kennsatz `Abschluss im Lagebild:` |

Die Beurteilung wird eigenständig begründet, nicht aus dem höchsten Radarwert abgeleitet (Kodierleitfaden Abschnitt 4). Erkenntnislage und D7 bleiben getrennt: D7 bewertet die Informationslage der befassten Stellen.

### 4.2 Handlungsbedarf

| Liste | Felder | Regel |
|---|---|---|
| `massnahmen` | `id` (M1 …), `gegenstand`, `stelle`, `status`, `stand`, `quellen` | Status nach SOP-LEAD A.4: geplant, angefordert, angeordnet, begonnen, umgesetzt, wirksam (nur mit Wirkungsbeleg), beendet |
| `empfehlungen` | `id` (E1 …), `adressat`, `auftrag`, `anlass?`, `termin`, `bedingung?`, `quellen` | ohne belegten Termin `termin: null` und Bedingung oder nächster Prüfanlass; eine Empfehlung wird erst durch eine Entscheidung zur Maßnahme |
| `fristen` | `id` (F1 …), `bis`, `aufgabe`, `adressat`, `bedingung?`, `grundlage`, `empfehlung?`, `quellen` | zeitgebundener Handlungsbedarf (bisher `Handlungsrelevant bis:`, A.7.3); `grundlage` sagt, woraus die Frist folgt |
| `erlaeuterung` | Text | nur Einordnung |

Frist und Empfehlung sind verschieden: Die Frist beschreibt das Zeitfenster der Lage (etwa „Notstrom reicht bis 15.10. abends“), die Empfehlung den Auftrag an eine Stelle; `fristen[].empfehlung` verknüpft beide.

### 4.3 Kennzahlen (optional)

`id` (K1 …), `gegenstand`, `einheit` (Personen, Haushalte, Anschlüsse, Betten, „%“, „je 1 000 Einwohner“ … – nicht ineinander umetikettieren), `art` (Mengen: `bestand`, `kumuliert`, `kapazitaet`, `bedarf`, A.9.1; `verhaeltnis`: Index, Anteil, Rate oder Niveau relativ zu einer Bezugsgröße, nie summierbar), `wert` (Zahl oder `null`), `bandbreite {von, bis}`, `mindestwert`, `erhebung` (`gezaehlt`, `amtlich_gemeldet`, `geschaetzt`, `hochgerechnet`, `prognostiziert`, `berechnet`: aus Werten einer Quelle nach einer Rechenvorschrift abgeleitet, nicht summierbar), `raum`, `datenstand`, optional `beobachtungszeitraum {von, bis}` (Kalendertage; der Zeitraum, auf den sich der Wert bezieht, etwa ein Monat oder eine Kalenderwoche, getrennt vom Datenstand), optional `bezug {gegenstand, wert, einheit, beobachtungszeitraum}` (Bezugsgröße eines Verhältniswerts, etwa die Baseline eines Niveaus; nur `gegenstand` Pflicht), optional `vorlaeufig` (vorläufiger Wert der Quelle; fehlt = keine Angabe), `teilmenge_von`, `quellen`. Felder seit Nachtrag 14 (SR-2026-W46-01 bis -04, Vorschlag aus STATIS-LEAD).

Kennzahlen machen unzulässige Summen erkennbar (Einheit, Zeitbasis einschließlich Beobachtungszeitraum, Teilmenge, Erhebungsart, Verhältniswert), ersetzen aber nicht die Zählregeln der SOPs: Ob zwei Gruppen überschneidungsfrei sind, bleibt eine fachliche Feststellung.

## 5. Quellen und Zeitstrahl

### 5.1 Quelle

| Feld | Pflicht | Inhalt |
|---|---|---|
| `id` | ja | `Q1`, `Q2` … in der Reihenfolge der ersten Nennung; bei einer Fortschreibung behalten die Quellen der eigenen Vormeldung ihre ID, neue Quellen erhalten die nächste freie (Kodierleitfaden Abschnitt 5) |
| `kategorie` | ja | Buchstabe nach dem Kodierleitfaden des Profils (Rolle der Quelle für die Aussage); das Profil legt die zulässigen fest |
| `herausgeber`, `titel` | ja | |
| `veroeffentlicht` | – | Tag oder Zeitpunkt |
| `url` | – | |
| `zugriff` | ja | Tag des Abrufs, `null` = nicht angegeben |
| `datenstand` | – | Stand der Angaben, getrennt vom Veröffentlichungsdatum |
| `zugang` | ja | `oeffentlich`, `paywall`, `behoerdenintern`, `betriebsintern` (nicht öffentliche Unterlagen eines Betreibers, die die meldende Stelle selbst führt), `eingangsmaterial`, `eingangsmeldung`, `nicht_ausgewertet`, `null` |
| `meldung_id` | – | bei Eingangsmeldungen die verwendete Fassung |
| `ursprung` | – | Ursprungsquelle(n), wenn diese Quelle eine Angabe nur weiterverbreitet; Weiterverbreitungen sind keine unabhängige Bestätigung |
| `anmerkung` | – | |

Kategorie (Herkunft bzw. Rolle), Zugang und Aussagekompetenz sind verschiedene Dinge: Die Kategorie belegt keine Aussage, die Aussagekompetenz hängt an der konkreten Aussage (Kodierleitfaden Abschnitt 5) und bleibt eine Regel, kein Feld.

### 5.2 Zeitstrahl je Sachverhalt

`id` (`Z1` …, eindeutig in der Meldung), `zeit` (Ereigniszeit), `typ` (Ereignis, Warnung, Maßnahme, Wendepunkt, Wiederherstellung, Bewertung, Berichtigung), `text` (ein Satz ohne Verweis), `quellen` (Pflicht außer bei „Bewertung“), `erstmals_gemeldet` (setzt die App: die KI-Erfassung und seit App 0.9.14 die Ausgabe aus der Maske, jeweils den Meldezeitpunkt t0 für Zeilen ohne Angabe; ohne t0 bleibt das Feld leer; OB-2026-W49-03), `berichtigt` (Pflicht bei „Berichtigung“). Die übrigen Regeln (nur Eingetretenes bis t0, Auswahl, Fortschreibung, Verdichtung) bleiben im Kodierleitfaden, Abschnitt 8.

## 6. Status, Freigabe, Entstehung

- `entwurf`: Pflichtfelder vorhanden, Inhalte dürfen leer sein.
- `zur_freigabe` und `freigegeben`: Absender mit Stelle und Gebiet, Meldezeitpunkt, mindestens ein Sachverhalt mit Quellenverzeichnis **oder** eine Fehlanzeige; je Sachverhalt vergebene Kennung, Bezeichnung, Lagetext, Kernaussage, Referenzraum und eine Begründung, sobald eine Beurteilungsstufe gesetzt ist; bei Betreibern Kernaussage, Referenzraum und Begründung nur, wenn `bewertung` vorhanden ist (Abschnitt 3); eine vorhandene übergreifende Lage mit nicht leerer Kernaussage. Die Referenzprüfung verlangt zusätzlich je Radarachse eine Begründung und mindestens eine Ereignisart.
- `freigegeben`: zusätzlich `freigabe.freigegeben` mit Name und Zeitpunkt. Ein Name oder Handzeichen ist kein technischer Authentizitätsnachweis.
- **Änderung nach der Freigabe** (seit App 0.9.18, EG-2026-W52-11): Die Maske ändert eine freigegebene Fassung nicht. Die erste Änderung fragt nach und legt eine neue Fassung als `entwurf` an, mit eigener `meldung_id`, leerer `freigabe` und genau einem Verweis in `beziehungen`: `berichtigung_von` (gleicher Stand) oder `fortschreibung_von` (neuer Stand, Meldezeitpunkt jetzt). Ist die Freigabe gezeichnet, aber noch nicht ausgegeben, entfernt eine inhaltliche Änderung nur die Zeichnung.
- `zurueckgezogen`: eine neue Fassung mit `beziehungen` `berichtigung_von`, die die frühere zurücknimmt.
- **Versand** gehört nicht mehr in die Meldung: Eine freigegebene Fassung ist unveränderlich, Versand und Empfang sind Ereignisse danach (offener Punkt 3).
- `entstehung`: `verfahren` (`manuell`, `KI-Entwurf`), `erstellt`, `werkzeug {name, version}`, `profil {id, version}`, `regelwerk {sop[{kennung, fassung?, bezeichnung?}], sammelmappe?, kodierleitfaden?, arbeitsanweisung?}`, `modelle[{stufe?, anbieter?, modell}]`, `lauf_id`, `anmerkung`, bei überführten Meldungen `migration {von, am, werkzeug, hinweise[]}`. Bisher stand das meiste als Text in `_entstehung.werkzeug`. Die KI-Kennzeichnung bleibt bei jeder Weiterverarbeitung erhalten ([KI-VERORDNUNG.md](KI-VERORDNUNG.md)).

## 7. Fachmodule

Ein Modul ist ein JSON-Schema für den Inhalt von `sachverhalte[].module.<kennung>`, mit Pflichtfeld `fassung`. Angaben, die für die ganze Meldung gelten und nicht je Sachverhalt wiederholt werden sollen (etwa Meldeanlass, Vertraulichkeit, Empfänger einer Betreibermeldung), stehen in einem **Meldungsmodul** unter `module.<kennung>` auf oberster Ebene (seit SR-2026-W45-01). Meldungsmodule folgen denselben Regeln: eigene Kennung und Fassung, Einbindung über die Zusammenstellung (Schlüssel `meldungsmodule`), unbekannte bleiben zulässig. Eine Modulkennung gehört zu genau einer Ebene. Die Zusammenstellung eines Profils (Abschnitt 9) bindet bekannte Module ein und macht sie gegebenenfalls zur Pflicht. Unbekannte Module bleiben zulässig, gelten als ungeprüft und werden nicht auf eigene Kategorien abgebildet; die Referenzprüfung nennt sie als Hinweis.

**Modul `lead-bevoelkerungsschutz` 1.0** ([Schema](../formate/lead-meldung-v2/module/lead-bevoelkerungsschutz.schema.json)):

- `ereignisarten`: Werte des Ereigniskatalogs (SOP-LEAD B01–B17), unverändert gegenüber v1; Mehrfachauswahl bei Mischlagen.
- `lagenradar.d1` … `d8`: je Achse `{stufe, status, offen_grund?, begruendung, quellen}`.
  - `status` `belegt`: Stufe 0–6 nach Stufentext; 0 ist ein belegter Wert.
  - `status` `mindestwert`: bestätigte Mindestzahl bzw. Mindestprognose (Kodierleitfaden Grundregel 6, D5); bisher nur im Text erkennbar.
  - `status` `offen`: `stufe: null` und `offen_grund` nach der Prüfreihenfolge des Kodierleitfadens: `kein_bezugsgegenstand`, `kein_beleg`, `bandbreite_ueber_stufengrenze`, `sonstiges`.
  - Vorgabe (`default`) für `status` ist `offen`: Eine neu angelegte, noch nicht bearbeitete Achse ist offen und hat noch keinen Grund; die Prüfung meldet sie als „noch nicht bewertet“ (seit Nachtrag 15).
  - `begruendung` nach Grundregeln 9 und 10, `quellen` als IDs.
- Kein Gesamtscore. Die Fassung der Kodierregeln steht in `entstehung.regelwerk.kodierleitfaden`, nicht je Achse.

**Modul `lead-baustein` 1.0** ([Schema](../formate/lead-meldung-v2/module/lead-baustein.schema.json), seit App 0.8.0, UP-2026-W45-04), profilneutral und nicht Pflicht:

- `bausteine[]`: je verwendetem Kennzahlen-Baustein (Thessa, KSNV) `format`, `fassung`, `datei` und `sha256` (setzt die App), `quelle` (ID des Bausteins im Quellenverzeichnis) und `kennzahlen[{kennzahl, baustein_kennzahl}]` (ID in `sachverhalte[].kennzahlen` und ID im Baustein), optional `einsatzmeldungen` (Kennungen der Einsatzmeldungen eines Thessa-Bausteins, auf die sich der Sachverhalt stützt; Zuordnung von oben, [AUSTAUSCH.md](AUSTAUSCH.md) Abschnitt 9). Je zugeordneter Einsatzmeldung legt die App eine Maßnahme und eine Zeitstrahlzeile vom Typ „Maßnahme“ aus dem Baustein an.
- Der Verweis Kennzahl → Baustein steht im Modul, nicht in einem Kernfeld (Entscheidung des Herausgebers vom 03.11.2026). Weichen die Werte eines KI-Entwurfs vom Baustein ab, stellt die App die Werte des Bausteins wieder her; die fachlichen Regeln stehen im Kodierleitfaden des Profils (Abschnitt 6). Seit App 0.8.2 erhält `raum` einer Kennzahl aus einem Baustein, dessen Raum ein Land ist, den Zusatz „(erfasster Ausschnitt, Vollständigkeit nicht angegeben)“ (Entscheidung des Herausgebers vom 06.11.2026; keine Abweichung im Sinne der Wiederherstellung), außer das Format deckt seinen Raum vollständig ab (Formateigenschaft `raum_vollstaendig` in `src/kern/baustein.ts`, seit App 0.9.3, SR-2026-W46-06; etwa amtliche Statistik eines Landes). Seit App 0.9.3 stellt die App auch `beobachtungszeitraum`, `bezug` und `vorlaeufig` aus dem Baustein wieder her (SR-2026-W46-05).

Weitere Module (etwa Funktionsmatrix des Profils „Lagebild Justiz“, Betreiberangaben aus KRITIS-LEAD) folgen demselben Muster.

## 8. Prüfebenen im Einzelnen

| Ebene | prüft | Werkzeug |
|---|---|---|
| 1 Schema | Struktur, Typen, Aufzählungen, Muster für IDs und Zeiten, Bedingungen (offene Achse ohne Stufe, Berichtigung mit Bezug, Zeitstrahl mit Beleg, Fehlanzeige ohne Sachverhalt), Vollständigkeit je Status | zusammengestelltes Profilschema; Ajv oder der eigene, eval-freie Prüfer der App (`src/kern/validierung.ts`, die Tests prüfen den Gleichlauf) |
| 2 Referenzen | jeder `[Qn]` und jede Quellen-ID aufgelöst, Ursprung nicht auf sich selbst, IDs eindeutig, Kennungen eindeutig, Zeitstrahl nicht nach t0 und chronologisch, `erstmals_gemeldet` zwischen Ereignis und t0 (Zeitvergleiche nach Abschnitt 1 Nr. 4: Zeitpunkte absolut, Kalendertage in `zeitzone`; Tag und Zeitpunkt desselben Tags gelten für Vergleiche mit t0 und `erstmals_gemeldet` als nicht entscheidbar, für die Reihenfolge steht der Tag vor den Uhrzeiten desselben Tags, Kodierleitfaden Abschnitt 8.3 Regel 4), Berichtigung auf frühere Zeile, Frist auf vorhandene Empfehlung, Teilmenge auf andere Kennzahl, Mindestwert mit Wert, Datenstand von Quelle und Kennzahl nicht nach t0; Beobachtungszeitraum einer Kennzahl und ihrer Bezugsgröße nicht rückwärts, Beobachtungszeitraum nicht nach t0 außer bei Erhebung „prognostiziert“, Hinweis bei einer Bezugsgröße außerhalb eines Verhältniswerts (seit App 0.9.3); Verweise im Modul `lead-baustein` auf eine Kennzahl desselben Sachverhalts (je einmal) und auf eine Quelle, Hinweis, wenn die Kennzahl den Baustein nicht als Beleg nennt (seit App 0.8.0); übergreifende Lage: Belege, Handlungsbedarf wie im Sachverhalt, Verweise nur auf Sachverhalte dieser Meldung, Fehler neben einer Fehlanzeige, Hinweis bei weniger als zwei Sachverhalten (seit App 0.8.3); ab `zur_freigabe` Radarbegründungen und Ereignisart; Hinweise auf unzitierte Quellen, unbekannte Module, mehr als 12 Zeitstrahlzeilen; seit App 0.9.13 echte Kalendertage in jeder Zeitangabe (das Schemamuster lässt etwa den 30.02. zu; KL-2026-W47-02) | `pruefeReferenzen()` in `src/kern/meldung-v2.js` (Werkzeug `npm run meldung:v2 -- pruefe`); in der App seit 0.7.0 neben der Schemaprüfung: Lagebild (Marke „Referenzen“), Prüfschritt der Meldung, Hinweise nach S2 (Codes `REFERENZ_FEHLER`, `REFERENZ_HINWEIS`; `src/kern/referenzen.ts`) |
| 3 Mensch | Inhalt, Belegqualität, Kodierung, Freigabe | Abschlusscheck SOP-LEAD A.5 |

## 9. Profile auf v2 aufbauen

Die App prüft nur selbsttragende Schemata mit internen Verweisen. Deshalb entsteht das Schema eines Profils aus einer **Zusammenstellung** (Format `lead-meldung-v2-zusammenstellung/1`):

```json
{
  "format": "lead-meldung-v2-zusammenstellung/1",
  "$id": "…/meldung.schema.json",
  "title": "…",
  "kern": "kern.schema.json",
  "module": { "lead-bevoelkerungsschutz": { "datei": "module/lead-bevoelkerungsschutz.schema.json", "pflicht": true } },
  "meldungsmodule": {},
  "weitere_module": true,
  "einschraenkungen": { "absender_gebiete": ["…"], "ebenen": ["Land", "Kreis"], "quellenkategorien": ["A", "B", "W", "M", "P"] }
}
```

`npm run meldung:v2 -- schema <zusammenstellung.json> <ziel>` schreibt das Schema. Mitgeliefert sind die Zusammenstellungen für das Beispielprofil (Bund und Länder, [beispiel/meldung.schema.json](../formate/lead-meldung-v2/beispiel/meldung.schema.json)) und das Landesprofil Thüringen (Land und Kreise, [beispiel-land/meldung.schema.json](../formate/lead-meldung-v2/beispiel-land/meldung.schema.json)). Damit entfällt das eigens abgeleitete Schema `LEAD-Meldung-Land-v1`: Bund, Land und Kreis teilen eine Schemakennung und unterscheiden sich nur in den Einschränkungen. Damit eine Stelle eingehende Meldungen anderer Ebenen derselben Kennung prüfen kann, liegt eine dritte Zusammenstellung ohne Liste der Ebenen und Gebiete bei ([eingang/meldung.schema.json](../formate/lead-meldung-v2/eingang/meldung.schema.json)); ein Profil nennt sie unter `meldung.eingang_schemata` mit der eigenen Kennung, das Lagebild prüft eingehende Meldungen dann dagegen, die Erfassung bleibt beim Profilschema (Profilformat 1.33, seit App 0.8.3). Ein neues Profil (etwa „Lagebild Justiz“) legt eine eigene Zusammenstellung mit eigenem Modul an.

**KI-Ausgabe:** Für Structured Outputs (OpenAI, Mistral) leitet die App heute ein strenges Schema ab (`src/anbieter/schema.ts`). Bedingungen (`if`/`then`/`else`, `allOf`) und Muster unterstützen die Anbieter nur eingeschränkt; das Ausgabeschema für die KI muss daher ohne Bedingungen abgeleitet und die Bedingungen nach der Antwort von der App geprüft werden (offener Punkt 2). Seit App 0.8.0 (UP-2026-W45-04) leitet `ausgabeSchemaKi()` in `src/pipeline/ausgabeschema.ts` es aus dem zusammengestellten Profilschema ab: ohne Bedingungen (`allOf`, `if`/`then`/`else`, `not`) und Muster (`pattern`, `propertyNames`, `format`), ohne die Felder, die die App setzt (`schema`, `fassung`, `meldung_id`, `beziehungen`, `status`, `absender`, `meldezeitpunkt`, `zeitzone`, `freigabe`, `entstehung` außer `regelwerk.sop`, `erstmals_gemeldet`, Prüfsumme eines Bausteins), mit geschlossenen Objekten und nur den bekannten Modulen. Es steht im Systemauftrag von S2, der Vervollständigung und der Reparatur; S2 nutzt Structured Outputs weiterhin nicht (Kurzantwort, Werkzeuge). Danach prüft die App das vollständige Profilschema und die Referenzen.

## 10. Umstellung der bestehenden Profile

Voraussetzung ist die Unterstützung von v2 in der App. Betroffen sind mindestens: Erfassungsmaske und Darstellungsdatei (Listen von Objekten statt Textfeldern), Prüfung und Hinweise (`kennsaetze.ts`, `quellen.ts`, `zeitstrahl.ts` werden zu Prüfungen auf Feldern), PDF und Kopiervorlage (Kennsätze und Quellenverzeichnis werden erzeugt), Lagebild und Redaktionscheck, KI-Pipeline (Ausgabeschema, Nachbearbeitung, Kennungsvergabe, `erstmals_gemeldet`, Bewertungszeilen; seit App 0.8.0), Management Summary (Fristen und abweichende Bewertungen seit 0.8.0), Migration beim Einlesen (`src/kern/migration.ts`).

Danach je Profil (`profile/lead-beispiel`, `profile/lead-thueringen`, `profile/muster`):

1. `meldung.schema.json` durch das zusammengestellte Schema ersetzen (Beispielprofil: `formate/lead-meldung-v2/beispiel/`, Landesprofil: `beispiel-land/`).
2. `profil.json`: `meldung.schema_id` `LEAD-Meldung-v2`; `eingang_schema_ids` und `eingang_schemata` entsprechend; Migration von `LEAD-Meldung-v1` und `LEAD-Meldung-Land-v1` eintragen.
3. `meldung.ui.json`: Rollen und Felder auf die neuen Pfade (`absender.stelle`, `sachverhalte[].bewertung.beurteilung.stufe`, `sachverhalte[].module.lead-bevoelkerungsschutz.lagenradar` …); `kennsaetze` werden Beschriftungen der Darstellung.
4. Kodierleitfaden (Abschnitte 6 und 8), SOP-LEAD Teil A (A.4, Kennsätze) und Arbeitsanweisungen auf die Felder umstellen (A.10.2: ein Ort, Verweise sonst).
5. Beispielmeldungen überführen: `npm run meldung:v2 -- migriere <dateien> --ziel <ordner>`, Hinweise abarbeiten, `npm run meldung:v2 -- pruefe <dateien> --schema <schema>`.
6. Profilversion mit neuer Hauptversion, Profil-`CHANGELOG.md`; im Landesprofil die Ableitung `npm run profil:land` auf die Zusammenstellung umstellen.

**Prüfsteine** (`evaluation/pruefsteine/`) bis KW 46/2026 bleiben nach ihrer README unverändert in v1; die Tests zeigen, dass sie sich überführen lassen. Prüfsteine ab KW 47/2026 stehen im gültigen Schema des Beispielprofils (`LEAD-Meldung-v2`); README und Test unterscheiden Kennzeichnung und Schemaprüfung nach der Kennung `schema` (ET-2026-W47-01).

**Umgesetzt mit App 0.9.0 (14.11.2026, UP-2026-W45-06):**

- Beispielprofil 2.0.0: Schema aus `zusammenstellungen/lead-beispiel.json`; Eingänge gegen `zusammenstellungen/lead-eingang.json` (eigene Schemakennung, ohne Absendergrenzen, Profilformat 1.33). Landesprofil 2.0.0: `scripts/landesprofil.mjs` erzeugt das Schema aus `zusammenstellungen/lead-thueringen.json` und prüft die Gebiete gegen Land und Kreise. Vorlage 1.0.0: eigenes Modul `muster-lageprofil` 0.1 mit eigener Zusammenstellung (`profile/muster/zusammenstellung.json`); die Referenzprüfung kennt die Module des Profilschemas.
- Beispielmeldungen pflichtnah überführt (Zugang, Eingangsmeldungen und Bezug mit `meldung_id`, Gebiete mit Schlüssel, Maßnahmen mit Status nur wo belegt, Fristen und Empfehlungen mit Adressat); Kennzahlen nur in der Landesmeldung „Ilka“ aus dem Kennzahlen-Baustein. Sachverhaltskennungen und Dateinamen unverändert; „Beispiel laden“ zeigt dieselbe Zahl an Meldungen und Sachverhalten wie zuvor (Test `tests/profil/v2-umstellung.test.ts`). Die v1-Fassungen bleiben für die Tests der v1-Wege eingefroren unter `tests/fixtures/`.
- Musterfassung Ilka zusätzlich als v2-Fassung (`evaluation/material/ilka-musterfassung.v2.json`), Pläne `management-summary-ilka` und `reparatur-ilka` in Fassung 3 mit neuer Prüfsumme.

## 11. Migration v1 → v2

`migriereV1()` bzw. `npm run meldung:v2 -- migriere` überführt `LEAD-Meldung-v1` und `LEAD-Meldung-Land-v1`; in der App seit 0.7.0 beim Einlesen, wenn das Profil eine Migration mit `verfahren` „lead-meldung-v2“ führt ([PROFILFORMAT.md](PROFILFORMAT.md)). Grundsatz: **nichts erfinden.** Was der Text nicht sicher hergibt, bleibt Text oder `null` und steht als Hinweis in `entstehung.migration.hinweise`. Eine überführte Meldung ist zur Durchsicht bestimmt, keine neue Freigabe.

Die Felder `_status` und `_entstehung` behalten in `LEAD-Meldung-v1` ihren Unterstrich; eine Umbenennung schon dort wäre eine Schemaänderung mit Migration (SOP-LEAD A.10.4) und machte alle vorhandenen v1-Meldungen ungültig. Der Unterstrich entfällt mit der Überführung nach v2 (`status`, `entstehung`, Tabelle unten). Unterstriche im Code (ungenutzte Parameter, `_blank`) sind davon nicht berührt.

| v1 | v2 | Art |
|---|---|---|
| `schema`, `_status` | `schema`, `fassung`, `status` | „final“ → `freigegeben` nur mit Zeichnung und Datum der Freigabe, sonst `zur_freigabe` |
| `land` / `kreis`, `meldende_stelle` | `absender` | Schlüssel nur für Bund (`DE`) und Länder (seit Nachtrag 16 Ziffern, `16`; bis dahin ISO 3166-2); Ebene aus Gebiet und Schema |
| `meldezeitpunkt`, `meldezeitraum` | dieselben, mit Versatz der Zone | |
| `quellen` (Text) | `quellen[]` | Kategorie, Herausgeber, Datum, Titel, URL, Zugriff, Datenstand, Zugang aus Kennzeichen („(Paywall)“, „behördenintern“ …); Zugang ohne Kennzeichen und ohne URL `null` |
| `zeitstrahl` (Text) | `sachverhalte[].zeitstrahl[]` | Zuordnung über die Kennung; „aufgenommen“ → `erstmals_gemeldet`; „zu [Zn]“ → `berichtigt` |
| `sachverhalte[].ort` | `raum.beschreibung` | Gebiete leer |
| `eintritt` | `eintritt {zeit, genauigkeit}` | gesetzt → `belegt` (Regel v1), leer → `unbekannt` |
| `analyse.lage_ereignis` usw. | `analyse` | unverändert |
| `analyse.massnahmen_empfehlungen` | `handlungsbedarf` | nummerierte Punkte „(1) Adressat: …“ bzw. „Empfehlung 1: …“ → `empfehlungen`; übriger Text → `erlaeuterung`; Maßnahmen mit Status sind von Hand zu erfassen |
| `sofort.bewertung_text` | `bewertung` | Zeilen „Kernaussage:“, „Referenzraum:“, „Beurteilung „…““, „Tendenz „…“ (…)“, Radarzeilen, Kennsätze; Rest → `erlaeuterung` |
| `sofort.beurteilung`, `tendenz` | `beurteilung.stufe`, `tendenz.richtung` | `""` → `null` |
| `sofort.lagenradar` | `module.lead-bevoelkerungsschutz.lagenradar` | Stufe aus dem Radar, Begründung und Belege aus dem Text, „(Mindestwert)“ → `mindestwert`; Grund offener Achsen nach Stichworten, sonst `sonstiges` |
| `art` | `module.lead-bevoelkerungsschutz.ereignisarten` | unverändert |
| `kennung`, `bezug` | `kennung`, `bezug[{kennung}]` | Art des Bezugs und Meldungsfassung von Hand |
| `freigabe.erfassung`, `.freigabe` | `freigabe.erfasst`, `.freigegeben` | Datum als Zeitpunkt der Zeichnung |
| `freigabe.versand` | – | als Hinweis vermerkt |
| `_entstehung` | `entstehung` | „KI-LEAD x · Profil id v · Lauf l“ → `werkzeug`, `profil`, `lauf_id`; SOP „SOP-LEAD 01 … v2.0“ → `{kennung: "B01", fassung: "2.0"}`; ein `verfahren` außer „manuell“ und „KI-Entwurf“ → `manuell` mit Hinweis in `migration.hinweise` (seit App 0.9.17) |

Die Tests überführen alle mitgelieferten v1-Meldungen (Orkantief „Ilka“, Hochwasser an der Saale, Musterfassung, Prüfsteine); alle Ergebnisse bestehen beide Prüfebenen. Ein vervollständigtes Beispiel zeigt, wie eine Meldung nach der Durchsicht aussieht ([formate/lead-meldung-v2/beispiele/](../formate/lead-meldung-v2/beispiele/)).

## 12. Abwägung der Vorschläge

| Vorschlag | Herkunft | Entscheidung im Entwurf |
|---|---|---|
| Meldungskennung, Versionsbeziehungen, typisierte Bezüge | Fremdprüfung 1, eigene 5, AUSTAUSCH §1 | übernommen: `meldung_id`, `beziehungen`, `bezug {kennung, meldung_id, art}`. **Nicht** übernommen: `meldereihe_id` – die Reihe ergibt sich aus Absender und Kette `fortschreibung_von`; ein eigenes Feld erst bei Bedarf in Teil C |
| größerer Zufallsraum für IDs | Fremdprüfung 1 | übernommen: `meldung_id` als UUID; Sachverhaltskennung künftig 6 statt 4 Zufallszeichen, bestehende bleiben gültig |
| Quellen und Zeitstrahl als Objekte | Fremdprüfung 2, eigene 1 | übernommen, mit `ursprung` für Weiterverbreitung. **Abweichend:** `[Qn]` bleibt im Text als geprüfter Verweis (sonst geht die Zuordnung auf Satzebene verloren); der Zeitstrahl steht im Sachverhalt statt meldungsweit mit Sachverhaltsbezug (keine verwaisten Zeilen). Keine Zerlegung in atomare Aussagen |
| Bewertung, Tendenz, Handlungsbedarf, Erkenntnislage trennen; `sofort` → `bewertung` | Fremdprüfung 3, eigene 2 | übernommen; Handlungsbedarf als eigener Block neben der Bewertung. **Nicht** übernommen: Feld „Bewertungsmaßstab“ (Maßstab sind Kodierleitfaden und Referenzraum) und eine Erkenntnissicherheit je Aussage (offener Punkt 4) |
| Radarachse als Objekt mit Status, Grund und Belegen | Fremdprüfung 4, eigene 3 | übernommen; `offen_grund` nach der Prüfreihenfolge. **Nicht** übernommen: Datenstand und Regelfassung je Achse (stehen an Quelle bzw. in `entstehung.regelwerk`) |
| Maßnahmen, Empfehlungen, Fristen, Neubewertungsanlässe als Listen | Fremdprüfung 5, eigene 2 und 8 | übernommen mit dem Statusvokabular aus A.4 und dem Fortschreibungsstand aus A.8.1; Frist und Empfehlung getrennt und verknüpfbar |
| strukturierte Kennzahlen | Fremdprüfung 6 | übernommen, optional |
| Absender, Berichtsraum, Wirkungsraum, Bewertungsraum trennen; Zeitzone; „Kenntniszeit“ präziser | Fremdprüfung 7, eigene 4 und 5, AUSTAUSCH §3–4 | übernommen; „aufgenommen“ heißt `erstmals_gemeldet`. Kein eigener Bewertungszeitpunkt: t0 ist der Meldezeitpunkt (Grundregel 1) |
| Wertzustände ausdrücklich; Fehlanzeige ohne Sachverhalt | Fremdprüfung 8, AUSTAUSCH §7 | übernommen als Konvention (Abschnitt 1) und Block `fehlanzeige`. **Nicht** übernommen: ein Zustandsobjekt je Feld (Erfassungsaufwand, KI-Ausgabe); „nicht zutreffend“ nur, wo die Fachregel es kennt |
| Status, Freigabe, Entstehung, Versand trennen | Fremdprüfung 9, AUSTAUSCH §2 und §6 | übernommen; Versandprotokoll noch nicht modelliert (offener Punkt 3) |
| Kern und Fachmodule | Fremdprüfung 10, eigene 9 | übernommen; Zusammenstellung erzeugt selbsttragende Profilschemata |
| Vollständigkeit erst ab Freigabe, drei Prüfebenen | Fremdprüfung (Befund Finalbedingungen, Schluss) | übernommen (Abschnitte 6 und 8) |
| Ereignisart in Ursache und betroffene Funktion trennen | eigene 6 | **verworfen** für v2: Das ist eine Katalogänderung, die nach A.10.4 ein eigener, abgestimmter Schritt ist; der Katalog bleibt unverändert |
| Risiken in „belegt“ und „Szenario“ teilen, Kopplungen strukturiert | eigene 8 | zurückgestellt: Die Gliederung bleibt im Text; strukturierte Kopplungen mit KRITIS-LEAD abstimmen |
| Schemakennung `lead-meldung/2` | eigene 5 | **nicht** übernommen: `LEAD-Meldung-v2` schließt an Dateinamen, Migrationsregeln und den Sprachgebrauch an; `fassung` trägt die Unterversion |
| tolerantere Regel für zusätzliche Felder | AUSTAUSCH §2 | gelöst über Module; der Kern bleibt geschlossen |

## 13. Offene Punkte

1. **App-Unterstützung** (Abschnitt 10) als Voraussetzung für die Umstellung der Profile. Reihenfolge nach dem Umstellungsplan vom 03.11.2026 (Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`): Kennzahlen-Bausteine (0.6.24), Kern und Prüfung (0.7.0), dann Erfassungsmaske und Ausgabe, KI-Pipeline, Lagebild und Verdichtung, Umstellung der Profile.
2. **Ausgabeschema für die KI:** Ableitung ohne Bedingungen, Prüfung danach; seit App 0.8.0 umgesetzt (Abschnitt 9). Offen: Kosten und Fehlerquote der tieferen Struktur in einem Vergleichslauf messen. Entschieden am 14.11.2026: Vergleichslauf Ilka vor und nach der Umstellung (Anthropic, Standardprofil, Umfang S1 + S2 + S3, je drei Läufe, Obergrenze 15 USD), ausgeführt vom Herausgeber; die Forschungsfunktionen der App arbeiten seit 0.9.0 mit v2. **Erledigt am 14.11.2026:** v2 ist bei Kosten und Fehlerquote vertretbar (Entscheidung des Herausgebers). Ein Lauf kostete im Mittel 2,66 statt 2,30 USD (+16 %), keiner der drei v2-Läufe brauchte eine Reparatur oder hatte Schemabefunde (v1: eine Reparatur in drei Läufen); das Ausgabeschema selbst macht geschätzt 0,05 USD je Lauf aus, der größere Teil der Mehrkosten entfällt auf S1 über der Schwelle für den Preis langer Prompts und auf Eingangsmaterial und Systemauftrag von S2. Ergebnisbericht: [evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md](../evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md); die Übergabe des Eingangsmaterials ohne Einrückung wird gesondert als Befund vorgelegt.
3. **Versand und Empfang** als eigenes Protokoll zur Meldungsfassung.
4. **Bestätigungsgrad je Aussage** (SOP-LEAD A.3): bisher nur über Kennzahl (`erhebung`), Quelle (`zugang`, `ursprung`) und Erkenntnislage abbildbar.
5. **Stellenkennung** (`stelle_id`): Register oder Schema der Kennungen.
6. **Gebietsschlüssel der Kreise:** Die Migration setzt nur Länderschlüssel. **Erledigt für die mitgelieferten Beispiele (App 0.9.0):** Kreismeldungen und Gebiete der Landesmeldungen tragen den amtlichen Kreisschlüssel aus `scripts/landesprofil.mjs`; die Migration selbst setzt weiter nur Länderschlüssel.
7. **Abstimmung in Teil C** nach [AUSTAUSCH.md](AUSTAUSCH.md); dieser Entwurf ist die Vorlage dafür.
8. **Module für „Lagebild Justiz“ und KRITIS-LEAD** nach dem Muster in Abschnitt 7. KRITIS-LEAD stellt als nächstes um (Entscheidung des Herausgebers vom 03.11.2026): Betreiberangaben je Sachverhalt als Modul, meldungsweite Angaben als Meldungsmodul; die Modulschemata liegen in KRITIS-LEAD und sind hier wie das Thessa-Schema als Kopie mit Herkunft und Prüfsumme eingebettet: `lead-kritis-meldung` und `lead-kritis-betrieb` unter `formate/fremd/kritis-lead/` (Fassung 0.3 aus KRITIS-LEAD `206d574`, KL-2026-W45-02; seit 02.12.2026 Fassung 0.4 aus KRITIS-LEAD `bd740eb` mit einheitlich geschriebenen Statuswerten, weiteren Zahlen und Angaben nach § 18 Abs. 2 KRITISDachG); ein Profil bindet sie über seine Zusammenstellung ein. Betreibermeldungen kommen ohne Bewertung aus (Abschnitt 3, KL-2026-W45-01).
9. **Lizenz:** Kern-, Modul- und zusammengestellte Schemata stehen wie die Meldungsschemata der Profile zusätzlich unter CC0 1.0 (LICENSE-CONTENT Nr. 2 e); zur Bestätigung durch den Herausgeber.
10. **Sachverhaltsübergreifende Lage:** optionales Feld für Angaben, die für alle Sachverhalte einer Meldung gelten (übergreifende Kernaussage, übergreifende Maßnahmen und Entscheidungsbedarfe), vorgemerkt für die Umstellung der Profile (LS-2026-W45-03, Entscheidung des Herausgebers vom 04.11.2026). Zu klären: eigenes Kernfeld oder Meldungsmodul (Abschnitt 7); bis dahin ordnet die Arbeitsanweisung Erfassung (4.3) solche Teile den Sachverhalten zu. Kommt mit der Umstellung der Profile (Paket 6), nicht schon mit der KI-Pipeline (Entscheidung des Herausgebers vom 14.11.2026 zu UP-2026-W45-04). **Entschieden am 14.11.2026:** optionales Kernfeld `uebergreifende_lage` (Abschnitt 2, Nachtrag 11), kein Meldungsmodul, weil es zur LEAD-Systematik selbst gehört; Thessa und KSNV pinnen das geänderte Kernschema neu. Die Arbeitsanweisungen und Profile führen es mit der Umstellung der Profile.

## Änderungsverlauf

| Fassung | Datum | Änderung |
|---|---|---|
| 2.0 (Entwurf), Nachtrag 20 | 23.12.2026 | Format und Schemata unverändert: Die Maske hält die Regel „eine freigegebene Fassung bleibt unverändert“ jetzt ein (Abschnitt 6, App 0.9.18, EG-2026-W52-11) |
| 2.0 (Entwurf), Nachtrag 19 | 23.12.2026 | Format und Schemata unverändert: Die Migration von v1 weist auf ein Verfahren in `_entstehung` hin, das v2 nicht kennt (Abschnitt 11, App 0.9.17, EG-2026-W52-06) |
| 2.0 (Entwurf), Nachtrag 18 | 07.12.2026 | Format und Schemata unverändert: Auswertung von `beziehungen` im Lagebild (Abschnitt 2, KL-2026-W49-01), sechsstellige Kennungen auch aus der Maske (Abschnitt 3, OB-2026-W49-01), `erstmals_gemeldet` auch bei Handerfassung (Abschnitt 5.2, OB-2026-W49-03); App 0.9.14 |
| 2.0 (Entwurf), Nachtrag 17 | 01.12.2026 | Format und Schemata unverändert: Die Referenzprüfung meldet Kalendertage, die das Schemamuster zulässt, die es aber nicht gibt (etwa 30.02.), als Fehler (Abschnitt 8, Ebene 2; KL-2026-W47-02, App 0.9.13) |
| 2.0 (Entwurf), Nachtrag 16 | 21.11.2026 | Format und Schemata unverändert: Regel für Gebietsschlüssel (Abschnitt 2): Ziffern nach dem Gemeindeverzeichnis, ISO 3166-1 für Staaten; `DE-TH` und Regionalschlüssel bleiben zulässig und werden umgerechnet. Migration und KI-Nachbearbeitung setzen für Länder die Ziffern; die App ergänzt Schlüssel aus dem Verzeichnis (App 0.9.8, Entscheidungen des Herausgebers vom 21.11.2026). Beispiele mit Ziffern |
| 2.0 (Entwurf), Nachtrag 15 | 21.11.2026 | Modul `lead-bevoelkerungsschutz` (und Modul der Vorlage): Vorgabe `"default": "offen"` für `status` einer Radarachse, eine reine Annotation; neue Achsen sind damit offen statt „belegt“ ohne Stufe (Abschnitt 7, Entscheidung des Herausgebers vom 21.11.2026). Zusammengestellte Schemata neu erzeugt (App 0.9.7). Bestehende Meldungen bleiben gültig |
| 2.0 (Entwurf), Nachtrag 14 | 14.11.2026 | Kernschema, additiv (SR-2026-W46-01 bis -04, Vorschlag aus STATIS-LEAD): `kennzahl.art` „verhaeltnis“, `kennzahl.erhebung` „berechnet“, optional `beobachtungszeitraum` (neue Definition `kalenderzeitraum`), `bezug` und `vorlaeufig` (Abschnitt 4.3); Referenzprüfung (Abschnitt 8); Abschnitt 7: Ausnahme vom erfassten Ausschnitt je Format und Wiederherstellung der neuen Felder (SR-2026-W46-05, -06); zusammengestellte Schemata neu erzeugt (App 0.9.3). Bestehende Meldungen bleiben gültig; Thessa und KSNV pinnen neu |
| 2.0 (Entwurf), Nachtrag 13 | 14.11.2026 | Format und Schemata unverändert: offener Punkt 2 erledigt, v2 bei Kosten und Fehlerquote vertretbar (Vergleichslauf Ilka vom 14.11.2026, Ergebnisbericht unter `evaluation/abnahmen/`, Entscheidung des Herausgebers vom 14.11.2026) |
| 2.0 (Entwurf), Nachtrag 12 | 14.11.2026 | Format und Schemata unverändert: Profile auf v2 umgestellt (Abschnitt 10, Stand; App 0.9.0, UP-2026-W45-06); offene Punkte 2 (Vergleichslauf vor und nach der Umstellung) und 6 (Kreisschlüssel in den Beispielen) fortgeschrieben |
| 2.0 (Entwurf), Nachtrag 11 | 14.11.2026 | Kernschema: optionales Feld `uebergreifende_lage` für die sachverhaltsübergreifende Lage (Abschnitte 2, 6, 8; offener Punkt 10 entschieden); Zusammenstellung „Eingang“ ohne Liste der Ebenen und Gebiete (Abschnitt 9); Stand der App-Unterstützung (Redaktionscheck auf Feldern, App 0.8.3, UP-2026-W45-06). Bestehende Meldungen bleiben gültig; Thessa und KSNV pinnen neu |
| 2.0 (Entwurf), Nachtrag 10 | 14.11.2026 | Format und Schemata unverändert: Stand der App-Unterstützung (Lagebild und Verdichtung mit Kennzahlen-Bausteinen als Material und Rechenhilfe, App 0.8.2, UP-2026-W45-05); Abschnitt 7: Zusatz „erfasster Ausschnitt“ im Raum bei Bausteinen eines Landes |
| 2.0 (Entwurf), Nachtrag 9 | 14.11.2026 | Kernschema unverändert: neues, profilneutrales Modul `lead-baustein` 1.0 für den Verweis Kennzahl → Baustein und Kennungen von Einsatzmeldungen (Abschnitt 7), in beide Zusammenstellungen eingebunden (nicht Pflicht); Referenzprüfung kennt das Modul (Abschnitt 8); Ausgabeschema für die KI umgesetzt (Abschnitt 9, offener Punkt 2); sachverhaltsübergreifende Lage mit Paket 6 (offener Punkt 10); Stand der App-Unterstützung (App 0.8.0, UP-2026-W45-04). Bestehende Meldungen bleiben gültig |
| 2.0 (Entwurf), Nachtrag 8 | 05.11.2026 | Format und Schemata unverändert: Abschnitt 11 hält fest, dass `_status` und `_entstehung` in v1 nicht umbenannt werden und der Unterstrich erst mit v2 entfällt (Entscheidung des Herausgebers vom 05.11.2026, Anlass Lernschleife KW 45) |
| 2.0 (Entwurf), Nachtrag 7 | 05.11.2026 | Kernschema: zusätzlicher Wert `betriebsintern` für `quellen[].zugang` (nicht öffentliche Unterlagen eines Betreibers, die die meldende Stelle selbst führt); bestehende Meldungen bleiben gültig (Abschnitt 4; KL-2026-W45-06). Abschnitt 3: Kennungen der Betreiber mit Präfix `KRITIS-` (KL-2026-W45-05); Abschnitt 13 Nr. 8: Module von KRITIS-LEAD eingebettet (KL-2026-W45-02) |
| 2.0 (Entwurf), Nachtrag 6 | 04.11.2026 | Kernschema: `bewertung` im Sachverhalt ist bei `absender.ebene` „Betreiber“ nicht Pflicht; für alle übrigen Ebenen bleibt sie Pflicht (Bedingung an der Wurzel), ist sie vorhanden, gelten die üblichen Regeln (Abschnitte 3 und 6; KL-2026-W45-01, Voraussetzung für die Umstellung von KRITIS-LEAD). Bestehende Meldungen bleiben gültig |
| 2.0 (Entwurf), Nachtrag 5 | 04.11.2026 | Format und Schemata unverändert: Abschnitt 13 Nr. 10 merkt ein optionales Feld für die sachverhaltsübergreifende Lage für die Umstellung der Profile vor (LS-2026-W45-03) |
| 2.0 (Entwurf), Nachtrag 4 | 04.11.2026 | Kernschema: optionales Feld `module` für Meldungsmodule (Abschnitte 2 und 7), Zusammenstellung mit `meldungsmodule` (Abschnitt 9), Hinweis der Referenzprüfung auf unbekannte Meldungsmodule; bestehende Meldungen bleiben gültig (SR-2026-W45-01) |
| 2.0 (Entwurf), Nachtrag | 02.11.2026 | Abschnitt 5.1: Quellen-IDs bleiben bei Fortschreibungen stabil (GK-2026-W44-11); Abschnitt 8 und Referenzprüfung: für die Reihenfolge des Zeitstrahls steht ein Tag vor den Uhrzeiten desselben Tags (GK-2026-W44-10); Format und Schemata unverändert |
| 2.0 (Entwurf), Nachtrag 3 | 03.11.2026 | Format und Schemata unverändert: Stand der App-Unterstützung (Maske, Darstellung und Ausgabe, App 0.7.3, UP-2026-W45-03); Vorlage der Darstellungsdatei |
| 2.0 (Entwurf), Nachtrag 2 | 03.11.2026 | Format und Schemata unverändert: Umsetzung in `src/kern/meldung-v2.js` für App und Werkzeug; Migration beim Einlesen über `migrationen[].verfahren`, Referenzprüfung in der App (Abschnitte 8, 11, 13 Nr. 1; App 0.7.0, UP-2026-W45-02) |
| 2.0 (Entwurf), Nachtrag | 01.11.2026 | Referenzprüfung nach Abschnitt 8 vervollständigt, Format und Schemata unverändert: „Datenstand nicht nach t0“ auch für `quellen[].datenstand` (GK-2026-W44-03); Zeitvergleiche nach Abschnitt 1 Nr. 4 mit absoluten Zeitpunkten und Kalendertagen in `zeitzone`, Tag gegen Zeitpunkt desselben Tags nicht entscheidbar und ohne Befund (GK-2026-W44-04) |
| 2.0 (Entwurf) | 01.11.2026 | Erster Entwurf: Kernschema, Modul `lead-bevoelkerungsschutz` 1.0, Zusammenstellungen für Beispiel- und Landesprofil, Migration v1 → v2, Referenzprüfung, Beispiele |
