<a id="b07"></a>

## B07. SOP LEAD: Industrieunfall / Chemieunfall

```yaml
kennung: "B07"
typ: "Dach-SOP"
lesegruppe: "Katalog-Einstiege"
lageart: "Industrieunfall / Chemieunfall (Störfall, Gefahrstofffreisetzung, Gefahrguttransport, industrieller Großbrand)"
art_vorschlag: ["Industrieunfall / Chemieunfall"]
zweck: "Reproduzierbare Erfassung von Störfällen, Gefahrstofffreisetzungen, industriellen Bränden und Explosionen mit belegter oder fachlich konkret prognostizierter Außenwirkung oder überörtlichem Rettungs-, Schutz- oder Versorgungsbedarf."
version: "2.4.0"
status: "Beispielfassung"
stand: "25.12.2026"
pflegeverantwortlich: "Herausgeber der Beispielfassung (bei Übernahme: fachlich zuständige Funktion eintragen)"
quellen_geprueft_am: "17.12.2026 – 12. BImSchV § 19 und Anhang VI Teil 1 erneut am Normtext gelesen (EG-2026-W51-01); 22.10.2026 – 12. BImSchV §§ 2, 19 und Anhang VI am Normtext gelesen; übrige Quellen: Teilprüfung 21.10.2026; offene Nachprüfungen siehe A.6/Quellenregister"
naechste_pruefung_faellig: "31.03.2027"
pruefausloeser: "Änderung der Störfall-Verordnung (12. BImSchV) oder der Seveso-III-Richtlinie; Rückblick nach A.8.3; Änderung von Kodierleitfaden, Darstellungsdatei oder Schema"
bisherige_kennung: "07"
bisherige_ids: ["sop-07"]
```

### 1. Anwendungsbereich und Befassungsanlässe

**Umfasst / grenzt ab von:** Brände, Explosionen und Freisetzungen in Anlagen oder bei Gefahrguttransporten mit Außenwirkung, einschließlich Großbränden (z. B. in Batterie-, Lager- oder Recyclinganlagen) mit relevanter Außenwirkung. Industrielle Brände und Explosionen können auch ohne nachgewiesene Freisetzung relevant sein, wenn überörtlicher Rettungs-, Schutz- oder Versorgungsbedarf besteht. Vorsätzliche Taten zusätzlich mit B16, wenn behördlich benannt. Radiologische und nukleare Ereignisse: Baustein C01; sie werden nicht als Chemieunfall umetikettiert. Beispiel dafür: Brand in einem Chemiepark mit Warnung „Fenster und Türen schließen“. Beispiel dagegen: Betriebsunfall ohne Außenwirkung und ohne überörtlichen Bedarf; unbestätigte Geruchswahrnehmung bleibt Prüfhinweis.

**Befassungsanlässe:** Warnung über das Modulare Warnsystem · Störfallmeldung · Lagemeldung eines Landes · Monitoring: Warnungen über das Modulare Warnsystem und VOST-Auswertung.

### 2. Erfassung: Prüffragen

**Einordnung nach Störfallrecht.** Die Tabelle dient der Recherche und Vollständigkeitsprüfung (A.6 Fachgrundlagen, A.10.1). Die Einordnung der zuständigen Behörde mit Quelle und Stand übernehmen; sonst die Zuordnung als offen kennzeichnen, nicht selbst festlegen. Die Begriffe stammen aus § 2 der Störfall-Verordnung (12. BImSchV); Betreibermitteilungen nach § 19 (Erstmitteilung unverzüglich, ergänzende Mitteilung unverzüglich, spätestens innerhalb einer Woche nach Eintritt, bei neuen Erkenntnissen unverzüglich ergänzen oder berichtigen) sind Betreiberangaben (B), die behördliche Bewertung nach § 19 Abs. 3 ist Kategorie A.

