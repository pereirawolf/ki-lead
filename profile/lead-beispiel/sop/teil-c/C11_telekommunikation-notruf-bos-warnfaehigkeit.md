<a id="c11"></a>

## C11. Baustein LEAD: Telekommunikation, Notruf, BOS-Kommunikation und Warnfähigkeit

```yaml
kennung: "C11"
typ: "Themenbaustein"
bausteintyp: "Themenbaustein unter bestehendem Dach"
lesegruppe: "Versorgung, Kommunikation und Logistik"
lageart: "Ausfall oder Störung von Telefonie, Daten, Notruf 110/112, Leitstellen, BOS-Funk, Warnmitteln oder amtlichen Informationsangeboten mit Schutzbezug"
art_zuordnung: ["KRITIS-Ausfall", "Cyberangriff / IT-Sicherheitsvorfall"]
art_hinweis: "„KRITIS-Ausfall“ bei belegtem Ausfall oder wesentlicher Einschränkung einer kritischen Dienstleistung; „Cyberangriff / IT-Sicherheitsvorfall“ bei belegtem Vorfall oder als Prüfhilfe zu B15 bei begründeter Vorsorgebefassung"
anschluss: "B12, B15; C18 für die Nutzbarkeit von Warnung und Information bei besonderen Belangen"
zweck: "Getrennte Erfassung von Netzzugang, Notrufvermittlung, Leitstelle, BOS-Funk, Warnung und Informationsversorgung."
version: "1.4.0"
status: "Beispielfassung – vor Verwendung organisationsspezifisch konkretisieren und fachlich prüfen"
stand: "18.12.2026"
pflegeverantwortlich: "Herausgeber der Beispielfassung (bei Übernahme: fachlich zuständige Funktion eintragen)"
quellen_geprueft_am: "18.12.2026 – TKG §§ 164, 164a, 168, 184 bis 186, NotrufV §§ 3, 4, BDBOSG § 2 und ZSKG § 6 am Normtext, BBK „MoWaS“ und „Cell Broadcast“ per Direktabruf gelesen, Prüfsummen im Quellenregister (IG-2026-W51-13); Warnstufen nach dem BBK-Leitfaden „Lokale Warnkonzepte“ (2024) nur nach externem Gutachten, Dokument nicht selbst abgerufen; Rechtsverordnung und Technische Richtlinie nach § 164a TKG nicht geprüft; 17.12.2026 – BBK-Pressemitteilung zur Entwarnung über Cell Broadcast gezielt abgeglichen (EG-2026-W51-25); 21.10.2026 – BBK „So werden Sie gewarnt“: gezielter Inhaltsabgleich (sichtbare, für den Zweck einschlägige Passagen; keine Vollprüfung der Unterseiten); übrige Ansprechstellen vor Erstverwendung prüfen (A.6)"
naechste_pruefung_faellig: "31.03.2027"
pruefausloeser: "Änderung von TKG §§ 164, 164a, 168 oder 184 bis 186, der Notrufverordnung, des BDBOS-Gesetzes oder von § 6 ZSKG; geänderte Warnstufen oder Warnkanäle im Modularen Warnsystem; Änderung der amtlichen Produktinformation zur Warnung oder Entwarnung über Cell Broadcast; Rückblick nach A.8.3; Änderung von Kodierleitfaden, Darstellungsdatei oder Schema"
bisherige_kennung: "N02"
bisherige_ids: ["baustein-n02"]
```

### 1. Anwendungsbereich und Befassungsanlässe

**Umfasst / grenzt ab von:** Einschränkungen von 110/112, Telefonie und Datendiensten, Leitstellen, BOS-Funk und Warnmitteln (einschließlich technisch ausgefallener Warnmittel). 110/112, BOS-Kommunikation und öffentliche Warnung haben unterschiedliche Zuständigkeiten. D7 nach A.2 (Informationslage der Befassung einschließlich entscheidungsrelevanter Lücken zur gestörten Funktion); die Kommunikation mit der Bevölkerung gehört in den Folgentext und zu D6 (A.2, A.9.3). Ursache zusätzlich über B08, B15 oder B16. Ob Warnung und Information für Menschen mit besonderen Belangen nutzbar sind, vertieft C18.

