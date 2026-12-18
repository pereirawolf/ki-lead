<a id="c04"></a>

## C04. Baustein LEAD: Vulkanasche mit Deutschland- oder Versorgungsbezug

```yaml
kennung: "C04"
typ: "Themenbaustein"
bausteintyp: "Themenbaustein"
lesegruppe: "Besondere Ereignis- und Gefahrenlagen"
lageart: "Fachlich erwartete oder bestätigte Vulkanaschelage mit Bezug zu Luftverkehr, Gesundheit oder kritischer Versorgung in Deutschland"
art_zuordnung: ["Sonstiges"]
art_hinweis: "einschlägige bestehende Folgenarten ergänzen"
anschluss: "B17, B12, C13; C09/C10 bei medizinischen Gütern oder Transfers; B11 bei gesundheitlichen Folgen bodennaher Exposition; B04 nur bei gesondert belegtem Erdbeben mit eigenem Deutschlandbezug"
zweck: "Erfassung von Verkehrs- und Versorgungsfolgen einer Vulkanaschelage."
version: "1.3.0"
status: "Beispielfassung – vor Verwendung organisationsspezifisch konkretisieren und fachlich prüfen"
stand: "18.12.2026"
pflegeverantwortlich: "Herausgeber der Beispielfassung (bei Übernahme: fachlich zuständige Funktion eintragen)"
quellen_geprueft_am: "18.12.2026 – DWD-Gesetz § 4 und LuftVG § 26 am Normtext per Direktabruf gelesen, Prüfsummen im Quellenregister; ICAO Doc 9766 (Änderungsstand 16.09.2024; Teil 2, Abschnitte 4.2.5 und 4.6.1, Tabelle 4-4) per Webabruf gezielt abgeglichen, ohne Prüfsumme; Durchführungsverordnung (EU) 2019/123 nur nach externem Gutachten, amtlicher Volltext nicht abgerufen (IG-2026-W51-05); keine Prüfung regionaler Notfallpläne der Luftfahrt und betrieblicher Verfahren"
naechste_pruefung_faellig: "31.03.2027"
pruefausloeser: "Neue Ausgabe oder Änderung von ICAO Doc 9766; Änderung von DVO (EU) 2019/123, DWD-Gesetz § 4 oder LuftVG § 26; Rückblick nach A.8.3; Änderung von Kodierleitfaden, Darstellungsdatei oder Schema"
bisherige_kennung: "N18"
bisherige_ids: ["baustein-n18"]
```

### 1. Anwendungsbereich und Befassungsanlässe

**Umfasst / grenzt ab von:** Fachlich begründet erwartete oder bestätigte Vulkanaschelage mit konkretem Schutz-, Luftverkehrs- oder Versorgungsbezug zu Deutschland. Frühe Befassung nach A.1 Nr. 1, wenn ein benennbarer Vorbereitungs- oder Abstimmungsbedarf besteht; eine ferne Eruption ohne solchen Pfad genügt nicht. Eruption, Asche in der Atmosphäre, bodennahe Konzentration und Ablagerung am Boden unterscheiden. Vulkanische Gase und daraus entstehende Aerosole sind nicht mit Asche gleichzusetzen; bei gesundheitlichen oder Umweltfolgen die zuständige Fachbewertung und die passende Dach-SOP ergänzen. Ein deutscher Wirkungsbezug kann auch über unterbrochene ausländische Luftverkehrs- oder Lieferwege entstehen, ohne dass Asche über Deutschland nachgewiesen ist. Nicht mit Weltraumwetter (C03) vermischen. Keine eigene Flugfreigabe, Luftraumsperrung oder gesundheitliche Grenzwertentscheidung; eine Warnung allein bestimmt keinen Radarwert.

**Befassungsanlässe:** Fachlich erwartete oder bestätigte Aschelage mit konkretem Bezug zu Luftverkehr, Gesundheit oder kritischer Versorgung · bestätigte Einschränkung des Luftverkehrs mit Schutz- oder Versorgungsfolgen in Deutschland, auch über ausländische Flughäfen oder Lieferwege.

**Zuordnung im Schema:** „Sonstiges“; einschlägige bestehende Folgenarten ergänzen.

### 2. Erfassung: Prüffragen

