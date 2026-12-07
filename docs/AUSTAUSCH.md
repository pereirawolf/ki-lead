# KI-LEAD – Austauschvertrag für LEAD-Meldungen (Entwurf)

Fassung 0.10 vom 07.12.2026, **Entwurf, nicht abgestimmt** · gilt für App-Version 0.9.14 (Absätze „Heute“: Stand LEAD-Meldung-v1) · Heiko Pereira Wolf · Änderungen am Ende unter „Änderungsverlauf“

LEAD folgt einem rekursiven Prinzip: Die Meldungen nachgeordneter und lateraler Stellen ergeben die eigene Meldung, die wiederum andere Stellen nutzen ([SPEZIFIKATION.md](SPEZIFIKATION.md), Abschnitt 3). Dafür muss eine Meldung mehr tragen als ihren Inhalt. Dieser Entwurf beschreibt, was eine Meldung mitbringen soll, damit eine andere Stelle oder ein anderes System sie verlässlich übernehmen kann. Er beschreibt zuerst, wie KI-LEAD heute arbeitet, und macht dann Vorschläge. Abgestimmt wird er erst in der Erprobung mit anderen Stellen (Teil C des Arbeitskonzepts). Bis dahin ändern seine Vorschläge keine Schemata.

**Seit Fassung 0.2:** Die Vorschläge dieses Entwurfs sind in den Entwurf des Meldungsformats `LEAD-Meldung-v2` eingegangen ([LEAD-MELDUNG-V2.md](LEAD-MELDUNG-V2.md), Abwägung in Abschnitt 12): Meldungskennung und Beziehungen (Abschnitt 1), Profil und Version in der Entstehung (2), Gebietsschlüssel (3), Zeitzone und UTC-Versatz (4), Ursprungsquellen (5), vierstufiger Status ohne Versand (6), Wertzustände und Fehlanzeige (7), Fachmodule statt offener Zusatzfelder (2, 8). Für die Abstimmung in Teil C ist v2 die Vorlage. Die Absätze „Heute“ und die Spalte „heute“ im Anhang beschreiben den Stand nach LEAD-Meldung-v1 (bis App 0.8.3). Seit App 0.9.0 arbeiten Beispiel-, Landesprofil und Vorlage nach LEAD-Meldung-v2 (mit `meldung_id`, Zeitzone und vierstufigem Status); Meldungen nach v1 überführt die App beim Einlesen. Nach einer v1-Fassung arbeitet nur noch das Profil „Lagebild Justiz“ (`Lagebild-Justiz-Meldung-v1`).

**Beteiligte Meldungsarten (Stand 0.6.19):** `LEAD-Meldung-v1` (Beispielprofil der Koordinierungsstelle, Bundesebene), `LEAD-Meldung-Land-v1` (Landesprofil Thüringen mit fiktiven Inhalten, Kreise und Land), `Lagebild-Justiz-Meldung-v1` (Profil „Lagebild Justiz“, Erprobungsentwurf) und die Betreibermeldungen des Schwesterprojekts KRITIS-LEAD.

**Grundsätze:**

1. Eine übernommene Meldung bleibt der abgebenden Stelle zugeordnet. Die empfangende Stelle deutet sie nicht still um; abweichende Bewertungen stehen nebeneinander (SOP-LEAD A.7.2).
2. Die empfangende Stelle übernimmt nur, was sie prüfen kann. Was sie nicht prüfen kann, kennzeichnet sie als ungeprüft.
3. Ein fehlender Wert ist etwas anderes als ein belegter Nullwert (Abschnitt 7).

---

## 1. Kennungen

**Heute.** Jede Meldung nennt ihre Schemakennung im Feld der Rolle `schema_feld` (`schema`); das Schema legt sie als Konstante fest, die Hauptversion steht im Namen (`-v1`). Sachverhalte tragen eine Kennung der Form `Präfix-JJJJMMTT-XXXX` und im Feld `bezug` die Kennungen, aus denen sie hervorgehen (Kodierleitfaden, Abschnitt 8; `src/kern/kennung.ts`). Eine Kennung der Meldung selbst gibt es nicht. Das Lagebild erkennt doppelte Dateien nur lokal über eine Inhaltskennung (`src/lagebild/lagebild.ts`, `inhaltsKennung`). Bei KI-Entwürfen steht die Laufkennung als Text in `_entstehung.werkzeug`.

