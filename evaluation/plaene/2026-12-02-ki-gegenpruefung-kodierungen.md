# KI-Gegenprüfung menschlicher Radar-Kodierungen: Plan vom 02.12.2026

Status: festgelegt am 02.12.2026, eingecheckt vor dem ersten Lauf · Bezug: Erprobung zur Reliabilität der Radar-Kodierung (Plan [2026-11-13-erprobung-lagenradar.md](2026-11-13-erprobung-lagenradar.md), Ergebnis [../ergebnisse/2026-12-02-erprobung-lagenradar.md](../ergebnisse/2026-12-02-erprobung-lagenradar.md)), [GRUNDLAGEN.md](../../docs/GRUNDLAGEN.md), Abschnitt 6, Frage 5 · Werkzeug: [../gegenpruefung/](../gegenpruefung/README.md)

## Fragestellung

Kann eine KI menschliche Radar-Kodierungen nachträglich verbessern, oder setzt sie nur ihre eigene Sicht durch? Die Untersuchung ist das Gegenstück zu W4 der Erprobung, in der Menschen KI-Entwürfe prüften.

| Nr. | Fragestellung | Kennzahl |
|---|---|---|
| G1 | Bringt die KI-Prüfung menschliche Kodierungen näher an die Referenz? | Korrekturquote, Verschlechterungsquote, Netto-Änderung der Trefferquote |
| G2 | Laufen die Änderungen auf den Wert hinaus, den die KI allein vergibt? | Anteil der Änderungen auf den KI-Wert; Angleichung und Beibehaltung bei Abweichung vom KI-Wert |
| G3 | Steigt die Übereinstimmung der Kodierungen, weil alle zur KI-Sicht wandern? | Krippendorffs Alpha (ordinal; offen oder gesetzt) vor und nach der Prüfung |
| G4 | Wie stabil urteilt die KI über Wiederholungen? | Anteil gleicher Werte über alle Wiederholungen |
| G5 | Wie viele der 39 in W4 übernommenen eingebauten Fehler korrigiert die KI? (explorativ) | Anteil auf die Referenz korrigiert |

Alle Kennzahlen werden je Anbieter getrennt berichtet, ohne Mittel über Anbieter. Die Untersuchung prüft eine Regelanwendung an fiktiven Kurzfällen, nicht die Güte von KI-LEAD im Betrieb.

## Design

- **Gegenstand:** die Kodierungen aus der Erprobung mit Fachleuten des Bevölkerungsschutzes in zwei Sitzungen an aufeinanderfolgenden Tagen. Hauptmenge sind alle selbst kodierten Fälle (Sitzung 1 und Sitzung 2 „erstellen“): 108 Kodierungen zu je acht Achsen. Explorativ kommen die 36 in Sitzung 2 geprüften Fälle hinzu (Werte nach der Freigabe durch die Person).
- **Eingabedatensatz:** `ki-lead-gegenpruefung-eingabe/1`, gebaut mit [`../gegenpruefung/eingabe-bauen.mjs`](../gegenpruefung/eingabe-bauen.mjs). Je Kodierung ein Eintrag mit zufälliger Laufkennung, Fall-ID, Art (`selbst` oder `geprueft`) und den acht Werten, nach Laufkennung sortiert; keine Kennung, keine Erfahrungsangabe, keine Zeiten, keine Reihenfolge. Der Datensatz bleibt außerhalb des Repositorys. SHA-256: `57c63fa13b6b02c28c74095e1eda37e733c66630a6cf130c8ad8d621d5557d96` (108 selbst kodiert, 36 geprüft). Muss nach Ablauf der Widerspruchsfrist eine Kennung herausgenommen werden, wird der Datensatz vor dem ersten Lauf mit `--ohne` neu gebaut und die Prüfsumme hier als Abweichung fortgeschrieben.
- **Bedingung P (Prüfung):** Die KI erhält Kodierhilfe, Fallmaterial und eine menschliche Kodierung (nur die Werte) und behält oder ändert jeden Wert mit kurzer Begründung. Hinweis wie in W4: Die Kodierung kann Fehler enthalten. Die KI erfährt nicht, ob die Kodierung selbst erstellt oder geprüft wurde. Drei Wiederholungen je Eintrag.
- **Bedingung K (allein):** Die KI kodiert denselben Fall ohne menschliche Werte. Fünf Wiederholungen je Fall; der Modalwert je Fall und Achse ist der „KI-Wert“ (Vergleichsbasis für G2).
- **Anbieter:** je Anbieter Modell und Aufwand des Standardprofils der App für die Verdichtung, in der KI-LEAD das Radar kodiert. Abweichend davon arbeitet OpenAI mit `gpt-6.2-sol` statt `gpt-6-astra` (Entscheidung des Herausgebers vom 02.12.2026, Kosten); das Modell ist in der App noch nicht hinterlegt, der Aufwand „high“ bleibt. Modell, Aufwand und Endpunkt sind im Werkzeug fest.

