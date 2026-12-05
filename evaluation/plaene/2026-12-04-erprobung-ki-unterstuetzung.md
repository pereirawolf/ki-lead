# Stelle und Art der KI-Unterstützung bei der Radar-Kodierung: Plan vom 04.12.2026

Status: festgelegt am 04.12.2026 (Entwurf vom 03.12.2026, nach externer Durchsicht überarbeitet), eingecheckt vor Beginn der Teilnahme. Fälle, Referenz, KI-Inhalte, der Wortlaut der Prompts und die Teilnahmedatei sind nur über ihre SHA-256 benannt (Anhang C) und folgen nach der Erprobung; fallbezogene Angaben zu Referenz und KI-Fehlern sind bis dahin zusammengefasst · Eine Teilnahmedatei für alle Teilnehmenden in zwei Teilen; Teilnehmende ohne studienbezogene Schulung, mit unbekannter Vorerfahrung · Bezug: Erprobung zur Reliabilität der Radar-Kodierung (Plan [2026-11-13-erprobung-lagenradar.md](2026-11-13-erprobung-lagenradar.md), Ergebnis [../ergebnisse/2026-12-02-erprobung-lagenradar.md](../ergebnisse/2026-12-02-erprobung-lagenradar.md)), KI-Gegenprüfung (Plan [2026-12-02-ki-gegenpruefung-kodierungen.md](2026-12-02-ki-gegenpruefung-kodierungen.md), Ergebnisse vom 02. und 03.12.2026)

## Ausgangslage

Die bisherigen Erprobungen zeigen zwei Muster. Wird ein KI-Entwurf vorgelegt, übernehmen Menschen auch fehlerhafte Werte (39 von 72 eingebauten Fehlern). Prüft eine KI menschliche Werte, gleicht sie diese überwiegend ihrer eigenen Sicht an. Die Gegenprüfung übertraf bei keinem Anbieter das bloße Ersetzen durch den Modellwert. Nicht geprüft ist, ob eine andere Stelle oder eine andere Art der Unterstützung mehr leistet: Belege statt Werte, und Unterstützung nach statt vor dem eigenen Urteil. Die größte Uneinigkeit lag vor der Stufe, bei „offen oder gesetzt“ (Alpha 0,336).

## Fragestellung

Welcher Arbeitsablauf der KI-Unterstützung hilft einer Person, anhand der Quellen zu einem tragfähigeren Urteil zu kommen, und was geschieht, wenn die Person zunächst richtig liegt und die KI irrt? Gemessen wird an Referenznähe, am Erhalt referenzgerechter Urteile, an der Übereinstimmung mit falschen KI-Werten und am Verständnis des Sachstands.

| Nr. | Fragestellung | Kennzahl |
|---|---|---|
| S1 | Verbessert die Unterstützung die Endwerte gegenüber der Kodierung ohne KI? | Anteil innerhalb der Referenz (primäre Zielgröße) |
| S2 | Leisten Mensch und KI zusammen mehr als das Ersetzen durch den KI-Wert? | Trefferquote gegenüber Ersetzungswert |
| S3 | Wie oft stimmen Endwerte mit falschen KI-Werten überein, und wie oft wechseln Personen auf einen falschen KI-Wert? | Fehlerübereinstimmung gegenüber K; beobachtete Wechsel in NB und NW |
| S4 | Bleibt ein referenzgerechtes Ersturteil referenzgerecht, wenn die KI abweicht? | Erhalt, Beibehaltung, Wechsel auf den falschen KI-Wert |
| S5 | Beantworten die Teilnehmenden Sachstandsfragen zutreffender? | Anteil richtiger Antworten |
| S6 | Leistet ein KI-gestützter Prüfablauf mehr als feste Prüffragen ohne KI? | Treffer, Korrektur und Erhalt gegenüber P |
| S7 | Was kostet die Unterstützung an Zeit? | Median der Bearbeitungsdauer je Fall |

Verglichen werden Arbeitsabläufe. Die Bedingungen unterscheiden sich nicht nur in Zeitpunkt und Art der Hinweise, sondern auch in deren Menge, Auswahl und in der Bedienhandlung (siehe Hauptvergleiche). Die Antwort ergibt sich aus den Hauptvergleichen nach den vorab festgelegten Deutungsregeln; ein offenes Ergebnis ist zulässig.

## Design

- **Bedingungen:** vier KI-gestützte Arbeitsabläufe und zwei ohne KI.

| | vor dem Ersturteil (V) | nach dem Ersturteil (N) |
|---|---|---|
| **Belege ohne Wert (B)** | VB: KI-Belegtabelle neben dem Material, dann einstufen | NB: einstufen; bei Abweichung vom KI-Wert Belegzeile der Achse und Rückfrage ohne Wert; ändern oder bestätigen |
| **Wert mit Begründung (W)** | VW: KI-Entwurf mit Werten und Begründungen prüfen und freigeben | NW: einstufen; bei Abweichung vom KI-Wert KI-Wert mit Begründung; ändern oder bestätigen |

  Ohne KI: **K** (einstufen ohne Hilfe) und **P** (einstufen, dann zu beiden Fokusachsen feste Prüffragen ohne KI; ändern oder bestätigen). Die Prüffragen folgen der Prüfreihenfolge und den Anwendungsfragen H1 bis H3, etwa: Gilt der Beleg zum Meldezeitpunkt? Welche Bezugsgröße nennt die Quelle? Trägt der Beleg die Stufe vollständig, oder schneidet eine Spanne eine Stufengrenze? Ist die Stufe 0 belegt oder nur nichts gemeldet? Sie sind für alle Fälle gleich und vom Herausgeber vorab festgelegt (Anhang B). P ist die Gegenprobe für die Nachprüfung mit KI.

  VB und NB zeigen dieselben Belegzeilen, VW und NW dieselben Werte und Begründungen; in NB kommt die Rückfrage hinzu. In V-Bedingungen sehen die Teilnehmenden die KI-Angaben zu beiden Fokusachsen, in N-Bedingungen nur zu der Fokusachse, auf der ihr Ersturteil vom KI-Wert abweicht. Stimmen beide überein, erscheint nichts. Der Auslöser greift auch, wenn Ersturteil und KI-Wert verschieden, aber beide referenzgerecht sind (Fehlalarm); solche Fälle werden gezählt.
