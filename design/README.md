# Grunddesign der App-Familie

Fassung 1.21 vom 28.12.2026 · Heiko Pereira Wolf · Lizenz CC BY 4.0 (siehe [Lizenz](#lizenz))

Diese Beschreibung legt das gemeinsame Grunddesign der Apps **KI-LEAD**, **KRITIS-LEAD** und **Thessa** fest. Es geht um Rahmen, Navigation, Seitenaufbau, Bedienmuster, Farbrollen, Schrift und Zugänglichkeit. Referenzumsetzung ist KI-LEAD. Jede Regel nennt ihre Fundstelle dort, Tests halten Beschreibung und Code im Gleichlauf.

Die Familie folgt dem Vorbild einer Office-Suite: Textverarbeitung, Tabellenkalkulation und Präsentation sehen verschieden aus, weil ihr Inhalt verschieden ist. Rahmen, Menüs, Dialoge und Bedienung sind dagegen gleich, deshalb findet man sich in jeder App sofort zurecht. Anders als bei einer Office-Suite hat hier **keine App eine eigene Produktfarbe**. Die Farbgebung bestimmt das Profil, mit dem die App arbeitet; eine App ohne Profile setzt ein festes Farbschema aus dem gemeinsamen Katalog (LD-F01).

| Datei | Inhalt | lesbar für |
|---|---|---|
| `README.md` (diese Datei) | Regeln, Wireframes als Text, Hinweise zur Übernahme | Menschen |
| [`rahmen.json`](rahmen.json) | Rahmen, Leisten, Komponenten, Wireframes und alle Regeln; Schema [`rahmen.schema.json`](rahmen.schema.json) | Maschinen, KI-Assistenz |
| [`lead-design.tokens.json`](lead-design.tokens.json) | Design Tokens: Farbrollen, Signalfarben, Füllfarben für Diagramme, Schrift, Radien, Maße, Umbrüche, Kontraste | Maschinen (Format der W3C Design Tokens Community Group) |
| [`lead-farbschemata.tokens.json`](lead-farbschemata.tokens.json) | alle Farbschemata des Katalogs mit ihren Kennungen | Maschinen |
| [`wireframe-breit.svg`](wireframe-breit.svg), [`wireframe-schmal.svg`](wireframe-schmal.svg) | Wireframes in Graustufen, 1280 px und 390 px | Menschen |

## Verbindlichkeit

- **MUSS**: gilt für jede App der Familie ohne Ausnahme.
- **SOLL**: gilt, außer eine App begründet die Abweichung (siehe [Übernahme](#übernahme-in-eine-schwester-app)).
- **KANN**: freigestellt.

Regeln sind mit Kennungen `LD-<Gruppe><Nr>` versehen. Die Kennung einer Regel ändert sich nie, eine entfallene Regel wird nicht neu vergeben. Regeln zu Profilen, Einstellungen, Statusanzeige, Laufanzeige und KI gelten nur für Apps, die diesen Bestandteil haben (seit Fassung 1.1). Wo eine Regel Namen aus KI-LEAD nennt (Bereiche, Kennsätze, „KI ruht“), sind das Beispiele der Referenzumsetzung. Jede App setzt ihre eigenen Arbeitsschritte ein.

## Aufbau einer Ansicht

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ Produktname Zusatz │ Schritt A │ Schritt B │ Profile │ Einstellungen   [Status]  │  Kopfleiste               LD-R02
├══════════════════════════════════════════════════════════════════════════════════┤  Identitätsband 8 px      LD-R03
│▓Forschungsdemonstrator · Nur fiktive oder offen zugängliche Inhalte verwenden –  ▓│  Hinweisband, role=note   LD-R04
│▓keine personenbezogenen und keine eingestuften Daten.                            ▓│  ganzer Wortlaut, Umbruch nach Bedarf
├──────────────────────────────────────────────────────────────────────────────────┤  ▲ Kopfbereich, mitlaufend LD-R01
│   Bereichsname (h1)                                         [Aktion] [Aktion]    │  Seitenkopf               LD-A01
│   Kennsatz: Tätigkeit nach Methode                                               │
│   Profil: Name 1.0 · Profile                                                     │  Profilzeile
│                                                                                  │
│   ┃ ① Schritt 1      ┌────────────────────────────────────────────────────────┐  │  Arbeitsbereich           LD-A03
│   ┃ ② Schritt 2 •    │ Schritt 1 (h2, Fokusziel)                              │  │  • = Befundmarke          LD-A04
│   ┃ ③ Schritt 3      │ Einleitung                                             │  │
│   ┃ ④ Schritt 4      │ Beschriftung                                           │  │  Feld                     LD-E01
│   ┃                  │ Hilfetext                                              │  │
│   ┃  Leiste 15 rem   │ [ Eingabe                                  ]           │  │
│   ┃  mitlaufend      │ Fehlertext · Rückmeldungen · Werkzeuge                 │  │
│                      │ ▌Kasten: Information · Hinweis · Fehler · Erfolg       │  │  Kasten                   LD-M01
│                      │ ────────────────────────────────────────────────────── │  │
│                      │ [Zurück: Titel]                   [■ Weiter: Titel]    │  │  Schrittnavigation        LD-A05
│                      └────────────────────────────────────────────────────────┘  │
│                                                                                  │
│      Produktname Fassung · Datenhinweis · Lizenzen · Impressum · Datenschutz     │  Fußzeile                 LD-R05
└──────────────────────────────────────────────────────────────────────────────────┘
      ◄────────────────────── Inhalt höchstens 1180 px, mittig ────────────────────►      LD-R06
```

### Wireframe: schmal

Unter 860 px steht die Leiste waagerecht über der Arbeitsfläche, unter 640 px bricht die Hauptnavigation in eine eigene Zeile um. Unter 480 px werden Kopf und Segmente kompakt.

```
┌────────────────────────────────────┐
│ Produktname              [Status]  │
│ Schritt A  Schritt B  Schritt C    │  Navigation umbrechend, vollständig   LD-N05
│ Profile  Einstellungen             │
├════════════════════════════════════┤
│▓Forschungsdemonstrator · Nur      ▓│  Hinweisband, Kopfbereich mitlaufend LD-R04
│▓fiktive oder offen zugängliche    ▓│
│▓Inhalte verwenden – keine         ▓│
│▓personenbezogenen und keine       ▓│
│▓eingestuften Daten.               ▓│
├────────────────────────────────────┤
│ Bereichsname                       │
│ Kennsatz                           │
│ [Aktion]  [Aktion]                 │
│ Profil: Name 1.0 · Profile         │
│  ❶    ②    ③    ④    ⑤    ⑥        │  alle Schritte sichtbar               LD-A03
│ ┌────────────────────────────────┐ │
│ │ Schritt 1 von 6                │ │
│ │ Titel des Schritts             │ │
│ │ …                              │ │
│ │ [Zurück: Titel] [■ Weiter: …]  │ │
│ └────────────────────────────────┘ │
│ Fußzeile                           │
└────────────────────────────────────┘
```

Die SVG-Fassungen ([breit](wireframe-breit.svg), [schmal](wireframe-schmal.svg)) zeigen dasselbe maßstäblich. Ihre Graustufen sind Platzhalter: Farben kommen aus den Farbrollen.

### Entsprechung zur Office-Suite

| Office-Suite | App-Familie |
|---|---|
| Titelleiste und Registerkarten des Menübands | Kopfleiste mit Hauptnavigation (LD-R02, LD-N01) |
| Navigationsbereich, Folienübersicht | Schrittleiste oder Bereichsleiste (LD-A03) |
| Dokument, Tabelle, Folie | Arbeitsfläche (LD-A05) |
| Ansichten (Normal, Gliederung) | Reiter einer Auswertung (LD-A06) |
| Dokumentvorlage und Design | Profil mit Farbschema (LD-F01) |
| Optionen | Einstellungen in Bereichen (LD-N06) |
| Statusleiste | Statusanzeige in der Kopfleiste und Laufanzeige (LD-M02, LD-M03) |

## Regeln

<!-- regeln:anfang (erzeugt aus rahmen.json mit „npm run design:tokens“; nicht von Hand ändern) -->

### Rahmen

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-r01"></a>**LD-R01** | MUSS | Die App besteht aus Kopfleiste, Identitätsband, Hinweisband, Inhalt und Fußzeile, in dieser Reihenfolge. Kopfleiste, Identitätsband und Hinweisband bilden den Kopfbereich; er bleibt beim Scrollen oben stehen, und Leisten, die unter ihm stehen bleiben, richten sich nach seiner gemessenen Höhe. Nähme er schmal nach LD-R04 mehr als 40 % der Fensterhöhe ein (sehr große Schrift, starker Zoom), scrollt er mit dem Inhalt; die Leisten stehen dann am oberen Rand. | `src/App.tsx`, `src/styles/basis.css`, `src/ui/kopfHoehe.ts` |
| <a id="ld-r02"></a>**LD-R02** | MUSS | Die Kopfleiste zeigt links den Produktnamen (mit Zusatz, der bis zum Umbruch „breit“ entfällt), daneben die Hauptnavigation und rechts die Statusanzeige, wenn die App Anfragen stellt (LD-M03); eine App ohne Anfragen kann dort einen Anzeiger der Anmeldung oder Sicht führen. Das aktive Profil steht nicht in der Kopfleiste, sondern in der Profilzeile (LD-A01). Der Zusatz ist auf allen Seiten der App gleich und nennt in wenigen Wörtern ihren Gegenstand (KI-LEAD: „Lagemeldungen mit KI-Unterstützung“, KRITIS-LEAD: „Betreibermeldungen im LEAD-Lagebild“, Thessa: „Kräftelage der Feuerwehren“). Versionsnummer und Hinweis auf den Forschungsdemonstrator gehören nicht hinein; sie stehen in Fußzeile (LD-R05) und Hinweisband (LD-R04). | `src/App.tsx`, `src/styles/basis.css` |
| <a id="ld-r03"></a>**LD-R03** | MUSS | Unter der Kopfleiste liegt ein dekoratives Identitätsband von 8 px aus den Farbrollen marke-akzent-1 bis -3. Es trägt keine Information und entfällt bei erzwungenen Farben. | `src/styles.css`, `src/styles/a11y.css` |
| <a id="ld-r04"></a>**LD-R04** | MUSS | Unter dem Identitätsband steht ein Hinweisband (Rolle note) mit dem Wortlaut „Forschungsdemonstrator · Nur fiktive oder offen zugängliche Inhalte verwenden – keine personenbezogenen und keine eingestuften Daten.“: Kennung fett, Mittelpunkt mit gleichem Abstand davor und danach, natürlicher Umbruch im Satz, aber nie direkt vor oder nach dem Mittelpunkt. Fläche amt-tief, Text auf-amt-hover, keine Signalfarbe (LD-F04). Ab 96 px Scrollhöhe, mindestens aber eine volle Bandhöhe über 8 px, wird es schmaler (weniger Innenabstand, kleinere Schrift), unter 8 px wieder wie zuvor; der ganze Wortlaut bleibt immer sichtbar und bricht bei Bedarf um, nichts wird abgeschnitten. Es lässt sich nicht ausblenden; aus dem Bild scrollt es nur mit dem ganzen Kopfbereich nach LD-R01. Hinweise, die nur eine App betreffen, stehen nicht im Band, sondern in Fußzeile (LD-R05), Startseite oder „Über“. | `src/App.tsx`, `src/ui/hinweisband.ts`, `src/ui/kopfKompakt.ts`, `src/styles/basis.css` |
| <a id="ld-r05"></a>**LD-R05** | MUSS | Die Fußzeile nennt Produktname mit Fassung, wohin Daten gehen, und verweist extern auf Lizenzen, Impressum und Datenschutz. | `src/App.tsx` |
| <a id="ld-r06"></a>**LD-R06** | MUSS | Der Inhalt ist höchstens 1180 px breit und mittig. Abstände am Rand berücksichtigen die sicheren Bereiche des Geräts (env(safe-area-inset-*)). | `src/styles/basis.css` |

### Navigation

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-n01"></a>**LD-N01** | MUSS | Die Hauptnavigation nennt die Arbeitsschritte der App in fachlicher Reihenfolge, danach „Profile“ und „Einstellungen“, soweit die App Profile und Einstellungen hat; diese stehen dann immer am Ende. Besteht eine App aus mehreren Seiten (etwa Start, Formular, Beschreibung einer Schnittstelle), nennt die Hauptnavigation diese Seiten, und die Arbeitsschritte stehen in der Schrittleiste. Eine Unterseite, die nur über eine Seite der Hauptnavigation erreicht wird, steht nicht selbst in ihr; die Navigation markiert dann die übergeordnete Seite (LD-N03). Eine eigenständige Hilfsseite ohne Hauptnavigation (KI-LEAD: Reparaturseite) ist keine Unterseite. KI-LEAD: Erfassung, KI-Erfassung, Auswertung, Profile, Einstellungen. | `src/App.tsx`, `docs/SPEZIFIKATION.md` |
| <a id="ld-n02"></a>**LD-N02** | MUSS | Bereichsnamen, Überschriften und Kennsätze legt die App fest, nicht das Profil. Das Profil liefert Produkttitel für Ausgaben wie PDF und Dateinamen. | `CHANGELOG.md` |
| <a id="ld-n03"></a>**LD-N03** | MUSS | Die aktive Stelle trägt aria-current (page in Navigation, Bereichsleiste und Reitern, step in Schrittfolgen) und ist nicht nur über Farbe erkennbar, sondern zusätzlich über Unterstreichung, Rand oder gefüllte Nummer. | `src/styles/basis.css`, `src/ui/Meldung.tsx` |
| <a id="ld-n04"></a>**LD-N04** | MUSS | Ansicht, Bereich und Reiter stehen im Hash der Adresse (#/<ansicht>/<teil>), Inhalte nie. Neuladen behält die Ansicht, Zurück und Vor wechseln sie, Tiefenlinks öffnen sie. | `src/ui/app/adresse.ts` |
| <a id="ld-n05"></a>**LD-N05** | MUSS | Bis zum Umbruch „mittel“ steht die Hauptnavigation in einer eigenen Zeile und bricht um; alle Bereiche bleiben sichtbar, ohne Menüknopf und ohne Abschneiden. | `src/styles/basis.css` |
| <a id="ld-n06"></a>**LD-N06** | SOLL | Hat die App Einstellungen, sind sie in Bereiche geteilt: „Übersicht“ zuerst, dann die Bereiche der App, am Ende „Darstellung“, „Daten“ und „Über <Produktname>“. | `src/ui/Einstellungen.tsx` |
| <a id="ld-n07"></a>**LD-N07** | MUSS | Der Seitentitel (<title>) lautet „<Ansicht oder Seite> – <Produktname>“, auf der Startseite einer App aus mehreren Seiten nur „<Produktname>“; die Ansicht heißt wie in der Hauptnavigation. Der Titel einer Unterseite (LD-N01) lautet „<Unterseite> – <Produktname>“; sie heißt darin wie in ihrer h1. Eine App aus einer Seite mit mehreren Ansichten setzt den Titel bei jedem Wechsel der Ansicht neu. Der Titel nennt weder Fassung noch Status als Forschungsdemonstrator. | `src/ui/app/adresse.ts`, `src/App.tsx`, `public/reparatur.html` |
| <a id="ld-n08"></a>**LD-N08** | MUSS | Die Einträge der Hauptnavigation sind gleich gestaltet, ob Knöpfe einer Ansicht oder Verweise auf eigene Seiten: fett in der leisen Textfarbe, beim Überfahren in der Aktionsfarbe auf zarter Fläche, der aktive Eintrag auf zarter Fläche mit Unterstreichung (LD-N03); jeder Eintrag ist mindestens 44 px hoch. Die Hauptnavigation steht links neben dem Produktnamen, nicht rechtsbündig. | `src/styles/basis.css`, `src/App.tsx` |

### Seitenaufbau

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-a01"></a>**LD-A01** | MUSS | Jeder Bereich beginnt mit einem Seitenkopf: Überschrift h1 mit dem Bereichsnamen, Kennsatz in einem Satz und rechts den Aktionen des Bereichs. Die Startseite einer App aus mehreren Seiten (LD-N01) kann statt des Bereichsnamens den Gegenstand der App als h1 nennen; ihre Aktionen können als Einstiege unter dem Seitenkopf stehen, je Einstieg ein Knopf. Arbeitet die App mit Profilen, steht darunter die Profilzeile mit Name und Fassung des aktiven Profils und einem Verweis auf „Profile“. | `src/ui/Meldung.tsx`, `src/ui/Lagebild.tsx`, `src/ui/ProfilZeile.tsx` |
| <a id="ld-a02"></a>**LD-A02** | SOLL | Die Kennsätze der Bereiche sind parallel gebaut (<Tätigkeit> nach <Methode>, gegebenenfalls mit Zusatz), etwa „Erfassung einer Meldung nach LEAD-Systematik“. | `CHANGELOG.md` |
| <a id="ld-a03"></a>**LD-A03** | MUSS | Mehrteilige Bereiche haben einen Arbeitsbereich aus Leiste (15 rem, links, mitlaufend) und Arbeitsfläche. Bis zum Umbruch „breit“ steht die Leiste waagerecht über dem Inhalt. Eine nummerierte Schrittfolge (LD-A04) zeigt dort alle Schritte nebeneinander ohne Scrollen, den Titel unter der Nummer; bis zum Umbruch „mittel“ nur die Nummern, der Titel bleibt im zugänglichen Namen, und über der Überschrift steht „Schritt n von m“. Bei großer Schrift bricht sie in weitere Zeilen um, die Nummern überlappen sich nicht. Eine Bereichsleiste ohne Nummern ist scrollbar, zeigt am Rand einen Verlauf, solange dort weitere Abschnitte liegen, und rückt den aktiven Abschnitt ins Bild. | `src/styles/basis.css`, `src/ui/leiste.ts` |
| <a id="ld-a04"></a>**LD-A04** | MUSS | Schrittfolgen sind nummeriert. Ein Schritt mit angezeigtem Befund trägt einen Punkt an der Nummer, die Zahl steht im zugänglichen Namen. Der Punkt ist die einzige Markierung: Rand und Ziffer der Nummer färben sich nicht. Schritte werden nicht nach ihrer Position als „erledigt“ gekennzeichnet; auch Haken oder „vollständig“ je Schritt gibt es nicht. | `src/ui/Meldung.tsx`, `src/styles/basis.css` |
| <a id="ld-a05"></a>**LD-A05** | MUSS | Die Arbeitsfläche ist eine Karte mit Überschrift h2 als Fokusziel, optional einer Einleitung und den Inhalten. In Schrittfolgen (LD-A04) stehen am Ende „Zurück: <Titel>“ links (leiser Knopf) und „Weiter: <Titel>“ rechts (Hauptknopf); Bereiche ohne Reihenfolge haben keine Blätterknöpfe. | `src/ui/Meldung.tsx`, `src/styles/basis.css` |
| <a id="ld-a06"></a>**LD-A06** | SOLL | Gleichrangige Ansichten eines Ergebnisses stehen als Reiterleiste über dem Inhalt statt in einer seitlichen Leiste (KI-LEAD: Auswertung). | `src/ui/Lagebild.tsx` |
| <a id="ld-a07"></a>**LD-A07** | MUSS | Nach einem Wechsel von Schritt, Phase, Bereich, Reiter oder Ansicht beginnt der neue Inhalt oben unter der Kopfleiste, ohne Animation, und der Fokus liegt auf der neuen Überschrift. Knöpfe von Leisten, die stehen bleiben, behalten den Fokus. | `src/ui/sprung.ts`, `docs/BARRIEREFREIHEIT.md` |

### Farbe

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-f01"></a>**LD-F01** | MUSS | Farben werden nur über die Farbrollen gesetzt (CSS-Variablen --<rolle>). Es gibt keine Produktfarbe je App: Die Werte bestimmt das aktive Profil (farbschema.basis aus dem gemeinsamen Katalog, einzelne Rollen in farbschema.farben), sonst die Wahl unter „Einstellungen → Darstellung“. Eine App ohne Profile setzt ein festes Farbschema aus dem gemeinsamen Katalog, hell und dunkel; bietet sie eine Wahl unter „Darstellung“, ist es das Schema von „Automatisch“ hell (LD-F05). Werte außerhalb des Katalogs gibt es nicht. Bettet eine App ihr Profil beim Bau ein, ist das feste Schema das des Profils (farbschema.basis); dunkel gilt dann „Neutral · Night Mode“, bei „mehr Kontrast“ das Kontrastschema, wie bei „Automatisch“ (LD-F05). | `src/darstellung/thema.ts`, `docs/PROFILFORMAT.md`, `docs/farbschemas.md` |
| <a id="ld-f02"></a>**LD-F02** | MUSS | Alle Apps beziehen ihre Farbschemata aus demselben Katalog mit denselben Kennungen (Neutral, Kontrast, Bund, Bevölkerungsschutz, 16 Länder), damit ein Profil in jeder App gleich aussieht. Apps mit Profilen oder einer Wahl unter „Darstellung“ führen den ganzen Katalog; eine App mit festem Farbschema (LD-F01) übernimmt nur die Schemata, die sie setzt, mit Kennung und unveränderten Werten. | `src/darstellung/katalog.ts`, `design/lead-farbschemata.tokens.json` |
| <a id="ld-f03"></a>**LD-F03** | MUSS | Kontraste werden für jedes Schema und jedes Profilschema geprüft: Text 4,5:1, Konturen und Bedienelemente 3:1, Text in Kontrastschemata 7:1. Ein Profilschema, das sie verfehlt, wird mit Warnung verworfen; das Profil bleibt nutzbar. Setzt eine App ihr Farbschema beim Bau, prüft der Bau die Kontraste aller Schemata, die sie setzt, und bricht ab, wenn eines sie verfehlt. | `src/darstellung/thema.ts` |
| <a id="ld-f04"></a>**LD-F04** | MUSS | Signalfarben tragen ausschließlich Bewertung, Prüfergebnis und den Status der Einsatzbereitschaft, sind in allen Apps gleich, hängen nur von hell, dunkel und Kontrast ab und kommen nie aus einem Profil. Eine Bewertung oder ein Status ist nie nur über Farbe erkennbar. Die Ampel der Einsatzbereitschaft nutzt: einsatzbereit ok, eingeschränkt gering, im Einsatz einsatz, nicht einsatzbereit kritisch. Balken, Linien und Flächen in Diagrammen nutzen die Füllfarben fuell-ok, fuell-gering, fuell-einsatz und fuell-kritisch aus den Tokens; sie tragen nie allein Bedeutung, Zahl oder Beschriftung stehen daneben. | `src/darstellung/thema.ts`, `src/styles.css` |
| <a id="ld-f05"></a>**LD-F05** | MUSS | Die Vorgabe „Automatisch“ folgt hell und dunkel des Systems: hell „Neutral · Hell“, dunkel „Neutral · Night Mode“, bei „mehr Kontrast“ das Kontrastschema. Bettet eine App ihr Profil beim Bau ein oder setzt sie ohne Profile ein festes Schema aus dem Katalog (LD-F01), verwendet „Automatisch“ hell dieses Schema, auch wenn die App eine Wahl unter „Darstellung“ bietet. Erzwungene Farben (forced-colors) werden mit Systemfarben unterstützt. | `src/darstellung/thema.ts`, `src/styles/a11y.css` |
| <a id="ld-f06"></a>**LD-F06** | SOLL | Farbwerte stehen an einer Stelle (Katalog); die Stylesheets setzen keine Farbwerte. Ohne JavaScript gilt ein Fallback aus demselben Katalog. | `src/styles/basis.css`, `src/darstellung/fallback.ts` |

### Schrift und Sprache

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-t01"></a>**LD-T01** | MUSS | Schrift ist Atkinson Hyperlegible in den Gewichten 400 und 700, mit der App gebündelt. | `src/main.tsx`, `src/styles/basis.css` |
| <a id="ld-t02"></a>**LD-T02** | MUSS | Schriftgrößen und Maße von Text stehen in rem und folgen der Schriftgröße des Systems: Grundschrift 1,0625 rem (bis zum Umbruch „breit“ 1 rem), Zeilenhöhe 1,5, h1 1,6 rem, h2 1,35 rem. | `src/styles/basis.css` |
| <a id="ld-t03"></a>**LD-T03** | MUSS | Die Oberfläche spricht neutral an, ohne „du“ und ohne „Sie“: Infinitiv, Passiv oder sachlicher Bezug. | `CHANGELOG.md` |
| <a id="ld-t04"></a>**LD-T04** | SOLL | Zeiten werden als Wanduhrzeit eingegeben und angezeigt, in der Oberfläche deutsch (TT.MM.JJJJ, hh:mm Uhr). Die Eingabe hat getrennte native Felder für Tag und Uhrzeit, darunter eine Kontrollzeile mit Wochentag und Zonenkürzel (etwa „Mo, 16.11.2026, 17:36 Uhr (MEZ)“), unabhängig von der Sprache des Geräts. Den UTC-Versatz ergänzt nur die App, passend zu Sommer- oder Winterzeit: In der doppelten Stunde am Ende der Sommerzeit gilt die frühere, eine ausgefallene Uhrzeit am Beginn rückt um den Sprung nach vorn. Werte mit fremdem Versatz werden zur Anzeige in die Zeitzone umgerechnet. Kalendertage gelten in Ortszeit, nicht in UTC. Die Zeitzone wird aus einer Auswahl mit lesbarem Namen gewählt. Alle Apps der Familie laufen in Deutschland; wo eine App kein Austauschformat mit Versatz bedienen muss, genügt intern die Wanduhrzeit. Dateinamen von Downloads beginnen mit dem Datum, damit sie im Ordner zeitlich sortiert stehen. | `docs/SPEZIFIKATION.md`, `src/kern/zeit.ts`, `src/ui/DatumZeit.tsx`, `src/kern/ausgabe.ts` |
| <a id="ld-t05"></a>**LD-T05** | SOLL | Beschriftungen der Oberfläche verbinden mit „und“, nicht mit „&“. Das gilt auch für die Schrittnamen der Schrittleiste, wenn der gleichnamige Feldname „&“ oder „/“ trägt (etwa „Quellen und Referenzen“, „Ereignisse und Sachverhalte“); ein Umbruch hinter „/“ stellte das Zeichen sonst ans Zeilenende. „&“ steht nur in Feldnamen der LEAD-Meldevorlage und der Darstellungsdatei eines Profils (etwa „Lage & Ereignis“, „Quellen & Referenzen“), damit sie gleich lauten wie in Vorlage, SOPs und Kodierleitfaden. | `src/ui/Einstellungen.tsx`, `profile/lead-beispiel/meldung.ui.json` |

### Bedienelemente

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-b01"></a>**LD-B01** | MUSS | Knöpfe gibt es als Hauptknopf (gefüllt in der Aktionsfarbe, für die vorgesehene nächste Aktion), Standard (Umriss) und leise, dazu klein für Zeilenaktionen. Knöpfe sind mindestens 44 px hoch; bei grober Zeigereingabe gilt das für alle Bedienelemente. | `src/styles/basis.css` |
| <a id="ld-b02"></a>**LD-B02** | MUSS | Knöpfe sind mit einem Verb oder Verb und Gegenstand beschriftet (etwa „In die Erfassung übernehmen“). Knöpfe zum Blättern nennen ihr Ziel (etwa „Weiter: Quellen & Referenzen“). | `src/ui/Meldung.tsx` |
| <a id="ld-b03"></a>**LD-B03** | MUSS | Ist eine Hauptaktion gesperrt, nennt die App darüber, was noch fehlt („Noch offen“ mit Sprung zur Stelle), und verknüpft den Knopf per aria-describedby damit. | `src/ui/kiErfassung/Auftragsformular.tsx`, `src/ui/Kurzfassung.tsx` |
| <a id="ld-b04"></a>**LD-B04** | MUSS | Rückfragen stehen in einem modalen Dialog der App, nie in window.confirm: Text, „Abbrechen“ mit dem ersten Fokus und die bestätigende Aktion mit eigenem Verb; stehen mehrere Wege offen, trägt jeder ein eigenes Verb, der übliche ist der Hauptknopf, und der Text erklärt den Unterschied. Escape bricht ab, danach kehrt der Fokus zum Auslöser zurück. | `src/ui/bestaetigung.ts` |

### Eingabe

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-e01"></a>**LD-E01** | MUSS | Ein Feld hat die Reihenfolge Beschriftung, Hilfetext, Eingabe, Fehlertext, Rückmeldungen, Werkzeuge: Anleitung vor der Eingabe, Rückmeldungen und Werkzeuge danach. Der Hilfetext ist per aria-describedby verknüpft. Zusätze zur Beschriftung, die nur einschränken (Pflichtkennzeichen, „optional“, „nur bei …“), stehen klein und leise hinter ihr, nicht in ihrer Schrift. | `src/ui/HilfeFeld.tsx`, `src/ui/Beschriftung.tsx` |
| <a id="ld-e02"></a>**LD-E02** | MUSS | Eine fehlende Pflichtangabe erscheint am Feld erst, wenn eine vorbelegte Angabe entfernt und das Feld verlassen wurde, nach dem Besuch des Prüfschritts oder bei einer geöffneten Datei; andere Befunde sofort. Hineinklicken und das Leeren eines anfangs leeren Felds lösen keinen Befund aus; geleert steht ein Feld wieder da wie zu Beginn. Ein Feld mit Befund trägt aria-invalid. | `src/ui/feldBefunde.ts`, `src/ui/HilfeFeld.tsx` |
| <a id="ld-e03"></a>**LD-E03** | SOLL | Listen gleichartiger Einträge lassen sich je Eintrag ein- und aufklappen; der Kopf zeigt Bezeichnung und Befundzahl, der Knopf trägt aria-expanded. | `src/ui/Feld.tsx` |
| <a id="ld-e04"></a>**LD-E04** | MUSS | Befunde zu Eingaben in einem Formular haben die Stufen Fehler, Warnung und Hinweis und führen per Sprung zum betroffenen Feld in seinem Schritt. Eine App verwendet keine anderen Stufen, muss aber nicht alle drei führen; die Oberfläche kann eine Stufe sprechend benennen (etwa „Hinweise zur Stimmigkeit“ für Warnungen), wenn der zugängliche Name die Stufe nennt. Für die Prüfung eines geladenen Datenstands außerhalb eines Formulars gilt die Regel nicht. | `src/ui/Pruefen.tsx` |
| <a id="ld-e05"></a>**LD-E05** | SOLL | Vorbelegte Angaben stehen als Text mit „Ändern“ statt als offene Eingabefelder; freiwillige Angaben stehen unter „Nur bei Bedarf“ als eine Zeile mit ihrem Zweck und öffnen sich auf Wunsch. Zugeklappt nennt die Zeile die eingetragenen Werte und die Zahl der Felder mit Befund, nichts Eingetragenes ist unsichtbar; ein Widerspruch zwischen eingetragenen Werten (etwa Gebiet und amtlicher Schlüssel) steht ebenfalls in der Zeile. Fehlt eine Pflichtangabe, ist sie von Anfang an offen; ein Sprung aus dem Prüfschritt öffnet sie. Der Knopf trägt aria-expanded. Ab etwa 41 rem Inhaltsbreite stehen zwei Zeilen nebeneinander, aufgeklappt über die ganze Breite. | `src/ui/Block.tsx`, `src/kern/bloecke.ts` |
| <a id="ld-e06"></a>**LD-E06** | SOLL | Umfangreiche Einträge sind in wenige benannte Abschnitte gegliedert, die sich einzeln öffnen; offen steht nur, was den Eintrag benennt. Jeder Abschnitt trägt eine Überschrift und zugeklappt seinen Inhalt in höchstens drei Zeilen oder, solange er leer ist, eine kurze Frage, dazu die Zahl der Felder mit Befund. Nennt die Zeile nur einen Teil, steht darunter die Zahl weiterer Angaben; nichts Eingetragenes bleibt ohne Hinweis. Alle Abschnitte beginnen zugeklappt, auch mit fehlender Pflichtangabe; ein Sprung aus dem Prüfschritt öffnet den Abschnitt und den Block darin. Am Feld steht höchstens eine kurze Frage, Ausführliches klappt unter „Mehr dazu“ auf. | `src/ui/Block.tsx`, `src/ui/Feld.tsx` |
| <a id="ld-e07"></a>**LD-E07** | SOLL | Ein aufgeklappter Bereich (Block nach LD-E05, Abschnitt nach LD-E06) ist ein eigener Kasten: Fläche lese-flaeche, neutraler Rahmen in linie, abgerundet, mit Abstand zu seinen Nachbarn. Mehrere offene Bereiche bleiben einzelne Kästen und bilden keine durchgehende Fläche. Ein Bereich in einem Bereich steht wieder auf flaeche. Zugeklappte Zeilen haben keine Fläche. Die Fläche ist nie das einzige Kennzeichen: Das Zeichen wechselt von Plus zu Minus (bei Vorbelegtem der Knopf von „Ändern“ zu „Einklappen“), und bei Kontrastschemata und erzwungenen Farben trägt der Rahmen den Kasten. | `src/styles/formular.css`, `src/ui/Block.tsx` |

### Rückmeldung

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-m01"></a>**LD-M01** | MUSS | Meldungen der App stehen in Kästen mit Randstreifen links: Information (Aktionsfarbe), Hinweis (gering), Fehler (kritisch, Rolle alert) und Erfolg (ok). | `src/styles/formular.css` |
| <a id="ld-m02"></a>**LD-M02** | MUSS | Laufende Vorgänge (Anfragen an einen Dienst) zeigen eine Laufanzeige mit Uhr, erwarteter Dauer und voraussichtlichen Kosten. Sie werden über eine eigene Statusregion höchstens alle 5 s angesagt; der Sekundenzähler steht außerhalb jeder Live-Region. | `src/ui/kiErfassung/Laufanzeige.tsx`, `docs/BARRIEREFREIHEIT.md` |
| <a id="ld-m03"></a>**LD-M03** | MUSS | Stellt die App Anfragen, zeigt sie rechts in der Kopfleiste eine Statusanzeige. Sie ist eine reine Anzeige (kein Knopf, kein Tabstopp) und zeigt, ob Anfragen laufen; ihr zugänglicher Name nennt die Zahl gleichzeitiger Anfragen. KI-LEAD: „KI ruht“ und „KI aktiv“. | `src/ui/KiSymbol.tsx`, `src/styles/basis.css` |
| <a id="ld-m04"></a>**LD-M04** | MUSS | Ausgaben, an denen eine KI mitgewirkt hat, sind sichtbar gekennzeichnet und, soweit das Format es zulässt, auch maschinenlesbar. Der sichtbare Vermerk steht als Text am Anfang des Inhalts (im Dokument unter dem Titel), nennt „KI-Entwurf“ und den Stand der Freigabe und bleibt beim Kopieren und Exportieren erhalten; eine Zusammenstellung nennt die Zahl der KI-Entwürfe. „Geprüft“ steht dort nicht, weil die App das nicht feststellen kann. Ein Symbol ist nicht vorgesehen, auch nicht das der EU. Solange sie nicht freigegeben sind, tragen sie „ENTWURF“. Für Ausgaben ohne KI genügt der maschinenlesbare Status (etwa status „zur_freigabe“ in LEAD-Meldung-v2). | `src/kern/kiherkunft.ts`, `docs/KI-VERORDNUNG.md` |

### Zugänglichkeit und Plattform

| Kennung | Stufe | Regel | Fundstelle in KI-LEAD |
|---|---|---|---|
| <a id="ld-z01"></a>**LD-Z01** | MUSS | Die Oberfläche erfüllt WCAG 2.2 Stufe AA. Jeder Bereich wird mit axe-core geprüft, breit und hell sowie 390 px breit und dunkel, ohne Ausnahmen. | `tests/browser/barrierefreiheit.spec.ts`, `docs/BARRIEREFREIHEIT.md` |
| <a id="ld-z02"></a>**LD-Z02** | MUSS | Der Fokus ist sichtbar: 3 px Ring in der Farbrolle fokus mit 2 px Abstand und einem zweiten Ring in fokus-abstand. | `src/styles/basis.css` |
| <a id="ld-z03"></a>**LD-Z03** | MUSS | Bewegung gibt es nur, wenn das System sie nicht reduziert (prefers-reduced-motion); Sprünge nach LD-A07 sind nie animiert. | `src/ui/bewegung.ts`, `src/styles.css` |
| <a id="ld-z04"></a>**LD-Z04** | MUSS | Die Ansicht bricht an drei Breiten um (860, 640 und 480 px) und richtet sich sonst nach Eigenschaften statt nach Geräten: grobe Zeigereingabe, reduzierte Bewegung, erzwungene Farben und Druck. | `src/styles.css` |
| <a id="ld-z05"></a>**LD-Z05** | SOLL | Beim Drucken entfallen Kopfleiste, Hinweisband, Fußzeile und Bedienleisten. | `src/styles/lagebild.css` |
| <a id="ld-z06"></a>**LD-Z06** | SOLL | Die App lädt nichts nach (keine fremden Schriften, kein CDN, keine Telemetrie) und startet als installierte App auch ohne Netz. | `docs/DATENSCHUTZ.md`, `src/pwa/sw-vorlage.js` |

<!-- regeln:ende -->

## Tokens

[`lead-design.tokens.json`](lead-design.tokens.json) folgt dem Format der [W3C Design Tokens Community Group](https://www.designtokens.org/tr/drafts/format/): Gruppen mit `$type`, `$value` und `$description`, Farben als Hexwert (`#RRGGBB`, mit Deckkraft `#RRGGBBAA`), Maße als `{ "value", "unit" }`. Werkzeuge wie Style Dictionary können daraus CSS-Variablen, Swift- oder Android-Ressourcen erzeugen. Eigene Angaben stehen unter `$extensions["de.pereirawolf.lead-design"]`:

- `css`: Name der CSS-Variablen in der Referenzumsetzung (`--<rolle>`);
- `profil`: `true`, wenn ein Profil die Rolle setzen darf (alle Farbrollen); `false` für Signal- und Füllfarben;
- `modi`: Werte der Rolle in den Schemata „Neutral · Night Mode“ und „Kontrast · Hell/Dunkel“ bzw. der Signal- und Füllfarben in dunkel und Kontrast. Die Füllfarben (`fuell`, seit Fassung 1.5) sind für Balken, Linien und Flächen in Diagrammen bestimmt; in den Kontrastschemata gelten ihre Werte von hell bzw. dunkel.

`$value` einer Farbrolle ist der Wert in „Neutral · Hell“. Die Werte aller übrigen Schemata stehen in [`lead-farbschemata.tokens.json`](lead-farbschemata.tokens.json); deren Kennungen (`neutral-hell`, `bund`, `de-th` …) sind die zulässigen Werte von `farbschema.basis` im Profilmanifest ([docs/PROFILFORMAT.md](../docs/PROFILFORMAT.md), [docs/farbschemas.md](../docs/farbschemas.md)). In [`rahmen.json`](rahmen.json) verweisen Werte in geschweiften Klammern wie `{mass.zielgroesse}` auf diese Tokens (Alias-Schreibweise der DTCG).

Die Token-Dateien sind **erzeugt**. `npm run design:tokens` liest Farbrollen, Signal- und Füllfarben und Katalog aus `src/darstellung/` und Maße, Schrift und Umbrüche aus den Stylesheets. Es schreibt auch die Regeltabellen oben aus `rahmen.json`. `npm run design:tokens -- pruefe` meldet veraltete Dateien. `tests/format/lead-design.test.ts` prüft beides, dazu das Schema, die Fundstellen der Regeln und die Namen von Navigation, Leisten und Reitern gegen den Code.

## Übernahme in eine Schwester-App

1. Auf eine **feste Fassung** verweisen, nicht auf `main`: einen Permalink mit Commit oder Tag, etwa `https://github.com/pereirawolf/ki-lead/blob/<commit>/design/README.md`. Die Fassung steht im Kopf dieser Datei und in `rahmen.json` (`fassung`).
2. Die Tokens aus `lead-design.tokens.json` übernehmen, mit derselben Fassung. Die App setzt ihre Farben ausschließlich über die Farbrollen und bezieht die Werte aus dem Profil oder, ohne Profile, aus einem festen Schema des Katalogs; bietet sie eine Wahl unter „Darstellung“, ist dieses Schema das von „Automatisch“ hell (LD-F01, LD-F02, LD-F05). Signalfarben übernimmt sie unverändert, auch „einsatz“ für den Status „im Einsatz“ (LD-F04).
3. In der Schwester-App eine Datei `design-abweichungen.md` führen: je abweichender SOLL-Regel die Kennung, die Begründung und gegebenenfalls ein Datum, bis zu dem sie gilt. MUSS-Regeln kennen keine Abweichung; passt eine nicht, wird sie hier geändert.
4. Für Prüfungen durch eine KI genügt der Verweis auf `rahmen.json`. Die Regeln haben dort Kennung, Stufe, Text und Fundstelle in KI-LEAD.

Änderungen am Grunddesign entstehen in diesem Repository. Jede neue Fassung steht unten im Änderungsverlauf; erhöht wird die Fassung in dieser Datei und in `rahmen.json`.

## Lizenz

© 2026 Heiko Pereira Wolf. Alle Dateien in diesem Ordner stehen wie die übrige Dokumentation unter [CC BY 4.0](../LICENSE-CONTENT) ([LICENSE-CONTENT](../LICENSE-CONTENT), Nr. 1 f). Wer sie übernimmt oder bearbeitet, nennt den Herausgeber und macht Änderungen kenntlich. Vorschlag für die Namensnennung: „Grunddesign der App-Familie, Fassung <x.y>, Heiko Pereira Wolf, KI-LEAD, https://github.com/pereirawolf/ki-lead, CC BY 4.0“. Programmcode und Stylesheets von KI-LEAD stehen weiter unter der EUPL-1.2.

## Änderungsverlauf

| Fassung | Datum | Änderung |
|---|---|---|
| 1.0 | 03.11.2026 | Erste Fassung nach dem Stand von KI-LEAD 0.7.3: 47 Regeln, Wireframes, Tokens im Format der DTCG |
| 1.1 | 04.11.2026 | Nach dem Abgleich mit Thessa ([thessa#16](https://github.com/pereirawolf/thessa/pull/16)): Regeln zu Profilen, Einstellungen, Statusanzeige und Laufanzeige gelten nur, wo eine App den Bestandteil hat (LD-R02, LD-N01, LD-N06, LD-A01, LD-M02, LD-M03); eine App ohne Profile setzt ein festes Farbschema aus dem Katalog (LD-F01, LD-F02); neue Signalfarben `einsatz` und `einsatz-zart` für den Status „im Einsatz“, Zuordnung der Ampel der Einsatzbereitschaft (LD-F04); „Zurück“ und „Weiter“ nur in Schrittfolgen (LD-A05); Befunde mit Sprung nur für Eingaben in Formularen (LD-E04). Kennungen und Zahl der Regeln unverändert. |
| 1.2 | 04.11.2026 | Nach dem Abgleich mit KRITIS-LEAD ([kritis-lead#18](https://github.com/pereirawolf/kritis-lead/pull/18)), Entscheidungen des Herausgebers vom 03.11.2026: Hauptnavigation einer App aus mehreren Seiten (LD-N01); Farbschema eines beim Bau eingebetteten Profils, dunkel und bei „mehr Kontrast“ wie „Automatisch“ (LD-F01); Kontrastprüfung beim Bau mit Abbruch (LD-F03); Referenzumsetzung zu LD-B01 und LD-Z02 nachgezogen (Chips und Segmente, KI-LEAD 0.7.6). Kennungen, Zahl der Regeln und Tokens unverändert. |
| 1.3 | 04.11.2026 | Referenzumsetzung nach der Durchsicht der Oberfläche (Befunddatei `ki-lead-befund_ux_2026-W45.json`, KI-LEAD 0.7.11): Reiter der Auswertung in der Reihenfolge Lage, Redaktion, Ausgabe mit feinen Trennern und unter dem Kopf stehend (UX-2026-W45-03, Beispiel zu LD-A06 und LD-A07); Adresse der Auswertung `#/auswertung/<reiter>` (UX-2026-W45-05, Beispiel zu LD-N04). Regeln, Kennungen und Tokens unverändert. |
| 1.4 | 05.11.2026 | Neue SOLL-Regel LD-T05: Beschriftungen verbinden mit „und“, „&“ nur in Feld- und Schrittnamen der LEAD-Meldevorlage und der Darstellungsdatei eines Profils (Entscheidung des Herausgebers vom 05.11.2026). Referenzumsetzung: Bereiche der Einstellungen „KI-Anbieter und API“, „Modelle und Aufwand“, „Recherche und Grenzen“ (KI-LEAD 0.7.14). Thessa und KRITIS-LEAD erfüllen LD-T05 bereits; übrige Regeln, Kennungen und Tokens unverändert |
| 1.5 | 05.11.2026 | Füllfarben für Diagramme als Token-Gruppe `fuell` (`fuell-ok`, `fuell-gering`, `fuell-einsatz`, `fuell-kritisch`, hell und dunkel, in den Kontrastschemata wie hell bzw. dunkel), übernommen aus Thessa; LD-F04 nennt sie und verlangt Zahl oder Beschriftung daneben (Entscheidung des Herausgebers vom 05.11.2026 beim Abgleich von Thessa mit Fassung 1.4: LD-F01 lässt für Apps mit festem Farbschema keine Werte außerhalb des Katalogs zu). Übrige Regeln, Kennungen, Farbrollen und Signalfarben unverändert |
| 1.6 | 10.11.2026 | Hinweisband der App-Familie (Entscheidung des Herausgebers vom 10.11.2026): LD-R04 von SOLL zu MUSS mit einheitlichem Wortlaut „Forschungsdemonstrator · Nur fiktive oder offen zugängliche Inhalte verwenden – keine personenbezogenen und keine eingestuften Daten.“, Fläche amt-tief und Text auf-amt-hover statt einer Signalfarbe (LD-F04), Umbruch nach Bedarf, aber nie am Mittelpunkt, nach dem Scrollen schmaler bei stets vollständig sichtbarem Wortlaut, nicht ausblendbar; Hinweise einer einzelnen App in Fußzeile, Startseite oder „Über“. LD-R01: Kopfleiste, Identitätsband und Hinweisband bilden den mitlaufenden Kopfbereich, stehende Leisten richten sich nach seiner Höhe. Referenzumsetzung KI-LEAD 0.7.16; Wireframes angepasst. Kennungen, Zahl der Regeln und Tokens unverändert |
| 1.7 | 11.11.2026 | LD-T05 gilt auch für die Schrittnamen der Schrittleiste: Sie verbinden mit „und“, auch wo der gleichnamige Feldname „&“ oder „/“ trägt; „&“ bleibt nur in Feldnamen der LEAD-Meldevorlage (Entscheidung des Herausgebers vom 11.11.2026, Anlass: Umbruch hinter „/“ in „Ereignisse/Sachverhalte“). Referenzumsetzung KI-LEAD 0.7.17: „Ereignisse und Sachverhalte“, „Beeinträchtigungen und Sachverhalte“, „Quellen und Referenzen“, „Prüfen und Exportieren“. Kennungen, Zahl der Regeln und Tokens unverändert |
| 1.8 | 11.11.2026 | Seitentitel und Kopfleiste einheitlich in der App-Familie (Entscheidung des Herausgebers vom 11.11.2026): neue MUSS-Regel LD-N07 (Seitentitel „<Ansicht oder Seite> – <Produktname>“, Startseite nur Produktname, ohne Fassung und Status, bei Ansichtswechsel neu gesetzt), neue MUSS-Regel LD-N08 (Einträge der Hauptnavigation gleich gestaltet, auch als Verweise; Überfahren in zarter Fläche, mindestens 44 px hoch; links neben dem Produktnamen). LD-R02: Zusatz auf allen Seiten gleich, nennt den Gegenstand der App, ohne Versionsnummer und ohne Hinweis auf den Forschungsdemonstrator. Referenzumsetzung KI-LEAD 0.7.18: Zusatz „Lagemeldungen mit KI-Unterstützung“ statt „Demonstrator“, Titel je Ansicht, Navigation mit Hover und 44 px. 50 statt 48 Regeln; Tokens unverändert |
| 1.9 | 14.11.2026 | Schrittleiste ruhiger (Entscheidung des Herausgebers vom 14.11.2026): Nach LD-A04 ist der Punkt die einzige Markierung eines Schritts mit Befund; Rand und Ziffer der Nummer färben sich nicht mehr in „kritisch“, weil dünne farbige Umrandungen und Ziffern bei Farbschwäche kaum zu erkennen sind und nur wiederholen, was der Punkt zeigt. Haken oder „vollständig“ je Schritt gibt es ebenfalls nicht (in KRITIS-LEAD bis 0.3.6). Referenzumsetzung KI-LEAD 0.7.21. Zahl der Regeln und Tokens unverändert |
| 1.10 | 14.11.2026 | Klarstellungen nach dem Abgleich mit KRITIS-LEAD 0.3.7 ([kritis-lead#29](https://github.com/pereirawolf/kritis-lead/pull/29)), Entscheidungen des Herausgebers vom 14.11.2026 (Befunde KP-2026-W46-03 bis -06): LD-F05 – bettet eine App ihr Profil beim Bau ein, verwendet „Automatisch“ hell dessen Schema, auch mit einer Wahl unter „Darstellung“; LD-A01 – die Startseite einer App aus mehreren Seiten kann den Gegenstand als h1 nennen und ihre Aktionen als Einstiege unter dem Seitenkopf führen; LD-E04 – keine anderen Stufen als Fehler, Warnung und Hinweis, aber nicht alle drei Pflicht, sprechende Namen zulässig, wenn der zugängliche Name die Stufe nennt; LD-M04 – „ENTWURF“ für nicht freigegebene Ausgaben mit KI, ohne KI genügt der maschinenlesbare Status. Referenzumsetzung KI-LEAD 0.8.1: Schrittleiste läuft mit (LD-A03, KP-2026-W46-01), Fehlerkästen mit Rolle alert (LD-M01, KP-2026-W46-02). Kennungen, Zahl der Regeln und Tokens unverändert |
| 1.11 | 14.11.2026 | Klarstellung nach dem Abgleich mit Thessa (offene Frage OF-10 in [thessa#35](https://github.com/pereirawolf/thessa/pull/35), `docs/design-abweichungen.md`), Entscheidung des Herausgebers vom 14.11.2026: LD-F05 – „Automatisch“ setzt hell „Neutral · Hell“, dunkel „Neutral · Night Mode“, bei „mehr Kontrast“ das Kontrastschema; bettet eine App ihr Profil beim Bau ein oder setzt sie ohne Profile ein festes Schema aus dem Katalog, verwendet „Automatisch“ hell dieses Schema, auch mit einer Wahl unter „Darstellung“ (Thessa: „Thüringen“, KRITIS-LEAD: Schema des eingebetteten Profils); LD-F01 – das feste Schema einer App ohne Profile ist bei einer Wahl unter „Darstellung“ das Schema von „Automatisch“ hell; Übernahmehinweis 2 entsprechend. Referenzumsetzung unverändert (KI-LEAD hat Profile, bettet keins ein und setzt hell „Neutral · Hell“). Kennungen, Zahl der Regeln und Tokens unverändert |
| 1.12 | 16.11.2026 | LD-T04 geschärft (Entscheidung des Herausgebers vom 16.11.2026): Zeiten werden als Wanduhrzeit in getrennten nativen Feldern für Tag und Uhrzeit eingegeben und angezeigt, mit Kontrollzeile; den UTC-Versatz ergänzt nur die App; fremde Versätze werden zur Anzeige umgerechnet; Kalendertage in Ortszeit; Zeitzone als Auswahl mit lesbarem Namen. Alle Apps der Familie laufen in Deutschland; wo eine App kein Austauschformat mit Versatz bedienen muss, genügt intern die Wanduhrzeit. Referenzumsetzung KI-LEAD 0.9.5. Kennungen, Zahl der Regeln und Tokens unverändert. Nachtrag vom 20.11.2026: Der Regeltext in der Tabelle und in `rahmen.json` war mit 0.9.5 nicht nachgezogen (dort noch der Wortlaut von 1.11) und steht jetzt in der geschärften Fassung, ausdrücklich mit der Regel für die Zeitumstellung: in der doppelten Stunde die frühere (Entscheidung vom 16.11.2026), eine ausgefallene Uhrzeit nach vorn (wie in der Referenzumsetzung 0.9.5); Entscheidung des Herausgebers vom 20.11.2026; Fundstellen um `src/kern/zeit.ts` und `src/ui/DatumZeit.tsx` ergänzt, `stand` in `rahmen.json` auf den 16.11.2026. Ohne neue Fassungsnummer, weil sich noch keine Schwester-App auf 1.12 bezog; Bezugsfassung 1.12 ist der Stand nach diesem Nachtrag. Referenzumsetzung der Umstellungsregel beim Ergänzen des Versatzes in LEAD-Meldung-v2 (`mitVersatz`): KI-LEAD 0.9.6 |
| 1.13 | 21.11.2026 | LD-E01 ergänzt (Entscheidung des Herausgebers vom 21.11.2026): Zusätze zur Beschriftung, die nur einschränken (Pflichtkennzeichen, „optional“, „nur bei …“), stehen klein und leise hinter ihr, nicht in ihrer Schrift. Referenzumsetzung KI-LEAD 0.9.10 (`src/ui/Beschriftung.tsx`). |
| 1.14 | 23.12.2026 | LD-M04 präzisiert (Entscheidung des Herausgebers vom 23.12.2026, EG-2026-W52-08): Der sichtbare KI-Vermerk steht als Text am Anfang des Inhalts, nennt „KI-Entwurf“ und den Stand der Freigabe, bleibt beim Kopieren und Exportieren erhalten und nennt in einer Zusammenstellung die Zahl der KI-Entwürfe; kein „geprüft“, kein Symbol. Referenzumsetzung KI-LEAD 0.9.17. Kennungen, Zahl der Regeln und Tokens unverändert |
| 1.15 | 23.12.2026 | LD-B04 ergänzt: Eine Rückfrage kann mehrere Wege anbieten, jeder mit eigenem Verb; der übliche ist der Hauptknopf (Anlass: „Berichtigen“ und „Fortschreiben“ einer freigegebenen Meldung, Entscheidung des Herausgebers vom 23.12.2026, EG-2026-W52-11). Referenzumsetzung KI-LEAD 0.9.18 (`waehlen` in `src/ui/bestaetigung.ts`). Kennungen, Zahl der Regeln und Tokens unverändert |
| 1.16 | 24.12.2026 | Unterseiten geregelt, nach dem Abgleich mit KRITIS-LEAD ([kritis-lead#54](https://github.com/pereirawolf/kritis-lead/pull/54), Vorschlag V7; Entscheidung des Herausgebers vom 24.12.2026, KL-2026-W50-01): LD-N01 – eine Unterseite, die nur über eine Seite der Hauptnavigation erreicht wird, steht nicht selbst in ihr, markiert ist die übergeordnete Seite; eine eigenständige Hilfsseite ohne Hauptnavigation ist keine Unterseite; LD-N07 – eine Unterseite heißt im Titel wie in ihrer h1. Referenzumsetzung unverändert (KI-LEAD hat keine Unterseiten; die Reparaturseite ist eine eigenständige Hilfsseite). Kennungen, Zahl der Regeln und Tokens unverändert |
| 1.17 | 27.12.2026 | Aufgeräumte Erfassung (Entscheidungen des Herausgebers vom 27.12.2026): LD-A03 – eine nummerierte Schrittfolge zeigt bis zum Umbruch „breit“ alle Schritte ohne Scrollen, unter „mittel“ nur die Nummern mit „Schritt n von m“ über der Überschrift; Bereichsleisten scrollen weiter. Neue SOLL-Regel LD-E05: Vorbelegtes als Text mit „Ändern“, Freiwilliges als Zeile mit Zweck unter „Nur bei Bedarf“. Referenzumsetzung KI-LEAD 0.9.20. Übrige Regeln, Kennungen und Tokens unverändert; der Abgleich mit den Schwester-Apps steht aus |
| 1.18 | 27.12.2026 | Neue SOLL-Regel LD-E06 (Entscheidungen des Herausgebers vom 21.11. und 27.12.2026 zur aufgeräumten Erfassung): umfangreiche Einträge in Abschnitten, kurze Frage am Feld, Ausführliches unter „Mehr dazu“. Referenzumsetzung KI-LEAD 0.9.21. Übrige Regeln, Kennungen und Tokens unverändert; der Abgleich mit den Schwester-Apps steht aus |
| 1.19 | 27.12.2026 | LD-R01 und LD-R04 (Entscheidung des Herausgebers vom 27.12.2026): Nähme der Kopfbereich mehr als 40 % der Fensterhöhe ein, scrollt er mit dem Inhalt, statt das Formular zu verdecken (Anlass: 200 % Schriftgröße auf dem Handy, 400 % Zoom am Computer). Bei üblicher Schrift bleibt er stehen. Referenzumsetzung KI-LEAD 0.9.22 (`src/ui/kopfHoehe.ts`). Kennungen, Zahl der Regeln und Tokens unverändert; der Abgleich mit den Schwester-Apps steht aus |
| 1.20 | 28.12.2026 | Neue SOLL-Regel LD-E07 (Vorgabe des Herausgebers vom 28.12.2026): aufgeklappte Bereiche als einzelne Kästen mit eigener Fläche. Farbrolle lese-flaeche dafür mitgenutzt (Beschreibung in den Tokens ergänzt, Werte unverändert), Kontrastprüfung nach LD-F03 um Text, Link, Eingaberand, Fokus und Signalfarben auf lese-flaeche erweitert. Referenzumsetzung KI-LEAD 0.9.23. Übrige Regeln, Kennungen und Tokenwerte unverändert; der Abgleich mit den Schwester-Apps steht aus |
| 1.21 | 28.12.2026 | LD-E02 präzisiert (Rückmeldung des Herausgebers vom 28.12.2026): Hineinklicken und das Leeren eines anfangs leeren Felds lösen keinen Pflichtbefund aus; nur eine entfernte Vorbelegung, der Besuch des Prüfschritts oder eine geöffnete Datei zeigen ihn. Referenzumsetzung KI-LEAD 0.9.24 (`src/ui/Meldung.tsx`, `src/kern/angabe.ts`). Übrige Regeln, Kennungen und Tokens unverändert; der Abgleich mit den Schwester-Apps steht aus |