**Vorschlag.** Eine optionale Meldungskennung `meldung_id` und für Fortschreibungen `bezug_meldung_id`, wie im Datenmodell von KRITIS-LEAD. Form wie die Sachverhaltskennung, damit dieselben Präfixe gelten. Die Sachverhaltskennung bleibt die Einheit des Austauschs; die Meldungskennung macht Fortschreibungen und Rückfragen eindeutig.

**Offen für Teil C:** Pflicht oder optional; wer die Kennung vergibt, wenn eine Meldung außerhalb von KI-LEAD entsteht.

## 2. Versionen

**Heute.** Die Schemakennung trägt die Hauptversion. Neue optionale Felder bleiben abwärtskompatibel (LEAD-Meldevorlage 1.1 und 1.2 ohne Migration). Profil-ID, Profilversion und App-Version stehen bei KI-Entwürfen als Text in `_entstehung.werkzeug` („KI-LEAD 0.6.19 · Profil … · Lauf …“); bei manuell erfassten Meldungen fehlen sie. Ältere Schemakennungen überführt ein Profil mit `migrationen`.

**Vorschlag.** Gleiche Hauptversion bedeutet: Die empfangende Stelle kann die Meldung ohne Umbau lesen. Eine neue Hauptversion braucht eine Migration im empfangenden Profil. Profil und Version, nach denen eine Meldung entstanden ist, stehen künftig strukturiert in `_entstehung` (etwa `profil`, `profil_version`), nicht nur im Text.

**Offen für Teil C:** Umgang mit zusätzlichen Feldern. Die Beispielschemata schließen unbekannte Felder aus (`additionalProperties: false`); für den Austausch wäre eine tolerantere Regel denkbar.

## 3. Bezugsraum

**Heute.** Das Gebiet der meldenden Stelle steht im Feld der Rolle `land` (Bundesprofil `land`, Landesprofil `kreis`), daneben `meldende_stelle`. Den Bezugsraum einer Bewertung nennt die Zeile „Referenzraum:“ im Bewertungstext; maschinenlesbar ist er nicht. Seit 0.6.19 kann ein empfangendes Profil für ein fremdes Schema angeben, in welchem Feld das Gebiet steht (`meldung.eingang_schemata`, `gebiet`; [PROFILFORMAT.md](PROFILFORMAT.md)).

**Vorschlag.** Neben dem Namen optional eine Gebietskennung nach festem Schlüssel: ISO 3166-2 für Länder (wie die Kennungspräfixe `DE-TH`) und der amtliche Kreisschlüssel für Kreise. Der Bezugsraum der Bewertung bleibt Text, weil er sich nicht mit Gebietsgrenzen deckt.

**Offen für Teil C:** Gebietsschlüssel für Stellen ohne Gebiet (Betreiber, Bundesbehörden, Justiz).

## 4. Zeitstände

**Heute.** `meldezeitpunkt` ist Wanduhrzeit ohne Zeitzone; die Zone steht nur im Profil (`variablen.zeitzone`). `meldezeitraum` grenzt den Berichtszeitraum ein. Datenstände stehen je Quelle im Quellenverzeichnis („Datenstand: …“), Kenntniszeiten je Zeile im Zeitstrahl. Bei der Verdichtung gilt der jüngste Eingang als t0; einen Vorschlag der KI vor dem jüngsten Eingang oder mehr als 24 Stunden danach setzt die App auf den Eingang zurück und nennt das als Hinweis, der sich in der Durchsicht übersteuern lässt. Ein im Auftrag vorgegebenes t0 geht stets vor, auch für historische Auswertungen (`src/pipeline/s1.ts`, Regeln R1 und R2).

