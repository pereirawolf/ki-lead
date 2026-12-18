<a id="c13"></a>

## C13. Baustein LEAD: Verkehr, Transport und kritische Logistik

```yaml
kennung: "C13"
typ: "Themenbaustein"
bausteintyp: "Themenbaustein unter bestehendem Dach"
lesegruppe: "Versorgung, Kommunikation und Logistik"
lageart: "Ausfall oder deutliche Minderung kritischer Verkehrs-, Transport-, Umschlag- oder Verteilleistung auf Straße, Schiene, Wasser oder im Luftverkehr"
art_zuordnung: ["KRITIS-Ausfall"]
art_hinweis: "„KRITIS-Ausfall“ bei belegtem Ausfall oder wesentlicher Einschränkung einer kritischen Verkehrs- oder Logistikleistung; sonst als Prüfhilfe unter der Ereignisart der Ursache"
anschluss: "B12; Ursache nach Dach-SOP (u. a. B01, B02, B03, B05, B06); C02 bei Bauwerksversagen, C04 bei Vulkanasche; C09/C10, C12, C14, C16, C17 nach Folge"
zweck: "Einheitliche Bewertung von Dauer, verbleibender Transportleistung und versorgungsrelevanten Ausweichwegen."
version: "1.4.0"
status: "Beispielfassung – vor Verwendung organisationsspezifisch konkretisieren und fachlich prüfen"
stand: "18.12.2026"
pflegeverantwortlich: "Herausgeber der Beispielfassung (bei Übernahme: fachlich zuständige Funktion eintragen)"
quellen_geprueft_am: "18.12.2026 – VerkLG §§ 1, 2, 7 und VerkSiG §§ 1, 2 am Normtext per Direktabruf gelesen, Prüfsummen im Quellenregister (IG-2026-W51-14); Rechercheeinstiege DWD-Seewetterbericht und BSH-Wasserstandsvorhersage nach Quellenregister (S075, S068); Verordnungen, Landesrecht und Regelwerke der Betreiber nicht geprüft"
naechste_pruefung_faellig: "31.03.2027"
pruefausloeser: "Änderung des Verkehrsleistungsgesetzes oder des Verkehrssicherstellungsgesetzes; Entscheidung oder Feststellung nach § 2 VerkLG im Bundesanzeiger; Rückblick nach A.8.3; Änderung von Kodierleitfaden, Darstellungsdatei oder Schema"
bisherige_kennung: "N06"
bisherige_ids: ["baustein-n06"]
```

### 1. Anwendungsbereich und Befassungsanlässe

**Umfasst / grenzt ab von:** Tatsächlicher Ausfall oder deutliche Minderung einer für Schutz oder Versorgung notwendigen Personen- oder Güterleistung auf Straße, Schiene, Wasser oder im Luftverkehr sowie an Umschlag-, Lager- und Verteilknoten bis zum Bedarfspunkt; dazu abgeschnittene Räume. Auch fehlende Transportmittel, Personal, Abfertigung, Energie oder IT können die Leistung trotz intakter Strecke verhindern. Eine einzelne Verspätung oder Sperrung ist noch keine Versorgungslücke; Relevanz folgt aus konkreter Funktion, benötigter Menge und Qualität, Zeitkritikalität und nutzbarem Ersatz. Entfernungen und theoretische Routen ersetzen keine bestätigte Nutzbarkeit. Frühe Befassung nach A.1 Nr. 1 bei fachlich begründet drohendem Ausfall mit benennbarem Vorbereitungs- oder Abstimmungsbedarf; das belegt noch keinen eingetretenen KRITIS-Ausfall. Unter einer Ursachen-SOP wird C13 als Prüfhilfe verwendet, ohne die Ereignisart „KRITIS-Ausfall“ automatisch hinzuzufügen; eine eingetretene wesentliche Einschränkung kritischer Leistung über B12. Bauwerksversagen von Brücken C02; grenzüberschreitende Korridore, Häfen und Flughäfen mit Deutschlandbezug nach A.1 Nr. 6. Folgebausteine C09/C10, C12, C14 oder C16 nur bei entsprechendem Bedarfspfad, C17 bei konkretem zivilem Verteidigungsbezug.