**Asche- und Vorhersageprofil:** Zuständiges Vulkanasche-Beratungszentrum (VAAC) nach Eruptionsgebiet, ergänzende Fachquelle, Ausgabe- und Gültigkeitszeit mit Zeitzone, Gebiet, Höhenbereich, Produktart und Unsicherheit erfassen. Beobachtung (Satellit, Boden, Luftfahrzeug), modellierte Ausbreitung und fachlich bearbeitetes Advisory unterscheiden. Ein Kartenpolygon ist weder Schadensfläche noch Luftraumsperrung; verschiedene Höhenbereiche oder Gültigkeitszeiten nicht zu einer einheitlich betroffenen Fläche überlagern. Ein fehlender Messnachweis ist bei begrenzter Beobachtungsabdeckung keine Entwarnung. Die für Deutschland bzw. den konkreten Versorgungsweg relevante aktuelle Ausgabe verwenden; ältere Karten nicht als gegenwärtige Lage darstellen. Keine eigene Ausbreitungsrechnung oder Konzentrationsschätzung.

**Einordnung nach Farbcode und Produkt der Internationalen Luftstraßen-Vulkanüberwachung (IAVW).** Die Tabelle dient der Recherche. Farbcode und Produkt werden mit herausgebender Stelle und Ausgabezeit übernommen, nicht selbst festgelegt; im Meldungstext steht etwa „Farbcode ORANGE (ICAO Doc 9766) laut Vulkanobservatorium“, nicht „ORANGE“ allein.

| Farbcode bzw. Produkt (ICAO Doc 9766) | Fallgruppe | Abgrenzung für die Befassung |
|---|---|---|
| Farbcode GREEN (Tabelle 4-4) | Vulkan im normalen, nicht eruptiven Zustand, oder die Aktivität hat aufgehört | Kein Befassungsanlass. Den Farbcode vergibt das staatliche Vulkanobservatorium, nicht das VAAC. |
| Farbcode YELLOW | Unruhe über dem Hintergrundniveau, oder die Aktivität hat nachgelassen und wird weiter überwacht | Beobachtungssignal; ohne begründeten Pfad nach Deutschland kein Anlass (A.1 Nr. 3). |
| Farbcode ORANGE | erhöhte Unruhe mit gestiegener Ausbruchswahrscheinlichkeit, oder Ausbruch ohne bzw. mit geringer Asche | Frühe Befassung nur mit benennbarem Vorbereitungs- oder Abstimmungsbedarf (A.1 Nr. 1); keine Asche über Deutschland ableiten. |
| Farbcode RED | Ausbruch steht unmittelbar bevor oder läuft mit erheblichem Ascheausstoß | Aussage über den Vulkan, nicht über Ausbreitung, Luftraum, Flugbetrieb oder Bodenwirkung. |
| Farbcode UNASSIGNED | Die Informationen reichen für eine Einstufung nicht aus | Weder Nullbefund noch Entwarnung (A.3). |
| VONA – Mitteilung des Vulkanobservatoriums für die Luftfahrt (Abschnitt 4.2, Anlage E) | Meldung des staatlichen Vulkanobservatoriums mit Farbcode | Quelle zum Zustand des Vulkans; ersetzt weder Advisory noch Betriebsentscheidung. |
| Vulkanasche-Advisory und Grafik des VAAC (Abschnitt 4.6) | Beratungsinformation zu beobachteter und vorhergesagter Aschewolke mit Höhenbereich und Gültigkeit | Beratung, keine Sperrung und kein Flugverbot. Zuständigkeitsgebiete nach Teil 2: VAAC London unter anderem für die Fluginformationsgebiete Reykjavik, London, Shanwick, Norwegen, Schweden, Finnland und Kopenhagen, VAAC Toulouse für die übrige Region Europa; die Empfängerlisten nennen die deutschen Fluginformationsgebiete bei Toulouse, Bremen zusätzlich bei London. Nähert sich eine Wolke dem Gebiet eines anderen VAAC, koordiniert das zuständige VAAC und kann die Verantwortung übergeben (Abschnitt 4.6.1); Produkt und herausgebende Stelle deshalb je Ausgabe prüfen. |
| SIGMET für Vulkanasche (Abschnitt 4.5) | Warnmeldung der Flugwetterüberwachungsstelle für ihr Fluginformationsgebiet | Gilt für das benannte Gebiet und Zeitfenster; ein SIGMET belegt keine Betriebseinschränkung und keine Bodenwirkung. |
| ASHTAM bzw. NOTAM (Abschnitte 4.3, 4.4) | Luftfahrtnachricht über das NOTAM-Büro des Staates auf Angabe der Flugverkehrskontrollstelle | Inhalt (Hinweis oder Beschränkung), Gebiet und Geltung im Wortlaut der Nachricht übernehmen; nicht aus dem Advisory erschließen. |

Farbcodes und Produkte dieser Tabelle sind keine Ereignisarten, Radarstufen oder SOP-Kennungen.