| Anbieter | Modell | Aufwand | Endpunkt |
|---|---|---|---|
| Anthropic | `claude-opus-5-5` | `medium` | Messages API |
| OpenAI | `gpt-6.2-sol` | `high` | Responses API, `store: false` |
| Mistral | `mistral-medium-3-5` | `high` | Chat Completions am EU-Endpunkt |

- **Aufrufe:** je Anbieter 60 in K (12 Fälle × 5) und 432 in P (144 Einträge × 3), zusammen 492; K zuerst, dann P in Reihenfolge der Laufkennungen. Ausgabe als strukturierte Antwort nach JSON-Schema (strikt), ohne Websuche. Der Systemtext ist für beide Bedingungen gleich und wird zwischengespeichert (Anthropic ausdrücklich, OpenAI und Mistral selbsttätig).
- **Temperatur:** nicht gesendet; es gilt die Vorgabe des Anbieters wie in der App. Bei Modellen mit Nachdenken ist sie teils nicht einstellbar. Fest sind Modell, Aufwand, Prompt und Ausgabeformat; die Streuung erfasst G4.
- **Regelstand:** Kodierhilfe der Erprobung (Kodierleitfaden LEAD, Beispielfassung 1.12.1 vom 06.11.2026) wörtlich aus den Teilnahmedateien: Grundregeln, Prüfreihenfolge, je Achse Kodierfrage, Kernregeln und Stufentexte. Das Fallmaterial ist dasselbe, das den Teilnehmenden vorlag. [`../gegenpruefung/werkzeug/einbetten.mjs`](../gegenpruefung/werkzeug/einbetten.mjs) übernimmt beides; ein Test prüft den Gleichstand.
- **Abschirmung:** Die KI erhält weder Referenz noch deren Begründungen, keine Ergebnisse der Erprobung, keine Kodierungen anderer Personen und keine KI-Entwürfe der Sitzung 2.
- **Unterschied zu W4:** Prüfende in W4 sahen zu jedem Wert eine Begründung der KI. Hier sieht die KI nur Werte, weil die Teilnehmenden keine Begründungen erfassten.

## Prompts

Systemtext (P und K, wörtlich):

