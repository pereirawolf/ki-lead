# LEAD – Forschungsprogramm (Vorschlag)

Fassung 0.1 vom 07.12.2026 (Vorschlag) · Heiko Pereira Wolf ([ORCID 0009-0004-0014-7616](https://orcid.org/0009-0004-0014-7616))

Dieses Dokument ordnet die bisherigen und die geplanten Untersuchungen zu LEAD und KI-LEAD in ein zusammenhängendes Forschungsprogramm. Es ist ein Vorschlag. Es legt Forschungsstränge, Formen der Evidenz und eine Reihenfolge fest, aber keine Termine, kein Budget und keine einzelne Untersuchung. Verbindlich wird eine Untersuchung erst mit einem eigenen Plan unter [`evaluation/plaene/`](../evaluation/plaene/), der vor Beginn eingecheckt wird ([Modellbewertung](../evaluation/README.md), Ablauf). Die offenen Forschungsfragen und ihre theoretische Begründung stehen in [GRUNDLAGEN.md](GRUNDLAGEN.md), Abschnitt 6. Dieses Dokument beschreibt, wie sie untersucht werden sollen.

---

## 1. Leitfrage und Gegenstand

> An welcher Stelle und in welcher Form unterstützt KI die Lagearbeit nach LEAD so, dass Lagen tragfähiger erfasst, ausgewertet und verstanden werden, ohne die menschliche Urteilsbildung und fachlich begründete Unterschiede zwischen Stellen zu verdrängen?

Gegenstand des Programms ist die KI-Unterstützung der Lagearbeit. Das Lagenradar dient dabei als Anwendungsfall und Maßstab: Seine Einstufungen sind an Regeln und Belege gebunden und lassen sich gegen eine Referenz messen. Ein möglichst vollkommener Kodierleitfaden ist nicht das Ziel. Regeln werden nachgeschärft, wo Befunde es verlangen.

| Untersuchungsgegenstand | Frage |
|---|---|
| LEAD als Methodik | Ist die Systematik eindeutig, widerspruchsfrei, anwendbar und fachlich angemessen? |
| KI-LEAD als maschinelle Anwendung | Wenden Modelle die Systematik zuverlässig und nachvollziehbar an? |
| **Zusammenwirken von Mensch und KI** | Welche Arbeitsteilung führt zu besseren Urteilen als Mensch oder KI allein, und wo schadet sie? |
| LEAD als gemeinsame Fachsprache | Werden Lagen und abweichende Bewertungen zwischen Stellen nachvollziehbar und besprechbar? |

Das Zusammenwirken von Mensch und KI bildet den Kern. Die übrigen Gegenstände arbeiten ihm zu. Ohne eindeutige Regeln und bekannte Fehlerbilder der Modelle lässt sich das Zusammenwirken nicht messen. Ohne die Wirkung bei Lesenden und zwischen Stellen bliebe offen, wozu es dient.

## 2. Drei Formen der Evidenz

Dass KI empirische Daten erzeugen kann, steht außer Frage. Entscheidend ist, worüber diese Daten etwas aussagen.

| Form | Beobachtet wird | Trägt Aussagen über | Trägt keine Aussagen über | Bisher im Repository |
|---|---|---|---|---|
| Maschinelle Empirie | Verhalten realer Modelle bei festgelegten Aufgaben | Anwendbarkeit der Regeln durch Modelle, Stabilität, Fehlerbilder, Kosten und Dauer | menschliches Urteil, Verständnis, Vertrauen | Vergleichslauf und Fallreihen, Reparaturtest, KI-Gegenprüfung, Prüfsteine |
| Humanempirie | Verhalten realer Personen, mit oder ohne KI | Übereinstimmung zwischen Fachleuten, Übernahme von KI-Angaben, Verständnis des Sachstands, Aufwand, Bedienbarkeit | Verhalten von Modellen außerhalb der Erprobung | Erprobung zur Reliabilität der Radar-Kodierung, Erprobung „Stelle und Art der KI-Unterstützung“ |
| Simulation | mögliche Verhaltensweisen oder Abläufe, etwa Modelle in der Rolle von Fachkräften oder ein nachgebildeter Meldeverbund | die eingesetzten Modelle und den nachgebildeten Ablauf als technisches System; Hypothesen; Vortests von Material, Fragen und Werkzeugen | das Nachgebildete: tatsächliches Verhalten von Personen und Organisationen | Simulation der erreichbaren Genauigkeit im Plan vom 04.12.2026 |

Simulation ist eine Untersuchungsanlage, keine eigene Datenquelle: Mit realen Modellen erzeugt sie maschinelle Daten. Sie wird gesondert geführt, weil sich ihre Ergebnisse leicht als Aussagen über das Nachgebildete lesen lassen.

Aus den bisherigen Befunden folgen drei Regeln für die Deutung:

1. **Übereinstimmung von Modellen belegt keine Richtigkeit.** Modelle teilen Fehllesarten, auch mit Menschen. Im Fall D3 der Erprobung zur Radar-Kodierung (Störung vor dem Meldezeitpunkt behoben) setzten die meisten Fachleute Stufen, wo die Referenz „offen“ vorsieht. Zwei von drei Anbietern teilen diesen Zeitbezugsfehler und korrigieren ihn in der Gegenprüfung nie ([Erprobung](../evaluation/ergebnisse/2026-12-02-erprobung-lagenradar.md), [KI-Gegenprüfung](../evaluation/ergebnisse/2026-12-03-ki-gegenpruefung-kodierungen.md)). Eine KI-gestützt gebildete Referenz kann solche Fehler unentdeckt lassen. Jede Messung gegen eine Referenz nennt deshalb, wie die Referenz entstanden ist.
2. **Mehr Treffer bedeuten nicht besseres Zusammenwirken.** In der Gegenprüfung stieg die Trefferquote menschlicher Kodierungen von 54 auf 86 bis 90 %. Das geschah fast nur durch Übernahme des KI-Werts und lag bei keinem Anbieter über dem bloßen Ersetzen durch den KI-Wert. Ob Mensch und KI einander ergänzen, misst sich deshalb an der stärkeren Seite allein.
3. **Viele Aufrufe zu wenigen Fällen sind keine vielen Beobachtungen.** Die Genauigkeit begrenzen die Fälle. Intervalle werden über die unabhängigen Einheiten gebildet, in den bisherigen Erprobungen über Fälle und Personen. Wiederholungen eines Modells zählen nicht als unabhängige Fälle.

**Kriterien für das Zusammenwirken.** Mehr Treffer sind nicht der einzige mögliche Nutzen. Unterschieden werden drei Kriterien:

| Kriterium | Frage | Maßstab |
|---|---|---|
| Komplementarität | Erreichen Mensch und KI gemeinsam bessere Ergebnisse als jede Seite allein? | die stärkere Seite allein |
| Effizienz | Werden vergleichbare Ergebnisse mit geringerem Aufwand erreicht? | Bearbeitungszeit; „vergleichbar“ nur innerhalb einer vorab festgelegten Gleichwertigkeitsgrenze |
| Kontrollierbarkeit | Bleiben Urteile begründbar und nachvollziehbar, werden Fehler erkannt und richtige Urteile erhalten? | Erhalt referenzgerechter Urteile, Korrektur, Fehlererkennung, Belegtreffer |

Ein Arbeitsablauf kann in einem Kriterium vorteilhaft sein, ohne die anderen zu erfüllen. Welche Kriterien eine Untersuchung prüft und ob ein Nachteil in einem Kriterium durch einen Vorteil in einem anderen aufgewogen werden darf, legt ihr Plan vorab fest. Sonst ließe sich jedes Ergebnis nachträglich als Erfolg lesen.

## 3. Forschungsstränge

| Nr. | Strang | Leitfrage | Evidenzform | Bezug GRUNDLAGEN 6 | Stand |
|---|---|---|---|---|---|
| FS1 | **Zusammenwirken von Mensch und KI** (Kern) | Welche Stelle und Art der KI-Unterstützung führt zu tragfähigeren Urteilen, und was geschieht, wenn die KI irrt? | Humanempirie, vorbereitet durch maschinelle Empirie | Frage 5 | zwei Teilstrecken gemessen, Erprobung läuft |
| FS2 | Reliabilität der Kodierung | Kodieren Fachleute dieselbe Lage nach denselben Regeln gleich? | Humanempirie | Frage 2 | erste Erprobung, Alpha 0,62 |
| FS3 | Maschinelle Anwendbarkeit und Robustheit | Wenden Modelle die Regeln stabil an, und reagieren sie nur auf das, was die Regeln vorsehen? | maschinelle Empirie | Fragen 2 und 3 | Stabilität und Fehlerbilder dreier Anbieter erhoben |
| FS4 | Vollständigkeit der Erfassung und Inhaltsvalidität | Erfassen Meldevorlage, SOP-Sammelmappe und die acht Dimensionen die relevanten Lageaspekte? | maschinelle Empirie, dann Humanempirie und Urteil von Fachleuten | Frage 3 | Prüffälle und Soll-Abdeckung vorhanden, nicht bewertet; Prüfsteine |
| FS5 | Verdichtung und Fortschreibung | Bleiben Belege, Widersprüche und Unsicherheit über Ebenen und Fortschreibungen erhalten? | maschinelle Empirie und Simulation, dann Humanempirie | Fragen 6 und 7 | Verdichtungsfall „Ilka“ |
| FS6 | Wirkung bei Lesenden | Verstehen Lesende eine nach LEAD aufbereitete Lage zutreffender? | Humanempirie | Frage 4 | vorgeschlagen |
| FS7 | Verständigung zwischen Stellen | Werden abweichende Bewertungen zwischen Stellen nachvollziehbar und besprechbar? | Humanempirie in Übungen | Fragen 1, 6 und 7 | offen |
| FS8 | Handhabbarkeit und Aufwand | Ist KI-LEAD ohne Einweisung bedienbar, und lohnt der Aufwand? | Humanempirie | – ([Erprobung](ERPROBUNG.md), F1–F6) | Erprobung im Testkreis geplant |

### 3.1 FS1 Zusammenwirken von Mensch und KI (Kern)

**Stand.** Gemessen sind zwei Teilstrecken. Legt die KI einen Entwurf vor und prüft ein Mensch, werden eingebaute Fehler zu 54 % übernommen. Nach der Prüfung waren weniger Werte referenzgerecht als vorher (210 statt 216 von 288) ([Erprobung](../evaluation/ergebnisse/2026-12-02-erprobung-lagenradar.md)). Kodiert ein Mensch und prüft die KI, setzt sie die eigene Sicht durch ([KI-Gegenprüfung](../evaluation/ergebnisse/2026-12-03-ki-gegenpruefung-kodierungen.md)). Die laufende [Erprobung „Stelle und Art der KI-Unterstützung“](../evaluation/plaene/2026-12-04-erprobung-ki-unterstuetzung.md) vergleicht Belege mit Werten und Unterstützung vor dem eigenen Urteil mit Unterstützung danach. Die Gegenprobe bilden feste Prüffragen ohne KI.

**Folgefragen nach deren Ergebnis:**

- **Rückfragen:** Verbessert eine gezielte Rückfrage ohne Wert das Urteil für sich genommen? In der laufenden Erprobung ist sie von der Belegzeile nicht zu trennen.
- **Lern- und Transferwirkung:** Kodieren Personen nach KI-Unterstützung auch allein besser? In der laufenden Erprobung wird das nur beschreibend erfasst.
- **Kalibriertes Vertrauen:** Passen angegebenes Vertrauen und tatsächliche Übernahme falscher KI-Angaben zueinander?
- **Sichtung großer Meldungsmengen:** Messgrößen sind die Zeit bis zur ersten belastbaren Orientierung, der Anteil erfasster entscheidender Angaben und die Auslassungen, jeweils mit und ohne KI-Sichtung.
- **Ablauf als Ganzes:** Gemeint ist der Weg von der Sichtung bis zur Freigabe in einer Übung (Phase 4).

**Zuarbeit aus FS3.** Natürliche KI-Fehler und Fälle, deren Referenz eindeutig aus den Regeln folgt. Eingebaute Fehler kommen hinzu, wo bestimmte Fehlerarten gezielt geprüft werden (Grundsatz 7).

**Grenze.** Die Ergebnisse der laufenden Erprobung gelten für ein Modell, einen Regelstand und gezielt strittige Achsen. Die Gegenprüfung umfasst drei Anbieter, aber ebenfalls nur einen Regelstand und die zwölf Fälle der ersten Erprobung. Die Einordnung als soziotechnisches System folgt Reuter et al. (2016).

### 3.2 FS2 Reliabilität der Kodierung

**Stand.** Die erste Erprobung mit Fachleuten ergab Krippendorffs Alpha 0,62 (ordinal). Die Einigkeit darüber, ob eine Achse offen bleibt, lag bei 0,34, bei D8 Dynamik bei 0,43. Die Regeln wurden seither nachgeschärft (Kodierleitfaden 2.4.0 und 2.5.0). Ihre Wirkung ist nicht gemessen.

**Anlage.**

- **Wiederholung:** mit dem aktuellen Regelstand an unverbrauchten Fällen aus dem Kontrollsatz ([Plan](../evaluation/plaene/2026-10-25-kontrollsatz.md)), danach an vollständigen Meldungen statt Kurzfällen. Ändern sich Fälle und Regelstand zugleich, lässt sich eine höhere Übereinstimmung nicht allein der Regeländerung zurechnen. Dafür braucht es eine Vergleichsbedingung: frühere und aktuelle Fassung am selben Material, auf die Personen verteilt. Sonst bleibt der Befund beschreibend. Bei Modellen trennt der Fassungsvergleich in FS3 die Wirkung einer Regeländerung.
- **Erlernbarkeit:** Treffer über die Bearbeitungsfolge, mit und ohne Einführung. Erfahrungsgruppen werden nur verglichen, wenn die Mindestgröße der Gruppen erreicht wird.
- **Menschliche Zweitreferenz:** Zwei an den Fällen unbeteiligte Fachleute kodieren die Referenzfälle, ohne die bisherige Referenz und die KI-Werte zu kennen. Wer an der jeweiligen Erprobung teilnimmt, scheidet aus. Sie nennen die tragenden Belege und die angewandten Regeln. Abweichungen von der bisherigen Referenz werden an den Begründungen verglichen, fachlich geklärt und einer Ursache zugeordnet: falsche Regelanwendung, mehrdeutige Regel oder unzureichendes Fallmaterial. Sind mehrere Werte fachlich vertretbar, wird eine Referenzspanne zugelassen. Die Zweitreferenz ersetzt die bisherige Referenz nicht automatisch. Wo eine Referenz nach dem Plan eingefroren ist, wie in der laufenden Erprobung, dient sie als Sensitivitätsanalyse: Die Ergebnisse werden zusätzlich gegen die geklärte Referenz berechnet, und beide werden berichtet. Die Zweitreferenz prüft die bisher KI-gestützt gebildeten Referenzen und gilt für FS1 bis FS3. Einzelheiten legt ein eigener Plan fest.

**Grenze.** Übereinstimmung zeigt Zuverlässigkeit, nicht Gültigkeit (Krippendorff, 2004).

### 3.3 FS3 Maschinelle Anwendbarkeit und Robustheit des Regelwerks

**Stand.** Gleiche Werte über fünf Wiederholungen ergaben sich bei Mistral in 72,9 % der Einheiten, bei Anthropic in 90,6 % und bei OpenAI in 91,7 %. Die Fehlerbilder sind je Anbieter beschrieben. Ein starkes Modell traf bei regeleindeutigen Fällen in der Fallfassung mit fiktiven Orten alle 120 Kodierungen (zwölf Fälle mit je zwei Fokusachsen, fünf Wiederholungen), in der Fassung mit realen Orten 117 von 120 ([Plan vom 04.12.2026](../evaluation/plaene/2026-12-04-erprobung-ki-unterstuetzung.md), Entscheidungen 13 und 18). Das ist ein eigener Befund und zugleich der Grund, warum die laufende Erprobung ein kleineres Modell mit natürlichen Fehlern nutzt.

**Abwandlungsreihen.** Ausgangsfälle werden in genau einer Stellgröße abgewandelt. Das Fallformat sieht dafür `variante_von` und `abwandlung` vor ([Bewertungsfälle](../evaluation/faelle/README.md)). Abgewandelt werden:

- die Zahl der Betroffenen, Raum oder Ebene, der Meldezeitpunkt;
- die Belegsituation: fehlender Beleg, widersprüchliche Quelle, Schätzung statt Zählung;
- nur die Form bei gleichem Inhalt: andere Formulierung, andere Reihenfolge der Quellen.

Für jede Abwandlung wird vorab aus den Regeln abgeleitet, welche Achsen sich ändern müssen und welche nicht. Gemessen wird dreierlei:

- ob die erwartete Änderung eintritt;
- ob sich sachlich unveränderte Achsen mitbewegen (Übergreifen zwischen Dimensionen);
- ob sich bei inhaltsgleicher Abwandlung etwas ändert (Formulierungs- und Reihenfolgeeffekte).

**Fassungsvergleich.** Dieselben Fälle werden mit verschiedenen Fassungen von Kodierleitfaden oder SOP-Sammelmappe bearbeitet:

- mit einer früheren Fassung;
- mit der aktuellen Fassung;
- mit der aktuellen Fassung und einer zu prüfenden Präzisierung;
- mit der aktuellen Fassung ohne eine einzelne Regel.

So zeigt sich, ob eine Änderung wirkt und ob sie Nebenwirkungen hat. Die Fassungen sind über Git eindeutig benannt. Die [Prüfsteine](../evaluation/pruefsteine/README.md) bilden dafür einen Korpus. Auf Dauer begleitet der Fassungsvergleich die Regelarbeit: Eine Regeländerung wird mit ihrer gemessenen Wirkung dokumentiert.

**Hinweise zur Inhaltsvalidität.** Die Prüfsteine zeigen, welche Achsen mangels Bezugsgegenstand regelmäßig offen bleiben und welche Sachverhalte sich nicht abbilden lassen. Das sind Hinweise für FS4. Ob Dimensionen und Stufengrenzen fachlich angemessen sind, können Modelle nicht beurteilen.

**Grenzen.**

- Fallautor und kodierende Modelle bleiben getrennt. Das verringert das Risiko, dass ein Modell die eigene Lesart bestätigt, verbürgt aber keine unabhängigen Fehlermuster (Abschnitt 2, Regel 1).
- Eine Regel, die bei Modellen wirkt, wirkt nicht zwingend bei Menschen. Änderungen, die für FS1 oder FS2 erheblich sind, werden dort geprüft.
- Regeln, die an einem Fallsatz geschärft wurden, werden an einem unverbrauchten Kontrollsatz bestätigt.
- Welche Art von Modell sich eignet, wird erst untersucht, wenn die Methode trägt.

### 3.4 FS4 Vollständigkeit der Erfassung und Inhaltsvalidität

**Stand.** Es gibt 51 fiktive Prüffälle zu den SOPs und Querschnittsbausteinen mit Soll-Abdeckung ([Plan](../evaluation/plaene/2026-10-21-sop-abdeckung.json)). Bewertungen liegen noch nicht vor.

**Maschinell.** Untersucht wird zweierlei:

- Erkennen Modelle die einschlägigen SOPs und Bausteine?
- Decken Meldungen mit und ohne SOP-Sammelmappe im Auftrag vorab festgelegte Prüfpunkte ab?

Prüfpunkte sind Folge- und Kaskadenwirkungen, Abhängigkeiten zwischen Sektoren, besondere Schutzbedarfe, Informationslücken, Zielkonflikte, Unterstützungsbedarf und Anlässe zur Neubewertung.

**Mit Fachleuten.** Dieselbe Lage wird unter drei Bedingungen bearbeitet:

- freie Erfassung;
- Erfassung mit der Meldevorlage;
- Erfassung mit der Meldevorlage und der SOP-Sammelmappe.

Geprüft wird gegen eine fachliche Referenz der relevanten Aspekte. Gezählt werden erkannte relevante Aspekte und ebenso unzutreffende oder unbelegte zusätzliche Aspekte. Die Frage ist, ob LEAD vorhandenes Wissen nur ordnet oder die Befassung mit der Lage erweitert.

**Inhaltsvalidität.** Hier geht es nicht darum, ob Regeln richtig angewendet werden, sondern ob Dimensionen, Stufen und Stufengrenzen fachlich angemessen sind (GRUNDLAGEN 6, Frage 3):

- Fachleute beurteilen, ob die acht Dimensionen die wesentlichen Aspekte einer Lage erfassen, ob Aspekte fehlen und ob die Stufengrenzen fachlich sinnvoll liegen.
- Unterscheidungsprobe: Lagen, die Fachleute unabhängig vom Radar als wesentlich verschieden einschätzen, müssen sich im Radarprofil unterscheiden; als ähnlich eingeschätzte Lagen sollten ähnliche Profile haben.
- Sachverhalte, deren Kern sich in den Dimensionen nicht oder nur unzureichend abbilden lässt, werden gesammelt. Hinweise liefern Prüfsteine, Rückblicke nach SOP-LEAD A.8.3 und regelmäßig offene Achsen.

Ein vollkommener Kodierleitfaden ist auch hier nicht das Ziel. Geprüft werden seine Grundlagen.

**Grenze.** Die Referenz der relevanten Aspekte braucht fachliche Abstimmung. Vollständigkeit ist nicht Richtigkeit. Inhaltsvalidität stützt sich auf fachliches Urteil; aus Übereinstimmung oder Referenztreue lässt sie sich nicht ableiten.

### 3.5 FS5 Verdichtung und Fortschreibung

**Stand.** Vorhanden ist der Verdichtungsfall „Ilka“ mit sechs fiktiven Eingangsmeldungen und einer Referenzfassung. Die Regeln sehen vor, das Radar je Referenzraum neu zu kodieren und Eingangsmeldungen als Quellen zu führen ([Spezifikation](SPEZIFIKATION.md), Abschnitt 3).

**Anlage.** Ein nachgebildeter Meldeverbund mit mehreren Ebenen, fiktiven Eingangsmeldungen und einer Verdichtung je Ebene. Untersucht wird:

- Welche handlungsrelevanten Angaben gehen je Verdichtungsstufe verloren?
- Werden Ereignisse oder Kräfte doppelt gezählt, wenn sie mehrfach gemeldet werden?
- Bleiben widersprüchliche Sachstände und abweichende Bewertungen erkennbar?
- Entstehen Aussagen ohne Beleg?
- Wird Unsicherheit auf höheren Ebenen zu scheinbarer Gewissheit?
- Bleiben Zuständigkeit und Unterstützungsbedarf unterscheidbar?
- Liefert eine stufenweise Verdichtung andere Ergebnisse als eine direkte?

Dazu kommen Fortschreibungen: Neue Angaben werden eingearbeitet, überholte Stände erkannt, widersprüchliche Folgemeldungen behandelt.

Verdichtung soll reduzieren. Nicht jede Auslassung ist ein Fehler: Unterschieden wird zwischen sachgerechter Reduktion und dem Verlust von Angaben, die auf der jeweiligen Ebene handlungsrelevant sind. Was als handlungsrelevant gilt, legt der Plan je Ebene vorab fest.

**Grenze.** Die Simulation prüft die technische und methodische Leistungsfähigkeit, nicht das Funktionieren in der Verwaltungswirklichkeit. Dafür folgt der Strang später mit Fachleuten in einer Übung (FS7).

### 3.6 FS6 Wirkung bei Lesenden

**Stand.** Die Wirkung auf das Lagebewusstsein ist bisher nur vorgeschlagen (GRUNDLAGEN 6, Frage 4). Die bisherigen Erprobungen untersuchen die Seite derer, die kodieren. Ob Lesende eine Lage dadurch besser verstehen, ist offen. Eine zuverlässige Kodierung belegt noch keinen Nutzen bei Lesenden.

**Anlage.** Derselbe Sachverhalt in drei Darstellungen mit gleichem Informationsgehalt: als Fließtext, als LEAD-Meldung ohne Radar und als LEAD-Meldung mit Radar. Nur bei gleichem Informationsgehalt lässt sich ein Unterschied der Darstellungsform zuschreiben und nicht zusätzlichen Angaben. Alle Gruppen beantworten dieselben Fragen nach den drei Stufen der Situation Awareness (Endsley, 1995):

- *Wahrnehmung:* Was ist geschehen, was ist gesichert bekannt, was fehlt?
- *Verständnis:* Welche Bedeutung haben die Ereignisse und ihre Wechselwirkungen, wo besteht Handlungsbedarf, wer ist zuständig?
- *Projektion:* Wie könnte sich die Lage entwickeln, welche Folgewirkungen sind zu erwarten, bei welcher Veränderung entsteht neuer Handlungsbedarf? In der LEAD-Meldung tragen das vor allem das Analysefeld „Risiken & Auswirkungen“, die Tendenz und der Kennsatz `Neubewertung bei:`.

Gemessen werden richtige Antworten je Stufe, Zeit und die Sicherheit der Antwort im Verhältnis zu ihrer Richtigkeit. Die Frage ist, was das Radar über eine strukturierte Textmeldung hinaus leistet. Die Management Summary enthält gewollt weniger als die Meldung. Sie wird deshalb als eigene Bedingung gegen die vollständige Meldung verglichen, nicht in der Reihe der Darstellungsformen. Die Wirkung auf die Entscheidungsvorbereitung folgt erst danach. Sie braucht einen vorab festgelegten Maßstab für die Güte einer Entscheidungsvorbereitung.

**Grenze.** Die Methode der Wissensabfrage ist noch aus der Literatur zu begründen (GRUNDLAGEN 6, Frage 4).

### 3.7 FS7 Verständigung zwischen Stellen

**Leitfrage.** Inwieweit ermöglicht eine einheitliche Systematik der Lageerfassung, -auswertung und -darstellung ein gemeinsames Lageverständnis, wenn institutionelle, funktionale und föderale Unterschiede fortbestehen?

**Anlage.** Fachleute aus Stellen mit unterschiedlichem Auftrag, unterschiedlicher Ebene und unterschiedlichem Referenzraum, etwa aus Lagezentren und Krisenstäben, bearbeiten dieselbe Lage. Zunächst arbeiten sie getrennt, dann im Austausch über Meldungen. Untersucht wird, welche Unterschiede aus Auftrag und Referenzraum folgen und fachlich geboten sind. Ebenso wird untersucht, ob LEAD sie nachvollziehbar macht: als abweichende Bewertung mit Grund und zurückführbar auf einzelne Dimensionen. Identische Bewertungen sind nicht das Ziel (GRUNDLAGEN 3.5).

Anhaltspunkte liefern die Fortschreibungen (GRUNDLAGEN 6, Frage 6):

- ob offene Achsen später begründet geschlossen werden;
- ob abweichende Bewertungen aufgegriffen werden;
- ob Kennsätze `Neubewertung bei:` zu Neubewertungen führen.

Ob eine bessere Verständigung auf LEAD beruht oder schon auf dem Austausch selbst, zeigt erst eine Vergleichsbedingung: Austausch herkömmlicher Lagemeldungen gegenüber Austausch von LEAD-Meldungen, jeweils mit gleichem Sachstand. Messgrößen sind:

- die zutreffende Wiedergabe der Lageeinschätzung einer anderen Stelle;
- das Erkennen der Gründe für abweichende Bewertungen;
- das Verständnis fremder Zuständigkeiten;
- das Erkennen gemeinsamer Koordinierungsbedarfe;
- die Zahl nötiger klärender Rückfragen.

Den Rahmen bilden Stabsarbeit (Hofinger & Heimann, 2016), Sensemaking (Weick, 1995) und die Funktion als Boundary Object (Star & Griesemer, 1989).

**Grenze.** Der Strang ist aufwendig und setzt tragfähige Ergebnisse aus FS1, FS5 und FS6 voraus.

### 3.8 FS8 Handhabbarkeit und Aufwand

Dieser Strang umfasst die Erprobung im Testkreis nach [ERPROBUNG.md](ERPROBUNG.md) (Fragestellungen F1–F6). Dazu kommen:

- Erlernbarkeit: Lernkurve über die Fälle;
- Aufwand: Bearbeitungszeit mit und ohne LEAD bzw. KI;
- Akzeptanz: Befragung und Gespräche.

Der Strang läuft begleitend und bildet keine eigene Phase.

## 4. Fahrplan

Die Phasen folgen Abhängigkeiten, nicht Terminen. Maschinelle Empirie geht voran, weil sie Material, Referenzen und Fehlerbilder liefert. Humanempirie wird sparsam eingesetzt: Der Kreis der Teilnehmenden ist klein, und Material verbraucht sich, sobald es bearbeitet ist.

| Phase | Inhalt | Voraussetzung für |
|---|---|---|
| **1 Kern sichern** | FS1: laufende Erprobung abschließen und auswerten. FS2: menschliche Zweitreferenz für deren Fälle (Sensitivitätsanalyse). FS3: erste Abwandlungsreihe zum Lagenradar an wenigen Ausgangsfällen (Machbarkeit, Kosten). | Antwort auf die Leitfrage der laufenden Erprobung; geprüfte Referenz; Verfahren für Abwandlungsreihen |
| **2 Maschinelle Grundlagen erweitern** | FS3: Abwandlungsreihen und Fassungsvergleich als Begleitung der Regelarbeit. FS5: Meldeverbund nachbilden, Verdichtung und Fortschreibung maschinell prüfen. FS4: SOP-Prüffälle maschinell bewerten. Kontrollsatz verfassen und zurückhalten. FS6: Material und Fragen vorbereiten, Vortest durch Simulation. | Humanerprobungen der Phase 3 mit unverbrauchtem Material und bekannten Fehlerbildern |
| **3 Humanerprobungen** | FS6: Erprobung mit Lesenden (erste Humanerprobung ohne eigene Kodierung). FS2: Wiederholung am Kontrollsatz. FS1: Folgeerprobung nach dem Ergebnis der Phase 1. FS4: Erfassung mit und ohne SOP-Sammelmappe; Urteil von Fachleuten zur Inhaltsvalidität. | Übung der Phase 4 |
| **4 Ablauf im Zusammenhang** | FS7: Übung mit mehreren Stellen, mit Vergleichsbedingung. FS5: Verdichtung mit Fachleuten. FS1: Ablauf von der Sichtung bis zur Freigabe. | – |
| begleitend | FS8: Erprobung im Testkreis | – |

**Vorrang.** Erstens FS1 abschließen, zusammen mit der menschlichen Zweitreferenz, weil der Kern des Programms daran hängt. Zweitens die Abwandlungsreihen aus FS3, weil sie FS1 eindeutige Fälle und natürliche Fehlerbilder liefern und Lücken im Regelwerk günstig aufdecken. Drittens die Erprobung mit Lesenden in FS6, weil sie als erste den Nutzen über die Kodierung hinaus prüft.

Die Reihenfolge kann sich nach Befunden ändern. Jede Änderung erscheint als neue Fassung dieses Dokuments.

## 5. Methodische Grundsätze

1. **Plan vor Beginn:** Fragestellung, Bedingungen, Kennzahlen und Deutungsregeln werden vor dem ersten Lauf oder der ersten Teilnahme eingecheckt. Ein offenes Ergebnis ist zulässig.
2. **Eindeutige Stände:** Festgehalten werden Commit, Fassungen von Profil und Regelwerk, Prüfsummen von Material und Werkzeug sowie Modell, Aufwand und Endpunkt.
3. **Offengelegte Referenz:** Jede Referenz nennt, wie sie entstanden ist: aus der Fallkonstruktion, KI-gestützt, mit Gegenkontrolle durch ein Modell oder mit menschlicher Zweitkodierung. Übereinstimmung von Modellen ersetzt keine fachlich begründete Referenz.
4. **Vergleichsbedingungen:** ohne KI, mit festen Prüffragen ohne KI, KI allein (Ersetzungswert). Bestandteile von LEAD werden einzeln weggelassen, etwa das Radar oder die SOP-Sammelmappe.
5. **Entwicklungssatz und Kontrollsatz getrennt:** Regeln, die an bekannten Fällen geschärft wurden, werden an unverbrauchten Fällen bestätigt.
6. **Beobachtungseinheit:** Der Plan legt sie vorab fest, je nach Untersuchung etwa Fall, Person, Meldung, Regel oder Meldeverbund. Wiederholungen eines Modells sind keine unabhängigen Fälle.
7. **Fragestellungsgerechte Fehlerauswahl:** Natürliche Fehler dienen der Untersuchung realer Modellschwächen. Gezielt eingebaute Fehler dienen der kontrollierten Untersuchung bestimmter Fehlerarten, etwa der Übernahme von KI-Angaben und der Fehlererkennung. Herkunft und Auswahl der Fehler werden dokumentiert.
8. **Negative und unklare Befunde werden berichtet**, ebenso Abweichungen vom Plan.
9. **Abweichung ist nicht stets Fehler:** Unterschiede zwischen Stellen können fachlich geboten sein (GRUNDLAGEN 3.5).
10. **Schutz der Teilnehmenden:** Die Teilnahme ist freiwillig, Kennungen sind pseudonym. Exporte und Kennungen kommen nicht ins Repository. Organisationen, Veranstaltungen, Orte und Termine von Erprobungen werden nicht genannt.
11. **Kosten:** Kostenpflichtige Läufe gibt es nur mit Auftrag und Budget, nie in Regressionstests ([Modellbewertung](../evaluation/README.md)).
12. **Durchsicht:** Pläne und Deutungen werden, wo möglich, von Unbeteiligten gegengelesen.

## 6. Veröffentlichung

Pläne stehen unter [`evaluation/plaene/`](../evaluation/plaene/), zusammengefasste Ergebnisse unter [`evaluation/ergebnisse/`](../evaluation/ergebnisse/README.md). Befunde zu Regeln laufen über das [Befundregister](../evaluation/befunde/README.md). Die wissenschaftliche Deutung erscheint in eigenständigen Fachbeiträgen mit DOI; das Repository verweist darauf.

Theoretisch schließt das Programm an drei Linien an, die in [GRUNDLAGEN.md](GRUNDLAGEN.md) begründet sind:

- an die kognitive Linie der Situation Awareness (Endsley, 1995);
- an die soziotechnische Linie der Kooperationstechnologien im Krisenmanagement (Reuter et al., 2016);
- an die organisations- und verwaltungswissenschaftliche Linie: Organisation als Entscheidungssystem (Luhmann, 2011), Sensemaking (Weick, 1995) und Boundary Object (Star & Griesemer, 1989).

## 7. Grenzen

Das Programm ist ein Einzelvorhaben ohne eigene Mittel, und der Kreis der Teilnehmenden ist klein. KI-LEAD ist ein Forschungsdemonstrator; Befunde gelten für den jeweiligen Stand von Modellen und Regelwerk. Befunde zur Gestaltung der Unterstützung, also an welcher Stelle und in welcher Form KI hilft, dürften über Modellwechsel hinaus tragen; Fehlerraten und Fehlerbilder gelten nur für den untersuchten Stand. Ein Wirkbetrieb ist nicht Gegenstand des Programms.

---

## Änderungsverlauf

| Fassung | Datum | Änderung |
|---|---|---|
| 0.1 | 07.12.2026 | Erste Fassung (Vorschlag) unter Einbezug zweier externer Rückmeldungen |

## Quellenverzeichnis

Endsley, M. R. (1995): „Toward a Theory of Situation Awareness in Dynamic Systems“. *Human Factors*, Bd. 37, Nr. 1, S. 32–64. Online abrufbar unter: https://doi.org/10.1518/001872095779049543 [Zugriff: 05.11.2026] (Paywall)

Hofinger, G.; Heimann, R. (Hg.) (2016): *Handbuch Stabsarbeit. Führungs- und Krisenstäbe in Einsatzorganisationen, Behörden und Unternehmen*. Berlin, Heidelberg: Springer.

Krippendorff, K. (2004): *Content Analysis. An Introduction to Its Methodology*. 2. Aufl. Thousand Oaks: Sage.

Luhmann, N. (2011): *Organisation und Entscheidung*. 3. Aufl. Wiesbaden: VS Verlag.

Reuter, C.; Ludwig, T.; Pipek, V. (2016): „Kooperative Resilienz – ein soziotechnischer Ansatz durch Kooperationstechnologien im Krisenmanagement“. *Gruppe. Interaktion. Organisation. Zeitschrift für Angewandte Organisationspsychologie*, Bd. 47, Nr. 2, S. 159–169. Online abrufbar unter: https://doi.org/10.1007/s11612-016-0317-7 [Zugriff: 05.11.2026]

Star, S. L.; Griesemer, J. R. (1989): „Institutional Ecology, ‚Translations‘ and Boundary Objects: Amateurs and Professionals in Berkeley's Museum of Vertebrate Zoology, 1907–39“. *Social Studies of Science*, Bd. 19, Nr. 3, S. 387–420. Online abrufbar unter: https://doi.org/10.1177/030631289019003001 [Zugriff: 05.11.2026] (Paywall)

Weick, K. E. (1995): *Sensemaking in Organizations*. Thousand Oaks: Sage.

## Zitiervorschlag

Pereira Wolf, H. (2026). LEAD – Forschungsprogramm (Fassung 0.1, Vorschlag). In: KI-LEAD – Forschungsdemonstrator für die KI-gestützte Lageerfassung, -auswertung und -darstellung. GitHub-Repository. Online abrufbar unter: https://github.com/pereirawolf/ki-lead/blob/main/docs/FORSCHUNGSPROGRAMM.md [Zugriff: TT.MM.JJJJ]

Für wissenschaftliche Zitate empfiehlt sich der Permalink des verwendeten Commits statt `main`, nach dem ersten Release mit DOI die DOI.

**Lizenz:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de) wie die übrige Dokumentation in `docs/`, Namensnennung: Heiko Pereira Wolf ([LICENSE-CONTENT](../LICENSE-CONTENT)).