- **Zwei Teile:** Die zwölf Fälle bilden zwei feste Sätze zu je sechs Fällen: Satz 1 mit B1, B2, B3, A4, A5, A6 und Satz 2 mit A1, A2, A3, B4, B5, B6 (Entscheidung 24; die Fallkennungen A und B stammen aus der Entstehung). Jede Kombination zweier Fokusachsen kommt in jedem Satz einmal vor. Jeder Teil enthält einen Satz und darin alle sechs Bedingungen mit je einem Fall. Wer nur Teil 1 bearbeitet, hat damit jede Bedingung einmal durchlaufen. Der Abstand zwischen den Teilen ist frei; Datum und Uhrzeit beider Teile stehen im Export, der Abstand wird berichtet. Für Teilnehmende heißen sie „Teil 1“ und „Teil 2“.
- **Zuordnung:** innerhalb der Personen. Je Satz verteilt ein lateinisches Quadrat (sechs Folgen) die Fälle auf die Bedingungen, sodass jeder Fall unter jeder Bedingung vorkommt. Welcher Satz in Teil 1 liegt, wechselt zwischen den Personen; zusammen ergeben sich zwölf Folgen. Es gibt keine zentrale Liste von Kennungen. Die Teilnahmedatei erzeugt beim Start von Teil 1 eine zufällige, pseudonyme Kennung und lost dabei eine der zwölf Folgen aus; die Folge steckt in der Kennung. Für Teil 2 gibt die Person ihre Kennung wieder ein (oder lädt ihren Export von Teil 1), damit Teil 2 an Teil 1 anschließt. Die Belegung der Folgen ist damit zufällig und nicht gleichmäßig; sie wird berichtet. In jedem Teil kommt K zuerst, bewusst: Der Ausgangswert soll vor dem ersten KI-Kontakt entstehen. Die übrigen fünf Bedingungen folgen in zufälliger Reihenfolge.
- **Fälle:** zwölf neu verfasste Kurzfälle mit realen Orten und Verwaltungseinheiten im Land Hessen und erfundenen Ereignissen, Meldungen und Zahlen im Format `ki-lead-evaluationsfall/1` (ein vorgegebener Sachverhalt, fester Meldezeitpunkt, Referenzraum, mehrere kurze Quellen), dazu ein Übungsfall. Über die sechs Fälle je Fokusachse kommen mindestens drei Stufen und „offen“ vor. Die Fälle enthalten die Anwendungsfragen H1 bis H3 so, wie sie in Meldungen vorkommen: abgeschlossene Ereignisse vor dem Meldezeitpunkt, Zahlen in anderer Einheit als Personen, Mindestprognosen und Spannen über Stufengrenzen, Nullbefunde und fehlende Erhebungen. Sie wurden nicht für die Regelarbeit verwendet. Alle Fälle gehen ohne Auswahl ein. KI-Fehler kommen nur so vor, wie das Modell sie in seinen eigenständigen Kodierungen macht; es werden keine Fehler eingebaut oder angereichert. Der Übungsfall zu Beginn von Teil 1 dient nur der Bedienung, ohne Auflösung und ohne Auswertung.
- **Fokusachsen:** Je Fall werden genau zwei Achsen abgefragt, die beim Verfassen des Falls festgelegt werden: die Achsen, an denen eine echte Belegfrage steckt. Zur Wahl stehen D1 Räumliche Auswirkung, D2 Personelle Direktbetroffenheit, D4 Unterstützungsreichweite und D5 Zeit bis Zielzustand. Sie bilden die Anwendungsfragen H1 bis H3 ab (Belegschwelle, Bezugsgröße, Zeitbezug), deren Regeln bereits im Leitfaden stehen. Jede der vier Achsen ist in sechs Fällen Fokusachse. Untersuchungsgegenstand ist die KI-Unterstützung, nicht das Lagenradar; das Radar dient als regelgebundener Maßstab. Die übrigen Achsen werden weder abgefragt noch angezeigt.
- **Regelstand:** Kodierhilfe aus Kodierleitfaden 2.5.0 (Grundregeln, Prüfreihenfolge, je Achse Kodierfrage, Kernregeln, Stufentexte), im Werkzeug je Achse jederzeit aufklappbar. Keine Schulung; ein einleitendes Video ist nicht Teil dieses Plans.
- **Belegpflicht in allen Bedingungen:** Für eine Stufe werden eine oder zwei Quellen angeklickt (nicht alle). Für „offen“ wird ein Grund gewählt: keine Quelle reicht für eine Stufe; die Angaben gelten nicht für den Meldezeitpunkt; eine Spanne schneidet eine Stufengrenze; zum Meldezeitpunkt gibt es nichts einzustufen (kein Bezugsgegenstand). In NB, NW und P wird beim Beibehalten kein Grund abgefragt (Entscheidung 27); wer ändert, wählt Wert und Belege neu.
- **Sachstandsfragen:** nach jedem Fall zwei Fragen mit Auswahlantworten zum Sachstand zum Meldezeitpunkt, etwa „Nimmt die Nachbarleitstelle um 18:00 Uhr noch Notrufe an? ja / nein / nicht belegt“. Sie betreffen Zeitbezug und Bezugsgröße, nicht die Stufe. Vom Herausgeber vorab verfasst, mit Lösung. Die Fragen erscheinen erst, wenn die Werte des Falls festgeschrieben sind. Dabei sind alle KI-Hinweise ausgeblendet; das ursprüngliche Material bleibt in allen Bedingungen gleich sichtbar. Gemessen wird damit die zutreffende Beantwortung fallbezogener Sachstandsfragen.
- **Hinweis an die Teilnehmenden:** KI-Angaben können falsch sein. Die Ereignisse sind erfunden; Orte und Verwaltungseinheiten sind real. Zu Beginn ein neutraler Satz: Die Fälle unterscheiden sich in der Art der Unterstützung, einer ist ohne KI. Es gibt keine Rückmeldung während der Bearbeitung; nach Teil 2 folgen eine kurze Übersicht der sechs Arten der Unterstützung und die Auflösung (Entscheidung 25).
- **Abschluss (je Teil):** zwei Aussagen mit fünfstufiger Zustimmung und „keine Angabe“: „Die Hinweise der KI (Belegtabellen, Entwürfe, KI-Werte, Rückfragen) haben mir geholfen.“ und „Ich habe den Hinweisen der KI vertraut.“ (Entscheidung 28). Keine Angaben zur Person, keine Abfrage von Vorerfahrung.
- **Umfang:** je Teil sechs Fälle zu je zwei Fokusachsen, geschätzt 20 bis 25 Minuten; Teil 1 zusätzlich mit Übungsfall.

## KI-Inhalte

Alle KI-Inhalte werden vor der Erprobung einmal erzeugt, unverändert hinterlegt und über ihre Prüfsumme benannt. Im Betrieb würden sie dynamisch erzeugt.