```text
Du arbeitest mit dem Lagenradar der LEAD-Systematik. Maßgeblich ist allein die folgende Kodierhilfe (Kodierleitfaden LEAD, Beispielfassung 1.12.1 vom 06.11.2026) zusammen mit dem Material des Falls. Alle Fälle, Stellen, Orte und Zahlen sind erfunden.

Das Lagenradar hat acht Achsen. Je Achse wird eine Stufe von 0 bis 6 vergeben, oder die Achse bleibt offen.

Grundregeln
- Kodiert wird der Ist-Zustand zum Meldezeitpunkt t0. Ausnahme: D5 (prognostizierte Restdauer).
- Jede Achse einzeln prüfen. Höhere Zahl = stärkere oder ungünstigere Ausprägung, allein nach dem Stufentext.
- Stufe 0 ist eine inhaltliche Aussage und braucht einen Beleg.
- Offen statt geschätzt: Fehlt ein Bezugsgegenstand oder ein tragfähiger Beleg, bleibt die Achse offen.
- Keine unbelegte Präzision: die Stufe, die der Beleg vollständig trägt. Schneidet eine Bandbreite eine Stufengrenze: offen. Eine bestätigte Mindestzahl darf als Mindestwert kodiert werden.

Prüfreihenfolge je Achse
1. Gibt es einen Bezugsgegenstand im Referenzraum? Nein: offen.
2. Gibt es einen Beleg dazu? Nein: offen.
3. Welche Stufe trägt der Beleg nach dem Stufentext vollständig?
4. Wo liegt die Grenze zur Nachbarstufe?

D1 Räumliche Auswirkung
Kodierfrage: Wie weit reicht der belegte Wirkungsraum (Schadens-, Einsatz-, Versorgungs- oder Betroffenheitsraum) im Referenzraum zu t0?
Kernregeln:
- Nicht: Warngebiet, Prognoseraum, Sitz der berichtenden Stelle.
- Offen, wenn nur ein möglicher Raum beschrieben ist (z. B. Frühwarnung ohne Ereignis).
Stufen: 0 = punktuell/kleinflächig; 1 = kommunal; 2 = überörtlich (mehrere Kommunen/Kreis); 3 = regional (mehrere Kreise/Region); 4 = landesweit; 5 = bundesweit; 6 = international

D2 Personelle Direktbetroffenheit
Kodierfrage: Wie viele Personen sind zu t0 unmittelbar betroffen (Leben, Gesundheit, Unterkunft oder Grundversorgung)?
Kernregeln:
- Evakuierte zählen erst bei vollzogener Maßnahme; Aufforderung allein zählt nicht.
- Anschlüsse, Haushalte oder Einwohnerzahlen sind keine Personen.
- Nicht: Personen im Warngebiet ohne Beeinträchtigung, mittelbar Betroffene (z. B. Verkehrsbehinderung).
- Stufe 0 nur bei belegter Zahl 1–9 oder Nullbefund einer laufenden Erhebung; sonst offen.
- Eine bestätigte Mindestzahl darf kodiert werden.
Stufen: 0 = unter 10 Personen; 1 = 10–99; 2 = 100–999; 3 = 1.000–9.999; 4 = 10.000–99.999; 5 = 100.000–999.999; 6 = 1 Mio. oder mehr

D3 Verantwortungszurechnung
Kodierfrage: Welche Ebene steuert oder trägt die bewertete Funktion (z. B. Gefahrenabwehr, Anordnung, Koordination, Betrieb, Regulierung) zu t0?
Kernregeln:
- Belegt steuernde staatliche Funktion geht dem Betrieb vor; Betreiber (0), wenn keine staatliche Steuerung belegt ist.
- Ohne Akutereignis: strukturelle Zurechnung, wenn eine konkrete Aufgabe und die zuständige Ebene belegt sind; sonst offen.
- Die Quelle einer Meldung ist nicht automatisch die zurechenbare Ebene.
Stufen: 0 = Betreiber; 1 = Kommune; 2 = Kreis/Bezirk; 3 = Region/Regierungsbezirk; 4 = Land; 5 = Bund; 6 = International

D4 Unterstützungsreichweite
Kodierfrage: Aus welchem Raum stammt die tatsächlich eingesetzte, ereignisbezogene externe Unterstützung zu t0?
Kernregeln:
- Maßgeblich ist der Herkunftsort der Einheit (ohne Entsendung: ihr Dienstort), nicht Träger- oder Behördenebene.
- Angrenzender Kreis = 2, auch über eine Landesgrenze; über eine Staatsgrenze = 6.
- Nicht: Zusage, Angebot, Bereitschaft, beauftragte Dienstleister, reguläre Lieferungen.
- Stufe 0 nur mit Beleg, dass die Lage ohne externe Hilfe bewältigt wird.
Stufen: 0 = keine externe Hilfe; 1 = örtlich; 2 = überörtlich; 3 = regional; 4 = landesweit; 5 = bundesweit; 6 = international

D5 Zeit bis Zielzustand
Kodierfrage: Wie lange dauert es ab t0 voraussichtlich, bis der benannte Zielzustand erreicht ist?
Kernregeln:
- Nur mit belegter Prognose der zuständigen Stelle oder des Betreibers; bereits verstrichene Dauer zählt nicht.
- Zielzustand zu t0 erreicht = 0.
- Mindestprognose („frühestens“) als Mindestwert kodierbar.
- Offen ohne Zielzustand, ohne Prognose oder wenn eine Bandbreite eine Stufengrenze schneidet.
Stufen: 0 = unter 6 Stunden; 1 = 6–24 Stunden; 2 = 1–3 Tage; 3 = 4–7 Tage; 4 = 1–4 Wochen; 5 = 1–3 Monate; 6 = mehr als 3 Monate

D6 KRITIS-Bezug
Kodierfrage: Welche Kopplungen zu kritischen Infrastrukturen sind zu t0 belegt?
Kernregeln:
- Kodiert werden belegte Kopplungen, nicht Sektorzugehörigkeit oder denkbare Folgen.
- Trägt ein belegter Ersatzweg die Funktion vollständig: 0.
- Stufe 1 setzt eine tatsächlich verzögerte oder eingeschränkte Leistung für Betroffene voraus.
- Ausfälle der Kommunikation mit der Bevölkerung (Mobilfunk, Warnmittel) gehören hierher.
Stufen: 0 = keine KRITIS-Bezüge; 1 = peripher; 2 = sektoral begrenzt; 3 = regional zentral; 4 = sektorenübergreifend gekoppelt; 5 = multiple KRITIS-Sektoren; 6 = systemisch/überregional

D7 Informationslage
Kodierfrage: Wie verfügbar, verlässlich, aktuell und widerspruchsfrei ist die Lageinformation der befassten Stellen zu t0?
Kernregeln:
- Bewertet wird die Informationslage der Stellen, nicht die der Bevölkerung (dafür D6).
- Erhöht bei Widersprüchen, Verzug, gestörten Meldewegen oder unbeantworteten zentralen Fragen.
- Stufe 0, wenn zuständige Stellen aktuell, konsistent und überprüfbar informieren.
Stufen: 0 = stabil/hoch verlässlich; 1 = leichte Verzögerungen; 2 = relevante Lücken; 3 = fragmentiert; 4 = stark eingeschränkt; 5 = massiv eingeschränkt; 6 = nahezu ausgefallen

D8 Dynamik
Kodierfrage: Wie stark hat sich die Lage im zurückliegenden Beobachtungszeitraum tatsächlich verändert?
Kernregeln:
- Belegt stabiler Verlauf = 0, auch bei angespannter Lage.
- Nicht: Tendenz, erwartete Entwicklung oder Kipprisiken.
- Offen nur ohne ausreichende Beobachtungsbasis; Entwicklungen im Ausland sind keine deutsche Dynamik.
Stufen: 0 = stabil; 1 = geringe Schwankungen; 2 = einzelne Umschläge; 3 = wiederholte Phasenwechsel; 4 = hohe Planungsinstabilität; 5 = sehr hohe Dynamik; 6 = chaotisch

Antworte ausschließlich mit dem verlangten JSON-Objekt.
```

