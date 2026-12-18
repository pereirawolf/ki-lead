<a id="c03"></a>

## C03. Baustein LEAD: Weltraumwetter und Störungen von Navigation und Zeitreferenz

```yaml
kennung: "C03"
typ: "Themenbaustein"
bausteintyp: "Themenbaustein"
lesegruppe: "Besondere Ereignis- und Gefahrenlagen"
lageart: "Weltraumwetter mit konkretem deutschem Funktionsbezug; Navigations-, Zeitreferenz-, Funk- oder Netzstörungen"
art_zuordnung: ["Sonstiges", "KRITIS-Ausfall", "Stromausfall / Blackout"]
art_hinweis: "„Sonstiges“ bei Frühwarnung; „KRITIS-Ausfall“ oder „Stromausfall / Blackout“ nur bei entsprechendem Wirkungseintritt"
anschluss: "B17, B08, B12; C11 bei Funk-, TK- oder Warnbezug; C13 bei Navigationsbezug im Verkehr; B14 oder B15 nur nach entsprechendem Befund zur Ursache"
zweck: "Trennung von Vorwarnsignal und tatsächlicher Funktionsstörung bei Weltraumwetter."
version: "1.2.0"
status: "Inhaltsgerüst – vor Verwendung Quellen, Fachzuständigkeit und organisationsspezifische Verfahren konkretisieren"
stand: "18.12.2026"
pflegeverantwortlich: "Herausgeber der Beispielfassung (bei Übernahme: fachlich zuständige Funktion eintragen)"
quellen_geprueft_am: "18.12.2026 – EinhZeitG § 6 Abs. 2 Nr. 2 am Normtext per Direktabruf gelesen, Prüfsumme im Quellenregister (IG-2026-W51-04); 17.12.2026 – neuer BKG-Einstieg (amtliche Weiterleitung laut externem Gutachten; eigener Abruf nicht möglich) und WESIS; keine aktuelle Fachwarnung geprüft (EG-2026-W51-27)"
naechste_pruefung_faellig: "31.03.2027"
pruefausloeser: "Änderung von EinhZeitG § 6; amtliche Produktbeschreibung von Skalenstufen eines Fachdienstes des Bundes; Rückblick nach A.8.3; Änderung von Kodierleitfaden, Darstellungsdatei oder Schema"
bisherige_kennung: "N15"
bisherige_ids: ["baustein-n15"]
```

### 1. Anwendungsbereich und Befassungsanlässe

**Umfasst / grenzt ab von:** Fachlich relevante Weltraumwettersignale mit konkret begründetem deutschem Schutz-, Versorgungs- oder Vorsorgebezug sowie belegte Störungen von Positionierung, Navigation, Zeitreferenz, Funk- oder Satellitendiensten und davon abhängigen Leistungen. Frühe Befassung nach A.1 Nr. 1 auch ohne Ausfall, wenn ein benennbarer Prüf- oder Vorbereitungsbedarf besteht; Polarlichtsichtung oder hoher Index allein genügen nicht und belegen keinen deutschen Netzausfall. Physikalische Messung, modellierte Wirkung, Betroffenheit einer konkreten Technik und tatsächliche Dienststörung getrennt beschreiben. Die Ursache darf offenbleiben: Gleichzeitiges Weltraumwetter belegt nicht, dass es eine Störung verursacht hat. Terrestrische Interferenz, Jamming, Spoofing, technische Fehlfunktion oder Cybervorfall nicht ohne Fachnachweis zuordnen; je nach Befund B14, B15 oder eine ursachenoffene KRITIS-Lage. Keine eigene Betriebs-, Frequenz-, Navigations- oder Netzführungsanweisung. Vulkanasche: C04.

**Befassungsanlässe:** Fachlich relevantes Weltraumwettersignal mit konkretem deutschem Funktionsbezug oder benennbarem Vorbereitungsbedarf · bestätigte Navigations-, Zeitreferenz-, Funk- oder Netzstörung.

**Zuordnung im Schema:** „Sonstiges“ bei Frühwarnung; „KRITIS-Ausfall“ oder „Stromausfall / Blackout“ nur bei entsprechendem Wirkungseintritt.

### 2. Erfassung: Prüffragen