**Befassungsanlässe:** Bestätigter Ausfall oder deutliche Minderung kritischer Verkehrs- bzw. Logistikleistung · abgeschnittene Räume oder Störung unverzichtbarer Transportketten · fachlich begründet drohender Ausfall mit benennbarem Vorbereitungsbedarf.

**Zuordnung im Schema:** „KRITIS-Ausfall“ bei belegtem Ausfall oder wesentlicher Einschränkung einer kritischen Verkehrs- oder Logistikleistung; die Ursachenart nach belegtem Sachverhalt. Bei früher Befassung Prüfhilfe unter der Ursachen- bzw. Vorsorgebefassung, ohne einen eingetretenen KRITIS-Ausfall zu behaupten.

### 2. Erfassung: Prüffragen

**Transport- und Bedarfsprofil:** Was muss von wo nach wo, in welcher Menge und Qualität und bis wann tatsächlich verfügbar sein? Notwendige Personen- oder Güterleistung, kritischen Bedarfspunkt, Quelle, Stand und erforderliche Transport- und Umschlageigenschaften benennen. Strecke und Knoten, Transportmittel und Personal, Lager- und Umschlagfähigkeit sowie letzte Verteilung zum Bedarfspunkt als Kette prüfen, aber nur die maßgeblichen Engpässe ausführen. Nominale Netz- oder Fahrzeugkapazität, aktuell betriebsfähige Leistung, gebundene und zusätzlich zugesagte Kapazität trennen. Fahrten, Tonnen, Personen und versorgte Einrichtungen sind verschiedene Größen; keine ungeprüfte Umrechnung und keine Doppelzählung von Teiltransporten.