**Öffentliche Informationsversorgung:** Ergänzend den Wegfall amtlicher Informationsangebote prüfen, soweit er einen konkreten Schutz-, Orientierungs- oder Hilfszugangsbezug hat, etwa wenn etablierte Informationsseiten während einer Gefahrenlage fehlen. Ein ausgefallener Behörden- oder Polizei-Webauftritt belegt keine Störung von 110/112, Leitstellen, BOS-Funk, MoWaS oder angeschlossenen Warnmultiplikatoren. Rein repräsentative Website-Ausfälle ohne solchen Funktionsbezug werden nicht zur Warnfähigkeits- oder KRITIS-Lage.

**Befassungsanlässe:** Bestätigter Ausfall eines Notruf- oder Leitstellenwegs · Störung von TK- oder BOS-Diensten oder Warnmitteln mit Schutzbezug · Wegfall amtlicher Informationsangebote mit Schutz- oder Hilfszugangsbezug.

**Zuordnung im Schema:** „KRITIS-Ausfall“ bei belegtem Ausfall oder wesentlicher Einschränkung einer kritischen Dienstleistung; „Cyberangriff / IT-Sicherheitsvorfall“ bei entsprechend belegtem Vorfall. Als Prüfhilfe zu B15 kann der Baustein auch bei begründeter Vorsorgebefassung dienen; die Ereignisart wird dadurch nicht um „KRITIS-Ausfall“ erweitert.

### 2. Erfassung: Prüffragen

**Funktions- und Ersatzwegeprofil:** Nur entscheidungsrelevante Funktionen getrennt prüfen: öffentliche Schutzinformation · Online-Verwaltungsdienst · Notrufannahme · Leitstellenbetrieb · BOS-Kommunikation · Warnauslösung · Warnübertragung. Je Funktion: betroffener Raum, Beginn, letzter bestätigter Status, Umfang, bestätigter Ersatzweg mit seiner technischen und organisatorischen Unabhängigkeit und seinen Grenzen, Wiederanlaufprognose. Ungeprüfte Funktionen ausdrücklich offenlassen, ohne lange Fehlanzeigen für alle Funktionen. Webseiten als Informationsquelle und als Online-Dienst unterscheiden. Die Erreichbarkeit eines Ersatzwegs folgt nicht aus seiner bloßen Existenz; ein Social-Media-Konto ist nicht ohne Prüfung gleichwertig. Für Menschen ohne digitalen Zugang oder mit Sprach- oder Wahrnehmungsbarrieren nach belegten Alternativen fragen (A.9.2). Kontaktdaten und Ersatznotrufwege nur nach R4.

**Meldung und Sicherstellung nach dem TKG.** Betreiber öffentlicher Telekommunikationsnetze und Anbieter öffentlich zugänglicher Dienste melden erhebliche Sicherheitsvorfälle gestuft an Bundesnetzagentur und BSI (§ 168 Abs. 1 TKG: frühe Erstmeldung, Meldung mit erster Bewertung, Zwischenmeldung auf Ersuchen, Abschlussmeldung); die Bundesnetzagentur kann die Öffentlichkeit unterrichten (Abs. 6). Die Meldestufe ist Verfahrensstand, kein Leistungsstatus, und die Meldungen sind nicht öffentlich; für den Aufbau gilt B15, Abschnitt 2, entsprechend. Bei erheblichen Störungen und im Spannungs- oder Verteidigungsfall müssen größere Anbieter Sprachkommunikation, Internetzugang, Datenübertragung und E-Mail aufrechterhalten (§§ 184, 185 TKG) und bevorrechtigten Aufgabenträgern Anschlüsse vorrangig bereitstellen und entstören (§ 186 TKG). Pflicht und Bevorrechtigung belegen keinen aufrechterhaltenen Dienst und sind keine externe Unterstützung (D4); Leistungsstand nach R1, Prognose nach R6.

**Warnstufen im Modularen Warnsystem.** Die Tabelle dient der Recherche. Die Warnstufe wählt die auslösende Stelle; sie bestimmt, wie Warnmultiplikatoren reagieren müssen und welche Warnmittel zum Warnmix gehören. Ob ein Warnkanal ausgefallen ist, lässt sich deshalb erst nach Stufe und Kanalauswahl beurteilen (R3). Stufe und Kanäle werden mit auslösender Stelle und Stand übernommen.