**Warn- und Messprofil:** Herausgebenden Fachdienst, Produktart, Ausgabezeit, Bezugs- bzw. Gültigkeitszeit mit Zeitzone, räumlichen oder technischen Bezug und Unsicherheit festhalten; Zeitangaben in UTC nicht stillschweigend als Ortszeit ausgeben. Geomagnetische Störung, solares Strahlungsereignis und Funkbeeinträchtigung getrennt führen; Fachskalen und Indizes nur mit ihrer eigenen Bedeutung wiedergeben und nicht ineinander umrechnen. Prognose, Warnung vor erwarteten Bedingungen, Meldung gemessener Umweltbedingungen und Betreiberbefund zur Dienstleistung sind keine austauschbaren Status. Ein großräumiger Umweltindex ist keine räumliche Schadensbilanz für Deutschland; technische Fachschwere wird nicht in LEAD-Beurteilung oder Radarstufen umgerechnet.

| ID | Leitfrage | Quelle & Aktualität | Prüfen für | Hinweis/Stolperstelle |
|---|---|---|---|---|
| R1 | Welche Fachwarnung gilt für welchen Zeitraum und welche technische Wirkung? | [BKG: Weltraumwetter](https://bkg.bund.de/themen/sicherheit-weltraum/weltraumwetter) (Hintergrund, keine aktuelle Fachwarnung); Beobachtungsdaten: [BKG WESIS](https://wesis.bkg.bund.de/) (Solarfluss, K-Index; keine Warnung); zuständige Fachdienste | L/R; D8 | Warnung ≠ Störung. |
| R2 | Welche deutsche Infrastruktur oder Dienstleistung ist nach Fach- oder Betreiberbewertung konkret exponiert? | Betreibermeldungen (A.3); Fachbehörden | R/I | Exposition nur nach Fach- oder Betreiberbewertung. |
| R3 | Welche Auswirkungen sind gemessen, welche nur prognostiziert? | Fachdienste; Betreibermeldungen (A.3) | L/R | Gemessen und prognostiziert trennen. |
| R4 | Welche Redundanz oder betriebliche Anpassung ist tatsächlich verfügbar bzw. umgesetzt? | Betreibermeldungen (A.3) | M; D5 | Vorhanden ≠ umgesetzt; „Ersatz und Tragfähigkeit“. |
| R5 | Welche Rolle spielen Navigation, Zeitreferenz, Kommunikation und Energie für die konkrete Folgekette? | Betreibermeldungen (A.3); [GSC: Galileo-Nutzerinformationen (NAGU)](https://www.gsc-europa.eu/system-service-status/nagu-information) (Systemmeldungen zu Galileo einschließlich Zeitdienst) | I; D6 | Wirkungskette nach A.2 belegen. Eine Systemmeldung zu Galileo belegt keine Störung der örtlich genutzten Anwendung. |
| R6 | Welche fachlichen Entwarnungs- oder Neubewertungsindikatoren bestehen? | Fachdienste | M; D5/D8 | Für Kennsatz `Neubewertung bei:` verwenden. |

**Funktionsprofil:** Benötigte Positionierungs-, Navigations-, Zeit- oder Kommunikationsleistung, erforderliche Qualität und konkreten Anwendungsraum nach Betreiber- oder Fachangabe benennen. Ausfall, verringerte Genauigkeit, zeitweilige Nichtverfügbarkeit und unzuverlässige oder inkonsistente Daten unterscheiden: Ein erreichbares System ist nicht automatisch verlässlich, eine einzelne Gerätebeobachtung belegt aber keine flächige Störung. Die Kopplung zur kritischen Dienstleistung mit Beleg verfolgen, etwa Navigation im Verkehr (C13), Synchronisation in Telekommunikation oder Energie, Funkverbindung einer Schutzfunktion (C11). Anlagenabhängigkeit und eingetretener Folgeausfall bleiben getrennt; keine eigenen Toleranzwerte.

**Ersatz und Tragfähigkeit:** Eine Alternative muss nach Betreiberangabe geeignet, betriebsbereit, zugänglich und von der maßgeblichen Störursache hinreichend unabhängig sein. Mehrere Empfänger oder Satellitensysteme sind nicht automatisch unabhängiger Ersatz; eine Zeitverteilung über andere Technik kann denselben vorgelagerten Zeitbezug nutzen. Vorhanden, getestet, aktiviert und wirksam unterscheiden. Für den Weiterbetrieb ohne externen Referenzabgleich nur fachlich bestätigte Dauer und Qualitätsgrenzen nennen; keine selbst berechnete Uhrendrift oder Überbrückungszeit und keine pauschale Autarkie. Vorhaltung allein ist keine D4-Unterstützung.

**Prüfpfade nach Lage** (kombinierbar, keine Eskalationsstufen):

| Lage | Schwerpunkt | Stolperstelle |
|---|---|---|
| Hohe Fachwarnstufe ohne gemeldete Störung | R1, R2, R6 | Warnung ≠ Störung. Ist-Achsen offen (Kodierleitfaden, Kurzbeispiel Weltraumwetter); frühe Befassung nur mit benennbarem Prüf- oder Vorbereitungsbedarf (A.1 Nr. 1). |
| Belegter Verlust von Genauigkeit oder Verfügbarkeit der Satellitennavigation | R3, R5, R4 mit C13 | Eine einzelne Gerätebeobachtung belegt keine flächige Störung. Ursache offenlassen; Störsender oder Täuschsignale nur nach Fachnachweis (B14, B15). |
| Gestörte Zeitreferenz oder Synchronisation in Netzen | R5, R4, R2 mit C11 oder B08 | Mehrere Empfänger sind kein unabhängiger Ersatz. Keine eigene Rechnung zu Uhrendrift oder Überbrückung; Dauer nur nach Betreiberangabe. |
| Störung von Kurzwellen- oder Satellitenfunk mit Bezug zu einer Schutzfunktion | R3, R5 mit C11 | Gestörter Funk eines Dienstes gehört zu D6; die Informationslage der Befassung (D7) ist etwas anderes. |
| Vorsorgemaßnahmen eines Netzbetreibers wegen geomagnetischer Störung | R4, R2, R6 mit B08 | Betreibermaßnahme mit Status; kein eingetretener Stromausfall. „Stromausfall / Blackout“ nur bei Wirkungseintritt. |
| Ursachenoffene Störung bei gleichzeitigem Weltraumwetter | R3, R1 | Gleichzeitigkeit belegt keine Ursache; Zuordnung nur nach Fachnachweis. |

### 3. Auswertung: Prüfpunkte

- **D1:** Ohne belegte Wirkung im Referenzraum offen (Kodierleitfaden, Kurzbeispiel Weltraumwetter); Warngebiet, Polarlichtbereich und technische Reichweite nicht übernehmen. Reale Folgen einer Schutzmaßnahme gesondert prüfen, auch wenn ein technischer Schaden verhindert wurde.
- **D2:** Ohne belegte unmittelbar Betroffene im Referenzraum offen (Kodierleitfaden D2, Nullregel); Nutzende eines gestörten Dienstes oder die Bevölkerung eines Warngebiets sind für sich keine direkt Betroffenen.
- **D3:** Strukturell nur mit konkreter Fachaufgabe und belegter Stelle nach Kodierleitfaden, sonst die tatsächlich handelnde Funktion. Ein internationaler Fachdienst als Quelle begründet keine internationale Steuerung.
- **D4:** Tatsächlich eingesetzte ereignisbezogene externe Unterstützung, nicht eine ausländische Fachwarnung oder der reguläre Bezug eines Dienstes.
- **D5:** Benanntes Ziel und belastbare Restdauer; das vorhergesagte Ende eines Umweltphänomens ist nicht die Wiederherstellung einer abhängigen Dienstleistung.
- **D6:** Belegte Kopplung der konkreten Lage zu einer kritischen Dienstleistung nach Kodierleitfaden, nicht allgemeine Technikabhängigkeit oder eine Liste möglicher Sektoren. Eine Störung ist ein möglicher Beleg, aber keine zusätzliche Voraussetzung; erwartete Folgeausfälle bleiben Szenario.
- **D7:** Informationslage der Befassung, nicht die Qualität der Navigation oder die Kommunikation mit der Bevölkerung; gestörte Lage- und Meldewege oder entscheidungsrelevante Unklarheit nach Kodierleitfaden.
- **D8:** Beobachtete Veränderung der maßgeblichen Lage im Referenzraum, nicht eine Prognoseänderung oder Indexschwankung ohne solchen Bezug.

**Beurteilung/Tendenz:** Nach konkreter gegenwärtiger Relevanz einschließlich fachlich begründetem Vorsorgebedarf und nutzbarem Ersatz; Fachwarnstufe, technische Wirkung und Bevölkerungsschutzrelevanz getrennt begründen.

**Offenlassen:** die einschlägigen Ist-Achsen ohne belegte Wirkung im Referenzraum (A.1 Nr. 1); D5 ohne benanntes Ziel und Prognose.

### 4. Darstellung

Nach der passenden Dach-SOP bzw. B17: Fachwarnung mit Gültigkeitsfenster, gemessene Umweltbedingungen, belegte Funktionswirkung im Referenzraum und bedingte Folgeketten getrennt. Die Kernaussage beantwortet: Welche Schutz- oder Versorgungsfunktion braucht welche konkret begründete Prüfung, welcher Ersatz ist wirksam, und was bleibt offen? Betriebsanpassungen als Betreibermaßnahme mit Status, Empfehlungen als zuständig adressierte Klärung nach A.4; keine Steuerungsanweisungen. Neubewertung bei konkreter Änderung von Dienstqualität oder Verfügbarkeit, aktualisierter relevanter Fachwarnung oder veränderter Tragfähigkeit des Ersatzes. Nach Abklingen der Umweltstörung den verlässlichen Wiederanlauf der betroffenen Dienste fachlich bestätigen lassen; eine fachliche Entwarnung ist keine betriebliche Freigabe. Für die Wochenlage belegte strukturelle Abhängigkeiten und fehlende unabhängige Referenz- oder Ersatzwege als Prüfbedarf benennen, ohne aus allgemeiner Exposition einen Ausfall abzuleiten.

### 5. Ansprechstellen und Pflege

**Ansprechstellen:** Fachdienste für Weltraumwetter produktbezogen (u. a. BKG, Weltraumwetterdienst der ESA, NOAA Space Weather Prediction Center) · Physikalisch-Technische Bundesanstalt für die Darstellung und Verbreitung der gesetzlichen Zeit · betroffene Betreiber zu ihrer Dienstleistung (B) · zuständige Fachstellen für Navigation, Zeitreferenz, Energie, Telekommunikation oder Luftfahrt fallbezogen. Keiner Stelle pauschal die Verantwortung für alle Wirkungen zuschreiben; eine internationale Prognose ist keine deutsche Behördenentscheidung.

**Fachgrundlagen** (A.6; sie bestätigen kein aktuelles Ereignis und werden im Quellenverzeichnis der Meldung nur geführt, wenn eine Aussage darauf beruht):

- [§ 6 Abs. 2 Nr. 2 Einheiten- und Zeitgesetz](https://www.gesetze-im-internet.de/me_einhg/__6.html) (Bundesgesetz; die Physikalisch-Technische Bundesanstalt stellt die gesetzliche Zeit dar und verbreitet sie) – trägt R5 für die Zeitreferenz. Grenze: sagt nichts über die Zeitquelle eines Betreibers, über satellitengestützte Zeit oder über deren Störung.

Skalen und Indizes der Fachdienste werden nach R1 mit Skala, herausgebendem Fachdienst und Stand wiedergegeben; eine amtliche Produktbeschreibung von Skalenstufen eines Fachdienstes des Bundes liegt nicht vor, Skalen ausländischer Fachdienste sind keine Fachgrundlage (A.1 Nr. 8). Der Baustein führt deshalb keine Typologietabelle (A.10.1).

**Offene Punkte:** Fachdienste für Weltraumwetterwarnungen mit Zuständigkeit konkretisieren. Für konkrete Warnungen das jeweils gültige Produkt mit Ausgabezeit und Geltung belegen (R1). Übungsfälle zu hoher Fachwarnstufe ohne Schaden, realem Verlust von GNSS- oder Zeitqualität, abhängiger und unabhängiger Redundanz und ursachenoffener Störung. Amtliche Produktbeschreibung der Skalenstufen im Weltraumwetter-Lagebericht des BKG (WESIS) klären.