| ID | Leitfrage | Quelle & Aktualität | Prüfen für | Hinweis/Stolperstelle |
|---|---|---|---|---|
| R1 | Welche Personen- bzw. Güterleistung wird benötigt, welche fällt tatsächlich aus? | Betreibermeldungen (A.3) (Infrastruktur-, Verkehrs- und Logistikbetreiber); Lagemeldungen (A.3) | L/R; D1 | Leistung, nicht nur Strecke beschreiben. |
| R2 | Welche kritischen Zufahrten, Brücken, Schienen-, Wasserstraßen-, Hafen-, Flughafen- oder Umschlagverbindungen sind betroffen? | Autobahn GmbH, Straßenbauverwaltungen, DB InfraGO, WSV (u. a. ELWIS), Flughafen- und Hafenbetreiber, Flugsicherung; Betreibermeldungen (A.3) | L; D1/D6 | Vorsorgliche Sperrung ≠ Schaden; Bauwerksversagen nach C02. |
| R3 | Sind Umleitungen praktisch nutzbar und für die erforderliche Transportart geeignet? | Betreibermeldungen (A.3); Lagemeldungen (A.3) | M; D5 | Gewichts-, Höhen- und Kapazitätsgrenzen beachten; nur bestätigte Nutzbarkeit (Absatz „Nutzbarer Ersatz“). |
| R4 | Welche Folgen bestehen für Rettung, Evakuierung, Personalwechsel, Kraftstoff, Lebensmittel oder Arzneimittel? | Lagemeldungen (A.3) | R/I; D6 | Folgebausteine C16, C12, C14, C10. |
| R5 | Wie lange tragen lokale Puffer, und welche Lieferungen können rechtzeitig eintreffen? | Betreibermeldungen (A.3) | R; D5 | Reichweiten nur nach Beleg (Absatz „Zeitkritikalität und Kaskade“). Die Reichweite eines örtlichen Puffers ist kein D5-Wert; D5 bemisst die Restdauer bis zum benannten Zielzustand (Kodierleitfaden D5). |
| R6 | Was ist zu Wiederfreigabe, Kapazitätsrückkehr und Rückstauabbau belegt? | Betreibermeldungen (A.3) | M; D5 | Freigabe ≠ volle Kapazität. |
| R7 | Welche wetter- und wasserstandsbedingten Grenzen gelten für Fähr-, Hafen- und Inselverkehr? | [DWD-Seewetterbericht Nord- und Ostsee](https://opendata.dwd.de/weather/maritime/forecast/german/FQEN50_EDZW_LATEST) (Seewetterdienst Hamburg); [BSH-Wasserstandsvorhersage](https://wasserstand.bsh.de/); Betreibermeldungen (A.3) der Reedereien und Häfen; laufend | R; D5/D6 | Vorhersage ist keine Betriebsentscheidung: Einstellung und Wiederaufnahme belegt der Betreiber. Erreichbarkeit von Inseln und Halligen mit Versorgungs- und Rettungsbedarf verbinden (R4). |

**Nutzbarer Ersatz:** Eine bestätigte Route oder ein anderer Verkehrsträger muss für die tatsächlichen Last-, Höhen-, Gefahrgut-, Zeit-, Kühl- oder sonstigen Anforderungen geeignet und rechtzeitig verfügbar sein. Fahrzeuge, Personal, Umschlag, Anschlusskapazität und nötige Freigaben nach zuständiger Quelle prüfen; keine eigene Routengenehmigung. Eine Pkw-Umleitung kann für Tank-, Schwer- oder Spezialtransporte ungeeignet sein. Verlagerung auf Schiene, Straße oder Wasser ist keine sofort verfügbare Ersatzmenge; zusätzliche Engpässe und konkurrierende Bedarfe nach A.7.4. Verschiedene Routen oder Träger können denselben Knoten, Strom-, IT- oder Kraftstoffbezug teilen. Weglänge oder Navigationsvorschlag belegen keine Nutzbarkeit.

**Zeitkritikalität und Kaskade:** Beeinträchtigte Transportleistung → abhängiger Bedarfspunkt → nutzbarer örtlicher Bestand oder Ersatz → konkretes Ausfall- oder Verzögerungsrisiko mit Beleg verfolgen. Maßgeblich ist die Zeit bis zur Unterbrechung einer kritischen Leistung, nicht allein die Dauer der Sperre oder eine bundesweite Gütermenge. Ware im Zentrallager ist nicht verfügbar bei Pflegeeinrichtung, Tankstelle oder Klinik. Reichweite und Zuführung nur mit passendem Verbrauch, Zeitraum und Unsicherheit; keine Standardreichweiten. Eine plausible Kaskade bleibt Szenario, bis ihre Folge belegt ist. Der Pufferablauf dient der Risikobewertung und gegebenenfalls dem Kennsatz `Handlungsrelevant bis:` (A.4), nicht als D5-Wiederherstellungsdauer.

**Staatliche Sicherung von Verkehrsleistungen.** Drei Ebenen getrennt belegen, analog C12/R10: (1) Marktleistung, Betreiberentscheidung und Hilfe der Gefahrenabwehr · (2) Entscheidung oder Feststellung, an die eine Anforderung gebunden ist (Tabelle) · (3) tatsächlich angeforderte und erbrachte Leistung mit zuständiger Stelle, Verkehrsträger, Gebiet und Geltung. Die Tabelle dient der Recherche; eine Entscheidung oder Feststellung wird nur mit Stelle, Fundstelle und Datum wiedergegeben.

| Instrument (VerkLG, VerkSiG) | Feststellende Stelle und Voraussetzung | Abgrenzung für die Befassung |
|---|---|---|
| Keine Entscheidung oder Feststellung | – | Regelfall auch bei großen Störungen; kein staatliches Leistungsinstrument unterstellen. |
| Verkehrsleistungen bei Naturkatastrophen oder besonders schweren Unglücksfällen einschließlich terroristischer Anschläge (§ 1 Abs. 1 Nr. 1 VerkLG) | Das für Verkehr zuständige Bundesministerium entscheidet, dass die Voraussetzungen vorliegen (§ 2); nur wenn der Bedarf anders nicht, nicht rechtzeitig oder nur mit unverhältnismäßigen Mitteln zu decken ist; Veröffentlichung im Bundesanzeiger | Entscheidung ≠ angeforderte Leistung ≠ erbrachte Leistung. Anforderung durch die in § 7 genannten Bundesbehörden über die koordinierende Behörde mit Stelle und Stand belegen. |
| Verkehrsleistungen bei wirtschaftlicher Krisenlage mit gestörter Versorgung mit lebenswichtigen Gütern, zur Unterstützung der Streitkräfte oder zur Notfallbewältigung nach internationalen Vereinbarungen (§ 1 Abs. 1 Nr. 2 bis 4 VerkLG) | Die Bundesregierung stellt durch Beschluss fest (§ 2); Aufhebung bei Wegfall der Voraussetzungen oder auf Verlangen des Bundestages; Veröffentlichung im Bundesanzeiger | Wie oben; den Begriff „wirtschaftliche Krisenlage“ nur mit der Fundstelle des Beschlusses verwenden. |
| Rechtsverordnungen zur Sicherstellung lebenswichtiger Verkehrsleistungen für Zwecke der Verteidigung (§§ 1, 2 VerkSiG) | Anwendung nur nach Maßgabe von Art. 80a GG (§ 2 Abs. 3); nur wenn der Zweck anders nicht, nicht rechtzeitig oder nur mit unverhältnismäßigem Aufwand zu erreichen ist | Rechtszustand nach C17; rechtlich möglich ≠ angeordnet ≠ wirksam. |

Die Instrumente dieser Tabelle sind keine Ereignisarten, Radarstufen oder SOP-Kennungen.

**Prüfpfade nach Lage** (kombinierbar, keine Eskalationsstufen):

| Lage | Schwerpunkt | Stolperstelle |
|---|---|---|
| Gesperrte Brücke oder einzige Zufahrt | R2, R3, R4 mit C02 | Pkw-Umleitung ≠ Route für Tank-, Schwer- oder Rettungsverkehr; vorsorgliche Sperrung ≠ Schaden. |
| Niedrig- oder Hochwasser auf einer Wasserstraße | R1, R5, R6 mit B05 bzw. B02 | Eingeschränkte Beladung ≠ eingestellte Schifffahrt; Verlagerung auf Schiene oder Straße ist keine sofort verfügbare Ersatzmenge. |
| Ausgefallener Umschlag trotz offener Strecke | R1, Absatz „Transport- und Bedarfsprofil“ | Leistung, nicht Strecke; Personal, Energie oder IT können der Engpass sein (B08, B15). |
| Eingestellter Fähr-, Hafen- oder Inselverkehr | R7, R4, R5 | Vorhersage ≠ Betriebsentscheidung; Erreichbarkeit mit Versorgungs- und Rettungsbedarf verbinden. |
| Gestörter Luftverkehr oder kritischer Luftfrachtweg | R1, R3 mit C04 bei Vulkanasche | Luftraumbeschränkung, Flughafenbetrieb und Flugausfall sind verschiedene Entscheidungen; Bedarf am Bedarfspunkt belegen. |
| Fehlendes Personal oder fehlende Fahrzeuge bei intakter Infrastruktur | R1, R5 | Ausgefallene Verbindungen ≠ Versorgungslücke; D2 nicht aus Fahrgastzahlen. |
| Wiederfreigabe mit Rückstau | R6, R5 | Freigabe ≠ volle Kapazität ≠ gedeckter Bedarf; Abschluss nach A.8.2. |
| Drohender Ausfall mit Vorbereitungsbedarf | Abschnitt 1 (A.1 Nr. 1); R5 | Frühe Befassung belegt keinen eingetretenen KRITIS-Ausfall; der Pufferablauf ist kein D5-Wert. |

### 3. Auswertung: Prüfpunkte

- **D1:** Wirkungsraum tatsächlicher Schutz- und Versorgungsfolgen, nicht Länge der Strecke, Einzugsgebiet eines Hafens oder Sitz des Betreibers.
- **D2:** Unmittelbar Betroffene nach Kodierleitfaden, z. B. bei tatsächlichem Ausfall notwendiger Grundversorgung oder belegtem Unterkunfts- und Schutzbedarf. Physisches Abgeschnittensein ist weder Voraussetzung noch für sich ein Zählbeleg; verspätete Reisende, alle Fahrgäste oder potenzielle Güterempfänger nicht pauschal zählen.
- **D3:** Bewertete Funktion nennen: Infrastruktur- oder Transportbetrieb, Verkehrsregelung oder Versorgungskoordination; das Eigentum an der Strecke bestimmt die steuernde Ebene nicht.
- **D4:** Herkunft tatsächlich eingesetzter ereignisbezogener externer Unterstützung, nicht regulärer Warenverkehr, Herstellungsort oder Herkunft der Güter.
- **D5:** Belastbare Restdauer bis zum gewählten Ziel, etwa gesicherte kritische Lieferung oder benötigte Transportleistung; Freigabe, Teilkapazität, voller Betrieb und Rückstauabbau sind verschiedene Ziele.
- **D6:** Belegte Kopplung an eine kritische Funktion; Sektorzugehörigkeit und lange Staus legen keine Stufe fest.
- **D7:** Entscheidungsrelevante Informationslücken der befassten Stellen, etwa zu verbleibender Leistung, nutzbarem Ersatz oder Wiederfreigabe; eine neue Kartenansicht oder eigene Recherchegrenzen begründen keine erhöhte Stufe (Kodierleitfaden D7).
- **D8:** Beobachtete Änderung der realen Leistung im Bezugszeitraum (etwa Sperrung, Teilfreigabe, erneute Sperrung); veränderte Meldedichte ist keine Dynamik (Kodierleitfaden D8).

**Beurteilung/Tendenz:** Nach benötigter Leistung, ungedecktem Bedarf, Zeitkritikalität, nutzbarem Ersatz und Verlauf im Referenzraum; Länge der Sperrung und Zahl ausgefallener Verbindungen legen die Beurteilung (A.4) nicht fest.

**Offenlassen:** D2 ohne tragfähige Zahl unmittelbar Betroffener nach Kodierleitfaden; D5 ohne benanntes Ziel und belastbare Prognose der benötigten Transport- oder Versorgungsleistung.

### 4. Darstellung

Nach B12 bzw. der Dach-SOP der Ursache. „Lage & Ereignis“: ausgefallene Leistung, Engpassknoten oder -abschnitt, Ursache soweit belegt, Raum und Stand. „Risiken & Auswirkungen“: tatsächliche Versorgungslücke, tragfähiger Puffer und bedingte Kaskaden getrennt. „Maßnahmen & Handlungsempfehlungen“: bestätigter Ersatz bzw. Zuführung mit Status und zuständig adressierte Klärung. „Abhängigkeiten & Interdependenzen“: die maßgebliche kritische Kette. Die Kernaussage beantwortet: Welche notwendige Leistung erreicht wen bis wann nicht, welcher Ersatz trägt, und welche Abstimmung fehlt? Neubewertung bei belegter Kapazitätsänderung, neuem kritischem Bedarf, geändertem Puffer- oder Zuführungsstand oder belastbarer Wiederanlaufprognose. Netzfreigabe, Aufnahme des Verkehrs und lokale Bedarfsdeckung getrennt fortschreiben; Abschluss erst bei erreichtem Ziel und geklärtem Rückstau (A.8.2).

### 5. Ansprechstellen und Pflege

**Ansprechstellen:** Zuständige Infrastruktur- und Verkehrsstellen · Transport-, Logistik- und Umschlagbetreiber · versorgungsabhängige Bedarfsträger; jeweils nach Aussagefunktion (eigene Betriebsangabe B, hoheitliche Anordnung A). Je nach Verkehrsträger Straßenbehörden und Betreiber, Eisenbahninfrastruktur- und Verkehrsunternehmen, WSV und Hafenbetreiber, Luftfahrtstellen, Flugsicherung und Flughafenbetreiber; für Fähr-, Hafen- und Inselverkehr zusätzlich DWD (Seewetter) und BSH (Wasserstand); die lokale Verteilung bis zum Bedarfspunkt einschließen.

**Fachgrundlagen** (A.6; sie bestätigen kein aktuelles Ereignis und werden im Quellenverzeichnis der Meldung nur geführt, wenn eine Aussage darauf beruht):

- VerkLG: Verkehrsleistungsgesetz (Bundesgesetz), [§ 1 Zweck](https://www.gesetze-im-internet.de/verklg/__1.html), [§ 2 Anwendung](https://www.gesetze-im-internet.de/verklg/__2.html) und [§ 7](https://www.gesetze-im-internet.de/verklg/__7.html) (anforderungsberechtigte Bundesbehörden; koordinierende Behörde ist das Bundesamt für Logistik und Mobilität; Verpflichtungsbescheid je Verkehrsträger durch die zuständige Bundesbehörde). Trägt die Tabelle in Abschnitt 2 und C13/R3 für staatlich angeforderten Ersatz. Grenze: Entscheidung oder Feststellung und Anforderung belegen keine erbrachte Leistung; ohne veröffentlichte Entscheidung kein Instrument unterstellen.
- VerkSiG: Verkehrssicherstellungsgesetz (Bundesgesetz), [§ 1](https://www.gesetze-im-internet.de/verksig/__1.html) (Rechtsverordnungen über Benutzung und Betrieb von Verkehrsmitteln und -wegen sowie über Lenkung und Beschränkung von Beförderung und Umschlag für Zwecke der Verteidigung) und [§ 2](https://www.gesetze-im-internet.de/verksig/__2.html) (Voraussetzungen und Grenzen; Anwendung nur nach Maßgabe von Art. 80a GG). Trägt die Tabelle in Abschnitt 2; Rechtszustände nach C17. Grenze: Verordnungen auf Grund des Gesetzes wurden nicht geprüft; rechtlich möglich ≠ angeordnet.

Sperrung, Freigabe und Betrieb einzelner Verkehrswege und -anlagen entscheiden die zuständigen Stellen und Betreiber nach ihrem Regelwerk; die Redaktion übernimmt deren Ergebnis mit Stelle und Stand (A.1 Nr. 8). Die Rahmenrichtlinien Gesamtverteidigung führen die Sicherstellung des Verkehrs als Unterkapitel 22.4 (C17).

**Offene Punkte:** Abgrenzung zu B01, B02 und B06 (wetterbedingte Sperrungen) an Rückblickfällen prüfen. Verordnungen auf Grund des Verkehrssicherstellungsgesetzes vor Aufnahme prüfen (A.6). Staatliche Verfahren zur Sicherstellung von Verkehrsleistungen nur bei belegtem Anlass, aktueller Rechtsgrundlage und tatsächlicher Aktivierung berichten; ihre Erwähnung schafft keinen aktivierten Rechtszustand und keine Anordnungsbefugnis der Koordinierungsstelle. Pflegefunktion, Meldewege und Prüfanlässe organisationsspezifisch festlegen. Übungsfälle zu gesperrter Brücke mit ungeeigneter Pkw-Umleitung, reduzierter Wasserstraßenleistung, ausgefallenem Umschlag trotz offener Strecke, kritischem Luftfrachtweg und Rückstau nach Freigabe.