| Einordnung (12. BImSchV) | Fallgruppe | Abgrenzung für die Befassung |
|---|---|---|
| Störfall (§ 2 Nr. 7) | Ereignis in einem Betriebsbereich, das zu einer ernsten Gefahr (§ 2 Nr. 8: Lebensgefahr oder schwerwiegende Gesundheitsbeeinträchtigung, Gesundheitsbeeinträchtigung einer großen Zahl von Menschen, Umweltschädigung mit Gemeinwohlbezug) oder zu Sachschäden nach Anhang VI Teil 1 Ziffer I Nr. 4 führt | Nur bei behördlicher Feststellung so bezeichnen. Die Rechtskategorie belegt weder Außenwirkung im Referenzraum noch Betroffene; sie trägt D1 bis D3 nicht. |
| Mitteilungspflichtiges Ereignis (§ 2 Nr. 6, § 19 Abs. 1, Anhang VI Teil 1) | Ziffer I erfasst Stoffmengen oder Folgen nach Nr. 1–5. Bei Nr. 2 Buchst. e und f muss die Dauer jeweils mehr als zwei Stunden betragen, zusätzlich mindestens 500 Personenstunden bei Evakuierung oder Einschließung bzw. 1 000 bei Unterbrechung der Trinkwasser-, Strom-, Gas- oder Telefonversorgung. Weitere Gründe sind besondere technische Bedeutung für Störfallverhinderung und Folgenbegrenzung (II) oder Freisetzung bzw. unerwünschte Reaktion von Stoffen nach Anhang I mit Schäden oder nicht offensichtlich auszuschließenden Gefahren für Allgemeinheit oder Nachbarschaft (III). | Mitteilungsgrund nach Quelle festhalten. Die behördliche Prüfung nach § 19 Abs. 3 bezieht sich auf Ziffer I. Teil 2 strukturiert R1, R4 und R5. Keine Ableitung von Radarwerten oder Relevanz aus Meldeschwellen (A.1 Nr. 3). |
| Ereignis in einem Betriebsbereich unterhalb der Meldekriterien | Brand, Explosion oder Freisetzung in einem Betriebsbereich der unteren oder oberen Klasse (§ 2 Nr. 1, 2) ohne erfülltes Meldekriterium | Relevant, wenn Außenwirkung oder überörtlicher Bedarf belegt ist (Abschnitt 1); Klasse des Betriebsbereichs mit Quelle nennen, nicht aus dem Firmennamen schließen. |
| Ereignis außerhalb des Störfallrechts | Gefahrguttransport, Anlage ohne Betriebsbereich, industrieller Großbrand ohne gefährliche Stoffe nach Anhang I | Bei Transport die deklarierte Stoff- und Gefahrzuordnung über die Gefahrgutkennzeichnung (UN-Nummer, Gefahrzettel) mit Beobachtungsstand dokumentieren; die Kennzeichnung belegt weder den tatsächlichen Inhalt, die Menge noch eine Freisetzung, und strittige Stoffidentität wird nur nach Betreiber- oder Fachstellenangabe bestätigt (R1, R3). Großbrand ohne Gefahrstofffreisetzung nach Abschnitt 4. |

Die Einordnungen dieser Tabelle sind keine Ereignisarten, Radarstufen oder SOP-Kennungen.

**Mess- und Stoffprofil.** Für urteilsprägende Angaben Stoff/Identität und Bestätigungsgrad, Medium (Luft, Wasser, Boden), Proben-/Messort, Zeitpunkt, Einheit, Messverfahren und fachlich benannte Nachweis-/Bestimmungsgrenzen erhalten. Ein Messwert unter einer Nachweisgrenze ist kein allgemeiner Nachweis der Stofffreiheit; eine unauffällige Einzelmessung entwarnt andere Orte, Medien oder Zeiträume nicht. Vergleichs-/Beurteilungswerte (z. B. Störfallbeurteilungswerte) nur wiedergeben, wenn die zuständige Stelle sie angewandt hat, und dann mit Bezeichnung, Stoff, Expositionsdauer und anwendender Stelle; keine eigene Anwendung. Arbeitsplatzgrenzwerte aus Stoffdatenbanken nicht eigenständig in Bevölkerungsgrenzwerte oder Schutzradien umdeuten. GESTIS erläutert Stoffeigenschaften und Arbeitsschutz; TUIS unterstützt zuständige Einsatzstellen, ersetzt aber keine amtliche Schutzentscheidung.