**Vorschlag.** Die Zeitzone (IANA, etwa `Europe/Berlin`) steht in der Meldung, wie bei KRITIS-LEAD. Fehlt sie, nimmt die empfangende Stelle ihre eigene Profilzone an und vermerkt das. Der Datenstand bleibt je Quelle Pflicht; er ist für den Vergleich von Eingängen wichtiger als der Meldezeitpunkt.

**Offen für Teil C:** Eingänge aus verschiedenen Zeitzonen (Ausland, Betreiber mit UTC-Systemen).

## 5. Quellen

**Heute.** Jede Meldung führt ein Quellenverzeichnis `[Qn] Kategorie – Herausgeber (Datum): Titel …` mit Datenstand. Eine verarbeitete Eingangsmeldung ist eine eigene Quelle mit Vermerk „Eingangsmeldung“ bzw. „behördenintern“ (Arbeitsanweisung Verdichtung, Regel 12). Die Kategorien unterscheiden sich je Profil: A/B/W/M/P im Bundes- und Landesprofil, A/B/K/W/V/M/P im Profil Justiz.

**Vorschlag.** Quellenverweise einer Eingangsmeldung werden nicht ungeprüft übernommen; die empfangende Stelle zitiert die Eingangsmeldung und, wo sie eine Angabe selbst geprüft hat, die Originalquelle. Für unterschiedliche Kategoriesysteme legt der Vertrag eine Abbildung fest (etwa K und V auf P, solange das empfangende Profil sie nicht kennt).

**Offen für Teil C:** gemeinsamer Kern der Kategorien; Umgang mit behördeninternen Quellen, die die empfangende Stelle nicht einsehen kann.

## 6. Freigabestatus

**Heute.** `_status` unterscheidet „Entwurf“ und „final“; nur „final“ verlangt die Pflichtangaben des Schemas. Der Freigabeblock nennt Erfassung, Freigabe und Versand. KI-Entwürfe tragen `_entstehung.verfahren` „KI-Entwurf“; das Lagebild zeigt Entwürfe und KI-Entwürfe mit Marke.

**Vorschlag.** Übermittelt werden nur finale Meldungen; ein Entwurf geht nur mit deutlicher Kennzeichnung und Zweck („zur Abstimmung“) an andere Stellen. Die KI-Kennzeichnung bleibt bei jeder Weiterverarbeitung erhalten, auch wenn die empfangende Stelle von Hand verdichtet ([KI-VERORDNUNG.md](KI-VERORDNUNG.md)).

**Offen für Teil C:** Nachweis der Freigabe außerhalb von KI-LEAD (Zeichnung, Signatur).

## 7. Unbekannte Werte

**Heute.** Ein leerer Text bedeutet „nicht erfasst“ oder „unbekannt“; im Lagenradar bedeutet `null` „offen“ (keine tragfähige Grundlage), `0` einen belegten Kleinwert oder eine belegte Fehlanzeige (Nullregel, Kodierleitfaden Abschnitte 3 und 6). Werte außerhalb der eigenen Aufzählung (Ereignisarten, Gebiete) weist die Schemaprüfung zurück.

**Vorschlag.** Drei Fälle werden im Austausch unterschieden: unbekannt (leer bzw. `null`), nicht zutreffend (ausdrücklich, etwa „entfällt“) und belegt null (Fehlanzeige mit Beleg). Werte einer fremden Aufzählung bleiben stehen und werden als „nicht abgebildet“ gekennzeichnet, statt sie auf den nächsten eigenen Wert zu ziehen.

**Offen für Teil C:** Abbildung der Ereignisarten zwischen Profilen (das Profil Justiz arbeitet mit einem Funktionskatalog statt der Ereignisarten).

## 8. Fremde Schemata

**Heute.** Ein Profil kennt vier Wege für Meldungen; dazu kommt seit 0.6.24 ein profilunabhängiger Weg für strukturiertes Material:

| Weg | Wirkung | Fundstelle |
|---|---|---|
| eigene Schemakennung | voll verwendet und geprüft | `meldung.schema_id` |
| `eingang_schema_ids` | wie eigene Meldungen behandelt | `src/kern/migration.ts` |
| `migrationen` | überführt, dann wie eigene Meldungen; seit 0.7.0 auch mit `verfahren` „lead-meldung-v2“ nach LEAD-Meldung-v2 | `src/kern/migration.ts`, `src/kern/meldung-v2.js` |
| sonst | fremde Meldung, nur für die KI-Verdichtung, an der Grundform erkannt (Sachverhalte und Stelle; seit 0.7.0 auch `absender.stelle` und `absender.gebiet.name` von LEAD-Meldung-v2) | `src/kern/eingang.ts` |
| Material-Format (seit 0.6.24) | kein Meldungsformat, sondern strukturiertes Material: Kennzahlen-Bausteine aus Thessa (`format` „Thessa-Kennzahlen“) und seit 0.7.19 aus KSNV (`format` „KSNV-Kennzahlen“), profilunabhängig gegen ein eingebettetes Schema mit Herkunft und Prüfsumme geprüft (`formate/fremd/`); in der KI-Erfassung eigene Materialart | `src/kern/baustein.ts`, `src/pipeline/material.ts` |

Seit 0.6.19 (TP-2026-W44-59) prüft das Lagebild fremde Meldungen gegen ein Schema, das das empfangende Profil unter `meldung.eingang_schemata` mitbringt, und zeigt die Befunde („fremdes Schema ✓“ oder „fremdes Schema: n“). Ohne Eintrag bleibt eine fremde Meldung ungeprüft („fremdes Schema“). Beispiel: Bis App 0.8.3 prüfte das Beispielprofil der Koordinierungsstelle Meldungen nach `LEAD-Meldung-Land-v1` und las ihr Gebiet aus `kreis` (TP-2026-W44-60). Seit App 0.9.0 überführt es Meldungen nach `LEAD-Meldung-v1` und `LEAD-Meldung-Land-v1` beim Einlesen nach LEAD-Meldung-v2 (`migrationen`) und prüft Meldungen nach LEAD-Meldung-v2 gegen das Eingangsschema `eingang/meldung.schema.json`; der Weg Kreis → Land → Bund bleibt mit den mitgelieferten Profilen durchgängig.

**Vorschlag.** Jede Stelle, die Meldungen abgibt, veröffentlicht ihr Schema mit Kennung und Version. Empfangende Profile nehmen es unter `eingang_schemata` auf. Nächste Kandidaten sind das Schema von KRITIS-LEAD (Landesprofil) und das Schema des Profils Justiz (Landesprofil, gegebenenfalls Bundesprofil).

Seit App 0.8.2 (UP-2026-W45-05) liest auch das Lagebild Kennzahlen-Bausteine: als Material in einer eigenen Liste, nicht als Meldung, mit einer Rechenhilfe der App (zulässige Summen, Vorrang der übergeordneten Erhebung, Ausschnitt eines Landes, Einsatzmeldungen je Kennung einmal); die Übergabe an die KI-Verdichtung führt sie mit der Rolle „material“. Die Regeln stehen im Kodierleitfaden des Profils, Abschnitt 6.

**Offen für Teil C:** Ort und Pflege der veröffentlichten Schemata; ob eine geprüfte fremde Meldung mehr kann als die KI-Verdichtung; ob das Lagebild Kennzahlen aus Bausteinen über die Rechenhilfe hinaus eigens darstellen soll.

## 9. Zulieferer aus der App-Familie

Drei Schwesterdemonstratoren liefern KI-LEAD zu, auf verschiedenen Wegen. Alle sind gewollt, weil sie Verschiedenes liefern (Entscheidungen des Herausgebers vom 03.11.2026 und 12.11.2026):