| ID | Leitfrage | Quelle & Aktualität | Prüfen für | Hinweis/Stolperstelle |
|---|---|---|---|---|
| R1 | Welche Fachinformation beschreibt Ausbreitung, Höhenbereich, Zeitfenster und Unsicherheit? | Zuständiges VAAC; DWD als Flugwetterdienst; weitere Fachdienste der Luftfahrt und Meteorologie; fallbezogen | L/R | Vorhersage mit Gültigkeit und Unsicherheit; Prognosen erst nach Abgleich von Zeit, Höhe und Produkt vergleichen. |
| R2 | Welche Verkehrs- bzw. Versorgungsausfälle sind tatsächlich wirksam? | Betreibermeldungen (A.3) (Flughäfen, Luftverkehr) | R; D6 | Wirksam ≠ befürchtet. |
| R3 | Welche Ersatzwege bestehen, welche kritischen Güter sind betroffen? | Betreibermeldungen (A.3) | I; D6 | Nach C13 und „Versorgungspfad“. |
| R4 | Welche bodennahe Exposition oder Ablagerung und welche gesundheitlichen, betrieblichen oder infrastrukturellen Folgen sind fachlich belegt? | Zuständige Umwelt- und Gesundheitsbehörden; meteorologische Fachdienste; Betreiber zur eigenen Anlage (B); Raum, Messstand und Stoffbezug prüfen | L/R/I; D2/D6 | Asche in Flughöhe ist kein Beleg bodennaher Belastung. Schutzempfehlungen nur mit zuständigem fachlichem Ursprung und Gültigkeit; keine eigene medizinische oder toxikologische Bewertung. |
| R5 | Welche aktuelle Verkehrs- oder Betriebsentscheidung und welche geeigneten Ersatzwege sind bestätigt? | Zuständige Luftfahrtstellen, Flugsicherung, Flughafen- und Verkehrsbetreiber, betroffene Versorgungsträger | L/M/I; D3/D6 | Fachadvisory, amtliche Beschränkung und Betreiberentscheidung getrennt (Absatz „Luftverkehrsstatus“). |
| R6 | Welche Freigabe-, Neubewertungs- und Wiederanlaufbedingungen gelten für den gewählten Zielzustand? | Zuständige Fachstellen und Betreiber | M; D5/D8 | Ende der Eruption, Ende der relevanten Ascheexposition, Betriebsfreigabe und abgearbeiteter Liefer- oder Versorgungsrückstand sind verschiedene Ziele. |

**Luftverkehrsstatus:** Advisory bzw. Fachprognose, gegebenenfalls geltende amtliche Luftfahrtinformation oder Beschränkung, betriebliche Risikobewertung und tatsächlichen Betriebsstatus getrennt erfassen, jeweils mit herausgebender Stelle, Geltungsbereich und Stand. Einzelne Flugausfälle belegen weder die Schließung eines Flughafens noch die Sperrung des Luftraums; ein Warngebiet ist kein Flugverbot. Flugbetriebliche Entscheidungen werden nicht von der Lagebildredaktion abgeleitet; keine Konzentrationsgrenzen oder Ausnahmeregeln aus früheren Ereignissen übernehmen. Folgen für Rettungs- und Spezialtransporte nur bei konkretem Vorgang und bestätigter Einschränkung.

**Versorgungspfad:** Welche konkret benötigten Güter, Personen oder Spezialfähigkeiten kommen auf welchem Weg nicht rechtzeitig an? Bestand am Bedarfspunkt, kritisches Zeitfenster und bestätigte Ersatzroute mit Kapazität, Laufzeit und nötiger Kühl- oder Spezialtransportfähigkeit nach C13 prüfen. Abhängigkeit vom Luftverkehr ist noch keine Versorgungslücke, eine Ersatzroute auf der Karte noch keine nutzbare Zuführung. Bei medizinischen Gütern oder Transfers C09 und C10, bei anderen kritischen Gütern die passenden Bausteine. Nach Wiederaufnahme des Flugverkehrs Rückstau, Verteilung und lokale Bedarfsdeckung getrennt verfolgen; dieselbe Ware oder Transportkapazität nicht in mehreren Meldungen als verfügbar zählen (A.7.4).

**Prüfpfade nach Lage** (kombinierbar, keine Eskalationsstufen):