| Warnstufe (MoWaS, BBK) | Fallgruppe | Abgrenzung für die Befassung |
|---|---|---|
| Warnstufe 1 – Amtliche Gefahrendurchsage (hoch) | Extreme oder akute Gefahr für viele Menschen. Der Rundfunk unterbricht das Programm sofort und sendet den Text unverändert; Cell Broadcast und Sirenen gehören nach dem Leitfaden zum Warnmix, Warn-Apps bei jeder Stufe. | Bleibt ein angesteuerter Kanal aus, ist das eine Warnlücke (A.9.3); sie steht im Text und bei D6. |
| Warnstufe 2 – Amtliche Gefahrenmitteilung (mittel) | Begrenzte Gefahr mit Handlungsbedarf. Sendepflicht des Rundfunks mit kurzer Frist, redaktionelle Bearbeitung zulässig; Cell Broadcast und Sirenen gehören zum Warnmix. | Eine bearbeitete oder kurz verzögerte Rundfunkmeldung ist bei dieser Stufe kein Ausfall. |
| Warnstufe 3 – Gefahreninformation (niedrig) | Keine unmittelbare Gefahr. Keine Sendepflicht; der Leitfaden nennt Cell Broadcast und Sirenen nur für die Stufen 1 und 2. | Eine ausbleibende Cell-Broadcast-Nachricht oder Rundfunkdurchsage belegt für sich keinen technischen Ausfall; Kanalauswahl bei der auslösenden Stelle klären. |

Die Warnstufen dieser Tabelle sind keine Ereignisarten, Radarstufen oder SOP-Kennungen.

| ID | Leitfrage | Quelle & Aktualität | Prüfen für | Hinweis/Stolperstelle |
|---|---|---|---|---|
| R1 | Welche Funktion ist seit wann in welchem Raum eingeschränkt: 110/112, Telefonie, Daten, Leitstelle, BOS-Funk oder Warnkanal? | Betreibermeldungen (A.3); Leitstellen; Lagemeldungen (A.3) | L; D1 | Teilstörung ≠ Totalausfall; Funktion einzeln benennen. Notrufverbindung (Pflicht der Anbieter, § 164 TKG) und Notrufabfrage in der Leitstelle (Landesrecht) getrennt belegen; eine angekündigte Unterbrechung (§ 4 Abs. 3 NotrufV) ist noch kein Ausfall. |
| R2 | Welche Trägernetze und gemeinsamen Abhängigkeiten sind betroffen? | Betreibermeldungen (A.3); BNetzA (Telekommunikation; Meldungen nach § 168 TKG sind nicht öffentlich) | R/I; D6 | Gemeinsame Abhängigkeiten (Strom, Transportnetz, IT-Dienstleister) belegen. |
| R3 | Welche Warnung, Aktualisierung oder Entwarnung ist je Kanal für welches Gebiet und wann belegt? Was ist über Übertragung und Wahrnehmung bekannt? | [BBK: So werden Sie gewarnt](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warnung-in-Deutschland/So-werden-Sie-gewarnt/so-werden-sie-gewarnt_node.html); herausgebende Behörde | R/M | Warnung und Entwarnung getrennt prüfen (A.9.3). Die technische Möglichkeit der Entwarnung über Cell Broadcast belegt keinen Versand im Einzelfall. |
| R4 | Welche amtlich kommunizierten Alternativen sind tatsächlich erreichbar und wie belastbar? | Lagemeldungen (A.3); zuständige Gefahrenabwehrbehörde | M | Ersatzkontakte nur mit bestätigter Erreichbarkeit und Zuständigkeit wiedergeben; keine ungeprüften Notrufalternativen veröffentlichen. Die Weiterleitung an eine Ersatz-Notrufabfragestelle (§ 3 Abs. 1 NotrufV) ist ein Ersatzweg der Notrufannahme, keine öffentlich zu kommunizierende Alternative. |
| R5 | Welche Folgen bestehen für Rettung, häusliche Versorgung, Warnung und Lageübermittlung? | Lagemeldungen (A.3) | R; D6/D7 | Anrufversuche sind keine Zahl individuell betroffener Personen; aus fehlenden Anrufen folgt keine Schadensfreiheit. |
| R6 | Welche Entstörprognose und welche Reserven sind belegt? | Betreibermeldungen (A.3) | M/R; D5 | Akku- und Notstromreserven mit Reichweite nur nach Betreiberangabe. |

**Prüfpfade nach Lage** (kombinierbar, keine Eskalationsstufen):

