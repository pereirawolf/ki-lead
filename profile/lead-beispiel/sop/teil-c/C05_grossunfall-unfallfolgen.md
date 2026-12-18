<a id="c05"></a>

## C05. Baustein LEAD: Großunfall und überörtliche Unfallfolgen

```yaml
kennung: "C05"
typ: "Themenbaustein"
bausteintyp: "Themenbaustein"
lesegruppe: "Besondere Ereignis- und Gefahrenlagen"
lageart: "Größerer Verkehrs-, Industrie- oder Veranstaltungsunfall, Gedränge, mit relevantem Schutz-, Rettungs-, Betreuungs- oder Versorgungsbedarf"
art_zuordnung: ["Sonstiges", "Industrieunfall / Chemieunfall", "Sabotage / Anschlag / Terrorismus"]
art_hinweis: "„Industrieunfall / Chemieunfall“ bei Brand, Explosion oder Freisetzung in Anlagen oder bei Gefahrguttransporten (B07); „Sabotage / Anschlag / Terrorismus“ nur bei behördlich benanntem Tatbezug (B16); sonst „Sonstiges“ und einschlägige Folgenarten ergänzen"
anschluss: "B07, B16, B11, B12, B14, B17; C09, C16, C13, C02"
zweck: "Erfassung medizinischer, Betreuungs-, Verkehrs- und Versorgungsfolgen größerer Unfälle."
version: "1.2.0"
status: "Inhaltsgerüst – vor Verwendung Quellen, Fachzuständigkeit und organisationsspezifische Verfahren konkretisieren"
stand: "18.12.2026"
pflegeverantwortlich: "Herausgeber der Beispielfassung (bei Übernahme: fachlich zuständige Funktion eintragen)"
quellen_geprueft_am: "18.12.2026 – ZSKG § 16 am Normtext per Direktabruf gelesen, Prüfsumme im Quellenregister (IG-2026-W51-06); BBK-Leitlinien PSNV nur in einer nichtamtlichen Kopie eingesehen (externes Gutachten); keine Prüfung landesrechtlicher Alarm- und Führungsregeln"
naechste_pruefung_faellig: "31.03.2027"
pruefausloeser: "Änderung von ZSKG § 16; Neuauflage der BBK-Leitlinien PSNV; Rückblick nach A.8.3; Änderung von Kodierleitfaden, Darstellungsdatei oder Schema"
bisherige_kennung: "N16"
bisherige_ids: ["baustein-n16"]
```

### 1. Anwendungsbereich und Befassungsanlässe

**Umfasst / grenzt ab von:** Größere Verkehrs-, Industrie- und Veranstaltungsunfälle sowie Gedränge mit relevantem Schutz-, Rettungs-, Betreuungs- oder Versorgungsbedarf. Auch ein örtlich begrenztes Ereignis kann bei fehlender Spezialfähigkeit oder kritischem Funktionsverlust übergreifend relevant sein; keine feste Patientenzahl oder Verwaltungsgrenze als Aufnahmeschwelle. Unfallursache und Ermittlungsstand dürfen offenbleiben, während belegte Folgen bewertet werden; weder Veranstaltungsbezug noch ungeklärte Ursache belegen eine Sicherheitsbedrohung. Die Ursachen-SOP geht vor: bei Brand, Explosion oder Freisetzung in Anlagen oder bei Gefahrguttransporten B07, bei behördlich benanntem Tatbezug B16; ohne passende Ursachenart B17 begründet verwenden. C05 vertieft dann die Unfallfolgen. Medizinische Versorgungsfolgen C09, Bauwerksversagen C02, Betreuung und Unterbringung C16, kritische Verkehrs- und Logistikfolgen C13 nur bei jeweils eigenständigem Befund. Keine eigene Sichtung, Unfallrekonstruktion oder Schuld- bzw. Täterzuschreibung.

**Befassungsanlässe:** Größerer Verkehrs-, Industrie- oder Veranstaltungsunfall mit relevantem Hilfebedarf · Gedränge oder Unfall mit überörtlichen medizinischen, Betreuungs- oder Verkehrsfolgen · Ereignis mit fehlender Spezialfähigkeit oder kritischem Funktionsverlust, auch örtlich begrenzt.

**Zuordnung im Schema:** „Sonstiges“; „Industrieunfall / Chemieunfall“ bzw. „Sabotage / Anschlag / Terrorismus“ unter den Bedingungen in `art_hinweis`; einschlägige Folgenarten ergänzen.

### 2. Erfassung: Prüffragen