| Zulieferer | liefert | Weg | Format |
|---|---|---|---|
| [KRITIS-LEAD](https://github.com/pereirawolf/kritis-lead) | **Meldungen**: Sachverhalte von KRITIS-Betreibern neben den Meldungen der Behörden | Profilpaket `lead-kritis`; Meldungen nach `LEAD-Meldung-v2` mit `absender.ebene` „Betreiber“, Betreiberangaben je Sachverhalt als Modul und meldungsweite Angaben als Meldungsmodul ([LEAD-MELDUNG-V2.md](LEAD-MELDUNG-V2.md), Abschnitt 7; Umstellung von v1 läuft) | Modulschemata in KRITIS-LEAD, eingebettet unter `formate/fremd/kritis-lead/` (Fassung 0.3) |
| Thessa (Repository während der Entwicklung nicht öffentlich) | **Material**: Kennzahlen zur Kräftelage der Feuerwehren und die lagerelevanten Einsatzmeldungen eines Raums | Materialart „Kennzahlen-Baustein“ (Abschnitt 8) | `Thessa-Kennzahlen`, eingebettet unter `formate/fremd/thessa-kennzahlen/` |
| KSNV (Kraftstoff-Notversorgung; Repository während der Entwicklung nicht öffentlich) | **Material**: Bedarfslage an Kraftstoff im Notbetrieb ab 72 Stunden Stromausfall für das Gebiet einer Stelle nach dem Landesprofil (etwa Gemeinde, Kreis oder Land; länderneutral, mit Angabe von Land und Landesprofil): Tagesbedarf Diesel und Ottokraftstoff (Art „bedarf“, Liter je Tag) mit Teilmengen, Zählwerte und Teilräume, Mindestwerte bei fehlenden Meldungen | Materialart „Kennzahlen-Baustein“ (Abschnitt 8), seit 0.7.19 | `KSNV-Kennzahlen`, eingebettet unter `formate/fremd/ksnv-kennzahlen/` |

**Zuordnung von oben.** Weder Einsatzmeldungen aus Thessa noch Betreibermeldungen kennen die Sachverhalte der Stellen, die sie später verarbeiten. Die Stelle, die das Lagebild erstellt, ordnet zu: Ihr Sachverhalt nennt die Kennungen der Sachverhalte, die er verdichtet (`bezug`), und die Kennungen der Einsatzmeldungen, auf die er sich stützt. Die Zuordnung ist n:m; eine Einsatzmeldung kann mehreren Sachverhalten und Lagemeldungen zugeordnet sein (Thessa, Grundentscheidung G12; Feld `bezug_lead` seit `Thessa-Kennzahlen` 0.3 entfallen). Die Kennungen der Einsatzmeldungen stehen seit App 0.8.0 im Fachmodul `lead-baustein` des Sachverhalts (`bausteine[].einsatzmeldungen`), zusammen mit dem Verweis Kennzahl → Baustein, nicht in einem Kernfeld (Entscheidung des Herausgebers vom 03.11.2026; [LEAD-MELDUNG-V2.md](LEAD-MELDUNG-V2.md) Abschnitt 7).

**Kennungen der Betreiber.** Sachverhalte von KRITIS-Betreibern tragen das Präfix `KRITIS-` und danach ein Kürzel, das der Betreiber selbst wählt: ein bis drei Segmente aus Großbuchstaben A–Z und Ziffern, je höchstens acht Zeichen, ohne Umlaute, Sonder- und Leerzeichen (etwa `KRITIS-ZVTN-20261014-7KQ2MD`). Das Präfix ordnet den Sachverhalt der KRITIS-Sphäre zu, unabhängig von Verwaltungsgrenzen, die Netz- und Versorgungsgebiete oft überschreiten; eindeutig bleibt die Kennung durch Datum und Zufallsteil, ohne Register. Das Muster der Kennung im Kernschema von v2 lässt das zu, verlangt das Kürzel aber nicht; das tut das Schema von KRITIS-LEAD. Die Regel steht in KRITIS-LEAD (Kodierleitfaden, Anhang K) und in Abschnitt 8.1 der Kodierleitfäden des Beispiel- und des Landesprofils (ab 1.11.0, KL-2026-W45-05); nach LEAD-Meldevorlage 1.2 (LEAD-Meldung-v1) ließ deren Schema im Bezug nur vierstellige Zufallsteile zu; seit der Umstellung von Beispiel- und Landesprofil auf v2 (App 0.9.0) nimmt der Bezug Betreiberkennungen auf.

**Offen für Teil C:** ob Betreiberkürzel gegen Verwechslung abgestimmt werden (Register oder Empfehlung); wie eine Lagemeldung Einsatzmeldungen zitiert, die sie nur verdichtet erhalten hat.

## Anhang: Mindestinhalt einer austauschfähigen Meldung (Entwurf)

| Angabe | heute | Vorschlag |
|---|---|---|
| Schemakennung mit Hauptversion | Pflicht | Pflicht |
| meldende Stelle | Pflicht bei „final“ | Pflicht |
| Gebiet (Name) | Pflicht bei „final“ | Pflicht, dazu optional Gebietsschlüssel |
| Meldezeitpunkt | Pflicht bei „final“ | Pflicht, mit Zeitzone |
| Status (Entwurf/final) | Pflicht | Pflicht; übermittelt wird „final“ |
| Sachverhalte mit Kennung | Kennung optional | Kennung Pflicht |
| Bezug zu Vorgänger-Sachverhalten | optional | Pflicht bei Verdichtung und Teilung |
| Quellenverzeichnis mit Datenstand | Pflicht (Feld), Datenstand empfohlen | Datenstand Pflicht |
| Entstehung (manuell/KI-Entwurf) | optional | Pflicht |
| Meldungskennung, Bezug zur Vormeldung | — | optional |

## Änderungsverlauf

| Fassung | Datum | Änderung |
|---|---|---|
| 0.1 | 31.10.2026 | Erster Entwurf (App 0.6.19, TP-2026-W44-58); Abstimmung in Teil C |
| 0.2 | 01.11.2026 | Verweis auf den Entwurf des Meldungsformats `LEAD-Meldung-v2`, der die Vorschläge aufnimmt; Inhalt sonst unverändert |
| 0.3 | 03.11.2026 | Abschnitt 8: Material-Formate als fünfter Weg (Kennzahlen-Bausteine aus Thessa, App 0.6.24, UP-2026-W45-01) |
| 0.5 | 04.11.2026 | Abschnitt 9: Zulieferer aus der App-Familie (Meldungen aus KRITIS-LEAD, Material aus Thessa), Zuordnung von oben n:m, Präfix `KRITIS-` für Sachverhalte von Betreibern (SR-2026-W45-04) |
| 0.6 | 13.11.2026 | Abschnitte 8 und 9: Kennzahlen-Bausteine aus KSNV als dritter Zulieferer (App 0.7.19) |
| 0.8 | 14.11.2026 | Abschnitt 8: Kennzahlen-Bausteine als Material im Lagebild mit Rechenhilfe und Rolle „material“ in der Übergabe (App 0.8.2, UP-2026-W45-05); offener Punkt zu Kennzahlen im Lagebild eingegrenzt |
| 0.9 | 01.12.2026 | Einleitung: Absätze „Heute“ als Stand nach LEAD-Meldung-v1 (bis App 0.8.3), Profile seit App 0.9.0 nach v2; Abschnitt 8: Eingangsweg des Beispielprofils (Migration und Eingangsschema v2) und Betreiberkennungen im Bezug seit der Umstellung (DK-2026-W49-07) |
| 0.10 | 07.12.2026 | Abschnitt 4, „Heute“: t0-Regel der Verdichtung genau beschrieben (Rücksetzung vor dem jüngsten Eingang oder mehr als 24 Stunden danach, Hinweis, Vorrang des Auftrags; OB-2026-W49-06); Inhalt sonst unverändert |
| 0.7 | 14.11.2026 | Abschnitt 9: Kennungen der Einsatzmeldungen und Verweis Kennzahl → Baustein im Fachmodul `lead-baustein` (App 0.8.0, UP-2026-W45-04) |
| 0.4 | 03.11.2026 | Abschnitt 8: Migration nach LEAD-Meldung-v2 beim Einlesen, Grundform v2 für fremde Meldungen (App 0.7.0, UP-2026-W45-02) |