| Lage | Schwerpunkt | Stolperstelle |
|---|---|---|
| Ausfall oder Störung von 110/112 in einem Gebiet | R1, R4, R5 | Notrufverbindung und Notrufabfrage getrennt; Ersatznummern nur nach R4. Anrufversuche sind keine Betroffenenzahl (D2). |
| Ausfall oder eingeschränkter Betrieb einer Leitstelle | R1, R4, R6 | Die Übernahme durch eine andere Leitstelle ist ein Ersatzweg mit Grenzen; trägt er belegt vollständig, D6 = 0 mit Ausfall und Ersatzweg im Text (Kodierleitfaden D6). |
| Mobilfunk- oder Festnetzausfall bei Stromausfall | B08 als Dach; R2, R6, R5 | Akku- und Notstromreichweite nur nach Betreiberangabe; eine Abdeckungskarte belegt keinen nutzbaren Dienst. |
| Störung des BOS-Digitalfunks | R1, R2, R4 | Netzbetrieb, Betrieb im Land und Nutzung durch die Einsatzkräfte getrennt belegen; nur freigegebene Angaben (B14). |
| Warnung erreicht ein Gebiet nicht oder ein Warnkanal fällt aus | R3 mit der Tabelle der Warnstufen; A.9.3 | Erst Stufe und Kanalauswahl klären; ausgelöst ≠ übertragen ≠ wahrgenommen. Eine Warnlücke gehört zu D6, nicht zu D7. |
| Amtliches Informationsangebot fällt aus oder wird vorsorglich abgeschaltet | B15 bei IT-Bezug; Absatz „Öffentliche Informationsversorgung“, R4 | Webauftritt ≠ Notruf, Leitstelle oder Warnsystem; Schutz- oder Hilfszugangsbezug benennen. |
| Angekündigte Wartung oder Netzumstellung | R1, R6 | Ankündigung ist kein Ausfall; frühe Befassung nur mit benanntem Vorbereitungsbedarf (A.1 Nr. 1). |
| Überlastung durch viele Anrufe oder hohe Netzlast | R1, R5 | Überlast ≠ Ausfall; aus der Zahl der Anrufe folgt weder eine Personenzahl noch Schadensfreiheit. |

### 3. Auswertung: Prüfpunkte

- **D1:** Raum der belegten Funktionseinschränkung und ihrer Schutzfolgen (B12, Abschnitt 3); Sitz des Betreibers, Größe des Netzes oder Reichweite eines Online-Angebots bestimmen ihn nicht (Kodierleitfaden D1).
- **D2:** nur mit belegter Personenzahl; Anrufversuche, Mobilfunkverträge oder Anschlüsse sind keine Personen.
- **D3:** Bewertete Funktion nennen: Netzbetrieb (Betreiber), Notrufabfrage und Leitstelle (Träger nach Landesrecht) oder Warnauslösung (auslösende Behörde); die Aufsicht bestimmt die Ebene nicht (Kodierleitfaden D3; B12, Abschnitt 3).
- **D4:** Nur tatsächlich eingesetzte ereignisbezogene externe Unterstützung mit Herkunftsort; die Entstörung durch den Betreiber, vorgehaltene Ersatztechnik und eine Bevorrechtigung zählen nicht (Kodierleitfaden D4).
- **D5:** Zielzustand benennen, etwa Notruf wieder erreichbar, Leitstelle im Regelbetrieb oder Warnkanal übertragungsfähig; die Entstörmeldung des Netzes ist nicht die wiederhergestellte Funktion. Prognose nach R6.
- **D6:** Kernachse; Funktion der Gefahrenabwehr und Warnfähigkeit als Kopplungsobjekt.
- **D7:** nach A.2: gestörte Melde- und Lagewege der befassten Stellen (z. B. Leitstellen) sowie entscheidungsrelevante Lücken oder Widersprüche zu Umfang, Ersatzweg und Wiederanlauf der gestörten Funktion; ein technischer Kommunikationsausfall ist weder Voraussetzung noch für sich ein D7-Wert. Ausfälle der Kommunikation mit der Bevölkerung gehören in den Text und zu D6 (A.9.3).
- **D8:** Beobachtete Wechsel des Funktionszustands im Bezugszeitraum (Ausfall, Ersatzbetrieb, Wiederkehr); wechselnde Einträge in Störungsportalen oder die Zahl der Störungsmeldungen sind keine Dynamik (Kodierleitfaden D8).

**Offenlassen:** D2 ohne belegte Personengrundlage; D5 ohne Entstörprognose.

### 4. Darstellung

Nach B12, unter B15 nach dessen Darstellung; je Funktion (öffentliche Schutzinformation, Online-Verwaltungsdienst, Notruf, Leitstelle, BOS-Funk, Warnauslösung und -übertragung, Telefonie/Daten) Status, Ersatzweg und Prognose getrennt:

- **Lage & Ereignis:** je betroffener Funktion Raum, Beginn, letzter bestätigter Status und Umfang (R1); bei Warnbezug Warnstufe und Kanalauswahl mit auslösender Stelle (R3).
- **Risiken & Auswirkungen / Abhängigkeiten:** Folgen für Rettung, häusliche Versorgung und Warnung (R5); gemeinsame Abhängigkeiten (R2); Warnlücken und Ausfälle der Kommunikation mit der Bevölkerung (A.9.3).
- **Maßnahmen & Handlungsempfehlungen:** bestätigte Ersatzwege mit Grenzen (R4) und Entstörung mit Status; Ersatzkontakte nur mit bestätigter Erreichbarkeit und Zuständigkeit.
- **Bewertung:** Kennsätze nach Teil A. `Neubewertung bei:` etwa Ausfall eines Ersatzwegs, erschöpfter Notstromreichweite oder geänderter Entstörprognose. Abschluss erst mit bestätigter Funktion, nicht allein mit der Entstörmeldung des Netzes (A.8.2).

### 5. Ansprechstellen und Pflege

**Ansprechstellen (funktional):** Betroffene Telekommunikationsanbieter und Netzbetreiber zur eigenen Leistung (B) · BNetzA (Telekommunikation, Aufsicht) · Leitstellen und Träger des Rettungsdienstes bzw. der Polizei zu Notrufannahme und Leitstellenbetrieb (A) · für den BOS-Digitalfunk zuständige Stellen des Landes und BDBOS · Warnzentralen der Länder, BBK (MoWaS) und herausgebende Behörde zu Warnauslösung und -übertragung · zuständige Behörde zu amtlichen Informationsangeboten. Zuständigkeiten landes- und fallbezogen prüfen; keine Kontaktdaten in der Beispielfassung.

**Fachgrundlagen** (A.6; sie bestätigen kein aktuelles Ereignis und werden im Quellenverzeichnis der Meldung nur geführt, wenn eine Aussage darauf beruht):