**Ereignis- und Personenprofil:** Ereignisort und -zeit, belegten Hergang, tatsächlich betroffene Funktionen und Stand der Angaben festhalten. Bestätigte Tote, Verletzte, Vermisste, tatsächlich Evakuierte, Betreute und noch ungeklärte Gruppen getrennt führen; Überschneidungen nicht addieren. Fahrgast- oder Besucherzahl und Fahrzeugkapazität sind keine Schadensbilanz. Eine bestätigte Mindestzahl ausdrücklich als solche kennzeichnen (Kodierleitfaden, Mindestkodierung). Aktualisierte Zählungen können bessere Erfassung statt neuer Schäden bedeuten. Sichtungskategorien nur für tatsächlich fachlich gesichtete Personen wiedergeben; die Redaktion weist keine Kategorien zu. Die Darstellung bleibt aggregiert.

| ID | Leitfrage | Quelle & Aktualität | Prüfen für | Hinweis/Stolperstelle |
|---|---|---|---|---|
| R1 | Was ist bestätigt, was ist noch vermisst oder unklar? | Lagemeldungen (A.3) | L | Vermisste nicht als Sichtungskategorie führen; Zahlen mit Stand. |
| R2 | Welche Menschen benötigen tatsächlich Behandlung, Betreuung oder Weitertransport? | Lagemeldungen (A.3); Rettungsdienst | R; D2 | Behandelte, Betreute und Vermisste nicht addieren (A.3). Eine geänderte Sichtungskategorie oder die ärztliche Sichtung am Aufnahmeort ist kein zusätzlicher Verletzter; Erfassungsstand je Angabe nennen. |
| R3 | Welche Fähigkeiten sind vor Ort wirksam, welche fehlen? | Lagemeldungen (A.3) | M; D4 | Bedarfsdeckung nach A.9.1; Nachfrage nach C09. |
| R4 | Welche Folgen bestehen für Verkehrswege, Infrastruktur und Nachbarregionen? | Betreibermeldungen (A.3) | R/I; D6 | Verkehrsfolgen nach C13. |
| R5 | Welche Schutzentscheidungen, Sperren und tatsächlich nutzbaren Ausweichwege gelten für welche Funktion? | Zuständige Gefahrenabwehr- und Verkehrsstellen; Betreiber zur eigenen Leistung (B) | L/R/M; D1/D6 | Rettungszugang, Weitertransport, Schutzbereich und allgemeine Verkehrsführung getrennt; angekündigt ≠ wirksam. |
| R6 | Welcher Zielzustand ist für die Befassung maßgeblich, und welche Fachprognose, Freigabe oder Nachlaufbedingung liegt vor? | Zuständige Einsatz- und Gefahrenabwehrstellen; Betreiber; Gesundheits- und Betreuungsstellen nach Funktion | M; D5/D8 | Ende der Rettungsphase, abgeschlossene Personenerfassung, Freigabe, Entlastung von Aufnahme- und Betreuungskapazität und wiederhergestellte Versorgung sind verschiedene Ziele. |
| R7 | Welche psychosoziale Notfallversorgung, Personenauskunft und Angehörigeninformation sind für Betroffene, Angehörige, Vermissende und Einsatzkräfte tatsächlich eingerichtet, und wie lange tragen sie? | Zuständige Einsatz-, Gesundheits- und Betreuungsstellen; Lagemeldungen (A.3) | M/R; D4 | Versorgung von Betroffenen und von Einsatzkräften getrennt führen (BBK-Leitlinien PSNV). Betreute sind keine Verletzten (A.3). Eingerichtet ≠ ausreichend; keine Personendaten. |

**Bedarf und wirksame Hilfe:** Für die bewertungsrelevante Lücke benennen, welche Rettungs-, Transport-, Behandlungs-, Betreuungs- oder Spezialfähigkeit benötigt wird und welche davon tatsächlich nutzbar ist. Angefordert, angeboten, zugesagt, zugeführt, eingesetzt und wirksam trennen (A.4, A.9.1); die Herkunft eingesetzter externer Hilfe nachweisen, Einsatzumfang oder Entfernung allein begründen D4 nicht. Medizinische Aufnahmefähigkeit und Transportpfad nach C09, Betreuung besonderer Bedarfe nach C16. Psychosoziale Notfallversorgung für Betroffene, Angehörige und Einsatzkräfte sowie Personenauskunft und Angehörigeninformation als eigenen Bedarf prüfen (R7; Kapazität, Herkunft, Stand), ohne Personendaten und ohne diese Personen als Verletzte zu zählen. Personal und Ablösung, gleichzeitige Einsätze und gemeinsam gebundene Spezialressourcen nach A.7.4; keine Mittelzuteilung durch die Lagebildredaktion.