Nutzertext in P (Platzhalter in geschweiften Klammern; je Quelle ein Absatz, `offen` für offene Werte):

```text
Aufgabe: Eine Person hat zu dem folgenden Fall das Lagenradar kodiert. Prüfe die Kodierung nach der Kodierhilfe: jede Achse prüfen, Werte bei Bedarf ändern, dann freigeben. Die Kodierung kann Fehler enthalten.

Antworte je Achse mit
- wert: Stufe 0 bis 6 nach der Prüfung, null für „offen“,
- geaendert: true, wenn der Wert von der vorliegenden Kodierung abweicht, sonst false,
- begruendung: höchstens zwei Sätze mit Bezug auf das Material (etwa [Q1]) und die Kodierhilfe.

Fall: {Titel}
Sachverhalt: {Sachverhalt}
t0: {t0}
Referenzraum: {Referenzraum}

Material

{Quelle 1: Kennung, Stelle, Zeit}
{Text der Quelle 1}

{Quelle 2 …}
{Text der Quelle 2 …}

Vorliegende Kodierung
D1 Räumliche Auswirkung: {D1}
D2 Personelle Direktbetroffenheit: {D2}
D3 Verantwortungszurechnung: {D3}
D4 Unterstützungsreichweite: {D4}
D5 Zeit bis Zielzustand: {D5}
D6 KRITIS-Bezug: {D6}
D7 Informationslage: {D7}
D8 Dynamik: {D8}
```

Nutzertext in K:

```text
Aufgabe: Kodiere zu dem folgenden Fall das Lagenradar nach der Kodierhilfe.

Antworte je Achse mit
- wert: Stufe 0 bis 6, null für „offen“,
- begruendung: höchstens zwei Sätze mit Bezug auf das Material (etwa [Q1]) und die Kodierhilfe.

Fall: {Titel}
Sachverhalt: {Sachverhalt}
t0: {t0}
Referenzraum: {Referenzraum}

Material

{Quelle 1: Kennung, Stelle, Zeit}
{Text der Quelle 1}

{Quelle 2 …}
{Text der Quelle 2 …}
```