- TKG: Telekommunikationsgesetz (Bundesgesetz), [§ 164 Notruf](https://www.gesetze-im-internet.de/tkg_2021/__164.html) (unentgeltliche Notrufverbindungen über 112 und 110, Zustellung an die örtlich zuständige Notrufabfragestelle mit Rufnummer und Standortdaten, Vorrang) und [§ 164a Öffentliche Warnungen](https://www.gesetze-im-internet.de/tkg_2021/__164a.html) (Mobilfunknetzbetreiber senden Warnungen, die Gefahrenabwehr-, Zivil- und Katastrophenschutzbehörden über das zentrale Warnsystem des Bundes auslösen, an alle Mobilfunkgeräte im festgelegten Gebiet). Trägt C11/R1 und C11/R3. Grenze: Pflichten der Anbieter und Netzbetreiber; sie belegen keine tatsächliche Erreichbarkeit. Notrufabfragestellen und Leitstellen richten sich nach Landesrecht (A.1 Nr. 8).
- TKG: [§ 168 Meldung eines Sicherheitsvorfalls](https://www.gesetze-im-internet.de/tkg_2021/__168.html) sowie [§ 184](https://www.gesetze-im-internet.de/tkg_2021/__184.html), [§ 185](https://www.gesetze-im-internet.de/tkg_2021/__185.html) und [§ 186](https://www.gesetze-im-internet.de/tkg_2021/__186.html) (Sicherstellung von Sprachkommunikation, Internetzugang, Datenübertragung und E-Mail bei erheblichen Störungen und im Spannungs- oder Verteidigungsfall; Bevorrechtigung). Trägt C11/R2 und C11/R6 sowie den Absatz „Meldung und Sicherstellung“ in Abschnitt 2. Grenze: Meldung und Pflicht sind Verfahrens- und Rechtsstand, kein Leistungsstand; Meldungen an Bundesnetzagentur und BSI sind nicht öffentlich.
- NotrufV: [§ 3 Einzugsgebiete](https://www.gesetze-im-internet.de/notrufv/__3.html) (Rechtsverordnung des Bundes; die nach Landesrecht zuständigen Behörden legen Notrufabfragestellen und Ersatz-Notrufabfragestellen fest) und [§ 4 Notrufverbindungen](https://www.gesetze-im-internet.de/notrufv/__4.html) (Notrufe jederzeit möglich, vorhersehbare Unterbrechungen nur nach rechtzeitiger Information der Bevölkerung, 112 aus jedem Mobilfunknetz). Trägt C11/R1 und C11/R4. Grenze: regelt die Verbindung bis zur Notrufabfragestelle, nicht deren Betrieb und keine Ersatznummern.
- BDBOSG: [§ 2 BDBOS-Gesetz](https://www.gesetze-im-internet.de/bdbosg/__2.html) (Bundesgesetz; die Bundesanstalt für den Digitalfunk der Behörden und Organisationen mit Sicherheitsaufgaben baut den Digitalfunk BOS auf, betreibt ihn und stellt seine Funktionsfähigkeit sicher; Beteiligung der Länder nach Verwaltungsabkommen). Trägt C11/R1 und C11/R2 für den BOS-Funk. Grenze: Das Verwaltungsabkommen und der Betrieb in den Ländern wurden nicht geprüft; nur freigegebene Angaben verwenden.
- ZSKG: [§ 6 Warnung der Bevölkerung](https://www.gesetze-im-internet.de/zsg/__6.html) (Bundesgesetz; im Verteidigungsfall warnen die für Katastrophenwarnungen zuständigen Landesbehörden im Auftrag des Bundes, der Bund ergänzt die Warnmittel). Trägt C11/R3. Grenze: Zivilschutz; Warnung im Frieden nach Landesrecht (A.1 Nr. 8), Rechtszustände nach C17.
- BBK: [Modulares Warnsystem (MoWaS)](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warnung-in-Deutschland/MoWaS/mowas_node.html) (Produktbeschreibung; Auslösung durch die Lagezentren von Bund und Ländern und angeschlossene Leitstellen der unteren Katastrophenschutzbehörden, Übertragung über Satellit und redundant kabelgebunden), [Cell Broadcast](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warnung-in-Deutschland/So-werden-Sie-gewarnt/Cell-Broadcast/cell-broadcast_node.html) (Empfangsvoraussetzungen) und [Leitfaden „Lokale Warnkonzepte“](https://warnung-der-bevoelkerung.de/wp-content/uploads/2024/04/BBK_LokaleWarnkonzepte_Final.pdf) (2024, Kapitel 3.1 und 3.3.4: Warnstufen und Warnmix). Tragen C11/R3 und die Tabelle der Warnstufen in Abschnitt 2. Grenze: Produktbeschreibung und Empfehlung, keine Rechtsnorm; Kanalbelegung und Entwarnung über Cell Broadcast können sich ändern, Stand vor Verwendung prüfen. Regeln zur Warnlage stehen in A.9.3.
- BBK: [Cell Broadcast: Entwarnung jetzt möglich – Warnsystem wird kontinuierlich ausgebaut](https://www.bbk.bund.de/SharedDocs/Pressemitteilungen/DE/2025/11/pm-25-cell-broadcast-entwarnung.html), Pressemitteilung vom 25.11.2025, Abschnitt „Abweichende Warnstufe bei Entwarnung“ – trägt R3: Die Mitteilung belegt die Einführung der Funktion; Versand und Erreichbarkeit im betroffenen Gebiet sind fallbezogen nachzuweisen.

**Offene Punkte:** Zuständige Ansprechstellen für BOS-Funk und Leitstellen organisationsspezifisch festlegen. Ebenso festlegen, welche amtlichen Informationsangebote im Referenzraum für Schutzinformation und Hilfszugang erforderlich sind, welche Ersatzkanäle bestehen und über welche etablierten Melde- und Abstimmungswege der Funktionsstatus zu erfahren ist, ohne der Koordinierungsstelle Betriebs- oder Aufsichtsaufgaben zuzuschreiben. Warnstufen und Warnmix am BBK-Leitfaden „Lokale Warnkonzepte“ (Kapitel 3.1 und 3.3.4) selbst prüfen; Rechtsverordnung und Technische Richtlinie zu öffentlichen Warnungen (§ 164a Abs. 4 und 5 TKG) sowie das Verwaltungsabkommen zum Digitalfunk BOS vor Aufnahme prüfen (A.6). Erprobung an Kontrastfällen: Notrufausfall bei intaktem Netz · Netzausfall bei arbeitender Leitstelle · Warnung der niedrigsten Stufe ohne Cell Broadcast · angekündigte Wartung · ausgefallener Webauftritt ohne Störung von Notruf oder Warnung.