| Lage | Schwerpunkt | Stolperstelle |
|---|---|---|
| Asche in Reiseflughöhe über Europa, keine Bodenwirkung | R1, R5, R2 | Advisory ≠ Sperrung; ein Polygon ist keine betroffene Fläche. D1 und D2 nur aus belegter Wirkung. |
| Betriebliche Einschränkungen ohne amtliche Luftraumbeschränkung | R5, R2, R3 | Einzelne Flugausfälle ≠ Flughafenschließung; Betreiberentscheidung mit Stelle und Stand. |
| Unterbrochener Import- oder Lieferweg ohne Asche über Deutschland | R3, R2 mit C13 und C10 | Abhängigkeit vom Luftverkehr ≠ Versorgungslücke; Bestand am Bedarfspunkt und Zeitfenster belegen. |
| Bodennahe Exposition oder Ablagerung in Deutschland | R4 mit B11 | Asche in Flughöhe belegt keine Bodenbelastung; Gase und Aerosole sind keine Asche. Nur zuständige Fachbewertung. |
| Patiententransfer, eiliger medizinischer Transport oder Spezialkräfte auf dem Luftweg betroffen | R3, R5 mit C09 | Nur konkreter Vorgang mit bestätigter Einschränkung; Ersatzroute mit Kapazität und Laufzeit. |
| Wiederanlauf nach Ende der Einschränkung | R6 | Ende der Eruption ≠ Betriebsfreigabe ≠ abgebauter Rückstau; Abschluss nach A.8.2. |

### 3. Auswertung: Prüfpunkte

- **D1:** Nur belegte Wirkungen im Referenzraum; Vulkanstandort und Aschepolygon nicht übernehmen. Reale Schutz- oder Versorgungsfolgen von Maßnahmen getrennt prüfen.
- **D2:** Nur unmittelbar Betroffene im Referenzraum nach Kodierleitfaden D2; die Zahl aller Flugreisenden oder gestrichener Flüge nicht übernehmen.
- **D3:** Bewertete Funktion benennen, etwa Verkehrs- oder Betriebsentscheidung oder Versorgung; Fachinformation nur, wenn eine tatsächlich relevante Informationsfunktion durch die Lage beeinträchtigt ist; eine internationale Fachquelle (VAAC, Vulkanobservatorium) ist keine internationale Steuerung. Strukturelle Zurechnung in der Vorsorge nach Kodierleitfaden bleibt möglich.
- **D4:** Externe Unterstützung nur bei tatsächlichem ereignisbezogenem Einsatz mit Herkunftsort (Kodierleitfaden D4); ein Advisory aus dem Ausland oder eine reguläre Ersatzlieferung ist keine Unterstützung.
- **D5:** Prognostizierte Restdauer bis zum benannten Betriebs- oder Versorgungsziel; Ende der Eruption oder Wetterwechsel ist nicht automatisch Wiederherstellung.
- **D6:** Konkrete Kopplung an eine Schutz- oder Versorgungsleistung, nicht allgemeine Luftverkehrsabhängigkeit; eingetretene Folgeausfälle und mögliche Folgekette trennen.
- **D7:** Entscheidungsrelevante Informationslücken nach Abgleich von Produkt, Höhe, Raum und Gültigkeit; eigene Abrufgrenzen zählen nicht.
- **D8:** Beobachtete Änderungen der maßgeblichen Lage im Referenzraum, nicht mehr Warn- oder Medienmeldungen oder ein verschobenes Prognosepolygon.

**Beurteilung/Tendenz:** Nach konkreten Schutz- oder Versorgungsfolgen bzw. fachlich begründetem Vorsorgebedarf, belegtem Zeitfenster und Ersatz; keine Stufe aus Eruptionsstärke, historischer Analogie oder Größe der Aschewolke in Flughöhe.

**Offenlassen:** Einzelne Achsen ohne tragfähigen Bezugsgegenstand oder Beleg nach Kodierleitfaden; D5 ohne benanntes Ziel und belastbare Prognose. Strukturelle Zurechnung in der Vorsorge und belegte Kopplungen fallbezogen prüfen.

### 4. Darstellung

Nach der passenden Dach-SOP bzw. B17: Fachprognose mit Höhe und Gültigkeit, tatsächlich geltende Betriebs- oder Verkehrsentscheidung, reale Schutz- oder Versorgungswirkung und bestätigter Ersatz getrennt. Die Kernaussage nennt die konkrete Leistung, den verbleibenden Puffer und die zuständig zu klärende Frage. Maßnahmen mit Status, Empfehlungen mit belegter Grundlage und Zeitfenster nach A.4; keine eigenen Flug- oder Gesundheitsanweisungen. Neubewertung bei relevanter neuer Fachprognose, bestätigter Betriebsänderung, befristetem Ausfall einer kritischen Lieferung oder geänderter Fachbewertung bodennaher Belastung. Abschluss nach Erreichen des benannten Ziels und Klärung des Nachlaufs; das Ende einer Warnung genügt nicht (A.8.2).