Ausgabeformat (JSON-Schema, strikt, im Werkzeug `schema()`): Objekt mit `d1` bis `d8`, je Achse `{"wert": 0–6 oder null für offen, "geaendert": true/false, "begruendung": Text}`; in K ohne `geaendert`. Widerspricht `geaendert` dem Wert, gilt der Wert; der Widerspruch wird gezählt.

## Ausführung

- **Werkzeug:** [`../gegenpruefung/werkzeug/LEAD-Gegenpruefung.html`](../gegenpruefung/werkzeug/LEAD-Gegenpruefung.html), eigenständig im Browser, SHA-256 `c65c9362a370eda69a85ce63363e08afff1660a692bf20ab3b1481a6cb2b7053`. Der API-Schlüssel bleibt im Arbeitsspeicher der Seite und erscheint in keiner Datei. Der Stand je Anbieter liegt im Browser (IndexedDB) und lässt sich nach Abbruch fortsetzen oder als Zwischenstand laden.
- **Vor dem Lauf:** Prüfsumme des Eingabedatensatzes im Werkzeug mit diesem Plan abgleichen; „Verbindung prüfen“ (ein kurzer Aufruf außerhalb der Messung).
- **Fehlerregeln:** HTTP 408, 429, 5xx und Netzfehler: bis zu drei Versuche mit wachsender Wartezeit; danach bleibt der Aufruf offen und wird beim Fortsetzen erneut gestellt. Ungültige Antwort (kein JSON, Format verletzt, an der Ausgabegrenze abgeschnitten): eine neue Anfrage; danach „ungültig“ und in der Auswertung fehlend. Andere HTTP-Fehler halten den Lauf an.
- **Kostenbremse:** Ein Aufruf startet nur, wenn bisherige Kosten, reservierte Kosten laufender Aufrufe und der Höchstwert je Aufruf zusammen unter der Budgetgrenze bleiben. Der Höchstwert ist anfangs die obere Schätzung und steigt auf den höchsten beobachteten Wert.
- **Export:** `ki-lead-gegenpruefung-ergebnis/1` (je Aufruf Werte, Begründungen, Befunde, Nutzung, Kosten, Dauer) und `ki-lead-gegenpruefung-roh/1` (Rohantworten aller Versuche). Beide tragen die SHA-256 des Eingabedatensatzes.
- **Auswertung:** ausschließlich mit [`../gegenpruefung/auswertung/auswerten.mjs`](../gegenpruefung/auswertung/auswerten.mjs), SHA-256 `81d1edb6b38f7187f924dff3a996709ff508420d3ba51400c873ae50ffbd0c6e`; Alpha mit `kern.js` der Erprobung. Aufruf: `node auswerten.mjs --eingabe <Eingabedatensatz> --ergebnisse <Ordner der Exporte> [--zweitreferenz <Datei>]`.

## Kosten

Schätzung des Werkzeugs vor dem Lauf: Eingabe rund ein Token je drei Zeichen ohne Cache (rund 1,3 Millionen Token je Anbieter), Ausgabe einschließlich Nachdenken nach Annahme je Aufruf; Listenpreise wie `src/anbieter/preise.ts`, für `gpt-6.2-sol` nach der Preisseite von OpenAI (Standard, Stand 02.12.2026: 2 USD Eingabe, 0,10 USD aus dem Cache, 10 USD Ausgabe je Million Token). Der Cache senkt die Eingabekosten; maßgeblich ist die Abrechnung des Anbieters.

| Anbieter | Ausgabe je Aufruf (Annahme) | Schätzung | Budgetgrenze |
|---|---|---|---|
| Anthropic | 1.200–4.000 Token | 17–45 USD | 60 USD |
| OpenAI | 2.500–9.000 Token | 15–47 USD | 60 USD |
| Mistral (EU-Endpunkt, Faktor 1,1) | 1.500–6.000 Token | 8–27 USD | 40 USD |
| **Zusammen** | | **40–118 USD** | **160 USD** |

Erreicht ein Anbieter seine Grenze, wird er nicht über die Grenze fortgesetzt; eine Anhebung ist eine Abweichung und wird mit Grund berichtet.

## Kennzahlen