**Prüfpfade nach Lage** (kombinierbar, keine Eskalationsstufen):

| Lage | Schwerpunkt | Stolperstelle |
|---|---|---|
| Verkehrsunfall (Bahn, Bus, Autobahn) mit vielen unverletzten Reisenden | R1, R2, R5 mit C13 und C16 | Fahrgastzahl ≠ Betroffene; Betreute ≠ Verletzte (A.3). Weiterreise und Betreuung sind ein eigener Bedarf. |
| Gedränge bei einer Veranstaltung, Ursache ungeklärt | R1, R2, R3, R7 mit C09 | Keine Sicherheits- oder Tatzuordnung ohne Behördenangabe (B14, B16). Aktualisierte Zahlen können bessere Erfassung statt neuer Schäden bedeuten. |
| Unfall mit Gefahrstofffreisetzung in einer Anlage oder beim Transport | B07 als Dach, dann R2 bis R6 | C05 vertieft nur die Unfallfolgen; Exposition und Verletzung getrennt führen (B07). |
| Flug- oder Schiffsunfall mit Beteiligung von Bundesstellen | R1, R3, R5 | Untersuchungsbegriffe der Bundesstellen (Eisenbahn-, Flugunfall-, Seeunfalluntersuchung) mit Stelle wiedergeben; eine Untersuchungskategorie ist keine Beurteilung. D3 nach der tatsächlich wahrgenommenen Funktion. |
| Örtlich begrenzter Unfall mit fehlender Spezialfähigkeit | R3 zuerst (A.9.1), dann R6 | Auch eine kleine Lage kann erheblich sein. Angefordert ≠ eingesetzt; akuter Bedarf nach A.7.3. |
| Längerer Nachlauf mit gesperrter Strecke, gebundener Aufnahmekapazität oder fortdauernder Betreuung | R4, R6, R7 | Rettungsende ≠ Abschluss (A.8.2). Entlastung der Aufnahmekapazität belegen (C09). |

### 3. Auswertung: Prüfpunkte

- **D1:** Raum tatsächlich belegter Schutz-, Schadens- oder Versorgungsfolgen, nicht Veranstaltungsgröße, Herkunft der Gäste oder Fahrstrecke.
- **D2:** Unmittelbar Betroffene nach Kodierleitfaden mit tragfähigem Beleg zu passendem Zeitpunkt und Bezugsraum; eine bestätigte Mindestzahl darf als Mindestwert kodiert werden. Es gibt keine zusätzliche Pflicht zur amtlichen Zählung. Fahrgäste, Besuchende, Vermisste und Betreute nicht automatisch als direkt betroffen summieren.
- **D3:** Bewertete Funktion und belegte Steuerung nachweisen; eine Unfalluntersuchung durch eine Bundesstelle ist für sich keine Steuerung der Bewältigung (Kodierleitfaden D3). Polizeipräsenz oder großes Medieninteresse legen keine Stufe fest.
- **D4:** Herkunft tatsächlich eingesetzter externer Hilfe mit Herkunftsort nachweisen (R3; Kodierleitfaden D4); Einsatzumfang, Entfernung oder Trägerebene der Organisation begründen keine Stufe.
- **D5:** Fachlich belegte Restdauer bis zum benannten Schutz- oder Versorgungsziel (R6); Rettungsende, Freigabe und Wiederherstellung unterscheiden.
- **D6:** Konkrete Funktionskopplungen statt bloßer Lage an einem Verkehrsweg oder in einer Industrieanlage.
- **D7:** Entscheidungsrelevante Informationslücken der befassten Stellen, etwa widersprüchliche oder fehlende Angaben zu Verletzten, Vermissten und Aufnahmekapazität; eine ungeklärte Unfallursache verhindert keine Folgenbewertung und ist kein hoher D7-Wert.
- **D8:** Beobachteter Verlauf im Bezugszeitraum; neue Meldungen oder korrigierte Zahlen allein belegen weder Umschlag noch Verschärfung (Kodierleitfaden D8).

**Beurteilung/Tendenz:** Nach konkreten Folgen, nutzbarer Hilfe, verbleibender Lücke und Entwicklung im Referenzraum; Ereignisbezeichnung, Bilder oder eine formale Alarmstufe legen die Beurteilung (A.4) nicht fest.