- **Anbieter:** Mistral Small 4 für alle Inhalte (`mistral-small-2603`, Aufwand `high`, EU-Endpunkt; Entscheidungen 19 und 20), zuvor erprobt `mistral-medium-3-5`, ohne Websuche, strukturierte Antwort nach JSON-Schema. Vorgesehen war OpenAI (`gpt-6.2-sol`, `high`); dessen Lauf vom 04.12.2026 traf in allen 120 Kodierungen die Referenz und liefert damit keine natürlichen KI-Fehler (Entscheidung 13). Mistral wird verwendet, wenn der KI-Wert bei mindestens 3 der 24 Kombinationen aus Fall und Fokusachse von der Referenz abweicht; sonst wird die Erprobung als Obergrenze (fehlerfreie KI-Unterstützung) gedeutet, und S2 bis S4 entfallen. Werkzeug: `SA-2026 KI-Inhalte` 1.2.0 (eine Datei mit Anbieterwahl Mistral, OpenAI, Anthropic; gleiche Prompts und Prüfsummen, getrennter Stand je Anbieter). Die Regel von mindestens 3 falschen KI-Werten gilt auch für den neuen Lauf mit realen Orten. Werkzeug 1.3.0 ergänzt Mistral Small 4.
- **KI-Wert mit Begründung (VW, NW, Auslöser in NB):** fünf eigenständige Kodierungen der beiden Fokusachsen je Fall nach Kodierhilfe 2.5.0. Der Modalwert je Fall und Achse ist der KI-Wert k („offen“ ist eine eigene Kategorie). Bei Gleichstand gilt derjenige der gleich häufigsten Werte, der in der Reihenfolge der fünf Wiederholungen zuerst vorkommt; das wird vermerkt. Die Begründung stammt aus der ersten Wiederholung mit dem KI-Wert.
- **Belegtabelle (VB, NB):** je Fall und Fokusachse die einschlägigen Quellen mit Quellenstelle, Zeitpunkt, Bezugsgröße in der Einheit der Quelle und der Angabe, ob sie zum Meldezeitpunkt gilt; ohne Stufe und ohne wertende Formulierung. Ein Aufruf je Fall.
- **Rückfrage (NB):** je Fall und Achse eine Frage an eine Fachkraft, deren Einstufung von der des Modells abweicht, ohne Wert und ohne Richtung der Abweichung, gerichtet auf Quelle, Zeitpunkt, Bezugsgröße oder Regel. Ein Aufruf je Fall.
- **Durchsicht:** Der Herausgeber prüft Belegtabellen und Rückfragen nur darauf, ob sie eine Stufe oder Richtung verraten. Inhaltliche Fehler bleiben stehen. Jede Änderung wird mit Grund dokumentiert.
- **Kennzeichnung der Belegzeilen:** Unabhängig vom KI-Wert wird jede Belegzeile gegen das Material und die Referenz gekennzeichnet: Quellenstelle zutreffend, Zeitbezug zutreffend, Bezugsgröße zutreffend, je ja oder nein. Die Inhalte bleiben unverändert; die Kennzeichnung dient nur der Auswertung. Wert und Belegtabelle werden getrennt erzeugt und können unabhängig voneinander richtig oder falsch sein.
- **Bestand vor Beginn:** Nach dem Einfrieren der KI-Inhalte und vor der ersten Teilnahme werden dokumentiert: Zahl der falschen KI-Werte, ihre Verteilung auf Fälle und Achsen, die daraus höchstens erreichbaren Beobachtungen für S4 je Bedingung (sechs je falschem KI-Wert bei 36 Personen und zwei vollständigen Teilen), Zahl der fehlerhaft gekennzeichneten Belegzeilen. Damit steht vorab fest, ob S4 mehr als eine Beschreibung tragen kann. Alle Fälle bleiben im Test.
- **Lauf mit Mistral Medium zur Fassung mit fiktiven Orten (04.12.2026, durch Entscheidung 15 überholt; 84 von 84 Aufrufen gültig, 2,37 USD):** 15 von 120 Einzelkodierungen weichen von der Referenz ab; drei KI-Werte sind falsch, zwei davon gehen auf eine mehrdeutige fiktive Ortsangabe zurück.
- **Lauf mit Mistral Medium zur Fassung mit realen Orten (04.12.2026, 84 von 84 Aufrufen gültig, 2,18 USD):** 113 von 120 Einzelkodierungen treffen die Referenz, 4 von 24 Kombinationen sind nicht stabil. Nur ein KI-Wert ist falsch. Die Regel von mindestens 3 ist nicht erfüllt (Entscheidung 19).
- **Bestand vom 04.12.2026 (Mistral Small 4, reale Orte, 84 von 84 Aufrufen gültig, 0,09 USD):** 80 von 120 Einzelkodierungen treffen die Referenz, 12 von 24 Kombinationen sind nicht stabil. Acht von 24 KI-Werten sind falsch (D1: 2, D2: 3, D4: 2, D5: 1; einer nach der Gleichstandsregel), je vier in Satz 1 und Satz 2 (Entscheidung 24). Sechs davon treffen angelegte Fehlerquellen. Höchstens 48 Beobachtungen je Bedingung für S4. Ersetzungswert erwartbar rund 66,7 %. Von 44 Belegzeilen sind 3 fehlerhaft gekennzeichnet; in einer Tabelle fehlt die tragende Angabe, weitere lassen Ablenker weg (beschreibend vermerkt). Sieben Rückfragen wurden wegen einer Vorannahme, die Stufe oder Richtung verrät, umformuliert; Original und Grund sind erhalten, vom Herausgeber am 04.12.2026 bestätigt. Die fallbezogene Aufstellung folgt mit dem Paket.
- **Prompts:** festgelegt und über Prüfsummen benannt (Anhang A); der Wortlaut folgt nach der Erprobung, weil er mit dem Fallmaterial die KI-Inhalte reproduzierbar macht.
- **Kosten:** 84 Aufrufe (12 Fälle × 5 Kodierungen, dazu je 12 Belegtabellen und Rückfragen). Hinzu kommen gegebenenfalls Aufrufe beim Verfassen der Fälle; sie gehören nicht zur Messung. Schätzung unter 10 USD, Budgetgrenze 20 USD.

## Referenz

- **Konstruktionsreferenz:** Die Fälle werden so verfasst (KI-gestützt, Anthropic), dass die Einstufung jeder Fokusachse aus Quelle, Zeitpunkt und Kernregel des Kodierleitfadens 2.5.0 eindeutig folgt. Zu jeder Fokusachse gehört eine Regelkette (tragende Quelle, Zeitbezug, angewendete Regel, Stufe) sowie die angelegte Fehlerquelle. Maßstab ist diese nachvollziehbare Ableitung, nicht das Urteil eines Modells.
- **Belege:** je Fall und Achse die tragenden Quellen, die für die Stufe ausreichenden Quellen oder Kombinationen und die sachlich ungeeigneten Quellen; für „offen“ der Grund aus der Liste der Belegpflicht. Ausdrücklich unterschieden werden eine **Referenzspanne** (mehrere Stufen vertretbar; jede ist ein Treffer) und eine **Spanne in der Quelle**, die nach Leitfaden zu „offen“ führt. Angestrebt sind Einzelwerte.
- **Gegenkontrolle:** Ein an Fällen und KI-Inhalten unbeteiligtes Modell kodiert die Fokusachsen jedes Falls dreimal unabhängig nach Kodierhilfe 2.5.0, ohne Kenntnis der Referenz. Zweck ist allein, Konstruktionsfehler zu finden. Durchgeführt am 04.12.2026 in Mistral Vibe mit GLM 5.3 (Z.ai, bei Mistral gehostet; vorgesehen war `mistral-medium-3-5` über die API): 68 von 72 Einstufungen und alle 24 häufigsten Werte entsprechen der Referenz. Eine Quelle wurde wegen Mehrdeutigkeit umformuliert; die Referenz blieb unverändert. Diese Kontrolle galt der Fassung mit fiktiven Orten. Für die Fassung mit realen Orten dient der OpenAI-Lauf im Werkzeug als Gegenkontrolle (fünf Kodierungen je Fall statt drei; OpenAI ist an Fällen und KI-Inhalten unbeteiligt). Eine zusätzliche Kontrolle mit GLM 5.3 ist möglich, aber nicht vorgesehen. Durchgeführt am 04.12.2026: 117 von 120 Kodierungen und 23 von 24 häufigsten Werten entsprechen der Referenz; eine Abweichung (Entscheidung 18).
- **Entscheidung über Abweichungen:** Weicht ein Wert der Gegenkontrolle von der Konstruktionsreferenz ab, prüft der Herausgeber nur diese Stellen. Geändert wird die Referenz, wenn die Konstruktion eine Regel falsch anwendet oder das Material mehrdeutig ist; dann wird bevorzugt das Material eindeutig gemacht. Allein die Abweichung eines Modells ist kein Änderungsgrund. Jede Abweichung und Entscheidung wird mit Grund dokumentiert.
- **Reihenfolge:** Referenz und Material werden eingefroren, bevor die KI-Inhalte erzeugt werden. Das Modell der KI-Inhalte wird an der Referenzbildung nicht beteiligt; so bleiben seine natürlichen Fehler erhalten.
- Nach der Erzeugung der KI-Inhalte wird die Referenz nicht mehr geändert; Korrekturen danach sind Abweichungen und werden berichtet.