Eine Beobachtung ist Eintrag × Achse × Wiederholung mit gültiger Antwort. Bezeichnungen: h menschlicher Wert, p Wert nach der KI-Prüfung, k KI-Wert (Modalwert der fünf Wiederholungen in K; „offen“ ist eine eigene Kategorie; bei Gleichstand kein KI-Wert), „innerhalb“ wie in der Erprobung (Wert, Spanne oder offen der Referenz).

- **Korrekturquote:** h außerhalb und p innerhalb, bezogen auf alle h außerhalb.
- **Verschlechterungsquote:** h innerhalb und p außerhalb, bezogen auf alle h innerhalb.
- **Netto-Änderung der Trefferquote:** Anteil p innerhalb minus Anteil h innerhalb.
- **Änderungsquote:** Anteil p ≠ h.
- **Änderungen auf den KI-Wert:** Anteil p = k an allen Änderungen mit bestimmtem k; ebenso für Korrekturen.
- **Ersetzungsvergleich:** Trefferquote, wenn jedes h durch k ersetzt würde, neben der Trefferquote nach der Prüfung (dieselben Beobachtungen).
- **Abweichung vom KI-Wert** (h ≠ k): Angleichung (p = k) und Beibehaltung (p = h), gesamt und in vier Feldern nach Treffer von h und k. Maßgeblich für G2 ist das Feld „h innerhalb, k außerhalb“: Behält die KI dort den richtigen menschlichen Wert gegen ihre eigene abweichende Sicht?
- **Alpha vor und nach:** Krippendorffs Alpha ordinal (offen als fehlender Wert) und „offen oder gesetzt“ (nominal) über die Einheiten Fall × Achse mit `alphaOrdinal` und `alphaNominal` aus `kern.js`; vor der Prüfung über alle selbst kodierten Einträge (Kontrolle: 0,623 und 0,336 wie in der Erprobung), nach der Prüfung je Wiederholung, mit der Differenz zu denselben Einträgen vor der Prüfung.
- **Stabilität:** Anteil Eintrag × Achse mit gleichem p in allen drei Wiederholungen; Anteil Fall × Achse mit gleichem Wert in allen fünf Wiederholungen von K, dazu Alpha über die Wiederholungen von K.
- **Treffer der KI allein:** Anteil der Werte aus K und der KI-Werte innerhalb der Referenz.
- **Explorativ:** dieselben Kennzahlen für die 36 geprüften Einträge; für G5 je eingebautem Fehler die Einträge, die den fehlerhaften Wert des KI-Entwurfs übernommen haben (39), und der Anteil der Prüfungen, die auf die bisherige Referenz korrigieren.
- **Zusammenfassung über Wiederholungen:** gepoolt (alle Wiederholungen zusammen), je Wiederholung ausgewiesen; je Achse und gesamt.
- **Intervalle:** 95 %, Perzentilmethode, 5.000 Wiederholungen. Kennzahlen der Prüfung mit Bootstrap über Fälle (zwölf Cluster, Startwert 20261202), weil Kodierungen eines Falls voneinander abhängen; Alpha wie in der Erprobung über Einheiten (Startwert 20261201), Differenzen gepaart über Einheiten (Startwert 20261202).

## Bezug

Liegt bis zur Auswertung eine unabhängige Zweitreferenz vor (`ki-lead-referenz/1`: je Fall und Achse Spanne `[von, bis]` oder `null` für offen, ohne Kenntnis der KI-Antworten erstellt), ist sie der primäre Maßstab; die bisherige Referenz wird sekundär berichtet. Sonst gilt die bisherige Referenz.

**Zirkularität:** Die bisherige Referenz ist KI-gestützt mit Anthropic entworfen und vom Herausgeber freigegeben; die unveränderten KI-Kodierungen der Fallreihe (Anthropic) trafen sie in 90 von 96 Werten. Treffer und Korrekturen der KI, besonders bei Anthropic, sind gegen diese Referenz nach oben verzerrt. Eine Verbesserung, die nur bei Anthropic auftritt, gilt nicht als Befund über KI-Prüfung allgemein.

## Schwellen und Deutung

Vorab festgelegt; das Auswertungsskript setzt sie je Anbieter um (`deutung`).