### 5. Ansprechstellen und Pflege

**Ansprechstellen:** Zuständiges VAAC nach Eruptionsgebiet (nicht pauschal ein bestimmtes Zentrum) · DWD bzw. zuständige meteorologische Fachdienste der Luftfahrt · zuständige Luftfahrtstellen, Flugsicherung und Betreiber für tatsächliche Verkehrsentscheidungen · Umwelt- und Gesundheitsfachstellen bei bodennaher Exposition · Versorgungsträger für Güter- und Patientenpfade. Fachinformationen der europäischen Luftfahrtbehörde sind Hintergrund, keine aktuelle deutsche Betriebsentscheidung.

**Fachgrundlagen** (A.6; sie bestätigen kein aktuelles Ereignis und werden im Quellenverzeichnis der Meldung nur geführt, wenn eine Aussage darauf beruht):

- ICAO Doc 9766: [Handbook on the International Airways Volcano Watch (IAVW) – Operational Procedures and Contact List](https://www.icao.int/sites/default/files/METP/Documents/Handbook-on-the-IAVW.Doc-9766.pdf) (Handbuch der Internationalen Zivilluftfahrt-Organisation, Doc 9766-AN/968, Änderungsstand 16.09.2024), Teil 2 (Zuständigkeitsgebiete der VAAC), Abschnitte 4.2 bis 4.6 und Tabelle 4-4. Trägt C04/R1, das Asche- und Vorhersageprofil und die Tabelle in Abschnitt 2. Grenze: beschreibt Produkte und Meldewege der Luftfahrt; regelt weder Luftraumsperrungen noch Konzentrationsgrenzen oder die Bewertung bodennaher Belastung.
- DWD-Gesetz: [§ 4](https://www.gesetze-im-internet.de/dwdg/__4.html) (Bundesgesetz; Abs. 1 Nr. 2 meteorologische Sicherung der Luftfahrt, Abs. 4 Unterstützung von Bund, Ländern und Gemeinden im Katastrophen- und Bevölkerungsschutz). Trägt die Nennung des DWD in C04/R1. Grenze: Vulkanasche ist nicht ausdrücklich genannt; welches Produkt der DWD im Fall herausgibt, wird am Produkt belegt.
- DVO (EU) 2019/123: [Durchführungsverordnung (EU) 2019/123](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R0123) der Kommission vom 24.01.2019 (ABl. L 28 vom 31.01.2019, S. 1), Art. 2 Nr. 13 (Netzkrisensituation), Art. 19 (Europäische Koordinierungszelle für Luftfahrtkrisensituationen) und Art. 20 (Aufgaben des Netzmanagers). Trägt C04/R5 und den Absatz „Luftverkehrsstatus“. Grenze: Koordinierung auf Netzebene; eine Befugnis der Koordinierungszelle, Luftraum zu sperren, nennen die gelesenen Artikel nicht. Geprüft wurde die Stammfassung.
- LuftVG: [§ 26](https://www.gesetze-im-internet.de/luftvg/__26.html) (Bundesgesetz; Abs. 1 Luftsperrgebiete, Abs. 2 Gebiete mit Flugbeschränkungen). Trägt die Trennung von Advisory, amtlicher Beschränkung und Betreiberentscheidung in C04/R5. Grenze: Festlegende Stelle und Verfahren nennt die Norm nicht; beides aus der amtlichen Bekanntmachung übernehmen.

Betriebsvorschriften der Luftfahrt und Verfahren der Luftfahrtunternehmen sind keine Fachgrundlage; die zuständige Stelle bewertet nach ihrem Regelwerk, die Meldung übernimmt das Ergebnis (A.1 Nr. 8).

**Offene Punkte:** Durchführungsverordnung (EU) 2019/123 (Art. 2 Nr. 13, Art. 19, 20) im amtlichen Volltext abgleichen. Zuordnung des Fluginformationsgebiets Bremen (Empfängerlisten von VAAC Toulouse und London) am regionalen Luftfahrtplan der ICAO (Air Navigation Plan) klären. Regionale Vulkanasche-Notfallpläne der ICAO und einschlägige EU-Vorschriften vor Aufnahme prüfen; örtliche Meldewege vor Übernahme prüfen. Übungsfälle zu Asche in Flughöhe ohne Bodenwirkung, betrieblicher Einschränkung ohne allgemeine Luftraumsperre, kritischem Importweg ohne Asche über Deutschland und Rückstau nach dem Wiederanlauf.