| ID | Leitfrage | Quelle & Aktualität | Prüfen für | Hinweis/Stolperstelle |
|---|---|---|---|---|
| R1 | Was ist zu Anlage, Stoff, Menge und Ursache bestätigt; ist die Anlage ein Betriebsbereich nach § 2 12. BImSchV, und hat die Behörde ein Ereignis nach Anhang VI oder einen Störfall festgestellt? | Zuständige Immissionsschutz-/Störfallbehörde; Betreibermitteilung nach § 19 12. BImSchV (B); Lagemeldungen (A.3) | L; D3 | Frühe Stoff-, Mengen- und Ursachenangaben sind vorläufig; Betreiberangaben (B) von amtlicher Gefahrenbewertung (A) trennen. Einordnung nach der Tabelle oben mit Quelle und Stand. |
| R2 | Welche Gefahr geht vom Stoff aus? | [GESTIS-Stoffdatenbank (IFA/DGUV)](https://www.dguv.de/ifa/gestis/gestis-stoffdatenbank/index.jsp); Stoffangaben der zuständigen Behörde | R | Stoffeigenschaft ≠ gemessene Exposition; keine eigene toxikologische Bewertung. |
| R3 | Welche Messungen und Warn-/Sperrräume sind amtlich belegt? | Lagemeldungen (A.3); Messdienste (ABC-Erkundung, analytische Fachunterstützung wie die Analytische Task Force), Umweltbehörden; [TUIS (VCI)](https://www.vci.de/themen/logistik-verkehr/tuis/uebersichtsseite.jsp) als Fachunterstützung der Einsatzstellen bei Transport- und Lagerunfällen mit Chemikalien (Einsatz belegen, Abschnitt 3) | L/R; D1 | Stoffidentität, Freisetzung, Messwert, Ausbreitungsmodell, Exposition und beobachtete Gesundheitswirkung trennen; keine Messung ≠ keine Belastung. |
| R4 | Welche Menschen sind exponiert, verletzt oder evakuiert? | Gesundheitsamt; Lagemeldungen (A.3) | R; D2 | Exponierte, Verletzte und Vorsorgeevakuierte getrennt (A.3 Zählregeln). |
| R5 | Welche Umwelt- und Versorgungsfolgen bestehen? | Umwelt-/Wasserbehörden; Betreibermeldungen (A.3); bei Rhein ggf. internationale Warn- und Alarmpläne (IKSR) | R/I; D6 | Sekundärkontamination (Wasser, Boden, Lebensmittel), Löschwasserrückhaltung und Domino-Effekte eigens belegen; grenzüberschreitende Gewässerfolgen getrennt. |
| R6 | Welche Schutz- und Entwarnungshinweise gelten? | [Warnportal des Bundes](https://warnung.bund.de/) und herausgebende Behörde; anlassbezogen | M; D5 | Keine eigene toxikologische Handlungsanweisung; Produktionsfreigabe ≠ sichere Umgebung; Warnlage nach A.9.3. |
| R7 | Bei einem Ereignis im grenznahen Ausland: Welche deutsche Stelle wurde wann und auf welchem Weg unterrichtet, und ist eine Wirkung auf deutschem Gebiet amtlich festgestellt oder ausgeschlossen? | Grenznahe Katastrophenschutzbehörden und Lagezentrum des Landes; GMLZ; Behörde des Ereignisstaats | L/M; D1/D3 | Warnraum, Messwerte und Verletzte im Ausland bleiben Auslandsangaben (A.1 Nr. 6). Keine Meldung deutscher Stellen gefunden ≠ keine Wirkung. Anlagenklasse nach Angabe der dortigen Behörde wiedergeben, nicht nach § 2 12. BImSchV einordnen. |

### 3. Auswertung: Prüfpunkte

**Gesundheit und Fachunterstützung.** Tatsächlich erkrankte/verletzte Personen, bestätigte Exposition, vorsorglich untersuchte und evakuierte Personen mit Zeitstand und Überschneidung trennen; D2 ausschließlich nach A.2 und Zählregeln A.3. Verdachtsabklärung ist keine bestätigte Vergiftung. Bei TUIS, Messdiensten oder analytischer Fachunterstützung zwischen Beratungsanfrage, Zusage, Anfahrt, Einsatz und verwertbarem Ergebnis unterscheiden. Spezialgerät allein bestimmt weder D3 noch D4; benötigte Fähigkeit, zuständigen Anforderungsweg und reale Verfügbarkeit dokumentieren. C09 bei eigenständiger medizinischer Versorgungsfolge, B10/C14/C15 bei belegtem Wasser-, Lebensmittel- oder Entsorgungsbezug, C02 bei fachbehördlich benanntem Bauwerksversagen nach Explosion heranziehen.

Alle acht Achsen nach Teil A.2 prüfen; hier besonders:

- **D1:** Was ist Mess-, Modell-, Warn- oder Sperrraum? Kodierung nach belegtem Wirkungsraum, Warnung als Maßnahme darstellen.
- **D3:** Betreiber trägt die betriebliche Gefahrenabwehr (Stufe 0 möglich); bei behördlicher Übernahme neu prüfen. Rechtskategorie einer Anlage (Betriebsbereich der unteren oder oberen Klasse nach § 2 12. BImSchV) und eingesetzte Spezialressource bestimmen keinen Radarwert automatisch.
- **D7:** Fehlende Stoffidentifikation kann eine wesentliche Informationslücke sein, wenn sie Schutzentscheidungen betrifft (A.2 D7); widersprüchliche Angaben ebenso. Eine ausstehende Detailanalyse ohne Entscheidungsrelevanz erhöht D7 nicht.

**Beurteilung/Tendenz:** Ende der Freisetzung und Aufhebung der Warnung sind nicht Entspannung aller Folgen; Kontamination kann nachwirken.

**Offenlassen:** D2 ohne abgestimmte Personendaten; D5 solange Stoff- und Freigabefragen keine Dauer erlauben.

### 4. Darstellung

**Beendigung je Wirkung.** Brandbekämpfung abgeschlossen, Freisetzung beendet, Warnung aufgehoben, Fläche freigegeben, Kontamination beseitigt und Betrieb wiederhergestellt sind eigene Statusangaben. Für Löschwasser, Rückstände, kontaminiertes Material und länger gesperrte Verkehrs-/Versorgungsflächen zuständige Fachbewertung und nächste Prüfung nennen. Ein industrieller Großbrand ohne nachgewiesene Gefahrstofffreisetzung bleibt B07, wenn der industrielle Bezug und relevante Außenwirkung oder überörtlicher Bedarf belegt sind; ohne industriellen oder Gefahrgutbezug B17 mit C05/C02 nach Wirkung prüfen.

| Meldungsbereich | Lageart-spezifische Leitfrage |
|---|---|
| Lage & Ereignis | Ereignis, Stoff, Messwerte und Warnung mit jeweiligem Zeitstand und Bestätigungsgrad |
| Risiken & Auswirkungen | Gesundheits- und Umweltfolgen belegt vs. möglich; Folgekontamination eigens |
| Maßnahmen & Handlungsempfehlungen | Geltende Schutzmaßnahmen (Warnung, Evakuierung, Verzehrwarnungen) mit Status; eingesetzte Fachunterstützung |
| Abhängigkeiten & Interdependenzen | Kopplungen zu Trinkwasser, Verkehr, benachbarten Anlagen und Gewässern |

Übertrag, Abschlusscheck und Querschnittsprüfungen nach Teil A.4, A.5 und A.9.

### 5. Ansprechstellen und Pflege

**Ansprechstellen:** Zuständige Gefahrenabwehr-, Umwelt- und Gesundheitsbehörden · Betreiber · TUIS (VCI) · UBA/ZEMA (Einordnung) · [BBK Gefahrstoff-Freisetzung](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Schutz-suchen/Gefahrstoff-Freisetzung/gefahrstoff-freisetzung_node.html) (Hintergrund)

**Fachgrundlagen** (A.6; sie bestätigen kein aktuelles Ereignis und werden im Quellenverzeichnis der Meldung nur geführt, wenn eine Aussage darauf beruht):

- Störfall-Verordnung (12. BImSchV) in Umsetzung der Richtlinie 2012/18/EU (Seveso III): [§ 2 Begriffsbestimmungen](https://www.gesetze-im-internet.de/bimschv_12_2000/__2.html), [§ 19 Meldeverfahren](https://www.gesetze-im-internet.de/bimschv_12_2000/__19.html), [Anhang VI Meldekriterien und Inhalt der Mitteilung](https://www.gesetze-im-internet.de/bimschv_12_2000/anhang_vi.html) – tragen die Einordnungstabelle und R1. Die Mengenschwellen der Stoffliste (Anhang I) werden nicht in die SOP übernommen; die Einordnung trifft die Behörde.
- Zentrale Melde- und Auswertestelle für Störfälle und Störungen (ZEMA) beim UBA: Einordnung von Vergleichsfällen; in den Ansprechstellen genannt, Fundstelle vor Verwendung prüfen (A.6).

**Offene Punkte:** Die Abgrenzung industrieller Großbrände ohne Gefahrstofffreisetzung (Abschnitt 4, „Beendigung je Wirkung“) an Bewertungsfällen erproben (z. B. `evaluation/faelle/sop-chemie-ohne-aussenfreisetzung.json`). Kontrastfälle für die Einordnungstabelle: Ereignis nach Anhang VI mit Warnung, aber ohne belegte Außenwirkung · Großbrand in einem Betriebsbereich ohne Meldekriterium · Gefahrgutunfall auf der Schiene ohne bestätigte Freisetzung · Lagerbrand mit Löschwasserfolge für ein Gewässer.