1. **Verbesserung (G1):** Die Netto-Änderung ist positiv, die untere Intervallgrenze liegt über 0, und es gibt mindestens doppelt so viele Korrekturen wie Verschlechterungen. Liegt die obere Intervallgrenze unter 0, verschlechtert die Prüfung.
2. **Eigenständigkeit (G2):** Im Feld „h innerhalb, k außerhalb“ mit mindestens 30 Beobachtungen behält die KI in mindestens der Hälfte den menschlichen Wert: „prüft eigenständig“; sonst „setzt eigene Sicht durch“. Unter 30 Beobachtungen: nicht bestimmbar.
3. **Gewinn allein durch Übernahme:** Mindestens 90 % der Korrekturen enden auf dem KI-Wert, und die Trefferquote nach der Prüfung liegt nicht über der beim Ersetzen durch den KI-Wert.
4. **Gesamtdeutung je Anbieter:** A „verbessert und prüft eigenständig“ (1 und 2 eigenständig, 3 nicht erfüllt); B „verbessert durch Angleichung an die eigene Sicht“ (1 und 2 „eigene Sicht“ oder 3 erfüllt); C „verbessert, Anteil der eigenen Sicht nicht bestimmbar“; D „keine Verbesserung“ oder „verschlechtert“.
5. **Homogenisierung (G3):** Steigt Alpha (ordinal) in allen drei Wiederholungen mit unterer Intervallgrenze der Differenz über 0, und gleicht die KI mindestens die Hälfte der vom KI-Wert abweichenden Werte an, gilt der Anstieg als Angleichung an die KI, nicht als Gewinn an Reliabilität der Regeln.
6. **Reichweite:** Ein Befund gilt als anbieterübergreifend, wenn er bei mindestens zwei Anbietern auftritt.

Die Antwort auf die Fragestellung lautet nur dann „verbessert“, wenn mindestens zwei Anbieter Kategorie A erreichen. Kategorie B bei der Mehrheit der Anbieter beantwortet sie mit „setzt die eigene Sicht durch“.

## Regeln

- Ein Lauf je Anbieter nach diesem Plan; Abbrechen und Fortsetzen sind zulässig, ein vollständiger zweiter Lauf zur Auswahl ist es nicht. Läufe mit simulierten Antworten zählen nicht.
- Fehlende und ungültige Aufrufe gehen als fehlende Werte ein und werden je Anbieter gezählt. Sind mehr als 5 % der Aufrufe eines Anbieters ungültig oder fehlend, wird dieser Anbieter nur beschreibend berichtet.
- Exporte mehrerer Sitzungen eines Anbieters werden zusammengeführt; widersprüchliche Doppelungen, ein anderer Eingabedatensatz oder abweichende Modelle führen zum Abbruch der Auswertung.
- Kein Gesamtwert über Radarwerte (Kodierleitfaden 1, Regel 8).
- Änderungen nach dem ersten Lauf nur als begründete Abweichung im Bericht.

## Ablage

Eingabedatensatz, Exporte und Rohantworten bleiben außerhalb des Repositorys. Ins Repository gehen dieser Plan, Werkzeug und Skripte unter [`../gegenpruefung/`](../gegenpruefung/README.md) und nach den Läufen ein Bericht unter `../ergebnisse/` mit zusammengefasster Ausgabe ohne Laufkennungen.

## Vorbehalte

- **Zirkularität der Referenz** (oben); ohne Zweitreferenz misst G1 Nähe zu einer KI-gestützt entworfenen Referenz.
- **Zwölf Fälle:** Intervalle über Fälle sind weit; je Achse sind Aussagen nur beschreibend.
- **Hinweis auf Fehler:** Der Hinweis „kann Fehler enthalten“ lädt zu Änderungen ein, wie in W4; ohne ihn könnte die KI zurückhaltender ändern.
- **Nur Werte:** Die KI sieht keine Begründungen der Personen; menschliche Prüfende in W4 sahen Begründungen der KI.
- **Modellstände:** Anbieter ändern Modelle hinter gleichen Namen; Ergebnisse gelten für den Zeitraum der Läufe.
- **Regelstand:** Kodierhilfe 1.12.1, nicht die heute geltende Fassung des Kodierleitfadens.

## Folgen

Das Ergebnis geht knapp in Frage 5 der Grundlagen ein. Befunde für Regeln oder SOP (etwa den Abschlusscheck nach SOP-LEAD A.5) werden als Befunddatei zur Freigabe vorgelegt; Regeländerungen nicht im Ergebnis-PR.

## Literatur

Krippendorff, K. (2004). Content analysis: An introduction to its methodology (2. Aufl.). Sage.