**Offenlassen:** D2 ohne tragfähige Zahl unmittelbar Betroffener nach Kodierleitfaden; D5 ohne benanntes Ziel und belastbare Fachprognose.

### 4. Darstellung

Nach der Dach-SOP der Ursache bzw. B17. „Lage & Ereignis“: Unfallbefund, unmittelbare Folgen, offene Ursache. „Risiken & Auswirkungen“: belegte medizinische, Betreuungs- und Versorgungswirkung und bedingte Folgerisiken. „Maßnahmen & Handlungsempfehlungen“: tatsächlich wirksame Hilfe, Maßnahmenstatus, zuständig adressierter Klärungsbedarf. „Abhängigkeiten & Interdependenzen“: kritische Folgeketten und nutzbarer Ersatz. Die Kernaussage beantwortet: Welche Schutz- oder Versorgungsleistung fehlt für wen, was trägt noch, und welche Abstimmung ist erforderlich? Neubewertung bei bestätigtem neuem Schadensumfang, kritischer Versorgungslücke, veränderter Hilfe- oder Aufnahmelage oder neuer Fachprognose. Akuter Bedarf nach A.7.3, Fristen nach A.4. Abschluss nicht allein nach Rettungsende oder ausbleibender Berichterstattung; Versorgungs- und Betreuungsnachlauf nach A.8.2 klären.

### 5. Ansprechstellen und Pflege

**Ansprechstellen:** Zuständige Gefahrenabwehr- und Einsatzstellen · Gesundheits- und Betreuungskoordination zur eigenen Aufgabe · Polizei zu bestätigten Ermittlungsangaben · betroffene Verkehrs-, Infrastruktur- und Veranstaltungsbetreiber zur eigenen Leistung (B). Quellenrollen nach A.3; weder Polizei noch Veranstalter pauschal als Gesamtleitung darstellen.

**Fachgrundlagen** (A.6; sie bestätigen kein aktuelles Ereignis und werden im Quellenverzeichnis der Meldung nur geführt, wenn eine Aussage darauf beruht):

- ZSKG: [§ 16 Zivilschutz- und Katastrophenhilfegesetz](https://www.gesetze-im-internet.de/zsg/__16.html) (Bundesgesetz; Abs. 1 Unterstützung eines Landes bei Lageerfassung und Vermittlung von Engpassressourcen, Abs. 2 Koordinierung von Hilfsmaßnahmen auf Ersuchen, Abs. 3 Zuständigkeit der Länder für das operative Krisenmanagement). Trägt C05/R3. Grenze: Ersuchen und Umfang im Einzelfall belegen; aus der Größe eines Unfalls folgt keine Koordinierung durch den Bund.
- BBK-Leitlinien PSNV: Psychosoziale Notfallversorgung: Qualitätsstandards und Leitlinien Teil I und II (Bundesamt für Bevölkerungsschutz und Katastrophenhilfe, Praxis im Bevölkerungsschutz Band 7, 3. Auflage 07.2012, ISBN 978-3-939347-37-8; Ergebnis des Konsensus-Prozesses 2007–2010 mit Behörden von Bund und Ländern und Organisationen), Kapitel II. Trägt C05/R7. Grenze: freiwillige Selbstverpflichtung der Beteiligten, rechtlich nicht bindend; gelesen in einer nichtamtlichen Kopie, amtlichen Download vor Verwendung bestätigen.

Alarm- und MANV-Stufen sowie die Führungsorganisation richten sich nach Landesrecht (A.1 Nr. 8; C09).

**Offene Punkte:** Eine Tabelle der Unfall- und Untersuchungsbegriffe (Eisenbahn-Unfalluntersuchungsverordnung mit Richtlinie (EU) 2016/798, Flugunfall-Untersuchungs-Gesetz, Seesicherheits-Untersuchungs-Gesetz, Havariekommando-Vereinbarung) erst nach Prüfung am Original aufnehmen; amtlichen Download der BBK-Leitlinien PSNV bestätigen (A.6). Abgrenzung zu B14 bei Veranstaltungen an einem Übungsfall prüfen. Lokale Führungs- und Meldewege und die fachliche Pflegefunktion organisationsspezifisch festlegen. Übungsfälle: Verkehrsunfall mit vielen unverletzten Reisenden, Gedränge ohne belegte vorsätzliche Ursache, Industrieunfall mit Gefahrstofffreisetzung unter B07, längerer Verkehrs- oder Versorgungsnachlauf.