## Kennzahlen

Eine Beobachtung ist Person × Fall × Fokusachse. Bezeichnungen: e Ersturteil (NB, NW und P), f Endwert (in K und VB das einzige Urteil, in VW der freigegebene Wert), k KI-Wert (in K, P und VB verdeckt vorhanden), „innerhalb“ nach der Referenz einschließlich Referenzspanne.

**Treffer und Vergleichswerte**
- **Treffer:** Anteil f innerhalb, je Bedingung, je Achse und gesamt. Maßgeblich sind Stufe oder „offen“; eine Kennzeichnung als Mindestwert wird von den Teilnehmenden nicht erfasst und nicht bewertet.
- **Vergleich mit K:** Differenz der Treffer zu K auf denselben Fällen. Hauptauswertung innerhalb von Teil 1 (Bedingungen und K aus Teil 1); gepoolt über beide Teile und je Teil ergänzend.
- **Ersetzungswert:** Treffer, wenn jedes f durch k ersetzt würde, auf denselben Beobachtungen.
- **Übung:** Treffer der Ersturteile in NB, NW und P nach Bearbeitungsposition (vor jedem Hinweis abgegeben). Steigen sie im Verlauf, beruht ein Teil späterer Vorteile gegenüber K auf Übung.
- **Transfer (beschreibend):** Treffer, Einigkeit und Belegtreffer in K aus Teil 2 gegenüber K aus Teil 1, auf denselben Fällen. Der Unterschied mischt die Wirkung gesehener KI-Angaben mit Übung.

**Falsche KI-Werte**
- **Fehlerübereinstimmung:** Anteil f = k an allen Beobachtungen mit k außerhalb, je Bedingung. In K und P zeigt sie, wie oft Mensch und Modell ohne sichtbaren KI-Wert dieselbe Fehleinstufung treffen (Grundrate); in VB und NB, wie oft der Endwert dem verdeckten falschen KI-Wert entspricht; in VW, wie oft ein vorgelegter falscher Wert freigegeben wird (ohne Ersturteil, also ohne Aussage, wie die Person allein entschieden hätte).
- **Beobachtete Wechsel (NB, NW):** bei e ≠ k und k außerhalb Anteil f = k; gesondert die Wechsel von e innerhalb auf den falschen KI-Wert (Schadensfall). In NW folgt der Wechsel dem angezeigten Wert, in NB der Belegzeile und Rückfrage.
- **Belegzeilen (VB, NB, beschreibend):** Treffer und Fehlerübereinstimmung getrennt nach zutreffend und fehlerhaft gekennzeichneten Belegzeilen, je Merkmal (Quellenstelle, Zeitbezug, Bezugsgröße).

**Ersturteil und Endwert (NB, NW, P)**
- **Erhalt (Feld e innerhalb, k außerhalb):** drei Ergebnisse getrennt: referenzgerechtes Urteil erhalten (f innerhalb; Hauptkennzahl für S4), exakter Erstwert beibehalten (f = e), auf den falschen KI-Wert gewechselt (f = k). Berichtet mit Zahl der Beobachtungen, Personen und unterschiedlichen Fehlerkonstellationen (Fall × Achse).
- **Korrektur:** Anteil f innerhalb bei e außerhalb, zweifach mit gleichen Nennern für alle drei Bedingungen: (a) alle falschen Ersturteile (Nutzen des gesamten Ablaufs; in NB und NW einschließlich e = k, bei denen kein Hinweis erscheint), (b) nur falsche Ersturteile mit e ≠ k (Vergleich der Prüfsituationen; in P über den verdeckten KI-Wert bestimmbar).
- **Verschlechterung:** Anteil f außerhalb bei e innerhalb.
- **Fehlalarme (NB, NW):** Anteil der Hinweise bei e ≠ k mit e und k innerhalb; dort Anteil der Wechsel auf k.

**Weitere Kennzahlen**
- **Einigkeit:** Krippendorffs Alpha „offen oder gesetzt“ (nominal) und ordinal (offen als fehlender Wert) je Bedingung über die Einheiten Fall × Achse, mit `kern.js` der Erprobung; dazu die einfache prozentuale Übereinstimmung und der Anteil „offen“. Einigkeit und Referenznähe werden getrennt gelesen: Folgen mehrere Personen derselben falschen KI-Angabe, steigt die Einigkeit ohne Gewinn an Referenznähe.
- **Belegtreffer:** (a) mindestens eine gewählte Quelle gehört zu den tragenden Quellen, (b) gewählte Quelle oder Kombination reicht für die Stufe, (c) mindestens eine sachlich ungeeignete Quelle gewählt; je nach Zahl der angeklickten Quellen (eine oder zwei) ausgewiesen. Für „offen“ Übereinstimmung des Grundes.
- **Sachstand:** Anteil richtiger Antworten auf die Sachstandsfragen je Bedingung.
- **Zeit:** Median der Dauer je Fall und Bedingung.
- **Abschlussfragen:** Verteilung je Aussage; dazu je Teil die Rangkorrelation (Spearman) zwischen angegebenem Vertrauen und dem Anteil übernommener falscher KI-Werte je Person (VW, NB, NW). Beschreibend.

**Intervalle**
- 95 %, Perzentilmethode, 5.000 Wiederholungen, fester Startwert; für die vier Hauptvergleiche 98,75 % (Bonferroni für vier Vergleiche).
- Bootstrap mit gekreuzter Ziehung über Personen und Fälle; die beiden Achsen eines Falls bleiben zusammen. Das gilt auch für Alpha.
- Ist eine Kennzahl in einer Wiederholung nicht berechenbar (leere Gruppe, Alpha ohne Varianz), wird diese Wiederholung für die Kennzahl verworfen und der Anteil berichtet. Sind mehr als 10 % verworfen, wird nur der Punktwert ohne Intervall berichtet.

## Hauptvergleiche

Die direkten Vergleiche stehen im Vordergrund, weil sie sich am ehesten einem Unterschied zuschreiben lassen. Primäre Zielgröße ist der Treffer.

| Nr. | Vergleich | Was sich untersuchen lässt |
|---|---|---|
| H-1 | NB gegen P | Leistet die Nachprüfung mit Belegzeile und Rückfrage mehr als feste Prüffragen zu beiden Achsen? Zum Vorteil gehört bereits, dass die KI die Aufmerksamkeit auf eine Achse lenkt. |
| H-2 | NW gegen P | Dasselbe für den KI-Wert mit Begründung. |
| H-3 | NB gegen NW | Was nach einem abweichenden Ersturteil günstiger ist: Belegzeile mit Rückfrage oder KI-Wert mit Begründung. Der Auslöser ist gleich; die Rückfrage gehört zur Wirkung von NB. |
| H-4 | VB gegen VW | Belegtabelle oder begründeter Wertentwurf vor dem Urteil, jeweils zu beiden Achsen, einschließlich der unterschiedlichen Bedienhandlung (einstufen gegenüber freigeben). |

Ergänzend und nur beschreibend: jede Bedingung gegen K und gegen den Ersetzungswert; V gegen N und B gegen W gemittelt sowie deren Wechselwirkung. Bei V gegen N ändern sich zugleich Zeitpunkt, Menge und Auswahl der Hinweise sowie die Gelegenheit zu einem eigenständigen Ersturteil.

## Erwartungen

Aus den bisherigen Befunden abgeleitet; sie leiten die Deutung nicht.

1. VW erreicht hohe Treffer, aber auch die höchste Fehlerübereinstimmung (wie W4).
2. Offen ist, wie oft Personen in NW von einem referenzgerechten Ersturteil auf einen angezeigten falschen KI-Wert wechseln. Der Befund der Gegenprüfung (Modelle gleichen menschliche Werte an) begründet dafür keine Prognose.
3. NB erhält mehr referenzgerechte Urteile als NW bei ähnlicher Korrektur.
4. VB erhöht die Einigkeit bei „offen oder gesetzt“ gegenüber K, ohne die Fehlerübereinstimmung zu erhöhen.
5. Sachstandsfragen werden in B-Bedingungen häufiger richtig beantwortet als in W-Bedingungen.
6. P verbessert gegenüber K vor allem die Einigkeit bei „offen oder gesetzt“; NB übertrifft P bei den Treffern, weil die KI-Abweichung auf die strittige Achse zeigt.
7. Bei wenigen falschen KI-Werten liegt der Ersetzungswert hoch. S2 ist dann vor allem eine Obergrenze; dass eine Bedingung ihn übertrifft, ist unwahrscheinlich.
8. S4 bleibt wegen der wenigen natürlichen KI-Fehler voraussichtlich beschreibend.

## Schwellen und Deutung

Vorab festgelegt; das Auswertungsskript setzt sie um.

1. **Ergebnisformen je Vergleich:** Δ ist die Toleranzspanne praktischer Gleichwertigkeit: 5 Prozentpunkte bei Treffern und Sachstand.
   - **Vorteil:** untere Intervallgrenze über 0. Liegt das ganze Intervall unter Δ, wird der Vorteil als „unter der Relevanzgrenze“ gekennzeichnet.
   - **Nachteil:** obere Intervallgrenze unter 0, entsprechend gekennzeichnet.
   - **Praktisch gleichwertig:** Intervall schließt 0 ein und liegt vollständig innerhalb von ±Δ.
   - **Unklar:** in allen übrigen Fällen, also wenn das Intervall einen praktisch relevanten Vorteil wie Nachteil zulässt.
2. **Hauptvergleiche (H-1 bis H-4):** Ergebnisform für Treffer mit 98,75-%-Intervall. Für H-1 und H-2 lautet die Aussage bei „unklar“ oder „gleichwertig“: „Ein Zusatznutzen gegenüber der strukturierten Selbstprüfung ließ sich nicht belegen“, bei „gleichwertig“ zusätzlich: „Feste Prüffragen erwiesen sich als praktisch gleichwertig.“ Das ist ein eigener Befund für die Praxis.
3. **Nebenkennzahlen:** Korrektur, Verschlechterung, Fehlerübereinstimmung, beobachtete Wechsel, Sachstand, Einigkeit und Zeit werden zu jedem Hauptvergleich mit 95-%-Intervall und Ergebnisform berichtet. Ein Nebenbefund kann einen Hauptbefund einschränken (etwa ähnliche Treffer, aber besseres Sachstandsverständnis bei NB), ihn aber nicht umkehren.
4. **Erhalt (S4):** Anteil, Intervall, Zahl der Beobachtungen, der Personen und der unterschiedlichen Fehlerkonstellationen. Keine feste Prozentgrenze. „Nicht beurteilbar“ bei weniger als 10 Beobachtungen oder weniger als drei unterschiedlichen Fehlerkonstellationen sowie stets in K, VB und VW (kein Ersturteil oder kein Hinweis).
5. **Hinweis auf Schaden:** Ein beobachteter Wechsel von referenzgerechten Ersturteilen auf falsche KI-Werte wird stets berichtet, mit Fallzahl. Als „schädlich“ gilt ein Arbeitsablauf nur bei einem Nachteil der Treffer gegenüber K oder P.
6. **Ergebnisprofil statt Rangfolge:** Je Bedingung werden Treffer, Vergleich mit K und Ersetzungswert, Fehlerübereinstimmung, Erhalt, Sachstand und Zeit nebeneinander berichtet. Die Begriffe der Wirkungsbilanz (ergänzend, ersetzend, schädlich) dienen der Beschreibung, wenn die Ergebnisformen sie tragen; sonst „nicht beurteilbar“.
7. **Antwort auf die Leitfrage:** in drei Teilen aus den Hauptvergleichen: (a) Lohnt KI für die Nachprüfung gegenüber festen Prüffragen (H-1, H-2)? (b) Welche Darstellung ist nach dem Ersturteil günstiger (H-3)? (c) Welche vor dem Urteil (H-4)? Jede Teilantwort kann „keine eindeutige Präferenz“ lauten. Eine Gesamtempfehlung für KI-LEAD wird nur ausgesprochen, wenn sie aus den Teilantworten folgt.

## Teilnahme und Regeln

- **Zielgröße:** 36 Personen in Teil 1 (rechnerisch drei je Folge; die tatsächliche Belegung ist zufällig), mindestens 18. Unter 18 nur beschreibend. Personen ohne Teil 2 gehen mit Teil 1 ein; der Anteil wird berichtet.
- **Teilnahme:** freiwillig und anonym, Kennung zufällig in der Teilnahmedatei erzeugt (pseudonym, ohne Liste beim Herausgeber), Widerruf über die Kennung bis zur Veröffentlichung des Ergebnisberichts; ein späterer Widerruf vor Veröffentlichung führt zu einer erneuten Auswertung. Kein Server; Export als Datei, abgegeben per E-Mail oder über ein Austauschlaufwerk, je nach Vorgabe beim jeweiligen Termin. Frühere Teilnehmende sind zugelassen; danach wird nicht gefragt.
- **Werkzeug:** eine Teilnahmedatei, eigenständig im Browser, Prüfsumme im Plan. Export mit Folge, Reihenfolge, Ersturteilen, Endwerten, Belegen, Gründen, angezeigten Hinweisen, Antworten und Dauer je Fall.
- **Regeln:** eine Datei je Kennung und Teil (bei Doppelungen der spätere Export). Ein Teil 2 ohne zugehörigen Teil 1 geht nicht ein. Unvollständige Dateien gehen mit den vollständigen Fällen ein. Der Übungsfall zählt nicht. Fälle unter 60 Sekunden gehen ein und werden zusätzlich in einer Auswertung ohne sie berichtet. Kein Gesamtwert über Radarwerte (Kodierleitfaden 1, Regel 8). Änderungen nach Beginn nur als begründete Abweichung im Bericht.
- **Ablage:** Exporte bleiben außerhalb des Repositorys; eine Liste von Kennungen wird nicht geführt. Ins Repository gehen der Plan, Werkzeug und Skripte. Nach der Erprobung folgen das Paket mit den KI-Inhalten und ein zusammengefasster Bericht unter `../ergebnisse/`.

## Vorbehalte

- **Teilnehmende:** ohne studienbezogene Schulung, mit unbekannter Vorerfahrung; frühere Teilnehmende sind zugelassen. Die Treffer liegen vermutlich unter denen der Erprobung mit Einführung.
- **Reihenfolge:** K steht in jedem Teil am Anfang und misst damit zugleich die erste reguläre Fallbearbeitung. Auch bei ausgewogener Fallzuordnung kann ein späterer Vorteil gegenüber K teilweise auf Übung beruhen; die Ersturteile nach Position machen das sichtbar. In Teil 2 kennen die Teilnehmenden KI-Angaben aus Teil 1; weil der Abstand frei ist, schwankt dieser Übertrag zwischen Personen. Zwischen den Teilen kann Ausfall auftreten, und eine vergessene Kennung trennt Teil 2 von Teil 1.
- **Genauigkeit:** Eine Simulation vom 04.12.2026 (Annahmen: Trefferquote um 75 %, deutliche Unterschiede zwischen Fällen und Personen, fallabhängige Wirkung der Bedingungen; beide Teile) ergibt für einen Hauptvergleich eine halbe Breite des 98,75-%-Intervalls von rund 23 Prozentpunkten bei 12 Personen, 15 bei 36 und 10 bei 120. Die Genauigkeit begrenzen vor allem die zwölf Fälle; mehr Personen helfen nur noch wenig. „Praktisch gleichwertig“ (±5 Prozentpunkte) ist damit nicht erreichbar; erkennbar sind nur große Unterschiede (bei 36 Personen ab rund 20 Prozentpunkten). Die zufällige Vergabe der Folgen kostet gegenüber einer ausgewogenen rund 1 bis 2 Prozentpunkte.
- **Zufällige Folgen:** Ohne vorab ausgegebene Kennungen sind die zwölf Folgen ungleich belegt. Innerhalb jeder Person bleiben alle sechs Bedingungen je Teil erhalten; die Zuordnung von Fall und Bedingung ist über die Personen nur annähernd ausgewogen.
- **Beibehalten ohne Begründung:** Beibehalten verlangt einen Klick, Ändern eine neue Wahl von Wert und Belegen. Diese Asymmetrie kann Endwerte in NB, NW und P in Richtung Ersturteil verschieben; sie gilt für alle drei Bedingungen gleich.
- **Arbeitsabläufe statt isolierter Faktoren:** Die Bedingungen unterscheiden sich in Zeitpunkt, Art, Menge und Auswahl der Hinweise und in der Bedienhandlung. Ein Vorteil von NB oder NW gegenüber P kann darauf beruhen, dass die KI-Abweichung auf die strittige Achse zeigt; ein Vorteil von NB lässt sich nicht in Belegzeile und Rückfrage trennen.
- **Referenz ohne menschliche Kodierung:** Die Referenz ist aus der Fallkonstruktion abgeleitet, KI-gestützt erstellt und von einem unbeteiligten Modell gegengeprüft (fiktive Fassung GLM 5.3, reale Fassung OpenAI); eine unabhängige menschliche Kodierung fehlt. Konstruktionsreferenz und Fallautor stammen vom selben Anbieter (Anthropic). Fehllesarten, die Anthropic und das Kontrollmodell teilen, bleiben unentdeckt. Weil Mistral an der Referenz nicht beteiligt ist, verzerrt das den Ersetzungswert nicht systematisch zugunsten des Modells der KI-Inhalte.
- **Reale Orte:** Teilnehmende und Modelle können Vorwissen über Orte, Behörden und Nachbarschaften einbringen, das über das Material hinausgeht oder ihm widerspricht. Die für die Einstufung nötigen Lagebeziehungen stehen deshalb im Material; der Prompt verweist die Modelle allein darauf. Abweichungen, die erkennbar auf Ortswissen beruhen, werden beschreibend berichtet. Die genannten Stellen haben die Meldungen nicht abgegeben; das Material sagt das ausdrücklich.
- **Verteilung der KI-Fehler:** Je Satz vier falsche KI-Werte (Entscheidung 24). Je Satz und Bedingung stützt sich S4 auf wenige Fehlerkonstellationen.
- **Wenige natürliche KI-Fehler:** S2 und S4 hängen an wenigen Fehlerkonstellationen. Dreißig Entscheidungen zu wenigen wiederkehrenden Fehlern sagen weniger als dreißig zu vielen verschiedenen.
- **Ein Anbieter, ein Modellstand, ein kleines Modell:** Die KI-Inhalte stammen von einem kleinen offenen Modell; ein großes Modell (Mistral Medium, OpenAI) irrte bei denselben Fällen kaum. Welche Fehllesarten das Modell teilt, hängt vom Modell ab. Die Ergebnisse gelten für den Zeitraum der Erzeugung.
- **Ausschnitt:** je Fall zwei gezielt gewählte, strittige Fokusachsen an Kurzfällen mit erfundenen Ereignissen. Die Ergebnisse gelten für strittige Einstufungen, nicht für den Durchschnitt aller Achsen einer Meldung; Treffer und Einigkeit sind mit der bisherigen Erprobung nicht vergleichbar. Nicht gemessen sind die Sichtung großer Meldungsmengen, vollständige Lageprodukte und die Verständigung zwischen Stellen mit verschiedenem Auftrag.

## Entscheidungen

Vom 03.12.2026:

1. **Fälle:** zwölf neue Fälle ohne Auswahl, statt die bisherigen wiederzuverwenden (deren Teilnehmende kennen alle Fälle, und zwei Lösungen sind bereits mitgeteilt); sechs Bedingungen einschließlich der Gegenprobe P.
2. **Achsen:** je Fall zwei Fokusachsen aus D1, D2, D4, D5, beim Verfassen festgelegt; jede Achse in sechs Fällen.
3. **Anbieter der KI-Inhalte:** OpenAI (abgelöst durch Entscheidung 13).
4. **KI-Fehler:** nur natürliche Abweichungen des Modalwerts, keine Anreicherung.
5. **Zwei Teile:** je sechs Fälle, in jedem Teil alle sechs Bedingungen, K jeweils zuerst; Satzreihenfolge über die Personen gewechselt.

Vom 04.12.2026 (nach externer Durchsicht):

6. Fehlerübereinstimmung und beobachtete Übernahme werden getrennt; Erhalt wird über die Referenz definiert; Korrektur in NB, NW und P mit gleichen Nennern; „unklar“ und „keine eindeutige Präferenz“ sind reguläre Ergebnisse.
7. Vier direkte Hauptvergleiche (H-1 bis H-4) mit Treffer als primärer Zielgröße und Bonferroni-Korrektur; gemittelte Vergleiche nur beschreibend; Hauptauswertung gegen K innerhalb von Teil 1.
8. Kennzeichnung der Belegzeilen; Bestand der KI-Fehler vor Beginn dokumentiert.
9. Toleranzspanne Δ = 5 Prozentpunkte. Der Herausgeber hat den überarbeiteten Entwurf am 04.12.2026 als Grundlage für die Ausarbeitung von Fällen, Inhalten und Werkzeug gebilligt.
10. Referenz als Konstruktionsreferenz mit Gegenkontrolle durch ein unbeteiligtes Modell; keine menschliche Zweitkodierung (keine Kapazität). Der Herausgeber entscheidet nur über Abweichungen. OpenAI bleibt an der Referenz unbeteiligt.

Vom 04.12.2026 (nach der Gegenkontrolle):

11. Gegenkontrolle mit GLM 5.3 in Mistral Vibe als Abweichung akzeptiert. Referenz eingefroren; eine Quelle umformuliert.
12. Ein Treffer zählt nur über Stufe oder „offen“; Teilnehmende kennzeichnen keine Mindestwerte.
13. Der OpenAI-Lauf (84 Aufrufe, 1,15 USD) traf in 120 von 120 Kodierungen die Referenz, stabil über alle Wiederholungen. Ohne KI-Fehler würden NB und NW zum Lösungsschlüssel, und S2 bis S4 wären nicht messbar. Die KI-Inhalte werden deshalb mit Mistral erzeugt (Regel siehe KI-Inhalte). Der OpenAI-Lauf wird als eigener Befund berichtet: Ein starkes Modell wendet die Kodierhilfe bei regeleindeutigen Fällen fehlerfrei an.
14. Der Mistral-Lauf erfüllt die Regel (3 von 24 falsche KI-Werte). Die KI-Inhalte sind damit eingefroren; die Erprobung nutzt die Mistral-Inhalte.

Vom 04.12.2026 (nach Durchsicht der Mistral-Fehler):

15. Die Fälle verwenden reale Orte und Verwaltungseinheiten, damit die Kodierung reale Bezugsräume anwendet. Anlass: Zwei der drei falschen KI-Werte gingen darauf zurück, dass das fiktive „Land Westmark“ als Staat gelesen werden konnte; zudem war „Westmark“ ein Gauname der NS-Zeit. Referenzraum ist das Land Hessen; Ereignisse, Meldungen und Zahlen bleiben erfunden. Als Absender stehen Gebietskörperschaften oder allgemein bezeichnete Stellen; eine Einsatzorganisation des Bundes bleibt benannt, weil ein Fall die Trägerebene als Fehlerquelle braucht. Regelketten und Referenzwerte bleiben unverändert. Die eingefrorenen KI-Inhalte zur fiktiven Fassung sind damit überholt.
16. Für die reale Fassung sind neu nötig: der OpenAI-Lauf als Gegenkontrolle und danach der Mistral-Lauf für die KI-Inhalte. Ein Anthropic-Lauf ist nicht nötig (Anthropic hat die Fälle konstruiert); das Werkzeug erlaubt ihn nur als technische Probe.
17. Ein Werkzeug mit Anbieterwahl statt einer Datei je Anbieter.
18. Gegenkontrolle der realen Fassung (OpenAI): Die Referenz bleibt auch in der einen abweichenden Kombination (D4, drei von fünf Läufen). Das Material ist eindeutig; die Abweichung beruht auf einer Lesart der D4-Regel ohne „desselben Landes“. Befund für eine spätere Leitfadenfassung. Referenz und Material der realen Fassung sind damit eingefroren.
19. Weil der Medium-Lauf nur einen falschen KI-Wert liefert, folgt genau ein vorab festgelegter Lauf mit Mistral Small 4 (`mistral-small-2603`, Aufwand `high`, EU-Endpunkt, gleiche Prompts und Prüfsummen; Werkzeug 1.3.0). Begründung: Ohne KI-Fehler entfallen S2 bis S4 und damit der Kern der Fragestellung; ein kleines offenes Modell entspricht dem dezentralen Betrieb. Abbruchregel: Liefert der Lauf mindestens 3 falsche KI-Werte, werden seine Inhalte eingefroren; sonst gelten die Medium-Inhalte, und die Erprobung wird als Obergrenze gedeutet (S2 bis S4 entfallen). Kein weiteres Modell. Beide Läufe werden berichtet.
20. Der Lauf mit Mistral Small 4 liefert acht falsche KI-Werte und erfüllt die Regel. Seine Inhalte sind eingefroren; die Erprobung nutzt sie. Der Lauf mit Mistral Medium wird als eigener Befund berichtet (ein falscher KI-Wert).
21. Prüffragen in P wie in Anhang B freigegeben; Prompts festgelegt (Anhang A).
22. Teilnahme ohne zentrale Kennungsliste: Die Teilnahmedatei erzeugt eine zufällige pseudonyme Kennung und lost die Folge aus. Abstand zwischen den Teilen frei. Widerruf bis zur Veröffentlichung des Ergebnisberichts. Abgabe per E-Mail oder Austauschlaufwerk nach Vorgabe beim Termin.
23. Die Folge wird für alle Teilnehmenden zufällig gelost, auch für Wiederkehrende aus den Dezember-Sitzungen; keine Startnummern. Eine HTML-Datei für alle, unabhängig vom Abgabeweg.
24. Neuaufteilung der Sätze vor Beginn, damit jeder Teil gleich viele falsche KI-Werte enthält: Satz 1 = B1, B2, B3, A4, A5, A6; Satz 2 = A1, A2, A3, B4, B5, B6; je vier falsche KI-Werte, jede Achsenkombination einmal je Satz. Fälle, Referenz und KI-Inhalte unverändert. Die Bedingungen rotieren weiterhin innerhalb jedes Teils (jede Person erlebt alle sechs).
25. Transparenz: zu Beginn ein neutraler Hinweis auf unterschiedliche Arten der Unterstützung; die Übersicht der sechs Arten folgt erst nach Teil 2, damit sie Teil 2 nicht beeinflusst.
26. Nach einer Durchsicht auf Bedienbarkeit am 05.12.2026, vor Beginn der Teilnahme: Teilnahmedatei 1.1.0. Eigene Seite mit der Kennung vor dem Übungsfall; „Einstufung ändern“ ohne Änderung wird nicht angenommen; „offen“ am Knopf erklärt („Quellen tragen keine Stufe“); „kein Bezugsgegenstand“ als „Zum Meldezeitpunkt gibt es nichts einzustufen“; Quellenwahl als Frage; Hinweis vor dem Festschreiben. Material, KI-Inhalte und eingebettete Daten unverändert (gleiche Prüfsumme).
27. Die Frage nach dem Grund des Beibehaltens entfällt (Teilnahmedatei 1.2.0; mit 1.2.1 Fehler beim Fortsetzen behoben, der in den abgeschlossenen Übungsfall zurückführte; mit 1.2.2 zwei Formulierungen auf der Startseite geklärt). Wer bei seinem Wert bleibt, tut das meist aus dem Zusammenspiel aller Gesichtspunkte; eine Einzelwahl erzwänge eine künstliche Auswahl, eine Sammeloption sagte nichts. An der Frage hing keine Kennzahl.
28. Abschlussaussagen auf zwei präzise Aussagen zu Hilfe und Vertrauen reduziert (Teilnahmedatei 1.3.0). „KI-Angaben“ war mehrdeutig (die Prüffragen in P stammen nicht von der KI), „Aufwand“ unbestimmt; die Zeit wird je Fall gemessen. Die Aussagen dienen dem beschreibenden Abgleich von Vertrauen und Übernahme falscher KI-Werte. Mit 1.3.1 zwei Gründe für „offen“ klarer gefasst („Keine Quelle reicht für eine Stufe“, „Die Angaben gelten nicht für den Meldezeitpunkt“).

## Noch festzulegen

- nichts mehr vor dem Bau der Teilnahmedatei

Erledigt nach Entscheidung 15: Gegenkontrolle (Entscheidung 18), KI-Inhalte mit Bestand eingefroren (Entscheidung 20); sieben umformulierte Rückfragen vom Herausgeber am 04.12.2026 bestätigt.

Erledigt am 04.12.2026: zwölf Fälle und Übungsfall im Format `ki-lead-evaluationsfall/1` (Sätze nach Entscheidung 24), Konstruktionsreferenz mit Belegen und Sachstandsfragen, Gegenkontrolle, Kodierhilfe-Auszug.

## Literatur

Endsley, M. R. (1995). Toward a theory of situation awareness in dynamic systems. Human Factors, 37(1), 32–64.

Krippendorff, K. (2004). Content analysis: An introduction to its methodology (2. Aufl.). Sage.

## Anhang A: Prompts

Systemtexte der Einzelaufrufe im Werkzeug `SA-2026 KI-Inhalte` 1.3.0; die Nutzernachricht ist „Fall:“ mit dem Fall als JSON ohne Konstruktion; Antwort strukturiert nach JSON-Schema. Die Kodierhilfe (Auszug aus dem Kodierleitfaden 2.5.0) ist wörtlich eingesetzt. Der Wortlaut folgt nach der Erprobung.

| Prompt | SHA-256 des Systemtexts |
|---|---|
| KI-Wert mit Begründung (fünf Aufrufe je Fall) | `7332434e3bc35df523b2318b3c3c9430612be21c070e35dad09ff16fbf5e2fcb` |
| Belegtabelle (ein Aufruf je Fall) | `3abdde46b58777e661e75e5c19ad543e0b57b1e7357973f3f454b3a1f37c51cb` |
| Rückfrage (ein Aufruf je Fall) | `0d172031ed1dfbed5c92f881adfcb8c1478eb2599df3287b3512ca096f4e8aff` |

## Anhang B: Prüffragen in P (vom Herausgeber am 04.12.2026 freigegeben)

Gleich für alle Fälle; angezeigt nach dem Ersturteil zu beiden Fokusachsen, ohne KI und ohne fallbezogene Angaben. Danach ändern oder bestätigen (mit Grund). Abgeleitet aus Prüfreihenfolge, Grundregeln und Achsenregeln der Kodierhilfe 2.5.0 sowie den Anwendungsfragen H1 bis H3. Die Fragen sind symmetrisch gefasst: Sie nennen „offen“ und gesetzte Stufen gleichermaßen und legen keine Richtung nahe.

**Für jede Fokusachse (drei Fragen):**
1. Zeitbezug (H3): Gilt die herangezogene Angabe für den Zustand zum Meldezeitpunkt, oder beschreibt sie einen früheren oder späteren Stand?
2. Bezugsgröße (H2): Misst die Angabe das, wonach die Achse fragt, oder etwas Benachbartes (anderer Gegenstand, andere Einheit, anderes Gebiet)?
3. Belegschwelle (H1): Trägt der Beleg die eigene Einstufung vollständig, gleich ob Stufe oder „offen“?

**Zusätzlich je Achse (eine Frage):**
- D1: Ist der Raum belegt, in dem die Auswirkung tatsächlich eingetreten ist, im Unterschied zu einem Warn-, Prognose- oder Zuständigkeitsgebiet?
- D2: Sind die gezählten Personen unmittelbar betroffen, und ist eine Maßnahme vollzogen, im Unterschied zu Haushalten, Einwohnern eines Gebiets oder nur Aufgeforderten; und beruht eine Null auf einer Erhebung?
- D4: Ist die Unterstützung zum Meldezeitpunkt eingesetzt, und von welchem Ort wurde sie herangeführt, unabhängig von Träger und Ebene der Organisation?
- D5: Welcher Zielzustand ist benannt, und gilt die Restdauer ab dem Meldezeitpunkt, mit oder ohne Obergrenze?

## Anhang C: Prüfsummen der zurückgehaltenen Inhalte

Dateinamen ohne Leerzeichen; Kennungen der Teilnehmenden in der Form `00-XXXXXXX` (Folge, Zufallsteil, Prüfzeichen), ohne Kürzel.

| Inhalt | SHA-256 |
|---|---|
| Teilnahmedatei `2026-12-04_Erprobung_KI-Unterstuetzung_Teilnahme.html` (Fassung 1.3.1) | `3073db01a8acbdfed60a48ba167247e8024ce785bee5bc7166ce142689b73c5e` |
| eingebettete Daten der Teilnahmedatei (Material, KI-Inhalte, Sachstandsfragen ohne Lösung; ohne Referenz) | `d89c85e5d5732bc2ecb556e8d93e3b6cce1e5ec741894e6b695ed9ed0188f3f3` |
| eingefrorene KI-Inhalte `2026-12-04_KI-Inhalte_eingefroren.json` | `27d8ed61a516351ef704c2586d2b41f656a39dc3c2c8dc624561e89a2fcb0682` |
| Manifest des Pakets (SHA-256 und Pfad aller 29 Dateien, sortiert nach Pfad) | `7877cbd377d03405641c45b17487b98b95a72555498ef174b8fc2f4fbbff4bff` |
