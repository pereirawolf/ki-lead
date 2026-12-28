# Zuordnung der Tests (Konsolidierung 21.10.2026)

Nachweis, dass bei der Neugliederung von `tests/` keine Prüfung verloren ging. Erzeugt aus den JSON-Berichten von Vitest vor (Stand `b4db4b5`, 0.4.22) und nach der Konsolidierung.

- Vorher: **415** Tests in 25 Dateien
- Nachher: **443** Tests in 46 Dateien; alle 415 bisherigen Tests unter unverändertem vollständigem Namen (`describe › it`) wiedergefunden, 28 neu
- Kennungen aus Reviews (F01–F13, RC…, RV…, SOP-…) bleiben im Testnamen. Gleiche Kennungen aus zwei Reviews (etwa F04, F05, F09, F11 vom 18.10. und vom 20.10.2026) unterscheidet die Spalte „Herkunft“ und der Kopfkommentar der Zieldatei.
- Fortgeschrieben (Stand 23.10.2026): Spätere Umbenennungen stehen mit Version und Commit in der Spalte „Änderung“; der bisherige Name in der ersten Spalte bleibt als Nachweis erhalten.
- „Änderung“ leer: Prüfung unverändert übernommen (nur Importe, gemeinsame Hilfen, Fixture-Auswahl über das Kennzeichen statt über die Reihenfolge).

## Zuordnung je bisheriger Datei

### `tests/anbieter.test.ts` (9)

Ziel: `tests/anbieter/anthropic.test.ts`, `tests/anbieter/preise.test.ts`, `tests/anbieter/strom.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| SSE › setzt Ereignisse über Chunk-Grenzen zusammen | `tests/anbieter/strom.test.ts` |  |
| Anthropic-Anbieter › baut den Anfragekörper mit Cache, Werkzeugen und Aufwand | `tests/anbieter/anthropic.test.ts` |  |
| Anthropic-Anbieter › liest einen Strom mit Websuche, Zitaten und Nutzung | `tests/anbieter/anthropic.test.ts` |  |
| Anthropic-Anbieter › setzt pause_turn fort und schickt die angehaltene Runde unverändert zurück | `tests/anbieter/anthropic.test.ts` |  |
| Anthropic-Anbieter › wiederholt bei Überlastung und meldet Schlüsselfehler verständlich | `tests/anbieter/anthropic.test.ts` | gefälschte Uhr; Zahl der Abrufe und Wartezeit geprüft |
| Preise › rechnet Haiku oberhalb von 100 000 Token mit dem höheren Satz | `tests/anbieter/preise.test.ts` |  |
| Abruffehler › ordnet verweigerte Abrufe ihrer URL zu und begrenzt die Seitenlänge | `tests/anbieter/anthropic.test.ts` |  |
| Verbindungsabbruch › setzt nach Abbruch mit vollständigem Suchergebnis fort | `tests/anbieter/anthropic.test.ts` | gefälschte Uhr; Wartezeit geprüft |
| Verbindungsabbruch › stellt die Anfrage ohne verwertbare Teilantwort neu und gibt nach drei Abbrüchen auf | `tests/anbieter/anthropic.test.ts` | gefälschte Uhr; Wartezeit geprüft |

### `tests/barrierefreiheit.test.ts` (4)

Ziel: `tests/darstellung/barrierefreiheit.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Lagenradar › nennt alle Achsenwerte im zugänglichen Namen, auch „offen“ | `tests/darstellung/barrierefreiheit.test.ts` |  |
| Stylesheet › ausgewählte Navigation, Reiter und Stufen sind auch ohne Farbe erkennbar | `tests/darstellung/barrierefreiheit.test.ts` |  |
| Stylesheet › Systemfarben: Auswahl über Highlight, kein Farbverlauf im Band, Radar in Systemfarben | `tests/darstellung/barrierefreiheit.test.ts` |  |
| Stylesheet › Kontrastschemata verstärken Konturen | `tests/darstellung/barrierefreiheit.test.ts` |  |

### `tests/dateinamen.test.ts` (17)

Ziel: `tests/kern/dateinamen.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| T-01/T-02: Beispiel aus der Anforderung › Entwurf als PDF und JSON | `tests/kern/dateinamen.test.ts` |  |
| T-01/T-02: Beispiel aus der Anforderung › finale Meldung ohne Zusatz | `tests/kern/dateinamen.test.ts` |  |
| T-01/T-02: Beispiel aus der Anforderung › abgeleitete Ausgaben übernehmen den Basisnamen | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › Vorlage „{meldezeitpunkt}_X_{meldende_stelle}“ → genau ein Datum vorn | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › Vorlage „X_{meldende_stelle}_{meldezeitpunkt}“ → genau ein Datum vorn | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › Vorlage „X_{meldezeitpunkt}_{meldende_stelle}“ → genau ein Datum vorn | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › Vorlage „{meldezeitpunkt}_X_{meldezeitpunkt}_{land}“ → genau ein Datum vorn | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › Vorlage „Lagemeldung_{meldende_stelle}“ → genau ein Datum vorn | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › ohne Vorlage: Datum und Schema | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › ohne gültigen Meldezeitpunkt: Exportzeitpunkt in der Profilzeitzone | `tests/kern/dateinamen.test.ts` |  |
| T-03/T-04/T-05: Vorlagen, Rückfall und Rollen › Rolle meldezeitpunkt auf einem anderen Feld | `tests/kern/dateinamen.test.ts` |  |
| T-06: Zeitsemantik › lokale Wanduhrzeit bleibt, absolute Zeitpunkte werden in die Profilzeitzone umgerechnet | `tests/kern/dateinamen.test.ts` |  |
| T-06: Zeitsemantik › unbrauchbare Werte und ungültige Zonen | `tests/kern/dateinamen.test.ts` |  |
| T-07/T-11: Bereinigung, keine Verdopplung › Pfad- und Sonderzeichen werden ersetzt, Datumsangaben im Eigennamen bleiben | `tests/kern/dateinamen.test.ts` |  |
| T-07/T-11: Bereinigung, keine Verdopplung › Steuerzeichen, Pfadteile am Rand und überlange Namen | `tests/kern/dateinamen.test.ts` |  |
| T-07/T-11: Bereinigung, keine Verdopplung › Lauf-ID und Originalnamen behalten eigene Datumsanteile | `tests/kern/dateinamen.test.ts` |  |
| T-15: chronologische Sortierung › gleiches Format sortiert zeitlich | `tests/kern/dateinamen.test.ts` |  |

### `tests/einstellungen.test.ts` (5)

Ziel: `tests/pipeline/einstellungen.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Vorgaben und Umstellung der Einstellungen › S1 arbeitet ab Fassung 3 mit hohem Aufwand | `tests/pipeline/einstellungen.test.ts` |  |
| Vorgaben und Umstellung der Einstellungen › hebt die alte Vorgabe „medium“ aus Fassung 2 an | `tests/pipeline/einstellungen.test.ts` |  |
| Vorgaben und Umstellung der Einstellungen › lässt eine bewusst andere Wahl stehen | `tests/pipeline/einstellungen.test.ts` |  |
| Vorgaben und Umstellung der Einstellungen › stellt Fassung 1 in einem Schritt auf Fassung 3 um | `tests/pipeline/einstellungen.test.ts` |  |
| Vorgaben und Umstellung der Einstellungen › nach Fassung 3 bleibt „medium“ eine bewusste Wahl | `tests/pipeline/einstellungen.test.ts` |  |

### `tests/erfassung-zeit-quellen.test.ts` (11)

Ziel: `tests/kern/quellen.test.ts`, `tests/kern/zeit.test.ts`, `tests/profil/fassungen.test.ts`, `tests/ui/erfassung.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Zeitwerte › zerlegen und verbinden | `tests/kern/zeit.test.ts` |  |
| Zeitwerte › Schema des Beispielprofils: Meldezeitraum und Eintritt mit oder ohne Uhrzeit, Meldezeitpunkt nur mit Uhrzeit | `tests/kern/zeit.test.ts` |  |
| Quellenzeilen › Kategorie und Art kombinieren | `tests/kern/quellen.test.ts` |  |
| Quellenzeilen › vorgeschlagene Kategorie, nächste Nummer, erster Platzhalter | `tests/kern/quellen.test.ts` |  |
| Quellenzeilen › ohne Kategorien im Profil: Zeile ohne Kategorie | `tests/kern/quellen.test.ts` |  |
| Quellenzeilen › Meldung aus dem Lagebild | `tests/kern/quellen.test.ts` |  |
| Erfassungsmaske › Meldezeitpunkt „Jetzt“ und „Leeren“; Meldezeitraum mit Uhrzeit und „Nur Tag“ | `tests/ui/erfassung.test.ts` | bedingtes Warten statt fester Pausen |
| Erfassungsmaske › unfertige Eingabe im Tagesfeld behält Tag und Uhrzeit | `tests/ui/erfassung.test.ts` | bedingtes Warten statt fester Pausen |
| Erfassungsmaske › Quellen: Kategorie und Art kombinieren, Zeile anfügen, Platzhalter markiert | `tests/ui/erfassung.test.ts` | bedingtes Warten statt fester Pausen |
| Erfassungsmaske › Quellen: Meldung aus dem gespeicherten Lagebild übernehmen | `tests/ui/erfassung.test.ts` | bedingtes Warten statt fester Pausen |
| Gültigkeitsstand in Teil A › nennt die Fassungen, die in den Köpfen der Dokumente stehen | `tests/profil/fassungen.test.ts` |  |

### `tests/farbschemas-oberflaeche.test.ts` (6)

Ziel: `tests/ui/farbschemas.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Auswahl wirkt sofort auf das Dokument, wird gespeichert und nennt das verwendete Schema | `tests/ui/farbschemas.test.ts` | bedingtes Warten statt fester Pausen |
| „Farben des aktiven Profils“ ohne Profilfarben: Ersatz mit Erklärung | `tests/ui/farbschemas.test.ts` | bedingtes Warten statt fester Pausen |
| eigene Profilfarben: Kontrastfehler verhindern das Speichern, gültige werden lokal gespeichert und verwendet | `tests/ui/farbschemas.test.ts` | bedingtes Warten statt fester Pausen |
| ein fehlerhaftes Farbschema eines importierten Profils lässt die Einstellungen nicht abstürzen | `tests/ui/farbschemas.test.ts` | bedingtes Warten statt fester Pausen |
| Editor: Vorschau mit Kontrastbasis zeigt die Signalfarben des Kontrastschemas | `tests/ui/farbschemas.test.ts` | bedingtes Warten statt fester Pausen |
| Systemeinstellung „mehr Kontrast“: „Automatisch“ verwendet das Kontrastschema und folgt einer Änderung | `tests/ui/farbschemas.test.ts` | bedingtes Warten statt fester Pausen |

### `tests/farbschemas.test.ts` (46)

Ziel: `tests/darstellung/farbschemas.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Katalog › 22 eindeutige Schemata: 2 neutral, 2 Kontrast, Bund, Bevölkerungsschutz, alle 16 Länder | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › neutral-hell: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › neutral-dunkel: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › kontrast-hell: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › kontrast-dunkel: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › bund: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › bevoelkerungsschutz: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-bw: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-by: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-be: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-bb: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-hb: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-hh: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-he: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-mv: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-ni: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-nw: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-rp: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-sl: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-sn: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-st: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-sh: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › de-th: alle Rollen als #RRGGBB, Band (außer Kontrast), Kontraste eingehalten | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › Kontrastschemata: Text und Signalfarben mindestens 7:1, eigene Signalpalette, kein dekoratives Band | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › Signalfarben hängen nur vom Modus ab | `tests/darstellung/farbschemas.test.ts` |  |
| Katalog › Kontrastberechnung nach WCAG | `tests/darstellung/farbschemas.test.ts` |  |
| Auflösen › festes Schema, automatisch und unbekannte Auswahl | `tests/darstellung/farbschemas.test.ts` |  |
| Auflösen › „Automatisch“ folgt der Systemeinstellung „mehr Kontrast“, ein festes Schema bleibt | `tests/darstellung/farbschemas.test.ts` |  |
| Auflösen › Vorrang bei „profil“: lokale Anpassung → Profil → Ersatz mit Hinweis | `tests/darstellung/farbschemas.test.ts` |  |
| Auflösen › ungültige lokale Farben fallen auf das Profil zurück, mit Hinweis | `tests/darstellung/farbschemas.test.ts` |  |
| Auflösen › ein festes Schema bleibt beim Profilwechsel erhalten | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › kein Objekt → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › unbekannte Basis → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › CSS-Text statt Farbe → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › Signalfarbe nicht änderbar → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › unbekannte Angabe → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › zu wenig Kontrast → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › Hintergrund schluckt Signalfarbe → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › zu langer Name → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › Kontrastbasis verlangt 7:1 → abgewiesen | `tests/darstellung/farbschemas.test.ts` |  |
| Prüfung von Profilfarben › gültiges Schema mit eigenen Bandfarben | `tests/darstellung/farbschemas.test.ts` |  |
| Anwenden › setzt Variablen, Attribute und Browserleiste; ein Wechsel hinterlässt keine Werte des vorherigen Schemas | `tests/darstellung/farbschemas.test.ts` |  |
| Anwenden › Startcache: nur gültige Auswahl und geprüfte Profildefinition | `tests/darstellung/farbschemas.test.ts` |  |
| Profilimport › ein gültiges Farbschema wird übernommen | `tests/darstellung/farbschemas.test.ts` |  |
| Profilimport › ein fehlerhaftes Farbschema sperrt das fachliche Profil nicht, sondern ergibt eine Warnung | `tests/darstellung/farbschemas.test.ts` |  |
| Profilimport › Profile ohne Farbschema laden unverändert | `tests/darstellung/farbschemas.test.ts` |  |

### `tests/kern.test.ts` (19)

Ziel: `tests/kern/ausgabe.test.ts`, `tests/kern/beispielmeldungen.test.ts`, `tests/kern/kennsaetze.test.ts`, `tests/kern/migration.test.ts`, `tests/kern/quellen.test.ts`, `tests/kern/validierung.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Fiktiver Datensatz Orkantief „Ilka“ › liegt vollständig vor | `tests/kern/beispielmeldungen.test.ts` |  |
| Fiktiver Datensatz Orkantief „Ilka“ › LEAD-Meldung_Bund_Koordinierungsstelle_2026-10-14T14-00_FIKTIV_Orkantief-Ilka.json: schemakonform, Quellen stimmig | `tests/kern/beispielmeldungen.test.ts` |  |
| Fiktiver Datensatz Orkantief „Ilka“ › LEAD-Meldung_HE_2026-10-14T10-15_FIKTIV_Orkantief-Ilka.json: schemakonform, Quellen stimmig | `tests/kern/beispielmeldungen.test.ts` |  |
| Fiktiver Datensatz Orkantief „Ilka“ › LEAD-Meldung_NI_2026-10-14T09-45_FIKTIV_Orkantief-Ilka.json: schemakonform, Quellen stimmig | `tests/kern/beispielmeldungen.test.ts` |  |
| Fiktiver Datensatz Orkantief „Ilka“ › LEAD-Meldung_NW_2026-10-14T10-00_FIKTIV_Orkantief-Ilka.json: schemakonform, Quellen stimmig | `tests/kern/beispielmeldungen.test.ts` |  |
| Fiktiver Datensatz Orkantief „Ilka“ › LEAD-Meldung_RP_2026-10-14T09-30_FIKTIV_Orkantief-Ilka.json: schemakonform, Quellen stimmig | `tests/kern/beispielmeldungen.test.ts` |  |
| Fiktiver Datensatz Orkantief „Ilka“ › LEAD-Meldung_ST_2026-10-14T11-00_FIKTIV_Orkantief-Ilka.json: schemakonform, Quellen stimmig | `tests/kern/beispielmeldungen.test.ts` |  |
| Fiktiver Datensatz Orkantief „Ilka“ › LEAD-Meldung_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json: schemakonform, Quellen stimmig | `tests/kern/beispielmeldungen.test.ts` |  |
| Schemaprüfung › meldet Fehler mit verständlichen Bezeichnungen | `tests/kern/validierung.test.ts` |  |
| Schemaprüfung › bezeichnet Freigabefelder über Platzhalter-Muster | `tests/kern/validierung.test.ts` |  |
| Migration › überführt das Altformat v2 | `tests/kern/migration.test.ts` |  |
| Migration › erkennt fremde Schemata | `tests/kern/migration.test.ts` |  |
| Quellen und Kennsätze › liest Einträge und Verweise | `tests/kern/quellen.test.ts` |  |
| Quellen und Kennsätze › findet fehlende und alte Kategorien | `tests/kern/quellen.test.ts` |  |
| Quellen und Kennsätze › akzeptiert Betreiberquellen (B) und ordnet Kategorien nach der Rangfolge | `tests/kern/quellen.test.ts` |  |
| Quellen und Kennsätze › liest Kennsätze | `tests/kern/kennsaetze.test.ts` |  |
| Quellen und Kennsätze › gibt Ausfüllhinweise ohne Absturz | `tests/kern/kennsaetze.test.ts` |  |
| Ausgabe › bildet Dateinamen nach der Vorlage des Profils | `tests/kern/ausgabe.test.ts` |  |
| Ausgabe › erzeugt eine Management Summary ohne Quellenverweise | `tests/kern/ausgabe.test.ts` |  |

### `tests/korrekturen-2026-10-20.test.ts` (52)

Herkunft: Review 20.10.2026. Ziel: `tests/anbieter/abbruch.test.ts`, `tests/anbieter/openai.test.ts`, `tests/dokumente/pdf.test.ts`, `tests/kern/quellen.test.ts`, `tests/kern/validierung.test.ts`, `tests/lagebild/redaktionscheck.test.ts`, `tests/pipeline/kurzfassung.test.ts`, `tests/pipeline/laufkosten.test.ts`, `tests/profil/manifest.test.ts`, `tests/profil/schemaeignung.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| F01: Quellenverweise terminieren für jede Eingabe › liest Einzelverweise und Bereiche in beide Richtungen | `tests/kern/quellen.test.ts` |  |
| F01: Quellenverweise terminieren für jede Eingabe › begrenzt Bereiche vorwärts und rückwärts auf 50 Nummern | `tests/kern/quellen.test.ts` |  |
| F01: Quellenverweise terminieren für jede Eingabe › bleibt bei Nummern ab 2^53 nicht hängen und meldet sie als Verweis | `tests/kern/quellen.test.ts` |  |
| F04: Schemaprüfung zählt nur eigene JSON-Schlüssel › zusätzliches Feld „constructor“ bei additionalProperties: false | `tests/kern/validierung.test.ts` |  |
| F04: Schemaprüfung zählt nur eigene JSON-Schlüssel › zusätzliches Feld „toString“ bei additionalProperties: false | `tests/kern/validierung.test.ts` |  |
| F04: Schemaprüfung zählt nur eigene JSON-Schlüssel › zusätzliches Feld „__proto__“ bei additionalProperties: false | `tests/kern/validierung.test.ts` |  |
| F04: Schemaprüfung zählt nur eigene JSON-Schlüssel › zusätzliches Feld „hasOwnProperty“ bei additionalProperties: false | `tests/kern/validierung.test.ts` |  |
| F04: Schemaprüfung zählt nur eigene JSON-Schlüssel › ein fehlendes Pflichtfeld „toString“ wird gemeldet | `tests/kern/validierung.test.ts` |  |
| F04: Schemaprüfung zählt nur eigene JSON-Schlüssel › properties und dependentRequired mit geerbten Namen | `tests/kern/validierung.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › name als Objekt: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › id als Zahl: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › version als Liste: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › leerer Name: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › sop.dateien als Zahl: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › sop.dateien als Text: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › anweisungen als Text: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › meldung.schema als Zahl: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › beispiele mit null: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › migrationen als Text: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › kodierleitfaden als Zahl: abgewiesen mit Befund, ohne Ausnahme | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › null bei optionalen Texten gilt wie eine fehlende Angabe | `tests/profil/manifest.test.ts` |  |
| F05: Profilmanifest mit falschen Datentypen › profil.json als Liste wird abgewiesen | `tests/profil/manifest.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › required als Text: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › properties null: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › unbekannter Typ: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › negative Länge: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › enum als Text: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › items als Zahl: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › leeres anyOf: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › multipleOf 0: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › zyklischer Verweis: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › Zyklus über allOf: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › Zyklus über $ref mit Nachbarschlüssel: lesbarer Fehler statt Ausnahme oder stiller Freigabe | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › zu tiefe Verschachtelung wird gemeldet | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › gültige Schemata mit dependentRequired und booleschen Teilschemata bleiben verwendbar | `tests/profil/schemaeignung.test.ts` |  |
| F06: Eignungsprüfung des Meldungsschemas › die Schemata der mitgelieferten Profile bleiben verwendbar | `tests/profil/schemaeignung.test.ts` |  |
| F07: Redaktionscheck wertet jede Frist eines Sachverhalts aus › findet die zweite, frühere Frist unabhängig von der Reihenfolge | `tests/lagebild/redaktionscheck.test.ts` |  |
| F08: Fingerabdruck der Management Summary › ändert sich mit der Herkunft der Angaben, nicht mit der Freigabe | `tests/pipeline/kurzfassung.test.ts` |  |
| F08: Fingerabdruck der Management Summary › ändert sich mit der Arbeitsanweisung der Kurzfassung | `tests/pipeline/kurzfassung.test.ts` |  |
| F09: Abbruch während der Wartezeit vor einem neuen Versuch › warte endet sofort bei bereits abgebrochenem Signal und räumt den Listener ab | `tests/anbieter/abbruch.test.ts` |  |
| F09: Abbruch während der Wartezeit vor einem neuen Versuch › OpenAI: Abbruch beim Lesen einer Fehlerantwort beendet sofort, ohne weiteren Abruf | `tests/anbieter/abbruch.test.ts` |  |
| F09: Abbruch während der Wartezeit vor einem neuen Versuch › Anthropic: Abbruch beim Lesen einer Fehlerantwort beendet sofort, ohne weiteren Abruf | `tests/anbieter/abbruch.test.ts` |  |
| F10: PDF bei falschem Listentyp › erzeugt das PDF mit sichtbarem Hinweis statt abzubrechen ("defekt") | `tests/dokumente/pdf.test.ts` |  |
| F10: PDF bei falschem Listentyp › erzeugt das PDF mit sichtbarem Hinweis statt abzubrechen ({"a":1}) | `tests/dokumente/pdf.test.ts` |  |
| F10: PDF bei falschem Listentyp › erzeugt das PDF mit sichtbarem Hinweis statt abzubrechen (42) | `tests/dokumente/pdf.test.ts` |  |
| F10: PDF bei falschem Listentyp › null als Sachverhalte bleibt ohne Hinweis | `tests/dokumente/pdf.test.ts` |  |
| F11: Kostenabdeckung eines Laufs › eine Stufe ohne Kostenangabe gilt als nicht erfasst, nicht als kostenlos | `tests/pipeline/laufkosten.test.ts` |  |
| F11: Kostenabdeckung eines Laufs › nur ein fehlender Schlüssel kostet sicher nichts | `tests/pipeline/laufkosten.test.ts` |  |
| F12: OpenAI-Schemakonvertierung macht optionale Felder wirklich nullable › optionales Feld mit enum erlaubt null und weiter die ursprünglichen Werte | `tests/anbieter/openai.test.ts` | feste gültige und ungültige Werte statt Math.random; Pflichtfeld und Zusatzfelder geprüft |
| F12: OpenAI-Schemakonvertierung macht optionale Felder wirklich nullable › optionales Feld mit const erlaubt null und weiter die ursprünglichen Werte | `tests/anbieter/openai.test.ts` | feste gültige und ungültige Werte statt Math.random; Pflichtfeld und Zusatzfelder geprüft |
| F12: OpenAI-Schemakonvertierung macht optionale Felder wirklich nullable › optionales Feld mit $ref erlaubt null und weiter die ursprünglichen Werte | `tests/anbieter/openai.test.ts` | feste gültige und ungültige Werte statt Math.random; Pflichtfeld und Zusatzfelder geprüft |
| F12: OpenAI-Schemakonvertierung macht optionale Felder wirklich nullable › optionales Feld mit anyOf erlaubt null und weiter die ursprünglichen Werte | `tests/anbieter/openai.test.ts` | feste gültige und ungültige Werte statt Math.random; Pflichtfeld und Zusatzfelder geprüft |

### `tests/korrekturen.test.ts` (19)

Herkunft: Review 18.10.2026. Ziel: `tests/anbieter/strom.test.ts`, `tests/kern/ausgabe.test.ts`, `tests/kern/validierung.test.ts`, `tests/kern/zeit.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| F04: Verweise mit Geschwisterbedingungen und boolesche Ziele › $ref plus allOf wie Ajv (1) | `tests/kern/validierung.test.ts` | unabhängiges Soll je Wert ergänzt |
| F04: Verweise mit Geschwisterbedingungen und boolesche Ziele › $ref plus allOf wie Ajv (7) | `tests/kern/validierung.test.ts` | unabhängiges Soll je Wert ergänzt |
| F04: Verweise mit Geschwisterbedingungen und boolesche Ziele › $ref plus allOf wie Ajv (12) | `tests/kern/validierung.test.ts` | unabhängiges Soll je Wert ergänzt |
| F04: Verweise mit Geschwisterbedingungen und boolesche Ziele › $ref plus allOf wie Ajv (5.5) | `tests/kern/validierung.test.ts` | unabhängiges Soll je Wert ergänzt |
| F04: Verweise mit Geschwisterbedingungen und boolesche Ziele › $ref auf false und true | `tests/kern/validierung.test.ts` |  |
| F11: strukturelle Gleichheit › wie Ajv: {"enum":[{"a":1,"b":{"c":[1,2]}}]} / {"b":{"c":[1,2]},"a":1} | `tests/kern/validierung.test.ts` | unabhängiges Soll je Fall ergänzt |
| F11: strukturelle Gleichheit › wie Ajv: {"enum":[{"a":[1,2]}]} / {"a":[2,1]} | `tests/kern/validierung.test.ts` | unabhängiges Soll je Fall ergänzt |
| F11: strukturelle Gleichheit › wie Ajv: {"const":{"x":1,"y":2}} / {"y":2,"x":1} | `tests/kern/validierung.test.ts` | unabhängiges Soll je Fall ergänzt |
| F11: strukturelle Gleichheit › wie Ajv: {"type":"array","uniqueItems":true} / [{"a":1,"b":2},{"b":2,"a":1}] | `tests/kern/validierung.test.ts` | unabhängiges Soll je Fall ergänzt |
| F11: strukturelle Gleichheit › wie Ajv: {"type":"array","uniqueItems":true} / [[1,2],[2,1]] | `tests/kern/validierung.test.ts` | unabhängiges Soll je Fall ergänzt |
| F05: ungültige Fristen › 31.02.2026 → null | `tests/kern/zeit.test.ts` |  |
| F05: ungültige Fristen › 29.02.2027 → null | `tests/kern/zeit.test.ts` |  |
| F05: ungültige Fristen › 01.13.2026 → null | `tests/kern/zeit.test.ts` |  |
| F05: ungültige Fristen › 10.10.2026 25:00 → null | `tests/kern/zeit.test.ts` |  |
| F05: ungültige Fristen › 10.10.2026 12:99 → null | `tests/kern/zeit.test.ts` |  |
| F05: ungültige Fristen › 00.10.2026 → null | `tests/kern/zeit.test.ts` |  |
| F05: ungültige Fristen › gültige Angaben bleiben | `tests/kern/zeit.test.ts` |  |
| F09: SSE unabhängig von Chunk-Grenzen › an jeder Position geteilt ergibt dasselbe | `tests/anbieter/strom.test.ts` | ausdrückliches Soll statt Ergebnis des Lesers |
| F13: CSV ohne Formelinterpretation › setzt vor Formelzeichen ein Apostroph, Zahlen bleiben | `tests/kern/ausgabe.test.ts` |  |

### `tests/kurzfassung.test.ts` (9)

Ziel: `tests/pipeline/kurzfassung.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Management Summary › leitet die Abschnitte aus den Analysefeldern des Profils ab | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › entfernt Quellenverweise und URLs | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › erkennt Änderungen am Inhalt, nicht an der Freigabe | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › baut eine konsolidierte Leitungsfassung mit Beurteilungen und frühester Frist | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › weist Bewertung & Tendenz bei einem Sachverhalt in einer eigenen Zeile aus | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › übernimmt alle Fristen vollständig, früheste zuerst, und kennzeichnet überfällige | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › kennzeichnet Entwürfe im Kopf und verschiebt Kurztitel bei falscher Anzahl nicht | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › gibt der KI eine Herkunftsliste ohne URLs mit und hält die Richtwerte konsistent | `tests/pipeline/kurzfassung.test.ts` |  |
| Management Summary › findet die früheste Frist | `tests/pipeline/kurzfassung.test.ts` |  |

### `tests/lagebild.test.ts` (13)

Ziel: `tests/lagebild/lagebild.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Lagebild: Einlesen › Beispiellage aus dem Profilpaket: sieben Meldungen, schemakonform | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Einlesen › gleiche Inhalte nur einmal, Fehler je Datei, fremdes Schema erkannt | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Einlesen › Schemaabweichung und Entwurf werden je Meldung geführt | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Auswertung › Stufen und Farben aus dem Schema, Sortierung nach Schwere | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Auswertung › Kennzahlen | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Auswertung › Meldestatus nach Kontaktliste, Erinnerung als mailto | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Auswertung › Redaktionscheck: Zeitfenster, abweichende Bewertungen, Nachlauf, Abschluss | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Auswertung › Mehrere Meldungen derselben Stelle werden als mögliche Fortschreibung gemeldet | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Auswertung › fehlende Kernaussage bei hoher Beurteilung | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Ausgabe › Rohtabelle generisch aus dem Schema, CSV mit Semikolon und BOM | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Ausgabe › Kopiervorlage: Word-Tabelle, Inhalte maskiert, nur zitierte Quellen | `tests/lagebild/lagebild.test.ts` |  |
| Lagebild: Ausgabe › schlankes Musterprofil ohne Tendenz und Land | `tests/lagebild/lagebild.test.ts` |  |
| Radarwerte als Klartext mit Achsen- und Stufenbezeichnung | `tests/lagebild/lagebild.test.ts` |  |

### `tests/modellwahl.test.ts` (3)

Ziel: `tests/pipeline/einstellungen.test.ts`, `tests/ui/modellwahl.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| mitModellwahl › überschreibt nur gewählte Stufen und lässt die Einstellungen unverändert | `tests/pipeline/einstellungen.test.ts` |  |
| KI-Erfassung › Modell für S1 abweichend wählen, nach S1 Protokoll exportieren, S2-Modell vor dem Start änderbar | `tests/ui/modellwahl.test.ts` | bedingtes Warten; zusätzlich: Schlüssel nicht im Laufprotokoll |
| KI-Erfassung › Aufwand je Stufe und Höchstzahl der Websuchen für einen Lauf wählen | `tests/ui/modellwahl.test.ts` | bedingtes Warten |

### `tests/oberflaeche.test.ts` (6)

Herkunft: Review 20.10.2026. Ziel: `tests/ui/app.test.ts`, `tests/ui/lagebild.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Übergabe aus dem Lagebild (F02) › übernimmt eine Übergabe unter dem eigenen Profil genau einmal, auch im StrictMode | `tests/ui/app.test.ts` | bedingtes Warten statt fester Pausen |
| Übergabe aus dem Lagebild (F02) › trägt Material aus Profil A nicht in Profil B und beim Zurückwechseln nicht erneut ein | `tests/ui/app.test.ts` | bedingtes Warten statt fester Pausen |
| Lagebild: Laden des gespeicherten Stands (F03, F13) › behält Meldungen, die vor Abschluss des Ladens hinzugefügt wurden, und führt sie mit dem Bestand zusammen | `tests/ui/lagebild.test.ts` | bedingtes Warten statt fester Pausen |
| Lagebild: Laden des gespeicherten Stands (F03, F13) › überschreibt bei einem Lesefehler den gespeicherten Stand nicht und bietet erneutes Laden an | `tests/ui/lagebild.test.ts` | bedingtes Warten statt fester Pausen |
| Start bei gestörtem Gerätespeicher (F13) › zeigt die mitgelieferten Profile und einen Hinweis, wenn importierte Profile nicht lesbar sind | `tests/ui/app.test.ts` | bedingtes Warten statt fester Pausen |
| Start bei gestörtem Gerätespeicher (F13) › meldet einen Lesefehler der Einstellungen sichtbar und arbeitet mit den Vorgaben weiter | `tests/ui/app.test.ts` | bedingtes Warten statt fester Pausen |

### `tests/openai.test.ts` (9)

Ziel: `tests/anbieter/openai.test.ts`, `tests/anbieter/preise.test.ts`, `tests/anbieter/verteiler.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| OpenAI: Anfrage › übersetzt System, Nachrichten, PDF, Aufwand, Werkzeuge und Schema | `tests/anbieter/openai.test.ts` |  |
| OpenAI: Anfrage › macht verschachtelte Schemata streng | `tests/anbieter/openai.test.ts` |  |
| OpenAI: Antwort › liest Text, Zitate, Suchen, Nutzung und Kosten aus dem Strom | `tests/anbieter/openai.test.ts` |  |
| OpenAI: Antwort › meldet abgeschnittene Antworten als max_tokens | `tests/anbieter/openai.test.ts` |  |
| OpenAI: Antwort › wiederholt bei 429, bricht bei fehlendem Guthaben und falschem Schlüssel mit deutscher Meldung ab | `tests/anbieter/openai.test.ts` | gefälschte Uhr; Wartezeit geprüft |
| OpenAI: Antwort › stellt die Anfrage nach einem Stromabbruch neu | `tests/anbieter/openai.test.ts` | gefälschte Uhr; Wartezeit geprüft |
| OpenAI: Antwort › erkennt Ablehnungen | `tests/anbieter/openai.test.ts` |  |
| Verteiler › wählt den Anbieter nach dem Modell und verlangt den passenden Schlüssel | `tests/anbieter/verteiler.test.ts` | eigene Testanfrage statt der Anfrage aus den OpenAI-Tests |
| Verteiler › kennt OpenAI-Preise | `tests/anbieter/preise.test.ts` |  |

### `tests/pdf.test.ts` (6)

Ziel: `tests/dokumente/pdf.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| PDF mit Lagenradar › zeichnet das Radar als Grafik neben die Achsenwerte | `tests/dokumente/pdf.test.ts` |  |
| PDF mit Lagenradar › zeichnet offene Achsen ohne Absturz und ohne Werte | `tests/dokumente/pdf.test.ts` |  |
| Freigabe am Ende und gegliederter Bewertungstext › setzt Freigabe & Versand zwischen Quellen und Entstehung, nicht in den Kopf | `tests/dokumente/pdf.test.ts` |  |
| Freigabe am Ende und gegliederter Bewertungstext › gliedert Abschnitte des Bewertungstexts mit Zeilen und Absätzen | `tests/dokumente/pdf.test.ts` |  |
| Gegliederte Analysefelder › setzt Absätze vor Schlüsselsätzen und Zeilen vor Aufzählungen und kurzen Aspektbegriffen | `tests/dokumente/pdf.test.ts` |  |
| Gegliederte Analysefelder › übernimmt die Gliederung in Kopiervorlage und PDF | `tests/dokumente/pdf.test.ts` |  |

### `tests/pipeline.test.ts` (32)

Ziel: `tests/pipeline/eingangsquellen.test.ts`, `tests/pipeline/json.test.ts`, `tests/pipeline/kontext.test.ts`, `tests/pipeline/material.test.ts`, `tests/pipeline/nachbearbeitung.test.ts`, `tests/pipeline/stufen.test.ts`, `tests/pipeline/verdichtung.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Kontext aus dem Profil › liest Ereignisarten und ordnet SOPs zu | `tests/pipeline/kontext.test.ts` |  |
| Kontext aus dem Profil › ersetzt alle Platzhalter der Arbeitsanweisung und hängt den Ausgabevertrag an | `tests/pipeline/kontext.test.ts` |  |
| Kontext aus dem Profil › setzt die Fassung des Kodierleitfadens aus dem Profil und gleicht SOP-Kennungen ab | `tests/pipeline/kontext.test.ts` |  |
| Kontext aus dem Profil › löst frühere SOP-IDs gespeicherter Läufe auf | `tests/pipeline/kontext.test.ts` |  |
| Kontext aus dem Profil › Verdichtung: Profilanweisung ohne offene Platzhalter, Ersatzfassung ohne Altregeln | `tests/pipeline/kontext.test.ts` |  |
| Material › liest DOCX-Text und erkennt URLs | `tests/pipeline/material.test.ts` |  |
| Material › legt PDFs als Dokumentblock bei und URLs in den Nutzertext | `tests/pipeline/material.test.ts` |  |
| JSON aus Antworten › trennt Kurzantwort und letzten JSON-Block | `tests/pipeline/json.test.ts` |  |
| Pipeline S1–S3 mit Attrappe › S1 liefert einen bereinigten Vorschlag mit strukturierter Ausgabe | `tests/pipeline/stufen.test.ts` |  |
| Pipeline S1–S3 mit Attrappe › S2 und S3: Entwurf wird nachbearbeitet und ist schemakonform | `tests/pipeline/stufen.test.ts` |  |
| Pipeline S1–S3 mit Attrappe › S3 repariert Schemafehler höchstens zweimal | `tests/pipeline/stufen.test.ts` |  |
| Pipeline S1–S3 mit Attrappe › protokolliert PDFs ohne Base64 und summiert Kosten | `tests/pipeline/stufen.test.ts` |  |
| Verdichtung von Eingangsmeldungen › erkennt Meldungen anderer Stellen als Eingang und die eigene als Vormeldung | `tests/pipeline/material.test.ts` |  |
| Verdichtung von Eingangsmeldungen › verdichtet ohne Websuche, mit t0 aus den Eingängen und verbindlicher Gliederung | `tests/pipeline/verdichtung.test.ts` |  |
| Abgeschnittene Antworten und t0 › vervollständigt eine an der Token-Grenze abgeschnittene Meldung ohne neue Recherche | `tests/pipeline/stufen.test.ts` |  |
| Abgeschnittene Antworten und t0 › übernimmt einen im Auftrag vorgegebenen t0 in S1 | `tests/pipeline/stufen.test.ts` |  |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › ruft S1 mit hohem Aufwand und 16 000 Ausgabetoken auf | `tests/pipeline/stufen.test.ts` | umbenannt in 0.4.25 (fa19eb8): „ruft S1 mit hohem Aufwand auf (Ausgabegrenze siehe „S1-Ausgabegrenze“, 0.4.25)“; in 0.7.13: „ruft S1 mit dem Vorgabeaufwand auf, seit 0.7.13 „mittel“ (Ausgabegrenze siehe „S1-Ausgabegrenze“, 0.4.25)“ |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › Verdichtung: setzt einen t0 weit nach dem jüngsten Eingang auf den Eingang zurück und sagt es | `tests/pipeline/verdichtung.test.ts` |  |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › Verdichtung: setzt einen t0 vor dem jüngsten Eingang ebenfalls zurück | `tests/pipeline/verdichtung.test.ts` |  |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › Verdichtung: lässt einen t0 kurz nach dem jüngsten Eingang stehen | `tests/pipeline/verdichtung.test.ts` |  |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › Verdichtung: ein im Auftrag vorgegebener t0 geht der Absicherung vor | `tests/pipeline/verdichtung.test.ts` |  |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › Erfassung ohne Eingänge: t0 aus S1 bleibt unverändert | `tests/pipeline/stufen.test.ts` | umbenannt in 0.4.28 (4166181): „Erfassung ohne Eingänge: ein t0 aus S1 am heutigen Stichtag vor der aktuellen Zeit bleibt unverändert“ |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › übernimmt eine Prüffrage aus S1 ohne Vorgabe im Auftrag nur als Vorschlag | `tests/pipeline/stufen.test.ts` |  |
| S1-Vorgaben, t0-Absicherung und Prüffrage (0.4.19) › behält die geschärfte Prüffrage, wenn der Auftrag eine nennt | `tests/pipeline/stufen.test.ts` |  |
| Quellenprüfung der Eingangsmeldungen › verlangt je Eingang einen eigenen A-Eintrag und unterscheidet ähnliche Stellen | `tests/pipeline/eingangsquellen.test.ts` |  |
| Quellenprüfung der Eingangsmeldungen › trennt zwei Zeitstände derselben Stelle über die Uhrzeit | `tests/pipeline/eingangsquellen.test.ts` |  |
| Gleichnamige Dateien › erhalten im Material eindeutige Namen, gleiche Inhalte entfallen | `tests/pipeline/material.test.ts` |  |
| Gleichnamige Dateien › behält beim ZIP-Import den Pfad im Archiv | `tests/pipeline/material.test.ts` |  |
| Meldungsidentität (F03) und eigene Stelle (F07) › setzt Land und meldende Stelle eines KI-Entwurfs auf die eigene Stelle und meldet die Korrektur | `tests/pipeline/nachbearbeitung.test.ts` |  |
| Meldungsidentität (F03) und eigene Stelle (F07) › erkennt die eigene Stelle nur exakt oder über hinterlegte Aliasnamen | `tests/pipeline/material.test.ts` |  |
| Rollenwahl bei der Übergabe › setzt die gewählte Rolle verbindlich und begründet unmögliche Rollen | `tests/pipeline/material.test.ts` |  |
| Rollenwahl bei der Übergabe › protokolliert gewählte Rollen im Lauf | `tests/pipeline/material.test.ts` |  |

### `tests/profilansicht.test.ts` (21)

Ziel: `tests/profil/profilansicht.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Anzeigetitel und Versions-Tags › alle 34 Fachzeilen: Kennung und Name ohne Version, Version genau einmal im Tag | `tests/profil/profilansicht.test.ts` || umbenannt in „alle 35 Fachzeilen …“ (Profil 1.37.0, Baustein C18, BB-2026-W45-01) |
| Anzeigetitel und Versions-Tags › Teil A trägt „gilt immer“, fehlende Version „ohne Version“; der Nachweis bleibt unverändert | `tests/profil/profilansicht.test.ts` |  |
| Anzeigetitel und Versions-Tags › Anzahl und Gruppenhinweis nennen die Inhaltsgerüste | `tests/profil/profilansicht.test.ts` |  |
| Steckbrief und Lesetext › Steckbrief aus dem Kopf, Lesetext ohne Überschrift und YAML | `tests/profil/profilansicht.test.ts` |  |
| Lesedokumente › Beispielprofil: SOP-Übersicht und -Verlauf, Profilverlauf; SOP-Übersicht mit Fassung der Sammelmappe | `tests/profil/profilansicht.test.ts` |  |
| Lesedokumente › Musterprofil: nur vorhandene Dateien; ein Paket ohne Zusatzdokumentation bleibt gültig | `tests/profil/profilansicht.test.ts` |  |
| Arbeitsanweisungen und Kodierleitfaden › Beispielprofil: vier Dokumente aus dem Paket, Reihenfolge, Zweck und eigene Fassung aus dem Kopf | `tests/profil/profilansicht.test.ts` |  |
| Arbeitsanweisungen und Kodierleitfaden › dokumentFassung liest nur den ersten Absatz nach der Überschrift | `tests/profil/profilansicht.test.ts` |  |
| Arbeitsanweisungen und Kodierleitfaden › Musterprofil: Erfassung und Kodierleitfaden ohne Fassung, Verdichtung und Kurzfassung als Standardfassung der App | `tests/profil/profilansicht.test.ts` |  |
| Arbeitsanweisungen und Kodierleitfaden › Inhaltsverzeichnis: Überschriften der Ebenen 2 und 3, ohne Codeblöcke; Kodierleitfaden mit D1–D8 | `tests/profil/profilansicht.test.ts` |  |
| Arbeitsanweisungen und Kodierleitfaden › Inhaltsverzeichnis entspricht der Reihenfolge der Überschriften im gerenderten Text | `tests/profil/profilansicht.test.ts` |  |
| Arbeitsanweisungen und Kodierleitfaden › Platzhalter mit Bereich und Punkt werden hervorgehoben, aber nicht ersetzt | `tests/profil/profilansicht.test.ts` |  |
| Links › Pfade werden relativ aufgelöst und dürfen das Paket nicht verlassen | `tests/profil/profilansicht.test.ts` |  |
| Links › Ziele: SOP, Lesedokument, nicht im Paket, extern, ungültig | `tests/profil/profilansicht.test.ts` |  |
| Katalogsuche › findet über Kennung, Name, frühere Kennung und frühere ID | `tests/profil/profilansicht.test.ts` |  |
| Markdown-Darstellung › Tabellen als Tabelle, kein rohes HTML, keine Bilder, Links nach Ziel | `tests/profil/profilansicht.test.ts` |  |
| Markdown-Darstellung › alle SOPs und Lesedokumente lassen sich aufbereiten, ohne Pipe-Tabellen zu hinterlassen | `tests/profil/profilansicht.test.ts` |  |
| Einbettung › SOP-README und Verläufe sind eingebettet, Lesefassung und Archiv nicht | `tests/profil/profilansicht.test.ts` |  |
| Alle unter „Profile“ lesbaren Markdown-Texte › lead-beispiel: SOPs, Arbeitsgrundlagen und Dokumentation erscheinen formatiert, ohne Markdown-Reste | `tests/profil/profilansicht.test.ts` |  |
| Alle unter „Profile“ lesbaren Markdown-Texte › muster: SOPs, Arbeitsgrundlagen und Dokumentation erscheinen formatiert, ohne Markdown-Reste | `tests/profil/profilansicht.test.ts` |  |
| Alle unter „Profile“ lesbaren Markdown-Texte › der Renderer ist fest eingebunden und wird nicht nachgeladen | `tests/profil/profilansicht.test.ts` |  |

### `tests/profile.test.ts` (23)

Ziel: `tests/profil/profile.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Beispielprofil LEAD › lädt ohne Fehler und ohne Warnungen | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › lädt Teil A, 17 SOPs und 17 Bausteine aus je einer Datei in Katalogreihenfolge | `tests/profil/profile.test.ts` || umbenannt in „… 17 SOPs und 18 Bausteine …“ (Profil 1.37.0, Baustein C18, BB-2026-W45-01) |
| Beispielprofil LEAD › gliedert jede SOP und jeden Baustein nach demselben Schema | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › führt Bausteine aus Teil C ohne eigene Ereignisart | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › Lesefassung und README passen zu den Einzeldateien | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › SOP-Dateien enthalten keine nummerierten Quellenverweise (dem Quellenverzeichnis der Meldung vorbehalten, A.10.1) | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › meldet Text vor dem ersten Anker und doppelte SOP-Kennungen | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › kennt die Quellenkategorien A/B/W/M/P in dieser Rangfolge | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › jede Ereignisart des Schemas hat eine SOP | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › ersetzt alle Platzhalter der Arbeitsanweisung | `tests/profil/profile.test.ts` |  |
| Beispielprofil LEAD › eine leere Meldung ist als Entwurf schemakonform | `tests/profil/profile.test.ts` |  |
| Musterprofil › lädt mit eigenem Schema ohne Länderliste | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › leere Schritte verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › fehlende Rolle verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › falsch typisierte Rolle verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › Radar ohne max verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › Felder kein Objekt verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › ungültiger Ausdruck in der Gliederung verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › Gliederung mit falschem kurzlabel verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › Quellenkategorie mit mehreren Buchstaben verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › Rangfolge mit unbekannter Kategorie verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › Rangfolge ohne alle Kategorien verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |
| Strukturprüfung der Darstellungsdatei › Rangfolge mit doppelter Kategorie verhindert die Aktivierung mit verständlichem Fehler | `tests/profil/profile.test.ts` |  |

### `tests/redaktionscheck-oberflaeche.test.ts` (6)

Herkunft: Redaktionscheck-Review 20.10.2026. Ziel: `tests/ui/redaktionscheck.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| RC02: eine Frist wird nach Ablauf ohne Dateiänderung neu eingestuft | `tests/ui/redaktionscheck.test.ts` | bedingtes Warten statt fester Pausen |
| RC02: ein Stichtag hält die Einstufung fest und wird gespeichert | `tests/ui/redaktionscheck.test.ts` | bedingtes Warten statt fester Pausen |
| RV01: Uhrzeit der Ausgabe macht aus „Tag der Ausgabe“ eine eindeutige Einstufung und wird gespeichert | `tests/ui/redaktionscheck.test.ts` | bedingtes Warten statt fester Pausen |
| RV04, RV06: Übersicht nach Einstufung, Abdeckung und Sprungmarken mit Trefferzahl | `tests/ui/redaktionscheck.test.ts` | bedingtes Warten statt fester Pausen |
| RV05: vom Befund zur Meldung in der Liste, ohne die Meldungsmaske zu berühren | `tests/ui/redaktionscheck.test.ts` | bedingtes Warten statt fester Pausen |
| RV07: Redaktionsbericht und präzise Exportbeschriftungen | `tests/ui/redaktionscheck.test.ts` | bedingtes Warten statt fester Pausen |

### `tests/redaktionscheck.test.ts` (38)

Herkunft: Redaktionscheck-Review 20.10.2026. Ziel: `tests/lagebild/redaktionscheck.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| RC03: Uhrzeiten in Fristen › „21.10.2026 08:00“ ergibt 08:00 | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › „21.10.2026, 08:00“ ergibt 08:00 | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › „21.10.2026 um 08:00 Uhr“ ergibt 08:00 | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › „21.10.2026 um 8 Uhr“ ergibt 08:00 | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › „21.10.2026 8.00 Uhr“ ergibt 08:00 | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › reine Datumsangabe gilt bis Tagesende und ist als solche gekennzeichnet | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › eine nicht zuzuordnende Zeitangabe wird nicht geraten, sondern gemeldet | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › ungültige Uhrzeiten bleiben ungültig | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › ein Folgedatum oder ein Betrag wird nicht als Uhrzeit gelesen | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC03: Uhrzeiten in Fristen › „24 Uhr“ ist das Tagesende | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC08: Zeitzone des Profils statt Gerätezeit › dieselbe Berliner Frist ergibt auf Geräten in verschiedenen Zonen denselben Zeitpunkt | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC08: Zeitzone des Profils statt Gerätezeit › Tagesüberlauf am Monatsende auch an einem Umstellungssonntag | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC08: Zeitzone des Profils statt Gerätezeit › Sommerzeitwechsel: doppelte Stunde nimmt die frühere, ausgefallene wird vorgeschoben | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › eine Frist wird mit fortschreitendem Prüfzeitpunkt als abgelaufen eingestuft | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › Frist 12:00 vor Ausgabe 15:00 am selben Tag ist zeitkritisch | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › Frist zeitgleich mit der Ausgabe wird als zeitgleich und prüfbedürftig gemeldet | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › ohne Uhrzeit der Ausgabe gibt eine Frist am Ausgabetag keine grüne Entwarnung | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › Frist ohne Uhrzeit am Ausgabetag bleibt zu klären | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › späte Frist: eng formulierte Entwarnung | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › eine nicht lesbare Ausgabe ergibt keine stille Entwarnung | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC02, RV01: Prüfzeitpunkt und nächste Ausgabe mit Uhrzeit › der Prüfstand nennt Zeitpunkte und Zeitzone | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC04: leere oder offene Kennsätze › leerer Abschluss ist kein Abschluss und verdeckt weder Kern- noch Nachlaufhinweis | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC04: leere oder offene Kennsätze › „Abschluss im Lagebild: nein“ gilt nicht als Abschluss | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC04: leere oder offene Kennsätze › „Abschluss im Lagebild: offen“ gilt nicht als Abschluss | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC04: leere oder offene Kennsätze › „Abschluss im Lagebild: nicht abgeschlossen“ gilt nicht als Abschluss | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC04: leere oder offene Kennsätze › „Abschluss im Lagebild: kein Abschluss, Lage dauert an“ gilt nicht als Abschluss | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC04: leere oder offene Kennsätze › ein inhaltlicher Abschluss bleibt Abschluss | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC04: leere oder offene Kennsätze › leere Neubewertung wird erkannt | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC05: nicht prüfbare Quellenverweise › [Q1] mit unlesbarem Quellenverzeichnis erscheint als nicht prüfbar | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC05: nicht prüfbare Quellenverweise › ohne Verweise bleibt das unlesbare Verzeichnis ein nachrangiger Hinweis | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC06: unterschiedliche und gegenläufige Tendenzen › Stabilisierung und Verschärfung: unterschiedlich, nicht gegenläufig | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC06: unterschiedliche und gegenläufige Tendenzen › Entspannung und Verschärfung: gegenläufig und gezählt | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC07: eine Schwellenregel für Kennzahlen und Redaktionscheck › ohne beurteilung_hoch prüft der Check dieselben Stufen wie die Kennzahlen und sagt das | `tests/lagebild/redaktionscheck.test.ts` |  |
| RC07: eine Schwellenregel für Kennzahlen und Redaktionscheck › das Beispielprofil behält seine ausdrücklichen Stufen | `tests/lagebild/redaktionscheck.test.ts` |  |
| RV04, RV06: Zählung und Abdeckung › jede gezählte Zahl ergibt sich aus der Befundliste | `tests/lagebild/redaktionscheck.test.ts` |  |
| RV04, RV06: Zählung und Abdeckung › nicht konfigurierte Regeln und fremde Schemata werden ausgewiesen | `tests/lagebild/redaktionscheck.test.ts` |  |
| RV03, RV07: Textbaustein und Redaktionsbericht › der Baustein nennt Sachverhalt und Stand je Aussage | `tests/lagebild/redaktionscheck.test.ts` |  |
| RV03, RV07: Textbaustein und Redaktionsbericht › der Bericht enthält Prüfstand, Profil, Meldungen mit Kennung und alle Befunde | `tests/lagebild/redaktionscheck.test.ts` |  |

### `tests/sop-integration.test.ts` (41)

Ziel: `tests/profil/sop-integration.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| SOP-Integration laut SOP-Übersicht › die Übersicht nennt 17 Dach-SOPs und 17 Bausteine | `tests/profil/sop-integration.test.ts` || umbenannt in „… 17 Dach-SOPs und 18 Bausteine“ (Profil 1.37.0, Baustein C18, BB-2026-W45-01) |
| SOP-Integration laut SOP-Übersicht › B01 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B02 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B03 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B04 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B05 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B06 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B07 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B08 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B09 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B10 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B11 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B12 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B13 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B14 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B15 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B16 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › B17 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C01 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C02 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C03 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C04 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C05 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C06 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C07 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C08 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C09 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C10 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C11 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C12 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C13 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C14 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C15 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C16 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › C17 ist geladen, im S1-Schema und -Katalog und geht an S2 | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › gliedert die Auswahl in Dach-SOPs und vier Leseblöcke; Teil A ist gemeinsam | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › Ereigniswechsel ergänzt Dach-SOPs und lässt Bausteine stehen | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › frühere Kennungen bleiben auflösbar (N02 → C11, N13 → C17, 08 → B08) | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › leere Menge beigefügter SOPs lässt nichts durch (SOP-CODE-01) | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › Nachweis = beigefügte SOPs, unabhängig vom Antwortformat; Abweichungen als Hinweis (SOP-CODE-02) | `tests/profil/sop-integration.test.ts` |  |
| SOP-Integration laut SOP-Übersicht › Lagebild-Tabelle und CSV führen die SOP-Angabe der Entstehung | `tests/profil/sop-integration.test.ts` |  |

### `tests/standardwerte-testreihe.test.ts` (13)

Herkunft: Testreihe 20.10.2026 (0.4.21). Ziel: `tests/kern/kennsaetze.test.ts`, `tests/pipeline/nachbearbeitung.test.ts`, `tests/pipeline/schaetzung.test.ts`, `tests/pipeline/stufen.test.ts`, `tests/pipeline/vorgaben.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Vorgaben nach der Testreihe › Erfassung mit Opus in App und Beispielprofil, S1 bleibt Haiku mit hohem Aufwand | `tests/pipeline/vorgaben.test.ts` | umbenannt in 0.7.13: „Erfassung mit Opus in App und Beispielprofil, S1 seit 0.7.13 Sonnet mit mittlerem Aufwand“ |
| Lagenradar an der vorgesehenen Stelle › verschiebt ein eine Ebene zu hoch abgelegtes Radar und meldet es | `tests/pipeline/nachbearbeitung.test.ts` |  |
| Lagenradar an der vorgesehenen Stelle › überschreibt keinen vorhandenen Radarwert und lässt Nicht-Objekte stehen | `tests/pipeline/nachbearbeitung.test.ts` |  |
| Lagenradar an der vorgesehenen Stelle › die Nachbearbeitung macht den Entwurf ohne Reparaturaufruf schemakonform | `tests/pipeline/nachbearbeitung.test.ts` |  |
| Gescheiterter Abruf der Auftrags-URL › ordnet Abruffehler den Auftrags-URLs zu (Schrägstrich, Anker, je URL einmal) | `tests/pipeline/stufen.test.ts` |  |
| Gescheiterter Abruf der Auftrags-URL › warnt im Ergebnis, wenn die Seite aus dem Auftrag nicht abrufbar war | `tests/pipeline/stufen.test.ts` |  |
| Gescheiterter Abruf der Auftrags-URL › warnt nicht bei Abruffehlern anderer Seiten | `tests/pipeline/stufen.test.ts` |  |
| Kennsätze im Fließtext › erkennt Kennsätze mitten in einer Zeile | `tests/kern/kennsaetze.test.ts` |  |
| Kennsätze im Fließtext › meldet sie als Ausfüllhinweis | `tests/kern/kennsaetze.test.ts` |  |
| Schätzung von Dauer und Kosten › nutzt Messwerte für gemessene Kombinationen | `tests/pipeline/schaetzung.test.ts` |  |
| Schätzung von Dauer und Kosten › rechnet nicht gemessene Modelle über den Preis hoch, ohne Dauer | `tests/pipeline/schaetzung.test.ts` |  |
| Schätzung von Dauer und Kosten › enthält nur Modelle mit Preisangabe und plausible Spannen | `tests/pipeline/schaetzung.test.ts` | prüft jetzt tatsächlich Ausgabepreis, Art, Aufwand und Spannen |
| Schätzung von Dauer und Kosten › zeigt die Schätzung je Stufe nach Modell und Aufwand an | `tests/pipeline/schaetzung.test.ts` |  |

### `tests/validierung.test.ts` (2)

Ziel: `tests/kern/validierung.test.ts`, `tests/profil/schemaeignung.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| eval-freier Schemaprüfer gegen Ajv › fällt bei allen Varianten dasselbe Urteil | `tests/kern/validierung.test.ts` | benannte Varianten mit unabhängigem Soll; Referenzprüfer mit ownProperties |
| eval-freier Schemaprüfer gegen Ajv › erkennt unbrauchbare Schemata | `tests/profil/schemaeignung.test.ts` |  |

### `tests/vergleich.test.ts` (5)

Ziel: `tests/pipeline/vergleich.test.ts`

| Test | Neue Datei | Änderung |
|---|---|---|
| Vergleich mit Referenzfassung › gleiche Fassung: volle Übereinstimmung je Achse | `tests/pipeline/vergleich.test.ts` |  |
| Vergleich mit Referenzfassung › zählt Abweichungen je Achse, offene Achsen und unterschiedliche Bewertungen | `tests/pipeline/vergleich.test.ts` |  |
| Vergleich mit Referenzfassung › ordnet mehrere Sachverhalte nach Bezeichnung zu, auch in anderer Reihenfolge | `tests/pipeline/vergleich.test.ts` |  |
| Vergleich mit Referenzfassung › bildet bei fremden Einzelsachverhalten kein Paar und zählt leere Bewertungen nicht als Übereinstimmung | `tests/pipeline/vergleich.test.ts` |  |
| Vergleich mit Referenzfassung › übernimmt eine manuelle Zuordnung statt der automatischen | `tests/pipeline/vergleich.test.ts` |  |

## Neue Tests

| Test | Datei |
|---|---|
| SSE: Ende und Zeilenenden › gibt ein Ereignis ohne abschließende Leerzeile nicht aus, bis sie folgt | `tests/anbieter/strom.test.ts` |
| SSE: Ende und Zeilenenden › liest LF, CRLF und CR gleich, auch mit mehrzeiligen Daten und ohne Ereignisnamen | `tests/anbieter/strom.test.ts` |
| UTF-8 über Bytegrenzen › Anthropic: Text bleibt bei jeder Teilung innerhalb eines Zeichens unverändert | `tests/anbieter/strom.test.ts` |
| UTF-8 über Bytegrenzen › OpenAI: Text bleibt bei jeder Teilung innerhalb eines Zeichens unverändert | `tests/anbieter/strom.test.ts` |
| Anthropic: Wiederholungen und Abbruch › wiederholt nach Netzwerkfehlern mit 2 s und 4 s Pause und liefert dann die Antwort | `tests/anbieter/vertrag.test.ts` |
| Anthropic: Wiederholungen und Abbruch › gibt nach drei Wiederholungen bei dauerhaftem Netzwerkfehler mit verständlicher Meldung auf | `tests/anbieter/vertrag.test.ts` |
| Anthropic: Wiederholungen und Abbruch › wartet bei Überlastung ohne retry-after 4 s, 8 s, 16 s und meldet danach den Status | `tests/anbieter/vertrag.test.ts` |
| Anthropic: Wiederholungen und Abbruch › folgt retry-after und begrenzt es auf 60 s | `tests/anbieter/vertrag.test.ts` |
| Anthropic: Wiederholungen und Abbruch › wiederholt einen abgelehnten Schlüssel nicht | `tests/anbieter/vertrag.test.ts` |
| Anthropic: Wiederholungen und Abbruch › ruft bei bereits abgebrochenem Signal gar nicht erst ab | `tests/anbieter/vertrag.test.ts` |
| Anthropic: Wiederholungen und Abbruch › beendet die Wartezeit vor dem nächsten Versuch sofort beim Abbruch | `tests/anbieter/vertrag.test.ts` |
| Anthropic: Wiederholungen und Abbruch › bricht einen laufenden Strom ab, ohne neu anzufragen | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › wiederholt nach Netzwerkfehlern mit 2 s und 4 s Pause und liefert dann die Antwort | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › gibt nach drei Wiederholungen bei dauerhaftem Netzwerkfehler mit verständlicher Meldung auf | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › wartet bei Überlastung ohne retry-after 4 s, 8 s, 16 s und meldet danach den Status | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › folgt retry-after und begrenzt es auf 60 s | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › wiederholt einen abgelehnten Schlüssel nicht | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › ruft bei bereits abgebrochenem Signal gar nicht erst ab | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › beendet die Wartezeit vor dem nächsten Versuch sofort beim Abbruch | `tests/anbieter/vertrag.test.ts` |
| OpenAI: Wiederholungen und Abbruch › bricht einen laufenden Strom ab, ohne neu anzufragen | `tests/anbieter/vertrag.test.ts` |
| OpenAI: fehlendes Guthaben › wiederholt 429 mit insufficient_quota nicht | `tests/anbieter/vertrag.test.ts` |
| Modellbewertung: Schemata › alle Fälle entsprechen fall.schema.json und verweisen nur auf vorhandene, fiktive Dateien | `tests/evaluation/schemata.test.ts` |
| Modellbewertung: Schemata › die Bewertung verlangt alle Kriterien, Noten 1–5 und Begründungen | `tests/evaluation/schemata.test.ts` |
| Modellbewertung: Schemata › vorhandene Ergebnisse entsprechen dem Bewertungsschema | `tests/evaluation/schemata.test.ts` |
| Modellbewertung: Schemata › zusammengefasste Auswertungen einer Erprobung enthalten keine Kennungen, Dateinamen oder Eingangsbefunde | `tests/evaluation/schemata.test.ts` |
| Modellbewertung: Schemata › Auswertungen der KI-Gegenprüfung enthalten keine Laufkennungen, nennen Plan und Eingabedatensatz und haben einen Bericht | `tests/evaluation/schemata.test.ts` |
| Modellbewertung: Schemata › enthält keine API-Schlüssel | `tests/evaluation/schemata.test.ts` |
| KI-Gegenprüfung: Werkzeug, eingebettete Daten und Plan › Kodierhilfe und Fallmaterial sind aktuell aus den Teilnahmedateien übernommen | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Werkzeug, eingebettete Daten und Plan › enthält keine Referenz, Begründungen der Referenz und keine KI-Entwürfe, aber alle zwölf Messfälle | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Werkzeug, eingebettete Daten und Plan › Systemtext und Nutzertexte stehen wörtlich im Plan | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Werkzeug, eingebettete Daten und Plan › der Plan nennt die Prüfsummen von Werkzeug und Auswertungsskript | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Werkzeug, eingebettete Daten und Plan › Modelle und Aufwand gleichen dem Plan und dem Auswertungsskript | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Werkzeug, eingebettete Daten und Plan › trägt Hinweisband nach Grunddesign und keinen Schlüssel im Quelltext | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Anfragen, Antworten, Kosten › baut je Anbieter die Anfrage mit Modell, Aufwand und strengem Schema; der Schlüssel steht nur in den Kopfzeilen | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Anfragen, Antworten, Kosten › liest Text, Nutzung und Abbruch an der Ausgabegrenze je Anbieter | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Anfragen, Antworten, Kosten › prüft das Ausgabeformat; ein widersprüchliches „geaendert“ ist ein Befund, der Wert gilt | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Anfragen, Antworten, Kosten › SHA-256 des Werkzeugs gleicht Node | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Anfragen, Antworten, Kosten › prüft den Eingabedatensatz | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Lauf mit simulierten Antworten › hält an der Kostenbremse, setzt fort, erledigt alle Aufrufe und exportiert ohne Schlüssel | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Lauf mit simulierten Antworten › hält bei einem nicht wiederholbaren HTTP-Fehler an und wiederholt 429 | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Eingabedatensatz › übernimmt selbst kodierte und geprüfte Messfälle, ohne Übung, Kennung, Zeiten und Reihenfolge; Widersprüche werden herausgenommen | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Kennzahlen und Deutung an konstruierten Fällen › Modalwert mit „offen“ als Kategorie, ohne Wert bei Gleichstand | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Kennzahlen und Deutung an konstruierten Fällen › KI setzt alle Werte auf die Referenz und kodiert allein ebenso: Verbesserung durch Übernahme (B) | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Kennzahlen und Deutung an konstruierten Fällen › KI behält alle Werte: keine Verbesserung (D), Alpha unverändert | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Kennzahlen und Deutung an konstruierten Fällen › KI behält richtige menschliche Werte gegen die eigene falsche Sicht: prüft eigenständig (A) | `tests/evaluation/gegenpruefung.test.ts` |
| KI-Gegenprüfung: Kennzahlen und Deutung an konstruierten Fällen › weist Exporte mit anderem Eingabedatensatz oder anderem Modell ab | `tests/evaluation/gegenpruefung.test.ts` |
| API-Schlüssel je Anbieter › werden je Anbieter getrennt gesetzt, gelesen und gelöscht und nie mit den Einstellungen gespeichert | `tests/pipeline/einstellungen.test.ts` |
| Zwischenstand je Profil › schreibt eine noch ausstehende Änderung beim Profilwechsel unter das bisherige Profil und stellt sie dort wieder her | `tests/ui/app.test.ts` |
| Lagebild: Schreibfehler des Gerätespeichers › zeigt einen vollen Speicher als Fehler, behält den gespeicherten Stand und arbeitet im Fenster weiter | `tests/ui/lagebild.test.ts` |

Dazu kommen die Browsertests unter `tests/browser/` (Playwright, nicht Teil von `npm test`), siehe [TESTS.md](TESTS.md).

## Aufteilung der Pipeline-Quellen (0.6.2, TP-2026-W44-06)

`src/pipeline/stufen.ts` und `src/pipeline/vergleichslauf.ts` wurden ohne Verhaltensänderung auf mehrere Dateien verteilt. Kein Test wurde verschoben, umbenannt oder entfernt; geändert sind nur die Importe in den Testdateien.

| Quelle bis 0.6.1 | Quelle seit 0.6.2 | Inhalt | Tests |
|---|---|---|---|
| `stufen.ts` | `stufen.ts` | Kontext eines Laufs, KI-Aufruf mit Protokolleintrag (`aufrufen`), `s2Grenzen`, `rechercheModus` | über alle Stufentests |
| `stufen.ts` | `s1.ts` | `stufe1`, `s1Strukturfehler`, Bereinigung des Vorschlags (Stichtag, t0), `T0_SPIELRAUM_STUNDEN` | `tests/pipeline/stufen.test.ts`, `verdichtung.test.ts`, `auftragsfelder.test.ts`, `aufwand.test.ts`, `fortschreibung.test.ts` |
| `stufen.ts` | `orientierung.ts` | Orientierungssuche je Sachverhalt, `begrenztParallel`, `orientierungsEintraege` | `tests/pipeline/recherche-pflicht.test.ts`, `stufen.test.ts`, `tests/ui/orientierung.test.ts` |
| `stufen.ts` | `s2s3.ts` | `stufe2und3`, Pflichtsuchen, Abgleich, Nachforderung, `reparaturSystem`, `MAX_REPARATUREN` | `tests/pipeline/stufen.test.ts`, `recherche-pflicht.test.ts`, `reparaturtest.test.ts`, `nachbearbeitung.test.ts` |
| `stufen.ts` | `nachbearbeitung.ts` | `nachbearbeiten`, `radarUmhaengen`, SOP-Nachweis, `kodierleitfadenKennung` | `tests/pipeline/nachbearbeitung.test.ts`, `kontext.test.ts`, `tests/profil/sop-integration.test.ts` |
| `stufen.ts` | `recherchebefunde.ts` | `rechercheBefunde`, `rechercheNachweis`, `primaerquelleBelegt`, `amtlichErreicht`, `absenderBefunde`, `auftragsAbrufFehler` | `tests/pipeline/recherche-pflicht.test.ts`, `fortschreibung.test.ts`, `stufen.test.ts` |
| `vergleichslauf.ts` | `vergleichslauf.ts` | Fall, Pläne, Prüfpunkte, Kennzahlen, `einLauf`, `vergleichsreihe` | `tests/pipeline/vergleichslauf.test.ts`, `vergleichslauf-umfang.test.ts` |
| `vergleichslauf.ts` | `vergleichslauf-export.ts` | `csv`, `uebersichtZeilen`, `zipDateiname`, `reiheZip`, LIESMICH | `tests/pipeline/vergleichslauf.test.ts`, `vergleichslauf-umfang.test.ts`, `reparaturtest.test.ts` |

## Schichten und Forschungszone (0.6.3, TP-2026-W44-23 bis -25)

Quellen wurden ohne Verhaltensänderung verschoben, damit die Verzeichnisse unter `src/` zyklenfrei geschichtet sind. Kein Test wurde entfernt oder umbenannt; verschoben sind fünf Testdateien, sonst sind nur Importe angepasst. Neu ist `tests/kern/schichten.test.ts`.

| Quelle bis 0.6.2 | Quelle seit 0.6.3 | Inhalt | Tests |
|---|---|---|---|
| `pipeline/lauf.ts` (`APP_KENNUNG`), `kern/herausgeber.ts` (`APP_VERSION`) | `kern/version.ts` | Versionsangaben aus `package.json` (TP-23) | `tests/ui/ueber.test.ts` |
| `App.tsx` (`ProfilEintrag`) | `kern/typen.ts` | Profil in der Liste der App (TP-23) | `tests/ui/profile.test.ts` |
| `pipeline/material.ts` (`eingangsInfo`) | `kern/eingang.ts` | Grundform einer Eingangsmeldung (TP-23) | `tests/pipeline/material.test.ts`, `tests/lagebild/lagebild.test.ts` |
| `pipeline/kontext.ts` (`fachSops`, `gemeinsameSops`, `istBaustein`, `istInhaltsgeruest`) | `profil/sop.ts`, in `kontext.ts` weiter exportiert | Einteilung der SOPs (TP-23) | `tests/pipeline/kontext.test.ts`, `tests/profil/profilansicht.test.ts`, `sop-integration.test.ts` |
| `pipeline/kontext.ts` (`VERDICHTUNG_S2`), `pipeline/kurzfassung.ts` (`STANDARD_ANWEISUNG`) | `profil/standardtexte.ts`, weiter exportiert | Standardtexte der App (TP-23) | `tests/profil/profilansicht.test.ts`, `tests/pipeline/kurzfassung.test.ts` |
| `pipeline/lauf.ts` (`laufSpeichern` … `laeufeAlsZip`, `laeufeLaden`, `speicherSchuetzen`) | `speicher/laufSpeicher.ts` | Laufprotokolle im Gerätespeicher (TP-24) | `tests/pipeline/laeufe.test.ts` → `tests/speicher/laeufe.test.ts`, `tests/ui/ki-erfassung-laeufe.test.ts` |
| `pipeline/einstellungen.ts` (`einstellungenLesen`, `einstellungenSchreiben`) | `speicher/einstellungsSpeicher.ts`; Umstellung als `einstellungenMigrieren` in `pipeline/einstellungen.ts` | Einstellungen im Gerätespeicher (TP-24) | `tests/pipeline/einstellungen.test.ts` |
| `pipeline/einstellungen.ts` (`schluesselLesen`, `schluesselSchreiben`, `alleSchluesselLesen`) | `schluessel/ablage.ts` | Schlüsselzugriffe (TP-24) | `tests/pipeline/einstellungen.test.ts`, `tests/schluessel/ablage.test.ts` |
| `ui/Kurzfassung.tsx` (IndexedDB direkt) | `speicher/speicher.ts` (`kurzfassungLesen`, `kurzfassungSchreiben`, `kurzfassungLoeschen`) | gespeicherte Management Summary (TP-24) | `tests/ui/meldung-schritte.test.ts` |
| `profil/laden.ts` (Import aus `darstellung/thema.ts`) | Prüfung als Option `farbschemaFehler` von `ladeProfil`, von `App.tsx` übergeben | Farbschema eines Profils (TP-24) | `tests/darstellung/farbschemas.test.ts` |
| `pipeline/vergleichslauf.ts`, `vergleichslauf-eingebaut.ts`, `vergleichslauf-export.ts`, `vergleichsumfang.ts`, `vergleichsauswertung.ts`, `kurzfassungsreihe.ts`, `reparaturtest.ts`, `plausibilitaet.ts` | `forschung/…` (gleiche Dateinamen), dazu `forschung/evaluationsdaten.ts` | Forschungsreihen, an Beispielprofil und `evaluation/` gebunden (TP-25) | `tests/pipeline/{vergleichslauf,vergleichslauf-umfang,vergleichsauswertung,reparaturtest,plausibilitaet}.test.ts` → `tests/forschung/`; `musterfassung()` und `beschaedigt()` sind seit 0.6.3 asynchron |


## Kopplung der Arbeitsanweisungen an den Code (0.6.4, TP-2026-W44-35)

Neue Datei `tests/profil/anweisungen-kopplung.test.ts`: Was die App auswertet oder selbst erzeugt, steht in den Arbeitsanweisungen des Beispielprofils so, wie die App es verwendet. Sie ergänzt die bestehenden Kopplungen in `tests/profil/fassungen.test.ts` (Gültigkeitsstand) und `tests/profil/sop-redaktion.test.ts` (Kennsatzformat, Kennungen, Quellenkategorien).

| Kopplung | Code | Text |
|---|---|---|
| Richtwerte der Management Summary | `GRENZEN` (`pipeline/kurzfassung.ts`) | `anweisung-kurzfassung.md`, „Aufbau“ und „Sprache und Länge“ |
| Arbeitsmodi | `steuerungsBlock` (`pipeline/kontext.ts`) | `anweisung-erfassung.md`, Tabelle „Arbeitsmodus“ |
| Beispielzeile `Handlungsrelevant bis:` | `fristen` (`pipeline/kurzfassung.ts`) | Teil A, A.4 (Tabelle der Kennsätze) |
| Beispieleinträge des Quellenverzeichnisses | `parseQuellen`, `quellenHinweise` (`kern/quellen.ts`) | `kodierleitfaden.md`, Abschnitt 5 |
| Beispiel `_entstehung` | Schema `$defs.entstehung`, `kodierleitfadenKennung` (`pipeline/nachbearbeitung.ts`) | `anweisung-erfassung.md`, Abschnitt „Ausgabe“ |

## Zustandsschnitt der Oberfläche (0.6.5, TP-2026-W44-17)

Die drei größten Komponenten wurden ohne Verhaltensänderung zerlegt. Kein Test wurde verschoben, umbenannt oder inhaltlich geändert; die Oberflächentests binden weiter `KiErfassung`, `LagebildAnsicht`, `MeldungAnsicht` und `App` ein, die Browsertests laufen über dieselben zugänglichen Namen. Ein Vergleich der berechneten Stile aller Elemente in 132 Zuständen (Bereiche, Schritte, Reiter; 390 und 1280 px; hell, dunkel, mehr Kontrast) vor und nach dem Umbau ergab keine Abweichung.

| Quelle bis 0.6.4 | Quelle seit 0.6.5 | Inhalt | Tests |
|---|---|---|---|
| `ui/KiErfassung.tsx` (22 `useState`) | `ui/kiErfassung/zustand.ts` | Reducer mit Zustands-Union `Ablauf` (Phase mit Lauf und Vorschlag) und Eingaben des Auftrags | `tests/ui/ki-erfassung-felder.test.ts`, `orientierung.test.ts`, `s1-grenze.test.ts`, `modellwahl.test.ts`, `fortschreibung.test.ts`, `ki-erfassung-laeufe.test.ts` |
| `ui/KiErfassung.tsx` | `ui/kiErfassung/Auftragsformular.tsx`, `Laufanzeige.tsx` (eigene Uhr, Stand in `anzeigeStand.ts`), `Bestaetigung.tsx`, `Ergebnis.tsx`, `FruehereLaeufe.tsx`, `LaufModellWahl.tsx`, `recherche.tsx`, `texte.ts`, `rahmen.tsx` | Schritte der KI-Erfassung; `KiErfassung.tsx` steuert nur noch den Ablauf | wie oben, `tests/browser/hauptablauf.spec.ts`, `abbruch.spec.ts` |
| `App.tsx` | `ui/app/useFarbschema.ts`, `useZwischenstand.ts`, `useKiUebergabe.ts` | Farbschema, Zwischenstand je Profil, Übergabe aus dem Lagebild | `tests/ui/app.test.ts`, `farbschemas.test.ts`, `erfassung.test.ts`, `tests/browser/wiederherstellung.spec.ts` |
| Props `profil`, `einstellungen`, `schluessel`, `zuEinstellungen` über App → Meldung/KI-Erfassung | `ui/kiZugang.ts` (`KiZugangContext`); Props der Komponenten gehen vor | Zugang zu den KI-Funktionen | `tests/ui/meldung-schritte.test.ts`, KI-Erfassung wie oben |
| `ui/Lagebild.tsx` | `ui/lagebild/Uebergabe.tsx`, `Redaktionscheck.tsx`, `Kopiervorlage.tsx`, `bausteine.tsx` | Übergabedialog, Redaktionscheck, Kopiervorlage, Marken | `tests/ui/lagebild.test.ts`, `redaktionscheck.test.ts` |
| `HilfeFeld` in `ui/KiErfassung.tsx` | `ui/HilfeFeld.tsx`, genutzt von KI-Erfassung, `GrenzFeld.tsx` und `Feld.tsx` | Feld mit verknüpftem Hilfetext | `tests/ui/ki-erfassung-felder.test.ts`, `recherchetiefe.test.ts`, `erfassung.test.ts` |

## Tests zu den Befunden der Oberfläche (0.6.5, TP-2026-W44-12 bis -22)

| Befund | Test | Datei |
|---|---|---|
| TP-2026-W44-12 | keine Live-Region enthält den Sekundenzähler | `tests/browser/barrierefreiheit.spec.ts` |
| TP-2026-W44-13 | Fokus auf „Gegenstand bestätigen“ nach S1; Übergabedialog mit Fokus und Escape | `tests/browser/hauptablauf.spec.ts` |
| TP-2026-W44-14 | zugängliche Namen je Liste eindeutig | `tests/browser/barrierefreiheit.spec.ts` |
| TP-2026-W44-15 | `aria-invalid` mit verknüpftem Fehlertext; Sprung aus dem Prüfschritt | `tests/ui/erfassung.test.ts` |
| TP-2026-W44-16 | Vorlage `profile/muster/`: `data-rang` an Bewertungsfeld und Sachverhalt | `tests/ui/erfassung.test.ts` |
| TP-2026-W44-19 | Fallback-Tokens gleich Katalog (hell, dunkel), Vite-Plugin, keine Farbtoken in den Stylesheets, jede Variable definiert | `tests/darstellung/fallback.test.ts` (neu); `tests/darstellung/farbschemas.test.ts` unverändert |
| TP-2026-W44-20 | Rückfragen im eigenen Dialog; Bereich und Reiter in der Adresse; ohne Netz kein Start der KI-Erfassung | `tests/browser/hauptablauf.spec.ts`, `einstellungen.spec.ts`, `pwa.spec.ts` |
| TP-2026-W44-22 | axe-core je Bereich (Meldung, KI-Erfassung, Lagebild, Profile, Einstellungen) | `tests/browser/barrierefreiheit.spec.ts`; Projekt `webkit` in `playwright.config.ts` |

TP-2026-W44-17, -18 und -21 haben keinen eigenen Test (nicht automatisierbar laut Befund); sie sind durch die bestehenden Tests und den Stilvergleich abgesichert.

Angepasst ohne Änderung des Solls:

- Stub von `window.confirm` durch `dialogAntwort()` aus `tests/support/dom.ts` ersetzt (TP-2026-W44-20): `tests/ui/testlaeufe.test.ts`, `einstellungen.test.ts`, `ki-erfassung-laeufe.test.ts`; in den Browsertests `hauptablauf.spec.ts` und `testlaeufe.spec.ts` Klick im Dialog statt `page.on("dialog")`.
- `aria-current="page"` statt `"true"` (TP-2026-W44-14): `tests/ui/einstellungen.test.ts`, `tests/browser/einstellungen.spec.ts`.
- Stylesheet nach Bereichen geteilt (TP-2026-W44-19): `tests/darstellung/barrierefreiheit.test.ts` liest `stylesheetText()` statt nur `src/styles.css`.
- Nachgeladene Ansichten (TP-2026-W44-18): `tests/ui/farbschemas.test.ts` wartet auf den Bereich „Darstellung“; `tests/browser/pwa-server.ts` zieht bei einer umbenannten Startdatei die Verweise der nachgeladenen Teile mit.
- Link zur Reparaturseite unter „Über“ (TP-2026-W44-21): `tests/ui/ueber.test.ts` erwartet acht statt sieben Links.

## Management Summary während der Erstellung (0.6.6, Fehlermeldung des Herausgebers vom 27.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Laufzeile mit Uhr, „von voraussichtlich …“ aus den Messwerten, geschriebenen Zeichen und voraussichtlichen Kosten; nach der Antwort die Ist-Kosten | zeigt während der Erstellung Uhr, erwartete Dauer, geschriebene Zeichen und voraussichtliche Kosten | `tests/ui/kurzfassung-lauf.test.ts` (neu) |
| Meldung an die Kopfleiste über den KI-Zugang, null bei Ende, Abbruch und Verlassen des Schritts | meldet den Lauf an die Kopfleiste und am Ende null; meldet nach Abbruch und beim Verlassen des Schritts null | `tests/ui/kurzfassung-lauf.test.ts` (neu) |
| KI-Chip mit Stufe „ms“: Titel im zugänglichen Namen, „Zur Meldung“ | zeigt die laufende Management Summary mit ihrem Titel und führt zur Meldung | `tests/ui/kisymbol.test.ts` |
| Dauer der Management Summary je gemessenem Modell und Aufwand (größter Messwert plus 25 %, gerundet) | Management Summary: Dauer aus den Messwerten der Abnahme vom 25.10.2026 | `tests/pipeline/schaetzung.test.ts` |

Angepasst: `tests/forschung/vergleichslauf-umfang.test.ts` erwartet für Sonnet „mittel“ die Dauer `[0, 10]` statt keiner Dauer.

## Sprungziele (0.6.7, Rückmeldung des Herausgebers vom 29.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Anfang des Ziels unter dem Kopf (Kopfhöhe plus 12 px), nicht über den Seitenanfang hinaus; Überschrift programmatisch fokussierbar | richtet den Anfang des Ziels unter dem Kopf aus …; nicht über den Seitenanfang hinaus | `tests/ui/sprungziele.test.ts` (neu) |
| Leisten scrollen nur bei Bedarf; „wenn verloren“ stiehlt keinen Fokus; Sprung in verborgener Ansicht wird nachgeholt | nurWennNoetig …; „wenn-verloren“ …; in einer verborgenen Ansicht … | `tests/ui/sprungziele.test.ts` (neu) |
| Meldung: „Weiter“ und „Zurück“ springen und fokussieren die Überschrift, in allen Schritten bis zur Management Summary; Schrittleiste behält den Fokus | „Weiter: …“ und „Zurück: …“ …; bis „Weiter: Management Summary“ …; Schrittleiste … | `tests/ui/sprungziele.test.ts` (neu) |
| Listeneintrag hinzufügen fokussiert das erste Feld, Entfernen den vorigen Eintrag | „Ereignis/Sachverhalt hinzufügen“ … | `tests/ui/sprungziele.test.ts` (neu) |
| Einstellungen: aus einem Bereich mit Fokus auf die Überschrift, aus der Leiste ohne Fokuswechsel | aus der Übersicht in einen Bereich …; über die Bereichsleiste … | `tests/ui/sprungziele.test.ts` (neu) |
| Hauptnavigation an den Seitenanfang, KI-Erfassung an die zuletzt gesehene Stelle | Hauptnavigation: Seitenanfang … | `tests/ui/sprungziele.test.ts` (neu), `tests/browser/sprungziele.spec.ts` (neu) |
| Im echten Browser, breit und 390 px: vom Seitenende „Weiter“/„Zurück“, Anfang des Arbeitsbereichs unter dem Kopf | Meldung (breit / 390 px): „Weiter“ und „Zurück“ … | `tests/browser/sprungziele.spec.ts` (neu) |

Angepasst ohne Änderung des Solls: `tests/support/dom.ts` ersetzt in `reactUmgebung()` das in jsdom fehlende `window.scrollTo` und zeichnet die Ziele auf (`scrollAufrufe()`).

## Kurzantwort als Prüfauftrag (0.6.8, Rückmeldung des Herausgebers vom 29.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Erfassung 1.7.0: höchstens vier beschriftete Zeilen „Kernaussage“, „Bitte bestätigen“, „Lücken“, „Nicht übernommen“ in Vorgabe und Beispiel; Beispiel höchstens 120 Wörter; keine Leerzeilen, keine Wiederholung von Angaben der App, keine Kürzel S1, S2, t0 | Kurzantwort als Prüfauftrag (Erfassung 1.7.0 …): höchstens vier beschriftete Zeilen | `tests/profil/sop-redaktion.test.ts` (ersetzt „TP-2026-W44-32: die Kurzantwort der Erfassung besteht aus acht beschrifteten Zeilen“) |
| Neue Form ohne Leerzeilen: nur eine Lücke mit „nicht zugänglich“ ergibt ohne Suche den Widerspruchshinweis | Erfassung 1.7.0: die Kurzantwort als Prüfauftrag ohne Leerzeilen … | `tests/pipeline/recherche-pflicht.test.ts` |
| Gliederung der Kurzantwort: Folgezeilen, Leerangaben älterer Läufe, keine Beschriftung über vier Wörter, Punkte am Semikolon | Kurzantwort gliedern › … | `tests/ui/kurzantwort.test.ts` (neu) |
| Anzeige: Beschreibungsliste, Kernaussage ungeteilt, Punkte als Liste, „Ohne Angabe“, „Dringend prüfen“ hervorgehoben, Fließtext als Absatz | Kurzantwort anzeigen › … | `tests/ui/kurzantwort.test.ts` (neu) |

## Zeitstrahl, Sachverhaltskennung und Bezug (0.6.9, ZS-2026-W44-01 bis -05, Entscheidungen des Herausgebers vom 29. und 30.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Zeilenform `[Zn] Zeitpunkt · Kennung · Typ – Text`, Ersatzzeichen, Gedankenstrich im Text, chronologische Ordnung, ungültige Zeilen am Ende, nächste Nummer, Kalenderprüfung | ZS-2026-W44-01: Zeilenform und Ordnung › … | `tests/kern/zeitstrahl.test.ts` (neu) |
| Formale Hinweise mit Code und Stufe, „nach t0“ am Meldetag, Berichtigung mit Bezug, Richtwert aus der Darstellungsdatei | ZS-2026-W44-01: formale Hinweise zum Zeitstrahl › … | `tests/kern/zeitstrahl.test.ts` (neu) |
| Kenntniszeit „aufgenommen“: eigener Wert, feste Form, Anzeige; Warnung bei ungültig, nach t0, vor dem Ereignis; Hinweis bei fehlend; „Aufnahmezeit ergänzen“ | ZS-2026-W44-05: Kenntniszeit „aufgenommen“ › … | `tests/kern/zeitstrahl.test.ts` (neu) |
| Fehlende, doppelte und eigene Kennungen im Bezug; Vorsatz im Prüfschritt | ZS-2026-W44-02, -03: Hinweise zu Kennung und Bezug › … | `tests/kern/zeitstrahl.test.ts` (neu) |
| Verweise im Zeitstrahl zählen als Zitate; Quellen je Sachverhalt mit seinen Zeilen | ZS-2026-W44-01: Verweise des Zeitstrahls im Quellenverzeichnis › … | `tests/kern/zeitstrahl.test.ts` (neu) |
| Präfix nach dem Feld „Land“, feste Kennung aus fester Zufallsfolge, keine Doppelung, Muster | ZS-2026-W44-02: Vergabe der Sachverhaltskennung › … | `tests/kern/zeitstrahl.test.ts` (neu) |
| Beispieldatensatz: acht eindeutige Kennungen, Bezug der verdichteten Meldung, Zeitstrahl ohne Befund | Beispieldatensatz Orkantief „Ilka“ (Profil 1.33.0) › … | `tests/kern/zeitstrahl.test.ts` (neu) |
| Nachbearbeitung: Platzhalter, erfundene und fremde Kennungen; Bezug nur auf vorliegende Kennungen, auch geerbte; Zeilen eines Eingangs umhängen | ZS-2026-W44-02 / -03 › … | `tests/pipeline/zeitstrahl.test.ts` (neu) |
| Fortschreibung: Zeilen der Vormeldung wortgleich, wiederhergestellt, verändert daneben, umnummeriert erkannt; Bewertungszeilen nur von der App | ZS-2026-W44-01, -04: Zeitstrahl der Fortschreibung › … | `tests/pipeline/zeitstrahl.test.ts` (neu) |
| Kenntniszeit in der Nachbearbeitung: neue Zeilen mit dem Meldezeitpunkt (auch gegen eine Angabe der KI), Zeilen älterer Vormeldungen mit deren Meldezeitpunkt | ZS-2026-W44-05: … | `tests/pipeline/zeitstrahl.test.ts` (neu) |
| Regeln im Steuerungsblock je Arbeitsmodus, Vorgaben aus der jüngsten eigenen Vormeldung, Position am Ende des Blocks | ZS-2026-W44-01 bis -04: Regeln im Steuerungsblock von S2 › … | `tests/pipeline/zeitstrahl.test.ts` (neu) |
| Ganzer Lauf: S2 erhält die Regeln, Ergebnis mit Kennung, Zeilen der Vormeldung, neuer Zeile und Bewertungszeile, schemakonform | ZS-2026-W44-01, -04: ganzer Lauf der Fortschreibung › … | `tests/pipeline/zeitstrahl.test.ts` (neu) |
| Profilprüfung: Präfixe, Typen, Bewertungs- und Berichtigungstyp, Richtwert, Rollen gegen das Schema, Warnung `ZEITSTRAHL_OHNE_KENNUNG`, Vorlage unverändert | Profilformat 1.23: Kennung und Zeitstrahl beim Laden › … | `tests/profil/zeitstrahl-profil.test.ts` (neu) |
| Maske: Kennung beim Anlegen, „Kennung vergeben“, Zeitstrahl unter dem Quellenverzeichnis, „Zeile anfügen“ mit Kenntniszeit, „Chronologisch ordnen“, „Aufnahmezeit ergänzen“, ohne Kennung gesperrt | ZS-2026-W44-02 / -01 › … | `tests/ui/zeitstrahl.test.ts` (neu) |

Angepasst ohne Änderung des Solls: `tests/lagebild/redaktionscheck.test.ts` (der Testfall entfernt den Zeitstrahl der Beispielmeldung, weil er alle Texte selbst setzt), `tests/pipeline/kontext.test.ts` (Fassungen Kodierleitfaden 1.6.0, Verdichtung 2.2).

## Bereiche und Ansprache der Oberfläche (0.6.10, OF-2026-W44-01 bis -04, Entscheidung des Herausgebers vom 30.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Navigation „Erfassung“, „KI-Erfassung“, „Auswertung“, „Profile“, „Einstellungen“; Überschrift und Kennsatz je Bereich | OF-2026-W44-01, -02: Bereiche nach den Arbeitsschritten der LEAD-Systematik › … | `tests/ui/bereiche.test.ts` (neu) |
| Beispielprofil mit Titel „Meldung“ ohne Untertitel; PDF-Metadaten mit Produkttitel; Untertitel eines anderen Profils ergänzt den Kennsatz | OF-2026-W44-03: Produkttitel aus dem Profil, Bereichsnamen aus der App › … | `tests/ui/bereiche.test.ts` (neu) |
| Keine Anrede mit „du“ oder „Sie“ in `src/ui/`, `src/App.tsx` und `public/`, mit Gegenprobe; Arbeitsanweisungen bleiben beim „du“ | OF-2026-W44-04: neutrale Ansprache in der Oberfläche › … | `tests/ui/bereiche.test.ts` (neu) |

Angepasst ohne Änderung des Solls (neue Bereichsnamen und Texte): `tests/ui/app.test.ts`, `tests/ui/eingabehilfen.test.ts`, `tests/ui/sprungziele.test.ts`, `tests/ui/ueber.test.ts` und die Browsertests unter `tests/browser/`.

## Offene Befunde KW 44 (0.6.12, Sammelbefunddatei `ki-lead-befund_offen_2026-W44.json`, Entscheidungen des Herausgebers vom 26. und 30.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Zähler laufender Anfragen über den Verteiler, gleichzeitige Anfragen, Fehler; abgelehnte Anfragen zählen nicht; doppelter Abschluss | KP-2026-W44-01: zentraler Zähler laufender KI-Anfragen › … | `tests/anbieter/laufzaehler.test.ts` (neu) |
| Chip online bei jeder laufenden Anfrage, Name ohne Klickziel, mehrere Anfragen, folgt dem Zähler, kein Knopf | KP-2026-W44-01: KI-Chip aus dem zentralen Zähler, reine Statusanzeige › … | `tests/ui/kisymbol.test.ts` |
| Verbindungstest der API-Schlüssel setzt den Chip auf „KI online“ | KP-2026-W44-01: Verbindungstest der API-Schlüssel … | `tests/browser/kisymbol.spec.ts` |
| Fortschreibung, Doppelvergabe, eigenständige Kennungen, Bezug auf nicht geladene Kennung, Rückfall nach Stelle | ZS-2026-W44-06: Fortschreibung, Doppelvergabe und Bezug über die Sachverhaltskennung › … | `tests/lagebild/redaktionscheck.test.ts` |
| Vorlage mit Rollen und Abschnitten für Zeitstrahl, Kennung und Bezug, README nennt sie | Vorlage – eigene Organisation (KP-2026-W43-60) › ZS-2026-W44-07: … | `tests/profil/vorlage.test.ts` |

Angepasst ohne Änderung des Solls: `tests/ui/kisymbol.test.ts` (Namen ohne „Zur KI-Erfassung“/„Zur Meldung“, kein Klick; Soll geändert nach KP-2026-W44-01), `tests/browser/kisymbol.spec.ts` (Rolle `img` statt `button`), `tests/lagebild/lagebild.test.ts` (mehrere Meldungen derselben Stelle: mit Kennung über die Kennung, ohne Kennung nach Stelle), `tests/profil/sop-redaktion.test.ts` (Begriff „Beurteilung“), `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.7.0).

## CI-Lieferkette (Nachtrag zu 0.6.12, TP-2026-W44-36, -37, Entscheidung des Herausgebers vom 30.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Drei Workflows mit zwölf Einbindungen von Actions; jede per Commit-SHA mit Versionskommentar | GitHub Actions › TP-2026-W44-36: … | `tests/ci/actions.test.ts` (neu) |
| `npm audit --omit=dev --audit-level=high` nach `npm ci` in `pages.yml` | GitHub Actions › TP-2026-W44-37: … | `tests/ci/actions.test.ts` (neu) |

## Herkunftsrolle im Lagebild (0.6.13, Issue #114, A1, Anforderung aus KRITIS-LEAD, freigegeben vom Herausgeber am 31.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Herkunft je Meldung und Sachverhalt, Standard, Kategorie; Filter mit Kennzahlen; „keine Angabe“; ohne Rolle unverändert (Ilka) | I114-A1: Herkunftsrolle im Kern des Lagebilds › … | `tests/lagebild/herkunft.test.ts` (neu) |
| Spalten „Herkunft“ und „Herkunft: Quellenkategorie“ in Rohtabelle und CSV; Kopiervorlage als HTML und Klartext; ohne Rolle keine Spalte | I114-A1: Herkunft in Rohtabelle, CSV und Kopiervorlage › … | `tests/lagebild/herkunft.test.ts` (neu) |
| Typen der Rollen als Fehler; unbekanntes Feld, unbekannte Kategorie, Angaben ohne Rolle als Warnung | I114-A1: Prüfung der Herkunftsrollen beim Laden › … | `tests/lagebild/herkunft.test.ts` (neu) |
| Vermerk unter der Kopfzeile des Lagebild-PDF | I114-A1: Vermerk zur Herkunft im Lagebild-PDF › … | `tests/lagebild/herkunft.test.ts` (neu) |
| Kennzeichen in Übersicht, Meldungen und Sachverhalten; Filter aus und ein; Dateiliste vollständig; ohne Rolle kein Filter (Ilka) | I114-A1: Herkunft im Lagebild › … | `tests/ui/lagebild.test.ts` |

## Verschachtelte Objekte und Listen (0.6.14, Issue #114, A2, nach der Ladeprobe von KRITIS-LEAD M2, freigegeben vom Herausgeber am 31.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Elementtitel aus `titel_feld`, sonst erster Text bzw. Wert, gekürzt; Name aus `element_label` | I114-A2: Elementtitel und Name › … | `tests/kern/listen.test.ts` (neu) |
| Liste von Objekten als Text je Element, verschachtelt, leere Angaben ausgelassen, Zeitfelder deutsch; einfache Werte mit „; “ | I114-A2: Liste als lesbarer Text › … | `tests/kern/listen.test.ts` (neu) |
| Rohtabelle/CSV und PDF einer Meldung mit Liste von Objekten ohne JSON | I114-A2: Ausgaben einer Meldung mit Liste von Objekten › … | `tests/kern/listen.test.ts` (neu) |
| Listen und verschachtelte Objekte ohne `label` mit Überschrift; Elementtitel; leere Liste | I114-A2: verschachtelte Objekte und Listen in der Erfassungsmaske › … | `tests/ui/feld-verschachtelt.test.ts` (neu) |
| Sachverhaltsliste ohne eigene Gruppe, keine Feldnamen als Überschrift im Beispielprofil | I114-A2: Regression Beispielprofil › … | `tests/ui/feld-verschachtelt.test.ts` (neu) |

## Freigabe und Datensicherheit (0.6.15, TP-2026-W44-42 bis -45, Freigabe des Herausgebers vom 30.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Finale PDF mit Schemabefund trägt den Vermerk auf jeder Seite und in den Schlüsselwörtern; ohne Befund und im Entwurf nicht | TP-2026-W44-42: Vermerk „Schemaprüfung mit Befund“ › … | `tests/dokumente/pdf.test.ts` |
| Hinweis bei „Handlungsrelevant bis“ auf oder vor t0, nicht nach t0, nicht bei „überfällig“, nicht ohne Meldezeitpunkt | TP-2026-W44-43: Frist auf oder vor dem Meldezeitpunkt › … | `tests/kern/kennsaetze.test.ts` |
| Sicherung ohne Schlüssel, Rundreise, abgelehnte Dateien | Sicherung des Gerätestands › TP-2026-W44-44: … | `tests/speicher/sicherung.test.ts` (neu) |
| Löschen beider Datenbanken; Rückfrage abbrechen löscht nichts; Bestätigen löscht und startet neu | Alle Daten dieses Geräts löschen › TP-2026-W44-45: …; Bereich „Daten“ › TP-2026-W44-45: … | `tests/speicher/sicherung.test.ts` (neu) |
| Sichern, Löschen und Einspielen im echten Browser | TP-2026-W44-44/-45: sichern ohne Schlüssel, alles löschen, Sicherung einspielen | `tests/browser/daten.spec.ts` (neu) |
| Ansichtswechsel und wiederholtes Neuladen ohne Absturz, auch in WebKit (Playwright 1.57.0) | Ansichtswechsel und wiederholtes Neuladen erhalten die Navigation | `tests/browser/navigation-neuladen.spec.ts` (neu) |
| Offline-Start auch bei „Vary: Origin“ des Servers | PWA: stimmige Fassung beim Update › findet vorgehaltene Dateien unabhängig von Vary …; Offline-Start: nach dem ersten Besuch läuft die App ohne Netz | `tests/pwa/pwa.test.ts`, `tests/browser/pwa.spec.ts` |

Angepasst ohne Änderung des Solls: `tests/ui/einstellungen.test.ts` und `tests/browser/einstellungen.spec.ts` (acht statt sieben Bereiche).

## Erprobungsansicht (0.6.16, TP-2026-W44-46, -47, Freigabe des Herausgebers vom 31.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Vorgabe der Forschungsfunktionen aus; Fassung 6 erhält beim Umstellen „aus“, eine gespeicherte Wahl bleibt | TP-2026-W44-46: Forschungsfunktionen › … | `tests/pipeline/einstellungen.test.ts` |
| Ohne Forschungsfunktionen sieben Bereiche, kein Verweis auf „Testläufe“, Adresse auf „Testläufe“ zeigt die Übersicht; Einschalten speichert die Wahl | TP-2026-W44-46: Schalter „Forschungsfunktionen anzeigen“ › … | `tests/ui/einstellungen.test.ts` |
| Vergleich mit einer Referenzfassung nur mit Forschungsfunktionen; Laufprotokoll in jedem Fall | TP-2026-W44-46: Vergleich mit einer Referenzfassung nur mit Forschungsfunktionen › … | `tests/ui/erprobungsansicht.test.ts` (neu) |
| Im echten Browser: ohne Forschungsfunktionen kein Bereich „Testläufe“, die Wahl übersteht ein Neuladen | Vorgabe: ohne Forschungsfunktionen kein Bereich „Testläufe“; nach dem Einschalten bleibt er nach dem Neuladen | `tests/browser/einstellungen.spec.ts` |

Angepasst ohne Änderung des Solls: `tests/ui/einstellungen.test.ts`, `tests/ui/testlaeufe.test.ts`, `tests/browser/einstellungen.spec.ts` und `tests/browser/testlaeufe.spec.ts` schalten die Forschungsfunktionen vor den Prüfungen der Testläufe ein. TP-2026-W44-47 berichtigt nur Kommentare in `src/speicher/sicherung.ts` und `src/ui/Daten.tsx` (ohne Test).

## Betreiberkonfiguration und Endpunkt der Stelle (0.6.17, TP-2026-W44-48 bis -53, Freigabe des Herausgebers vom 31.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Beispiele gültig; 16 Fehlerfälle von eigener Prüfung und Schema (Ajv) gleich abgewiesen; Bereinigung der Basisadresse | TP-2026-W44-48: Prüfung der Betreiberkonfiguration › … | `tests/anbieter/betrieb.test.ts` (neu) |
| Öffentlicher Build: index.html unverändert; Probe nur `api.eu.mistral.ai`; Adressen der Adapter in den Zielen ihres Anbieters | TP-2026-W44-48: Content-Security-Policy aus derselben Quelle wie die Adapter › … | `tests/anbieter/betrieb.test.ts` (neu) |
| Freigabe: Listen, Mix-Profile, Vorgabe der App, Modellwahl und Herkunft; Verteiler weist nicht freigegebene Anbieter ab | TP-2026-W44-48: Freigabe der Anbieter im Betreiberbuild › … | `tests/anbieter/betrieb.test.ts` (neu) |
| Anfragekörper, Strom, Nutzung, Kosten, Fehlertexte, PDF-Abweisung, fremde Adresse, Verteiler | TP-2026-W44-49: Endpunkt der Stelle über Chat Completions › … | `tests/anbieter/stelle.test.ts` (neu) |
| Oberfläche im Betreiberbuild: Karten, KI-Profile, Übersicht, „Über KI-LEAD“ | TP-2026-W44-48, -49: Betreiberbuild nur mit dem Endpunkt der Stelle › … | `tests/ui/betrieb.test.ts` (neu) |
| Vorgabe der Schlüsselablage; Wahl der Person geht vor; „system“ im Browser nicht | TP-2026-W44-50: Vorgabe der Schlüsselablage › … | `tests/ui/betrieb.test.ts` (neu) |
| Laufprotokoll mit Bezeichnung und Prüfsumme der Konfiguration | TP-2026-W44-48: Laufprotokoll › … | `tests/ui/betrieb.test.ts` (neu) |
| Workflow „Betreiberbuild“ nur von Hand, nur Leserechte, keine Veröffentlichung | GitHub Actions › TP-2026-W44-51: … | `tests/ci/actions.test.ts` |
| Large 4: Stufen niedrig, mittel, hoch; gesendet low, medium, high, nie none | AV-2026-W43-01: angebotene Stufen je Modell › TP-2026-W44-53: … | `tests/pipeline/aufwand.test.ts` |
| Echte Aufrufe: Policy, nur dieser Anbieter, Verbindungstest aus dem Browser, strenges Schema mit Nutzung und Kosten, falscher Schlüssel | Betreiberbuild: …; Adapter: … | `tests/probe/stelle.spec.ts` (neu, Mistral-Probe) |

Angepasst ohne Änderung des Solls: Schlüsselobjekte in den Tests tragen das Feld `stelle` (`LEERE_SCHLUESSEL`); Prüfungen über alle Standard-Profile lassen den Endpunkt der Stelle aus, der im öffentlichen Build kein Modell hat; die Registry nennt fünf Anbieter (`tests/anbieter/verteiler.test.ts`); der Wächter der Workflows zählt vier Dateien (`tests/ci/actions.test.ts`).

## Landesprofil (0.6.18, TP-2026-W44-54 bis -57, Freigabe des Herausgebers vom 31.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Abgeleitete Dateien aktuell; Profil lädt ohne Befund; Kreise in Auswahl, Präfixen und Kontakten gleich | TP-2026-W44-54: Landesprofil aus dem Beispielprofil abgeleitet › … | `tests/profil/landesprofil.test.ts` (neu) |
| SOP-Texte gleich, Beispielprofil bleibt erstes eingebautes Profil, eigene Dateien gehen vor | TP-2026-W44-55: SOP-Sammelmappe mit dem Beispielprofil geteilt › … | `tests/profil/landesprofil.test.ts` (neu) |
| Beispiellage schemakonform, im Lagebild ohne Lesefehler, Meldestatus je Kreis, Kennungen ohne Befund; Verdichtung der drei Kreismeldungen mit Attrappe | TP-2026-W44-56: Beispiellage Hochwasser an der Saale (FIKTIV) › … | `tests/profil/landesprofil.test.ts` (neu) |

Angepasst ohne Änderung des Solls: `tests/support/dateien.ts` lädt Profile mit geteilten Dateien wie die App; `tests/support/pipeline.ts` nimmt einen Profilordner an (Vorgabe Beispielprofil).

## Austausch und fremde Schemata (0.6.19, TP-2026-W44-58 bis -61, Freigabe des Herausgebers vom 31.10.2026)

| Soll | Test | Datei |
|---|---|---|
| Beispielprofil kennt `LEAD-Meldung-Land-v1`; falsche Form Fehler; fehlende, unbrauchbare, eigene oder abweichende Schemata Warnung | TP-2026-W44-59: Eingangsschemata laden › … | `tests/lagebild/fremdschema.test.ts` (neu) |
| Landes- und Kreismeldungen im Beispielprofil geprüft, mit Gebiet; Befunde einer fehlerhaften Meldung; unbekanntes Schema ungeprüft; Marken; Eingang der Verdichtung mit Land | TP-2026-W44-59, -60: Prüfung im Lagebild, Weg Land → Bund › … | `tests/lagebild/fremdschema.test.ts` (neu) |
| Eingangsschema im Beispielprofil aus dem Landesprofil abgeleitet | TP-2026-W44-54: … › die abgeleiteten Dateien sind aktuell … | `tests/profil/landesprofil.test.ts` |

## Gesamtkonsistenz KW 44 (0.6.22, Befunddatei `ki-lead-befund_gesamtkonsistenz_2026-W44.json`, Freigabe des Herausgebers vom 01.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Zwei Fristen in eigenen Zeilen mit eigenem Termin und Überfälligkeitsstatus; Mehrfachzeile gekennzeichnet, zweite Aufgabe bleibt | Management Summary › GK-2026-W44-01: … | `tests/pipeline/kurzfassung.test.ts` |
| Zwei Zeilen ergeben zwei Zeitstatus; Mehrfachzeile mit Hinweis zur Berichtigung, nie „ok“ | GK-2026-W44-01: je Frist eine Zeile (A.4) … › … | `tests/lagebild/redaktionscheck.test.ts` |
| Teil A, Arbeitsanweisungen und Eingabehilfe ohne „in derselben Zeile“; Beispielzeile aus A.4 ist keine Mehrfachzeile | Kopplung der Arbeitsanweisungen an den Code (TP-2026-W44-35) › GK-2026-W44-01: … | `tests/profil/anweisungen-kopplung.test.ts` |
| Übernommene Zeitstrahlzeile mit geänderter Quellenidentität ergibt `ZEITSTRAHL_QUELLE`; Kontrollfall ohne Befund; Steuerungsblock | GK-2026-W44-02: Quellennummern der Vormeldung bleiben stabil › … | `tests/pipeline/zeitstrahl.test.ts` |
| Quellen-Datenstand nach t0 Fehler, Kontrollfälle; Zeitvergleiche nach Versatz, Zone und Genauigkeit | LEAD-Meldung-v2: Datenstand und Zeitvergleiche (GK-2026-W44-03, -04) › … | `tests/format/lead-meldung-v2.test.ts` |
| Darstellungsdatei im Gültigkeitsstand mit der letzten Änderung laut Profil-CHANGELOG; Negativfall | Gültigkeitsstand in Teil A › GK-2026-W44-05: … | `tests/profil/fassungen.test.ts` |
| README Justiz verweist für die Profilversion auf `profil.json` | Profil Lagebild Justiz (Erprobungsentwurf) › GK-2026-W44-06: … | `tests/profil/lead-justiz.test.ts` |

Angepasst ohne Änderung des Solls: `tests/profil/lead-justiz.test.ts` (Profilversion 0.1.2), `tests/pipeline/kontext.test.ts` (Fassungen Kodierleitfaden 1.8.0 und Verdichtung 2.3).

## Gesamtkonsistenz nach PR #126 (0.6.23, Befunddateien `ki-lead-befund_gesamtkonsistenz_2026-W44-b.json` und `-c.json`, Freigabe des Herausgebers vom 01.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Eingabehilfe leitet bei vorhandenem Kennsatz zu einer eigenen Zeile je Frist an | Kopplung der Arbeitsanweisungen an den Code (TP-2026-W44-35) › GK-2026-W44-07: …; LEAD-Eingabehilfen › A05–A07: … | `tests/profil/anweisungen-kopplung.test.ts`, `tests/ui/eingabehilfen.test.ts` |
| Justiz Teil A führt Fristzeile und stabile Quellennummern; Hinweis, `ZEITSTRAHL_QUELLE` und Steuerungssatz ohne Abschnittsnummer | Profil Lagebild Justiz (Erprobungsentwurf) › GK-2026-W44-08: … | `tests/profil/lead-justiz.test.ts`, `tests/lagebild/redaktionscheck.test.ts` |
| Kategorie und Zugangsvermerke ändern die Quellenidentität nicht; Tausch bleibt Konflikt | GK-2026-W44-02: Quellennummern der Vormeldung bleiben stabil › GK-2026-W44-09: … | `tests/pipeline/zeitstrahl.test.ts` |
| v2: Zeitpunkt, danach Tag desselben Tags ergibt „nicht chronologisch“; umgekehrt nicht | LEAD-Meldung-v2: Datenstand und Zeitvergleiche › GK-2026-W44-10: … | `tests/format/lead-meldung-v2.test.ts` |
| Auftrag nennt den Referenzraum des Profils, kein „Bevölkerungsschutz“ im Justizprofil; Leitfrage des Bewertungstexts mit Referenzraum | KI-Erfassung: Auftrag und Material › GK-2026-W44-12: …; GK-2026-W44-12: Leitfrage des Bewertungstexts … | `tests/ui/ki-erfassung-felder.test.ts`, `tests/kern/kennsaetze.test.ts` |
| Kein festes „SOP-LEAD A.“ in angezeigten Texten; Verweis aus `lagebild.verweise` | Profilneutrale Texte der Oberfläche › GK-2026-W44-13: … | `tests/profil/profilneutral.test.ts` |
| `KEINE_PRIMAERQUELLE` nennt die Prüfbedingung; Warnung zu Eingangsmeldungen ohne feste Kategorienliste | … › GK-2026-W44-14: … | `tests/pipeline/recherche-pflicht.test.ts`, `tests/profil/profilneutral.test.ts` |
| Profilansicht ohne „Lagenradar D1–D8“; Reiter „Lagenradar“ nur mit Radar im Profil | … › GK-2026-W44-15: … | `tests/profil/profilneutral.test.ts`, `tests/ui/lagebild.test.ts` |

Angepasst ohne Änderung des Solls: `tests/ui/ki-erfassung-felder.test.ts` (Hilfetext mit Referenzraum, neutrale Platzhalter nach GK-2026-W44-12), `tests/profil/lead-justiz.test.ts` (Profilversion 0.2.0, Arbeitsanweisungen 0.1.1), `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.8.1).

## Landesprofil 1.2.0: Beispiellage Orkantief „Ilka“ (Nachtrag zu 0.6.23, Befunddatei `ki-lead-befund_konsistenz_2026-W45.json`, Freigabe des Herausgebers vom 02.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Vier Meldungen schemakonform, im Lagebild ohne Lesefehler, Meldestatus für drei Kreise, Kennungen ohne Befund, FIKTIV | KP-2026-W45-01: Beispiellage Orkantief „Ilka“ mit Kräftelage der Feuerwehren (FIKTIV) › vier schemakonforme Meldungen … | `tests/profil/landesprofil.test.ts` |
| Landesmeldung mit Kennungen, Meldezeitpunkt und Kernzahlen der Thüringer Meldung im Beispielprofil; Bezug auf alle Kreis-Sachverhalte; abweichende Bewertung Kreis/Land | KP-2026-W45-01: … › Landesmeldung: Kennungen und Kernzahlen … | `tests/profil/landesprofil.test.ts` |
| Zahlen zur Kräftelage und Datenstand der Quelle wie in den Thessa-Bausteinen; Landeszahl als Ausschnitt gekennzeichnet | KP-2026-W45-01: … › Kräftelage: Zahlen und Datenstand … | `tests/profil/landesprofil.test.ts` |
| Verdichtung der drei Kreismeldungen mit Attrappe: Eingänge erkannt, t0 aus dem jüngsten Eingang, Ergebnis schemakonform, Eingänge nachgewiesen | KP-2026-W45-01: … › verdichtet die drei Kreismeldungen (Attrappe) … | `tests/profil/landesprofil.test.ts` |
| Fünf Thessa-Bausteine der Fassung 0.2 als JSON-Material ohne Eingangsrolle und ungekürzt; ohne Ortslage und Hinweise; nicht im Lagebild-Beispiel | KP-2026-W45-02: Kennzahlen-Bausteine aus Thessa im Begleitordner › … | `tests/profil/landesprofil.test.ts` |
| Die Kreis- und Landesmeldungen der neuen Beispiellage lassen sich nach v2 migrieren | LEAD-Meldung-v2 › …: migriert schemagültig und ohne Fehler der Referenzprüfung | `tests/format/lead-meldung-v2.test.ts` |

## Kennzahlen-Bausteine aus Thessa als Materialart (0.6.24, Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-01, Freigabe des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Eingebettetes Original unverändert, Kernschema mit der von Thessa gepinnten Prüfsumme; gebündelte Schemata aktuell | UP-2026-W45-01: eingebettetes Schema der Thessa-Kennzahlen-Bausteine › Original unverändert …; › gebündelte Schemata aktuell … | `tests/format/thessa-baustein.test.ts` |
| Original für den eigenen Prüfer unbrauchbar (absolute Verweise), gebündelte Schemata verwendbar; Bausteine und beschädigte Bausteine im Gleichlauf mit Ajv auf dem Original; Fassung 0.1 ohne Einsatzmeldungen | UP-2026-W45-01: eingebettetes Schema … › Original mit absoluten Verweisen …; › fünf Bausteine …; › beschädigte Bausteine …; › Fassung 0.1 … | `tests/format/thessa-baustein.test.ts` |
| Materialart „kennzahlen-baustein“ mit Anzeige im Auftrag; 0.1 toleriert; unbekannte Fassung und Schemabefund bleiben JSON mit Hinweis | UP-2026-W45-01: Erkennung als Materialart „kennzahlen-baustein“ › … | `tests/pipeline/baustein.test.ts` |
| An die KI ohne `herleitung`; Quellenzeile gleich der von Hand verfassten Zeile der Kreismeldungen; Regel im Steuerungsblock nur mit Bausteinen | UP-2026-W45-01: was an die KI geht › … | `tests/pipeline/baustein.test.ts` |
| Abgleich der Zahlen im Text: Paare erkannt, kein Hinweis an der Beispiellage, `BAUSTEIN_ZAHL_ABWEICHEND` bei geänderter Zahl, `BAUSTEIN_OHNE_BELEG` ohne Verweis bzw. ohne Quelle | UP-2026-W45-01: Abgleich der Zahlen im Text (Übergangsregel h) › … | `tests/pipeline/baustein.test.ts` |

Angepasst: `tests/profil/landesprofil.test.ts` (KP-2026-W45-02: „als Kennzahlen-Baustein“ statt „als JSON-Material“, Text an die KI ohne `herleitung`), `tests/kern/schichten.test.ts` (Positivliste `pipeline` um `../formate`).

## LEAD-Meldung-v2 in Kern und Prüfung (0.7.0, Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-02, Freigabe des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Werkzeug und App teilen die Umsetzung (gleiche Funktionen, gleiche Zusammenstellung) | UP-2026-W45-02: eine Umsetzung für App und Werkzeug › … | `tests/kern/v2-app.test.ts` |
| Migration beim Einlesen gleich dem Werkzeug für alle mitgelieferten v1-Meldungen, schemagültig, ohne Fehler der Referenzprüfung; Lagebild unter v2-Profil; nicht überführbare Meldung mit Grund; Profilprüfung des Verfahrens | UP-2026-W45-02: Migration v1 → v2 beim Einlesen › … | `tests/kern/v2-app.test.ts` |
| Grundform v2 für Eingänge unter v1-Profil, eigene Meldung unter v2-Profil | UP-2026-W45-02: Grundform v2 für Eingänge › … | `tests/kern/v2-app.test.ts` |
| Referenzprüfung mit Pfad und Code nur für v2; im Lagebild, im Prüfschritt und nach S2; Textprüfung der Quellen entfällt für v2 | UP-2026-W45-02: Referenzprüfung in Lagebild, Maske und Pipeline › … | `tests/kern/v2-app.test.ts` |
| Rollen auf Meldungsebene als Pfade: Setzen, Kopieren, Prüfung beim Laden | UP-2026-W45-02: Rollen als Pfade › … | `tests/kern/v2-app.test.ts` |

Unverändert grün: `tests/format/lead-meldung-v2.test.ts` (importiert weiter `scripts/lead-meldung-v2.mjs`, das die Funktionen aus `src/kern/meldung-v2.js` durchreicht).

## Dokumentationsprüfung KW 45 (0.7.1, Befunddatei `ki-lead-befund_dokumentation_2026-W45.json`, DK-2026-W45-01, -04, -07, Freigabe des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Management Summary ohne Bestätigung gesperrt, mit `aria-describedby` auf die Bestätigung; ohne Haken keine Anfrage, mit Haken genau eine | DK-2026-W45-01: Management Summary nur nach Bestätigung zur Weitergabe › … | `tests/ui/kurzfassung-lauf.test.ts` |
| Systemaufträge von S1, S2 und Orientierungssuche nennen `MATERIAL_DATENREGEL`; Stichworte der Orientierungssuche in `<stichworte>` mit neutralisierten Schließtags | DK-2026-W45-04: Orientierungssuche mit Datenhülle und Datenregel wie S1 und S2 › … | `tests/pipeline/orientierung-datenhuelle.test.ts` (neu) |
| axe-core prüft alle acht Bereiche der Einstellungen einschließlich „Testläufe“ | TP-2026-W44-22: axe-core je Bereich … › Einstellungen: alle Bereiche | `tests/browser/barrierefreiheit.spec.ts` |

Angepasst ohne Änderung des Solls: `tests/ui/kurzfassung-lauf.test.ts` (Laufanzeige und KI-Chip: zuerst die Bestätigung setzen).

## Fallreihe unter „Testläufe“ (0.7.2, Befunddatei `ki-lead-befund_technik_2026-W44-A8.json`, TP-2026-W44-62 bis -67, Freigabe des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Alle mitgelieferten Fälle schemakonform; zulässig bis auf Management Summary und Reparatur (mit Grund); Ilka als Verdichtung mit Beispielprofil | TP-2026-W44-63: alle mitgelieferten Fälle sind schemakonform … | `tests/forschung/fallreihe.test.ts` |
| Drei Prüfstein-Fälle mit Websuche, ohne Material und URLs, t0, Referenzraum und Ereignisart wie in der Begleitnotiz | TP-2026-W44-63: drei Prüfstein-Fälle mit Websuche … | `tests/forschung/fallreihe.test.ts` |
| Feld „profil“ wählt das Profil; unbekanntes Profil, fehlendes oder externes Material sperren mit Grund; Feld ist eine Manifest-ID und verweist auf ein mitgeliefertes Profil | TP-2026-W44-63: Feld „profil“ … | `tests/forschung/fallreihe.test.ts`, `tests/evaluation/schemata.test.ts` |
| Fallpaket: Fälle und Material auch unter einem Oberordner, SHA-256 der ZIP-Datei, Dubletten und Schemafehler mit Hinweis; leeres und beschädigtes Paket | TP-2026-W44-63: liest Fälle und Material …; ein Paket ohne Fall … | `tests/forschung/fallreihe.test.ts` |
| Plan: Vorbelegung von Fällen, Varianten, Wiederholungen, Recherche und Deckel, Prüfsumme der Plandatei; fehlendes oder abweichendes Paket sperrt; Ablehnung von Nicht-Plänen, Schemafehlern, festen Meldungen, Varianten ohne Modell und doppelten Kennungen; Beispielplan ladbar | TP-2026-W44-64: … | `tests/forschung/fallreihe.test.ts` |
| Planschema: `ki_profil`, `mistral_endpunkt`, `recherche`, `fallpaket` mit SHA-256; Pläne mit Fallpaket dürfen Fälle nennen, die noch nicht eingecheckt sind | TP-2026-W44-64: Plan für die Fallreihe …; LS-2026-W43-03: … | `tests/evaluation/schemata.test.ts` |
| Einstellungen je Variante: Standardprofil, Endpunkt und Recherchetiefe; S1/S2 der Variante gehen vor; Matrix-Varianten in fester Reihenfolge | TP-2026-W44-64: Einstellungen je Variante … | `tests/forschung/fallreihe.test.ts` |
| Reihenfolge je Fall alle Varianten; Obergrenze aus Schätzung, teuerstem Lauf oder Vorbehalt; Bremse hält vor dem Lauf, der den Deckel überschreiten würde; Abbruch | TP-2026-W44-65: … | `tests/forschung/fallreihe.test.ts` |
| Lauf: Auftrag und Material wie im Fall, Rolle „eingang“ gesetzt, S2 Verdichtung bzw. Recherche und Entwurf, Modelle der Variante; automatische Prüfungen mit Sollwerten aus dem Entwurf; Reihendatei und ZIP-Inhalt mit Übersicht und Prüfliste | TP-2026-W44-62: Auftrag und Material wie im Fall … | `tests/forschung/fallreihe.test.ts` |
| Bewertungsvorlage erst nach dem Ausfüllen schemakonform (Ajv), nicht verblindet | TP-2026-W44-66: Bewertungsvorlage … | `tests/forschung/fallreihe.test.ts` |
| Oberfläche: Gruppen, Prüfsteine mit Websuche, gesperrter Reparaturfall, Start erst mit Fall und Anbieter, fehlender Schlüssel; Paket-Import mit SHA-256, Ablage und Löschen, Paket nach dem Neuladen; Plan mit Vorbelegung, Prüfsumme und Abweichung; Sperre bei fehlendem Paket; Start, Kostenbremse, ZIP und Archiveintrag | TP-2026-W44-62 bis -66: … | `tests/ui/fallreihe.test.ts` |
| Im Browser: Paket und Plan aus Dateien, Prüfsummen, Vorbelegung, Bremse vor dem ersten Lauf ohne Anfrage, Start mit einem Klick, ZIP-Inhalt, nur die simulierte API, Archiv | Fallreihe: Fallpaket und Plan laden, … | `tests/browser/testlaeufe.spec.ts` |

Angepasst: `tests/ui/einstellungen.test.ts` (Überschriften des Bereichs „Testläufe“ mit „Fallreihe“, nachgeladen), `tests/ci/pruefumfang.test.ts` und `scripts/pruefumfang.mjs` (alle Fälle, ihr Material und `plan.schema.json` sind in die App eingebettet und lösen die Kern-Browsertests aus).

## LEAD-Meldung-v2 in Maske und Ausgabe (0.7.3, Befunddatei `ki-lead-befund_umstellungsplan_2026-W45.json`, UP-2026-W45-03, Freigabe des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Beispielmeldung öffnen ohne Änderung, ohne rohe Objekte, mit den Bezeichnungen der Darstellungsdatei; leere Zeitangabe wird `null`; eine Änderung betrifft nur ihr Feld; Radarachse als Objekt | UP-2026-W45-03: Erfassungsmaske für LEAD-Meldung-v2 › … | `tests/ui/maske-v2.test.ts` |
| Quellenzeile in der Form des Kodierleitfadens, vom Werkzeug zurücklesbar; Zeitstrahlzeile; Kennzahlen mit Teilmengen, Mindestwert, Bandbreite; Entstehung; zitierte Quellen | UP-2026-W45-03: Quellenverzeichnis, Zeitstrahl, Kennzahlen, Entstehung › … | `tests/kern/v2-darstellung.test.ts` |
| Radarachsen als Objekte: Stufen, Legende mit Mindestwert und Grund, Stufe setzen mit Status; v1 unverändert | UP-2026-W45-03: Radarachsen als Objekte › … | `tests/kern/v2-darstellung.test.ts` |
| Werte oder null im Schema; Ausgabestatus mit Freigabe; Dateiname mit Pfad-Platzhaltern | UP-2026-W45-03: Schema, Status und Dateiname › … | `tests/kern/v2-darstellung.test.ts` |
| Kopiervorlage und Rohtabelle mit erzeugtem Quellenverzeichnis und Kennzahlen; PDF mit Quellenverzeichnis, „mindestens 53 Einsatzkräfte“, Entstehung, Bewertungsfeldern | UP-2026-W45-03: Kopiervorlage des Lagebilds › …; PDF einer Meldung nach LEAD-Meldung-v2 › … | `tests/kern/v2-darstellung.test.ts` |


Angepasst ohne Änderung des Solls: `tests/ui/radar-tastatur.test.ts` (Typ des Rückrufs `onChange` von `RadarFeld` allgemein, seit 0.7.3).

## Grunddesign der App-Familie (Nachtrag vom 03.11.2026 zu 0.7.3, Auftrag des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| `design/lead-design.tokens.json`, `design/lead-farbschemata.tokens.json` und die Regeltabellen in `design/README.md` entsprechen Code und `rahmen.json` | Grunddesign: erzeugte Dateien aktuell › … | `tests/format/lead-design.test.ts` (neu) |
| Tokens im Format der DTCG: zulässige `$type`, Hexfarben, Maße in px oder rem; jede Rolle und Signalfarbe beschrieben; Rollen aus dem Profil, Signalfarben nie; Kennungen der Farbschemata wie im Katalog; Umbrüche, Zielgröße, Band und Schrift unabhängig gegen die Stylesheets | Grunddesign: Design Tokens im Format der DTCG › … | `tests/format/lead-design.test.ts` |
| `rahmen.json` gültig nach Schema, Schema lehnt ungültige Regeln ab; Regelkennungen eindeutig, Fundstellen vorhanden, Verweise und Token-Verweise aufgelöst; Hauptnavigation, Bereiche der Einstellungen, Reiter, Phasen der KI-Erfassung und Kennsätze wie im Quelltext; Knopf- und Kastenvarianten im Stylesheet; Wireframes mit Titel und Lizenzvermerk | Grunddesign: rahmen.json › … | `tests/format/lead-design.test.ts` |
| `design/` unter CC BY 4.0 nach LICENSE-CONTENT, Nr. 1 f | Abgleich mit reuse lint (Soll aus sollLizenzen) | `tests/lizenzen/reuse.test.ts` |
| `design/` ist reiner Inhalt (keine Browsertests), `scripts/lead-design.mjs` löst die Kern-Browsertests aus | Prüfumfang je Änderung › Grunddesign …; Generator … | `tests/ci/pruefumfang.test.ts` |

## Landesprofil 1.2.2: Quelle der Thüringer Kreisnamen (Nachtrag zu 0.7.3, Auftrag des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Kreisschlüssel und Namen der 22 Gebietskörperschaften wie im CSV-Export der Verwaltungsstruktur des Landesamts (Stand 01.01.2026), Landkreise mit „Landkreis“ | Kreise nach dem Verzeichnis des Thüringer Landesamts für Statistik … › Schlüssel und Namen der 22 Gebietskörperschaften … | `tests/profil/landesprofil.test.ts` |
| Quelle mit URL, Stand und Abruf im Kopf der Kreisliste und im README des Profils | … › Quelle mit Stand und Abruf … | `tests/profil/landesprofil.test.ts` |

## Schwester-Repos (0.7.5, Befunddatei `ki-lead-befund_schwesterrepos_2026-W45.json`, SR-2026-W45-01, -02 und -04, Freigabe des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Meldungsmodule optional, unbekannte zulässig mit Hinweis, `fassung` Pflicht; Pflicht-Meldungsmodul der Zusammenstellung macht `module` zur Pflicht und wird geprüft; Doppeleinbindung ist ein Fehler | LEAD-Meldung-v2: Meldungsmodule (SR-2026-W45-01) › … | `tests/format/lead-meldung-v2.test.ts` |
| Präfix `KRITIS-` mit ein bis drei Segmenten des Betreiberkürzels gültig; Umlaut, vier Segmente, Segment über acht Zeichen ungültig | LEAD-Meldung-v2: Kennungen der Betreiber (SR-2026-W45-04, …) › … | `tests/format/lead-meldung-v2.test.ts` |
| Herkunft je überlieferter Fassung mit Prüfsumme und Commit; Bündelung 0.3, 0.2, 0.1 aktuell; Begleitbausteine 0.3 gültig, auch als 0.2; 0.3 lehnt `bezug_lead` ab, 0.2 nimmt es an | UP-2026-W45-01: eingebettetes Schema … › …; SR-2026-W45-02: Fassung 0.3 kennt kein bezug_lead mehr … | `tests/format/thessa-baustein.test.ts` |
| Baustein 0.3 als Materialart, unbekannte Fassung mit Liste 0.3, 0.2, 0.1 | UP-2026-W45-01: Erkennung als Materialart … › … | `tests/pipeline/baustein.test.ts` |
| Begleitordner des Landesprofils mit Bausteinen 0.3 | KP-2026-W45-02: … › fünf Bausteine der Fassung 0.3 … | `tests/profil/landesprofil.test.ts` |

## Grunddesign 1.2: Ergänzungen nach dem Abgleich mit KRITIS-LEAD (0.7.6, Entscheidungen des Herausgebers vom 03.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Chips und Segmente zeigen den Fokus als 3 px Ring in „fokus“ mit zweitem Ring in „fokus-abstand“; Chips bei grober Zeigereingabe mindestens 44 px | Grunddesign: rahmen.json › Chips und Segmente: Fokus in „fokus“ mit zweitem Ring (LD-Z02), bei grober Zeigereingabe 44 px (LD-B01), seit 0.7.6 | `tests/format/lead-design.test.ts` |
| Fassung im Kopf von `design/README.md` gleich `rahmen.json` und im Änderungsverlauf eingetragen | Grunddesign: rahmen.json › Fassung in Beschreibung und rahmen.json gleich, mit Eintrag im Änderungsverlauf | `tests/format/lead-design.test.ts` |

## Lernschleife KW 45 (Nachtrag vom 04.11.2026 zu 0.7.6, Befunddatei `ki-lead-befund_lernschleife_2026-W45.json`, LS-2026-W45-01 bis -06, Freigabe des Herausgebers vom 04.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Arbeitsanweisung Erfassung (Beispiel- und Landesprofil): Richtwert keine Obergrenze, gekürzt wird zuerst die Lagebeschreibung | Lernschleife KW 45 › LS-2026-W45-01: … | `tests/profil/lernschleife-w45.test.ts` (neu) |
| Kurzantwortzeile „Nicht übernommen“ nennt gekürzte, zusammengefasste oder nicht zugeordnete Materialteile, bei Kennungen nur die Kennungen | Lernschleife KW 45 › LS-2026-W45-02: … | `tests/profil/lernschleife-w45.test.ts` (neu) |
| Kodierleitfaden (Beispiel- und Landesprofil) Grundregel 6 und Prüfreihenfolge: gerundete amtliche Zählangaben an einer Stufengrenze als Mindestwert, Schätzungen nach der Bandbreitenregel | Lernschleife KW 45, Kodierleitfaden › LS-2026-W45-04: … | `tests/profil/lernschleife-w45.test.ts` (neu) |

Angepasst mit geändertem Soll: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.9.0). LS-2026-W45-03, -05 und -06 sind Text- und Zuordnungsregeln ohne maschinell prüfbares Soll; Gleichstand der Lesefassung und der abgeleiteten Landesdateien prüfen die bestehenden Tests.

## Gesamtkonsistenz KW 45 (0.7.7, Befunddatei `ki-lead-befund_gesamtkonsistenz_2026-W45.json`, GK-2026-W45-01, Freigabe des Herausgebers vom 04.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Platzhalter `NEU-n` nur im Zeitstrahl gehen an den n-ten Sachverhalt ohne Kennung, auch bei mehreren Zeilen desselben Platzhalters; Hinweis `KENNUNG_PLATZHALTER_ZUGEORDNET` nennt jede Zeile | ZS-2026-W44-02: Kennungen vergibt nur die App › GK-2026-W45-01: Platzhalter nur im Zeitstrahl … | `tests/pipeline/zeitstrahl.test.ts` |
| Platzhalter ohne passenden Sachverhalt bleibt stehen, Hinweis `KENNUNG_PLATZHALTER_OFFEN` | ZS-2026-W44-02: … › GK-2026-W45-01: ein Platzhalter ohne passenden Sachverhalt … | `tests/pipeline/zeitstrahl.test.ts` |

## Betreibermeldungen ohne Bewertung (0.7.8, Befunddatei `ki-lead-befund_kritis_2026-W45.json`, KL-2026-W45-01, Freigabe des Herausgebers vom 04.11.2026, Variante A)

| Soll | Test | Datei |
|---|---|---|
| Meldung mit `absender.ebene` „Betreiber“ ist in jedem Status ohne `bewertung` gültig (Ajv und eigener Prüfer), ohne Fehler der Referenzprüfung | LEAD-Meldung-v2: Meldungen von Betreibern ohne Bewertung › KL-2026-W45-01: Betreibermeldung … ohne bewertung ist gültig | `tests/format/lead-meldung-v2.test.ts` |
| Jede andere Ebene ohne `bewertung` ist ungültig, auch im Entwurf | … › KL-2026-W45-01: Absender der Ebene … ohne bewertung ist ungültig | `tests/format/lead-meldung-v2.test.ts` |
| Ist `bewertung` bei einem Betreiber vorhanden, gelten die üblichen Regeln (leere Kernaussage ab „zur_freigabe“ ungültig) | … › KL-2026-W45-01: Betreibermeldung mit bewertung folgt den üblichen Regeln | `tests/format/lead-meldung-v2.test.ts` |
| Die Schemata der mitgelieferten Profile verlangen die Bewertung unverändert | … › KL-2026-W45-01: Behördenschemata der mitgelieferten Profile … | `tests/format/lead-meldung-v2.test.ts` |
| Lagebild, Kopiervorlage, Rohtabelle und PDF lesen eine Betreibermeldung ohne `bewertung` ohne Fehler und ohne rohe Werte | KL-2026-W45-01: Betreibermeldung ohne bewertung in Lagebild und Ausgabe | `tests/kern/v2-darstellung.test.ts` |

## Schätzung nach dem Anbietervergleich (0.7.9, Befunddatei `ki-lead-befund_schaetzung_2026-W45.json`, AV-2026-W45-01 bis -03, Freigabe des Herausgebers vom 04.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Kenndaten der drei internen Erfassungsläufe vom 04.11.2026 liegen in den Spannen, S2 mit 25 % Reserve; Spannen nach der Regel von Hand nachgerechnet | Schätzung von Dauer und Kosten › AV-2026-W45-01 bis -03: Messwerte des Anbietervergleichs … | `tests/pipeline/schaetzung.test.ts` |
| Einzelmessungen (gpt-6-astra „hoch“, Mistral Medium 3.5 „hoch“) tragen den Zusatz „vorläufig, ein Messlauf“, Mistral mit EU-Aufschlag; jede Erfassung eines Cloud-Standard-Profils hat eine Spanne mit Dauer | … › AV-2026-W45-01 bis -03: … Einzelmessungen vorläufig | `tests/pipeline/schaetzung.test.ts` |
| Nicht gemessene Stufe eines gemessenen Modells wird aus demselben Modell hochgerechnet, nicht aus einem fremden Modell gleicher Stufe | … › rechnet nicht gemessene Modelle über den Preis hoch, ohne Dauer | `tests/pipeline/schaetzung.test.ts` |
| Laufschätzung zeigt Opus „mittel“ mit 2–14 Minuten und 0,45–3,35 USD (seit 0.7.20; bis 0.7.19 3–14 Minuten und 1,40–3,35 USD) und nennt viele Sachverhalte als Grund für längere Läufe | … › zeigt die Schätzung je Stufe nach Modell und Aufwand an | `tests/pipeline/schaetzung.test.ts` |

## Anbietervergleich: t0, Radarkennzahlen, Kodierleitfaden 1.10.0 (0.7.10, Befunddatei `ki-lead-befund_anbietervergleich_2026-W45.json`, AV-2026-W45-04 bis -08, Freigabe des Herausgebers vom 04.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Stichtag in der Zukunft: t0 bleibt leer, Hinweis nennt den Vorschlag aus S1 und die Sperre von S2 | Fortschreibung auf den heutigen Stand › AV-2026-W45-07: Stichtag in der Zukunft … | `tests/pipeline/fortschreibung.test.ts` |
| Bestätigung mit leerem t0: Datum und Uhrzeit leer, S2 gesperrt mit Begründung, nach Eingabe von t0 frei | Fortschreibung in der KI-Erfassung › AV-2026-W45-07: … sperrt S2, bis t0 angegeben ist | `tests/ui/fortschreibung.test.ts` |
| Prüfmuster: D3 ohne „D3 Funktion:“, „D3 strukturell:“ oder „D3 Vorsorge:“ und D5 ohne Zielzustand werden gemeldet, offene Achsen und D5 = 0 mit Zielzustand nicht | AV-2026-W45-08: Prüfmuster der Radarbegründung › … | `tests/forschung/plausibilitaet.test.ts` |
| Anteil offener Achsen über alle Sachverhalte und Treffer mit Wortlaut, von Hand gezählt; ohne Meldung null; Spalten `radar_offen` und `radar_pruefmuster` in der Übersicht | AV-2026-W45-08: Radarkennzahlen je Lauf › … | `tests/forschung/fallreihe.test.ts` |
| Lauf der Fallreihe trägt `radar_offen` gleich der Zählung aus dem Entwurf und `radar_pruefmuster` gleich der Zahl der Hinweise | Fallreihe: Lauf und Ergebnis-ZIP (TP-2026-W44-62, -65, -66) › … | `tests/forschung/fallreihe.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.10.0). AV-2026-W45-04 bis -06 sind Kodierregeln ohne maschinell prüfbares Soll; Gleichstand der Lesefassung und des abgeleiteten Landesprofils prüfen die bestehenden Profiltests.

## Oberfläche von Profilen und Auswertung (0.7.11, Befunddatei `ki-lead-befund_ux_2026-W45.json`, UX-2026-W45-01 bis -32, Freigabe des Herausgebers vom 04.11.2026)

| Soll | Test | Datei |
|---|---|---|
| `#/auswertung/…` und `#/lagebild/…` ergeben dieselbe Adresse, geschrieben wird `#/auswertung/…` | UX-2026-W45-05: Adresse der Auswertung › … | `tests/ui/ux-2026-w45.test.ts` |
| Sammelerinnerung nur an echte Adressen offener Stellen, in Bcc; Alter in Worten | UX-2026-W45-07: Meldestatus › … | `tests/ui/ux-2026-w45.test.ts` |
| Ablage einzeilig, Ausgaben im Menü, „Alle entfernen“ in der Dateiliste, Reiter geordnet mit Trennern | UX-2026-W45-01 bis -03: … | `tests/ui/ux-2026-w45.test.ts` |
| Kennzahlen in zwei Gruppen als Knöpfe, volle Skala, eigene Meldung gekennzeichnet und abwählbar | UX-2026-W45-06, -08, -09: Übersicht › … | `tests/ui/ux-2026-w45.test.ts` |
| Eigene Meldung zuerst, Sortierung, Schemamarke nur bei Abweichung, Dateiname nicht im Kopf | UX-2026-W45-10 bis -12: Meldungen › … | `tests/ui/ux-2026-w45.test.ts` |
| Filter nach Art, Land und Text; Chips mit Anzahl | UX-2026-W45-14: Filter der Sachverhalte › … | `tests/ui/ux-2026-w45.test.ts` |
| Bezug sichtbar, Baum mit sieben Ländersachverhalten unter DE-20261014-7QKD | UX-2026-W45-15: … | `tests/ui/ux-2026-w45.test.ts` |
| Matrix 8 × 8 mit „U“ für offen, Zeile öffnet Karte, Umschalter auf Karten | UX-2026-W45-16: … | `tests/ui/ux-2026-w45.test.ts` |
| Offene Achse: keine Fläche, keine Kante dorthin, Ring am Rand | UX-2026-W45-17: … | `tests/ui/ux-2026-w45.test.ts` |
| Überlagerung bis drei Sachverhalte mit Legende | UX-2026-W45-18: … | `tests/ui/ux-2026-w45.test.ts` |
| Bearbeitungsstand senkt die Zahl, wird gespeichert, steht im Bericht und fällt bei geänderter Meldung weg | UX-2026-W45-19: … | `tests/ui/redaktionscheck.test.ts` |
| Filter nach Einstufung, Bearbeitete ausblenden, Textbaustein zugeklappt | UX-2026-W45-21: … | `tests/ui/redaktionscheck.test.ts` |
| Vom Befund zum Sachverhalt (gefiltert, aufgeklappt) und in die Erfassung | UX-2026-W45-22: … | `tests/ui/redaktionscheck.test.ts` |
| Kopiervorlage eingeklappt, Auswahl kopieren, Kopf gegliedert | UX-2026-W45-23, -24: … | `tests/ui/ux-2026-w45.test.ts` |
| Rohtabelle: Kernspalten vorn, Zeile aufklappbar; Spaltengruppen kompakt, zuschaltbar, gespeichert | UX-2026-W45-25, -26: … | `tests/ui/ux-2026-w45.test.ts` |
| Profilkarten einheitlich zugeklappt, Eckdaten, „Verwenden“ ohne Sprung, Chip nur bei Befund, Namenszusatz, Farbband, technische Angaben, „Exportieren“ | UX-2026-W45-27 bis -32: … | `tests/ui/profile.test.ts` |
| Reiter bei 390 px nach dem Laden im ersten Bildschirm, einzeilig und waagerecht scrollbar; mitlaufend unter dem Kopf | UX-2026-W45-01, -03: Smartphone › … ; UX-2026-W45-03: … | `tests/browser/ux-2026-w45.spec.ts` |
| Kopiervorlage und Rohtabelle beim Beispiel Ilka unter 3.000 px | UX-2026-W45-23, -25: … | `tests/browser/ux-2026-w45.spec.ts` |

## KRITIS-LEAD: Module, Kennungen der Betreiber, Zugang „betriebsintern“ (0.7.12, Befunddatei `ki-lead-befund_kritis_2026-W45-b.json`, KL-2026-W45-02, -05, -06, Freigabe des Herausgebers vom 05.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Kopien der Module unverändert (Prüfsumme wie herkunft.json), Fassung 0.3, voller Commit und Quellpfad in KRITIS-LEAD | KL-2026-W45-02: eingebettete Module von KRITIS-LEAD › Kopien unverändert … | `tests/format/kritis-module.test.ts` |
| Module gültig nach Draft 2020-12, nur interne Verweise | KL-2026-W45-02: … › Module sind gültige Schemata … | `tests/format/kritis-module.test.ts` |
| Kern mit beiden Modulen zusammengestellt: für den eigenen Prüfer verwendbar | KL-2026-W45-02: … › Zusammenstellung mit dem Kern … | `tests/format/kritis-module.test.ts` |
| Betreibermeldung gültig; falsche Modulfassung, fehlender Sektor und Echtdaten ungültig (eigener Prüfer gleich Ajv) | KL-2026-W45-02: … › Betreibermeldung gültig … | `tests/format/kritis-module.test.ts` |
| `betriebsintern` zulässig in Kern und zusammengestellten Schemata, unbekannter Wert ungültig | KL-2026-W45-06: Zugang „betriebsintern“ › zulässiger Wert … | `tests/kern/v2-darstellung.test.ts` |
| Quellenzeile mit „(betriebsintern)“, das Werkzeug liest dieselben Felder zurück | KL-2026-W45-06: … › Quellenzeile mit Vermerk … | `tests/kern/v2-darstellung.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.11.0). KL-2026-W45-05 ist eine Kodierregel ohne maschinell prüfbares Soll; die Fassungen prüft `tests/profil/fassungen.test.ts`.

## Standard-Profil Anthropic: S1 mit Sonnet „mittel“, Schätzung nach der Folgereihe (0.7.13, Entscheidung des Herausgebers vom 05.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Standard-Profil, Vorgabe der App und Vorgabeaufwand führen S1 mit Sonnet „mittel“; das bis 0.7.12 gültige Profil ist unabhängig festgehalten | Fassung 7 → 8 (0.7.13): S1 Anthropic mit Sonnet „mittel“ › das heutige Standard-Profil und die Vorgaben der App führen S1 mit Sonnet „mittel“ | `tests/pipeline/einstellungen.test.ts` |
| Gespeicherte Einstellungen genau nach dem bisherigen Standard-Profil Anthropic folgen danach dem heutigen | … › wer genau dem bisherigen Standard-Profil Anthropic folgt, folgt danach dem heutigen | `tests/pipeline/einstellungen.test.ts` |
| Ohne eigenes S1-Modell wird der bisherige Vorgabeaufwand „hoch“ zu „mittel“; andere Aufgaben bleiben | … › Vorgaben des Profils mit dem bisherigen Vorgabeaufwand „hoch“ erhalten „mittel“; Modellfelder bleiben leer | `tests/pipeline/einstellungen.test.ts` |
| Eigenes S1-Modell, anderer S1-Aufwand, Abweichung in einer anderen Aufgabe und Fassung 8 bleiben unverändert | … › eine abweichende Wahl bleibt: … | `tests/pipeline/einstellungen.test.ts` |
| Kenndaten der Folgereihe vom 05.11.2026 liegen in den Spannen; S1 Sonnet „mittel“ und „hoch“ sowie Erfassung Opus „hoch“ nach der Regel von Hand nachgerechnet, Sonnet „hoch“ und Opus „hoch“ als vorläufig gekennzeichnet | Schätzung von Dauer und Kosten › Folgereihe 05.11.2026: … | `tests/pipeline/schaetzung.test.ts` |
| Vergleichsauswertung: heutiges Standard-Profil Anthropic vor dem bis 0.7.12 gültigen als Bezug, anderes S1 ohne Bezug | Auswertung der Vergleichsläufe › seit 0.7.13: das heutige Standard-Profil … | `tests/forschung/vergleichsauswertung.test.ts` |
| Orientierungssuche mit dem S1-Modell der Vorgaben (Sonnet) ohne erzwungene Suche, Aufwand „niedrig“ | KP-2026-W44-04/-05: Orientierungssuche als Bestandteil von S1 › kein erzwungener Modellwechsel: … | `tests/pipeline/recherche-pflicht.test.ts` |

## Lernschleife KW 45, Nachtrag (Nachtrag vom 05.11.2026 zu 0.7.13, Befunddatei `ki-lead-befund_lernschleife_2026-W45-b.json`, LS-2026-W45-08, Freigabe des Herausgebers vom 05.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Kodierleitfaden (Beispiel- und Landesprofil) Abschnitt 4: Tendenz als erwartete Entwicklung ab t0, getragen von belegtem Verlauf oder Prognose einer zuständigen Stelle, bei belegter Kopplung auch für Folgesachverhalte, Szenario allein trägt nicht, Grundlage im Bewertungstext; Kurzbeispiel in Abschnitt 7 | Lernschleife KW 45 (Nachtrag), Kodierleitfaden › LS-2026-W45-08: … | `tests/profil/lernschleife-w45.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.12.0).

## Grunddesign 1.4: „und“ statt „&“ (0.7.14, Entscheidung des Herausgebers vom 05.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Bereiche der Einstellungen ohne „&“, mit „KI-Anbieter und API“, „Modelle und Aufwand“, „Recherche und Grenzen“; LD-T05 als SOLL-Regel in rahmen.json | Grunddesign: rahmen.json › LD-T05: Bereiche der Einstellungen verbinden mit „und“ … | `tests/format/lead-design.test.ts` |

Angepasst ohne Änderung des Solls (neue Namen der Bereiche): `tests/ui/einstellungen.test.ts`, `tests/ui/modellwahl.test.ts`, `tests/ui/recherchetiefe.test.ts`, `tests/ui/sprungziele.test.ts`, `tests/ui/betrieb.test.ts`, `tests/ui/testlaeufe.test.ts`, `tests/pipeline/einstellungen.test.ts`, `tests/pipeline/recherchetiefe.test.ts`, `tests/browser/einstellungen.spec.ts`, `tests/browser/hilfen.ts`, `tests/browser/kisymbol.spec.ts`, `tests/probe/mistral.spec.ts`, `tests/probe/stelle.spec.ts`.

## Grunddesign 1.5: Füllfarben für Diagramme (Nachtrag vom 05.11.2026 zu 0.7.14, Entscheidung des Herausgebers vom 05.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Token-Gruppe `fuell` mit vier Füllfarben in den Werten von Thessa, Kontrastschemata wie hell bzw. dunkel, CSS-Name, nie aus einem Profil; LD-F04 nennt sie | Grunddesign: Design Tokens im Format der DTCG › Füllfarben für Diagramme wie in Thessa übernommen … | `tests/format/lead-design.test.ts` |

## Offene Befunde KW 45 (0.7.15, Sammelbefunddatei `ki-lead-befund_offen_2026-W45.json`, Freigabe des Herausgebers vom 06.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Knöpfe „Übernehmen“, „Protokoll“ und „Löschen“ der früheren Läufe beginnen ihren zugänglichen Namen mit der Beschriftung, gefolgt von „: Lauf n vom …“ | OB-2026-W45-05: Knöpfe je früherem Lauf nennen den sichtbaren Text zuerst › … | `tests/ui/ki-erfassung-laeufe.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.12.1). OB-2026-W45-01 bis -04, -06 und -07 ändern nur Dokumentation bzw. Kodierleitfaden ohne eigenen Test.

## CI-Lieferkette: Browsertests im Containerbild von Playwright, minimatch 11 (Dependabot #10) (Nachtrag vom 10.11.2026 zu 0.7.15)

| Soll | Test | Datei |
|---|---|---|
| Browsertests im Job „browser“ im Containerbild `mcr.microsoft.com/playwright:v<Version>-noble` mit der Version aus „pruefen“; keine Installation von Browsern oder Systempaketen; Veröffentlichung erst nach „pruefen“ und „browser“ | GitHub Actions › Containerbild: pages.yml führt die Browsertests im Bild von Playwright in der installierten Version aus … | `tests/ci/actions.test.ts` |
| minimatch ab 11.0.1 und glob ab 14.0.2 (Dependabot-Warnung #10) | Lieferkette der Entwicklungsabhängigkeiten › Dependabot-Warnung #10 … | `tests/ci/actions.test.ts` |

Angepasst mit geändertem Soll: `tests/ci/actions.test.ts` (18 statt 15 Einbindungen von Actions).

## Grunddesign 1.6: Hinweisband der App-Familie (0.7.16, Entscheidung des Herausgebers vom 10.11.2026)

| Soll | Test | Datei |
|---|---|---|
| LD-R04 als MUSS mit einheitlichem Wortlaut, Mittelpunkt mit geschützten Leerzeichen (kein Umbruch am Mittelpunkt), nicht ausblendbar; Fläche amt-tief, Text auf-amt-hover, keine Signalfarbe; Kopfbereich mitlaufend, kompakt ohne Abschneiden | Grunddesign: rahmen.json › LD-R04: einheitliches Hinweisband … | `tests/format/lead-design.test.ts` |
| Hysterese 96 px (mindestens volle Bandhöhe über 8 px) und 8 px, Klasse „kompakt“ am Kopfbereich, Wortlaut bleibt | kompaktNach …, useKopfKompakt … | `tests/ui/kopfkompakt.test.ts` |
| Im Browser (390 und 1280 px, Umbruch zusätzlich von 300 bis 1400 px): Hinweis mit Wortlaut, kein Umbruch am Mittelpunkt, Fläche in der tiefen Aktionsfarbe; nach dem Scrollen schmaler, ganzer Wortlaut sichtbar (kein Abschneiden), Reiter der Auswertung unter dem Kopfbereich (seit 0.7.22 nur ab 640 px, UX-2026-W46-02), am Seitenanfang wieder vollständig; kein Flackern knapp über der Schwelle; Schrittleiste nach der gemessenen Höhe | Hinweisband … | `tests/browser/hinweisband.spec.ts` |

Angepasst ohne Änderung des Solls (Kopfbereich statt Kopfleiste als Bezug): `tests/ui/sprungziele.test.ts`, `tests/browser/ux-2026-w45.spec.ts`; `tests/browser/sprungziele.spec.ts` misst den Abstand ab dem Kopfbereich und liest die Stelle der KI-Erfassung, nachdem das Band schmaler geworden ist.

## Grunddesign 1.7: Schrittnamen mit „und“ (0.7.17, Entscheidung des Herausgebers vom 11.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Schrittnamen aller mitgelieferten Profile ohne „&“ und „/“, darunter „Ereignisse und Sachverhalte“, „Quellen und Referenzen“, „Prüfen und Exportieren“; Feldnamen „Quellen & Referenzen“ und „Ereignisse/Sachverhalte“ unverändert | Grunddesign › LD-T05: Schrittnamen der Profile verbinden mit „und“, nicht mit „&“ oder „/“ (seit Grunddesign 1.7, KI-LEAD 0.7.17) | `tests/format/lead-design.test.ts` |

Umbenannt (nur Schrittname im Testnamen): „Meldung: Management Summary als eigener Schritt › „Prüfen & Exportieren“ ohne Management Summary …“ → „… „Prüfen und Exportieren“ ohne Management Summary …“ (`tests/ui/meldung-schritte.test.ts`); „ZS-2026-W44-01: Zeitstrahl auf der Seite „Quellen & Referenzen““ → „… „Quellen und Referenzen““ (`tests/ui/zeitstrahl.test.ts`); „Meldung: fünfter Schritt „Management Summary“ nach „Prüfen & Exportieren“ …“ → „… nach „Prüfen und Exportieren“ …“ (`tests/browser/hauptablauf.spec.ts`).

Angepasst ohne Änderung des Solls (neue Schrittnamen): `tests/ui/erfassung.test.ts`, `tests/ui/sprungziele.test.ts`, `tests/browser/sprungziele.spec.ts`, `tests/browser/baukasten.spec.ts`, `tests/browser/ux-2026-w44.spec.ts`, `tests/browser/eingabehilfen.spec.ts`; `tests/profil/lead-justiz.test.ts` (Profilversion 0.3.1).

## Grunddesign 1.8: Seitentitel und Kopfleiste (0.7.18, Entscheidung des Herausgebers vom 11.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Seitentitel „<Ansicht> – KI-LEAD“ beim Start und nach jedem Wechsel der Ansicht | Seitentitel und Kopfleiste (seit 0.7.18, Grunddesign 1.8) › LD-N07: der Seitentitel nennt die Ansicht vor dem Produktnamen und folgt jedem Wechsel | `tests/ui/app.test.ts` |
| Zusatz „Lagemeldungen mit KI-Unterstützung“ | Seitentitel und Kopfleiste (seit 0.7.18, Grunddesign 1.8) › LD-R02: Zusatz zum Produktnamen nennt den Gegenstand, nicht den Status | `tests/ui/app.test.ts` |
| Titel aus den Namen der Hauptnavigation, Reparaturseite „Reparatur – KI-LEAD“, `index.html` „KI-LEAD“; LD-N07 und LD-N08 als MUSS | Grunddesign › LD-N07: Seitentitel „<Ansicht> – KI-LEAD“ mit den Namen der Hauptnavigation (seit Grunddesign 1.8, KI-LEAD 0.7.18) | `tests/format/lead-design.test.ts` |
| Einträge der Hauptnavigation mindestens 44 px hoch, Überfahren auf zarter Fläche | Grunddesign › LD-N08: Einträge der Hauptnavigation mit Überfahren und mindestens 44 px Höhe (seit Grunddesign 1.8, KI-LEAD 0.7.18) | `tests/format/lead-design.test.ts` |

Angepasst mit geändertem Soll: `tests/browser/pwa-update.spec.ts` (Titel der Reparaturseite „Reparatur – KI-LEAD“).

## Kennzahlen-Bausteine aus KSNV als Materialart (0.7.19, Entscheidung des Herausgebers vom 12.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Eingebettetes Original und Begleitschema unverändert, Kernschema mit der von KSNV gepinnten Prüfsumme; gebündeltes Schema aktuell | KSNV-Kennzahlen: eingebettetes Schema … › Original unverändert …; › gebündeltes Schema aktuell … | `tests/format/ksnv-baustein.test.ts` |
| Original für den eigenen Prüfer unbrauchbar, gebündeltes Schema verwendbar und ohne äußere Verweise (`land` aus dem Begleitschema); zwei Bausteine gültig und beschädigte Bausteine ungültig im Gleichlauf mit Ajv | KSNV-Kennzahlen: … › Original mit absoluten Verweisen …; › zwei Bausteine …; › beschädigte Bausteine … | `tests/format/ksnv-baustein.test.ts` |
| Länderneutral: Baustein nach einem anderen Landesprofil (Ebene „bezirk“) gültig, im Gleichlauf mit Ajv | KSNV-Kennzahlen: … › länderneutral … | `tests/format/ksnv-baustein.test.ts` |
| Materialart „kennzahlen-baustein“ mit Anzeige (App, Raum, Datenstand, Kennzahlen, ohne Einsatzmeldungen); an die KI ohne `herleitung`; unbekannte Fassung und Schemabefund bleiben JSON mit Hinweis | KSNV-Kennzahlen (0.7.19): Erkennung als Materialart … › … | `tests/pipeline/baustein.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/baustein.test.ts` (UP-2026-W45-01: unbekannte Fassung nennt das Format).

## Schätzung der Erfassung nach der Fallreihe vom 13.11.2026 (0.7.20, Entscheidung des Herausgebers vom 14.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Kenndaten der zwölf Läufe (S1 Sonnet „mittel“, S2 Opus „mittel“) liegen in den Spannen, S2 mit 25 % Reserve zur Obergrenze; Untergrenzen der Erfassung mit Opus „mittel“ 120 s und 0,45 USD von Hand nach der Regel; vorläufige Spanne für Opus „hoch“ mit derselben Untergrenze; Anzeige „2–14 Minuten, 0,45–3,35 USD“ | Schätzung von Dauer und Kosten › Fallreihe 13.11.2026: Messwerte liegen in den Spannen; Untergrenzen der Erfassung mit Opus erweitert | `tests/pipeline/schaetzung.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/schaetzung.test.ts` (Messwerte, Anzeige, Hochrechnung für Fable, frühere Reihen), `tests/ui/modellwahl.test.ts` (Kopfzeile der Wahl je Lauf).

## Grunddesign 1.9: Schrittleiste nur mit dem Punkt (0.7.21, Entscheidung des Herausgebers vom 14.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Ein Schritt mit Befund trägt nur den Punkt in „kritisch“; keine Regel färbt Rand oder Ziffer der Nummer, kein Haken je Schritt; LD-A04 nennt den Punkt als einzige Markierung | Grunddesign › LD-A04: Punkt als einzige Befundmarke, Rand und Ziffer der Nummer ohne Farbe (seit Grunddesign 1.9, KI-LEAD 0.7.21) | `tests/format/lead-design.test.ts` |

## Auswertung und Profile nach der UX-Prüfung 2026-W46 (0.7.22, Befunddatei `ki-lead-befund_ux_2026-W46.json`, UX-2026-W46-01 bis -07, Freigabe des Herausgebers vom 14.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Ohne echte Adresse kein Link auf eine Platzhalteradresse; je offene Stelle „Text kopieren“ mit Betreff und Text der Erinnerung | UX-2026-W46-01: Erinnerung ohne echte Adressen › … | `tests/ui/ux-2026-w46.test.ts` |
| Bei 390 × 844 px belegt der mitlaufende Bereich nach dem Scrollen höchstens 230 px; Reiter scrollen mit; alle fünf Bereiche der Hauptnavigation im Bild | UX-2026-W46-02, -03: Smartphone › UX-2026-W46-02: … | `tests/browser/ux-2026-w46.spec.ts` |
| Randverlauf als Maske, solange am Rand weitere Reiter liegen; am Ende der Leiste keiner | UX-2026-W46-02, -03: Smartphone › UX-2026-W46-03: … | `tests/browser/ux-2026-w46.spec.ts` |
| Mittlere Stufen der Tendenz grau, keine in einer Farbe der Beurteilung; Rot und Grün für Verschärfung und Entspannung | UX-2026-W46-04: Farben der Tendenz › … | `tests/ui/ux-2026-w46.test.ts` |
| In der aufgeklappten Profilkarte keine innere Aufklappzeile größer als die äußere | UX-2026-W46-05: … | `tests/browser/ux-2026-w46.spec.ts` |
| Ebene und Referenzraum je Profilkarte nur einmal, keine Sprungleiste | UX-2026-W46-06: aufgeklappte Profilkarte ohne Dopplung › … | `tests/ui/ux-2026-w46.test.ts` |
| Gemeldete Stellen bei 1440 und 390 px: Name ohne Umbruch und ungekürzt, Zeitpunkt darunter, Kacheln einer Zeile gleich hoch | UX-2026-W46-07: gemeldete Stellen bei … px › … | `tests/browser/ux-2026-w46.spec.ts` |

Angepasst mit geändertem Soll: `tests/lagebild/lagebild.test.ts` (Tendenz „Stabilisierung“ grau), `tests/ui/profile.test.ts` (Angaben ohne Ebene und Referenzraum; Test der Sprungleiste entfällt), `tests/browser/hinweisband.spec.ts` (bei 390 px scrollen die Reiter mit).

## Zwischenstand beim Aushängen, stabile Oberflächentests (0.7.23, Entscheidung des Herausgebers vom 14.11.2026)

| Soll | Test | Datei |
|---|---|---|
| Eine ausstehende Änderung steht nach dem Aushängen der App sofort im Speicher; danach schreibt kein Zeitgeber mehr | Zwischenstand beim Aushängen (seit 0.7.23) › … | `tests/ui/app.test.ts` |

Angepasst ohne geändertes Soll: `tests/ui/ueber.test.ts` (wartet, bis die Einstellungen stehen, bevor „Über KI-LEAD“ geklickt wird), `tests/browser/ux-2026-w45.spec.ts` (Lage der Reiter unter dem Kopfbereich wiederholt geprüft, bis das Hinweisband schmaler geworden ist).

## KI-Pipeline nach LEAD-Meldung-v2 (0.8.0, UP-2026-W45-04)

Testprofil: Landes- und Beispielprofil mit der Zusammenstellung unter `formate/lead-meldung-v2/beispiel(-land)` und der Vorlage der Darstellungsdatei (`tests/support/v2profil.ts`, seit 0.8.0 mit den Variablen des Absenders als Pfade). Soll unabhängig vom Code: das fiktive v2-Beispiel Thüringen, die unveränderten Bausteine aus Thessa und KSNV und von Hand gesetzte Werte.

| Soll | Test | Datei |
|---|---|---|
| Ausgabeschema ohne Bedingungen und Muster, ohne Felder der App, nur bekannte Module, Bewertung Pflicht; Beispiel ohne App-Felder gültig (Ajv); strenges Schema ohne offene Objekte; v1 unverändert | UP-2026-W45-04: Ausgabeschema für die KI … › … | `tests/pipeline/v2-pipeline.test.ts` |
| Systemauftrag mit Ausgabeschema und Ausgaberegeln (Zuordnung der v1-Kennsätze zu Feldern), Reparatur mit Ausgabeschema | UP-2026-W45-04: Ausgabeschema für die KI … › Systemauftrag …, Reparatur … | `tests/pipeline/v2-pipeline.test.ts` |
| Nachbearbeitung: Identität, Status, Absender (Land und Bund), t0 mit Versatz, Freigabe leer, Entstehung mit SOPs, Kodierleitfaden, Arbeitsanweisung, Modellen je Stufe und Lauf; Zeitangaben vereinheitlicht; UUID Version 7 | UP-2026-W45-04: Nachbearbeitung nach v2 … › … | `tests/pipeline/v2-pipeline.test.ts` |
| Kennungen mit sechs Zufallszeichen, Bezug als Objekte mit meldung_id, Zeitstrahl je Sachverhalt mit IDs, erstmals_gemeldet und Bewertungszeilen; Vormeldung unverändert und wiederhergestellt; Quellen-IDs der Vormeldung | UP-2026-W45-04: Kennungen, Bezug und Zeitstrahl nach v2 … › … | `tests/pipeline/v2-pipeline.test.ts` |
| Übernahme aus Bausteinen: Werte wiederhergestellt, Kennzahl und Quelle ergänzt, Teilmenge umgesetzt (KSNV); Einsatzmeldungen und Prüfsumme (Thessa); unbekannte Verweise, fehlender Verweis, ungenutzter Baustein; Referenzprüfung kennt das Modul | UP-2026-W45-04: Übernahme aus Kennzahlen-Bausteinen … › … | `tests/pipeline/v2-pipeline.test.ts` |
| Steuerungsblock v2 und ganzer Lauf S2/S3 mit Skriptanbieter, auch mit Reparatur | UP-2026-W45-04: Steuerungsblock und Lauf S2/S3 mit v2 › … | `tests/pipeline/v2-pipeline.test.ts` |
| Management Summary: Fristen aus `handlungsbedarf.fristen`, ohne Zeitstrahl und Bausteinherkunft; abweichende Bewertung aus dem Feld | UP-2026-W45-04: Management Summary mit v2-Feldern … › … | `tests/pipeline/v2-pipeline.test.ts` |
| Abnahme nach der Befunddatei: drei Kennzahlen aus Sonneberg 10:00 Uhr mit neuen Nummern, Teilmenge umgeschrieben, Werte unverändert, Wertabweichung gemeldet; Einsatzmeldung als Maßnahme „begonnen“ und Zeitstrahlzeile 13.10.2026, 23:30 Uhr; keine Kennung aus `herleitung`; Beginn nach t0 und fehlende Obermenge | UP-2026-W45-04: Übernahme aus Kennzahlen-Bausteinen … › Abnahme nach der Befunddatei …, Einsatzmeldung mit Beginn nach t0 … | `tests/pipeline/v2-pipeline.test.ts` |
| KI-Kennzeichnung liest Modelle und Werkzeug aus der Entstehung nach v2 | UP-2026-W45-04: KI-Kennzeichnung aus der Entstehung nach v2 › … | `tests/pipeline/v2-pipeline.test.ts` |
| Kennzahlregeln für Bausteine in Abschnitt 6 der Kodierleitfäden von Beispiel- und Landesprofil; die Regeln der App verweisen nur darauf | UP-2026-W45-04: Kennzahlregeln an einer Stelle … › … | `tests/pipeline/v2-pipeline.test.ts` |
| Modul `lead-baustein` ist ein gültiges Schema nach Draft 2020-12; erzeugte Profilschemata aktuell | LEAD-Meldung-v2: Schemata › Kern- und Modulschema …, Zusammenstellung … | `tests/format/lead-meldung-v2.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.13.0). Angepasst ohne geändertes Soll: `tests/format/lead-meldung-v2.test.ts` (Modul `lead-baustein` in der Liste der Schemata).

## Grunddesign 1.10, Schrittleiste und Fehlerkästen (0.8.1, KP-2026-W46-01 bis -06)

| Soll | Test | Datei |
|---|---|---|
| Auf breiten Bildschirmen steht die Leiste nach dem Scrollen in die Mitte des Arbeitsbereichs 0 bis 24 px unter dem Kopfbereich, in Erfassung, KI-Erfassung und Einstellungen (LD-A03) | KP-2026-W46-01: Leiste von „…“ läuft unter dem Kopfbereich mit (LD-A03) | `tests/browser/hinweisband.spec.ts` |
| Kein Kasten, der `kasten-fehler` tragen kann, mit fester Rolle `status`; LD-M01 nennt die Rolle alert | Grunddesign › KP-2026-W46-02: Kästen, die Fehler zeigen können, tragen dann die Rolle alert, nie fest status (LD-M01, seit 0.8.1) | `tests/format/lead-design.test.ts` |
| Eine ungültige Datei in der Erfassung erscheint als Kasten „Fehler“ mit Rolle `alert` | KP-2026-W46-02: ungültige Datei in der Erfassung erscheint als Fehler mit Rolle alert | `tests/browser/barrierefreiheit.spec.ts` |

Die Regeltexte von LD-F05, LD-A01, LD-E04 und LD-M04 (KP-2026-W46-03 bis -06) prüfen die vorhandenen Tests zu `design/rahmen.json` und `design/README.md` (Gleichlauf, Fassung mit Eintrag im Änderungsverlauf).

## Kennzahlen-Bausteine in Lagebild und Verdichtung (0.8.2, UP-2026-W45-05)

Soll unabhängig vom Code: die unveränderten fiktiven Bausteine aus Thessa (Orkantief „Ilka“) und KSNV, die fiktiven Meldungen des Landesprofils, von Hand gerechnete Summen und von Hand abgewandelte Kopien. Testprofil für v2 wie bei 0.8.0 (`tests/support/v2profil.ts`).

| Soll | Test | Datei |
|---|---|---|
| Abnahme: drei Kreise 10:00 Uhr summiert (einsatzbereit 22 + 20 + 37 = 79, Einsätze 3 + 0 + 8 = 11), kein Gegenstand über Datenstände, „Einrichtungen ohne Feuerwehr“ getrennt | UP-2026-W45-05: Rechenhilfe aus Kennzahlen-Bausteinen … › drei Kreise 10:00 Uhr … | `tests/kern/bausteinverdichtung.test.ts` |
| Einsatzkräfte mit Meldequote (K13/K14 Sonneberg) getrennt je Raum, Quote je Raum, keine Summe | UP-2026-W45-05: Rechenhilfe … › Einsatzkräfte mit Meldequote … | `tests/kern/bausteinverdichtung.test.ts` |
| Land als erfasster Ausschnitt; mit Sonneberg 10:30 Uhr gilt für Thüringen der Land-Baustein (151), keine Summe 151 + 55; mehrere Datenstände Sonneberg | UP-2026-W45-05: Rechenhilfe … › Land-Baustein … | `tests/kern/bausteinverdichtung.test.ts` |
| EM-20261014-UNBF einmal, Zählort Sonneberg, helfend Hildburghausen, im Land enthalten; sieben Kennungen | UP-2026-W45-05: Rechenhilfe … › Einsatzmeldungen je Kennung einmal … | `tests/kern/bausteinverdichtung.test.ts` |
| Rechenhilfe nur ab zwei Bausteinen oder mit Ausschnitt | UP-2026-W45-05: Rechenhilfe … › Rechenhilfe nur bei … | `tests/kern/bausteinverdichtung.test.ts` |
| Mindestwert pflanzt sich fort; geschätzt und Raum ohne Schlüssel getrennt; überlappende Räume getrennt; derselbe Raum einmal | UP-2026-W45-05: Regeln der Rechenhilfe an abgewandelten Bausteinen › … | `tests/kern/bausteinverdichtung.test.ts` |
| Summenprüfung: Datenstand und Raum (145, 73), Meldequote (69, 122) unzulässig; 79 und 151 frei; andere Einheit kein Treffer | UP-2026-W45-05: Prüfungen nach S2 › unzulässige Summen … | `tests/kern/bausteinverdichtung.test.ts` |
| v2: `KENNZAHL_SUMME_UNZULAESSIG`, `KENNZAHL_LANDESWEIT` (nicht bei fremder Quelle, nicht mit Zusatz), `KENNZAHL_BELEG` mit D1, D4, D5, D8 nur mit Lagenradar; KSNV ohne Belegachsen | UP-2026-W45-05: Prüfungen nach S2 › LEAD-Meldung-v2 …; › KSNV … | `tests/kern/bausteinverdichtung.test.ts` |
| v1: Zahl im Text als unzulässige Summe statt Abweichung, zulässige Summe ohne Hinweis; Landeszahl ohne Kennzeichnung als Ausschnitt | UP-2026-W45-05: Prüfungen nach S2 › LEAD-Meldung-v1 … | `tests/kern/bausteinverdichtung.test.ts` |
| Lagebild: vier Bausteine als Material, null zusätzliche Meldungen; Zähler, Sachverhalte, Meldestatus und Redaktionscheck unverändert; nur Bausteine ohne Lesefehler | UP-2026-W45-05: Kennzahlen-Bausteine als Material im Lagebild › Abnahme … | `tests/lagebild/baustein.test.ts` |
| Prüfstand gültig, unbekannte Fassung, Schemabefund; ohne Schemata Material mit unbekannter Fassung | UP-2026-W45-05: … › Prüfstand … | `tests/lagebild/baustein.test.ts` |
| Beispiel „Ilka“ mit `material` (neun Dateien, vier Meldungen, fünf Bausteine), Rechenhilfe; Beispiel ohne `material` unverändert | UP-2026-W45-05: … › Beispiel „Orkantief Ilka“ … | `tests/lagebild/baustein.test.ts` |
| Oberfläche: Liste mit Prüfstand und Ausschnitt, Rechenhilfe, keine Bausteine in der Dateiliste; Übergabe mit fünf vorausgewählten Bausteinen und Rolle „material“ | UP-2026-W45-05: Kennzahlen-Bausteine als Material in der Auswertung › … | `tests/ui/lagebild-material.test.ts` |
| KI-Erfassung übernimmt einen Baustein mit der Rolle „material“ als Kennzahlen-Baustein | UP-2026-W45-05: Kennzahlen-Baustein mit der Rolle „material“ … › … | `tests/ui/app.test.ts` |
| S2/S3 mit Skriptanbieter (v2): Rechenhilfe im Material und Regel im Systemauftrag, Zusatz im Raum ohne Abweichung, `BAUSTEIN_AUSSCHNITT`, `KENNZAHL_SUMME_UNZULAESSIG` (206 = 151 + 55), `KENNZAHL_LANDESWEIT`, `KENNZAHL_BELEG`; Zusatz der KI ohne Hinweis | UP-2026-W45-05: Verdichtung mit mehreren Kennzahlen-Bausteinen … › … | `tests/pipeline/v2-pipeline.test.ts` |
| Rechenhilfe nach dem Material ab zwei Bausteinen oder mit Ausschnitt, Summe 28 + 23 = 51; Regel im Steuerungsblock; Schließtag neutralisiert | UP-2026-W45-05: Rechenhilfe im Material an die KI › … | `tests/pipeline/baustein.test.ts` |
| `beispiele[].material` als Text abgewiesen; leerer Materialordner als Warnung | F05: Profilmanifest … › UP-2026-W45-05: … | `tests/profil/manifest.test.ts` |

Angepasst mit geändertem Soll: `tests/pipeline/baustein.test.ts` (UP-2026-W45-01: Hinweis `KENNZAHL_BELEG` bei zitiertem Baustein, Anzeige eines Land-Bausteins mit Ausschnitt), `tests/pipeline/v2-pipeline.test.ts` (UP-2026-W45-04: Regeln des Kodierleitfadens 1.14.0), `tests/pipeline/kontext.test.ts` (Kodierleitfaden 1.14.0, Arbeitsanweisung Verdichtung 2.4), `tests/profil/landesprofil.test.ts` (KP-2026-W45-02: Bausteine im Beispiel „Ilka“ als Material).

## Paket 6, Teil App: Redaktionscheck auf v2-Feldern, übergreifende Lage, Eingangsschema (0.8.3, UP-2026-W45-06)

Soll unabhängig vom Code: die feste fiktive Beispielmeldung `formate/lead-meldung-v2/beispiele/LEAD-Meldung-v2_TH_2026-10-14T10-30_FIKTIV_Orkantief-Ilka.json` (zwei Sachverhalte, Frist F1 15.10.2026, 12:00 Uhr) und von Hand gesetzte Abwandlungen (übergreifende Lage mit Frist zum Kalendertag 16.10., Abschluss, Änderungsvermerk, leere Neubewertung, Kennzahl aus einem Thessa-Baustein); Zeitpunkte von Hand in UTC umgerechnet. Testprofil: `tests/support/v2profil.ts`.

| Soll | Test | Datei |
|---|---|---|
| Übergreifende Lage optional; mit Feld nach Ajv und eigenem Prüfer gültig, ohne Fehler der Referenzprüfung | UP-2026-W45-06: übergreifende Lage im Kernschema (Nachtrag 11) › optional; mit Feld schemagültig … | `tests/lagebild/v2-redaktion.test.ts` |
| Kernaussage Pflicht, ab „zur_freigabe“ nicht leer, im Entwurf leer zulässig | … › Kernaussage ist Pflicht … | `tests/lagebild/v2-redaktion.test.ts` |
| Referenzprüfung: [Q9], Frist auf E7, unbekannte Kennung als Fehler; neben Fehlanzeige Fehler; ein Sachverhalt Hinweis | … › Referenzprüfung: … | `tests/lagebild/v2-redaktion.test.ts` |
| Ausgabeschema für die KI mit dem Feld ohne Muster; Platzhalter NEU-n durch vergebene Kennungen ersetzt, fremde Kennung entfernt (`UEBERGREIFEND_VERWEIS`) | … › Ausgabeschema für die KI … | `tests/lagebild/v2-redaktion.test.ts` |
| Bewertungstext aus den Feldern in Kennsatzform; Frist „15.10.2026, 12:00“ mit `leseFrist` gleich 10:00 UTC; abweichende Bewertung mit Ursache und „Klärend wäre“ | UP-2026-W45-06: Bewertungstext und Handlungsbedarf aus v2-Feldern › … | `tests/lagebild/v2-redaktion.test.ts` |
| Handlungsbedarf als Zeilen mit Stelle, Status und Stand; Lagebild und Kopiervorlage mit Kernaussage, Block „Maßnahmen & Handlungsempfehlungen“ und Frist | … › Handlungsbedarf …; … › Lagebild und Kopiervorlage … | `tests/lagebild/v2-redaktion.test.ts` |
| Zeitfenster: F1 15.10. 10:00 UTC zeitkritisch vor der Ausgabe 15.10. 18:00; Frist der übergreifenden Lage 16.10. 21:59 UTC (Tagesende) ohne Anlass; keine „nicht konfigurierten“ Regeln | UP-2026-W45-06: Redaktionscheck auf v2-Feldern › Zeitfenster … | `tests/lagebild/v2-redaktion.test.ts` |
| Abweichung, Abschluss (Ende 14.10.), Änderung und formale Vollständigkeit (nur Sachverhalt 2 ohne Neubewertung) aus Feldern; keine Texte mit „undefined“ ohne Kennsätze im Profil | … › Abweichung, Abschluss, Änderung … | `tests/lagebild/v2-redaktion.test.ts` |
| „Kennzahl als Beleg prüfen“ als Information in Abschnitt 5 mit D1, D4, D5, D8; ohne Radar ohne Belegachsen | … › Hinweis „Kennzahl als Beleg prüfen“ … | `tests/lagebild/v2-redaktion.test.ts` |
| Fehler der Referenzprüfung in Abschnitt 5; Kennung mit sechs Zeichen, Bezug als Objekt auf eine Betreiberkennung als Information | … › Fehler der Referenzprüfung … | `tests/lagebild/v2-redaktion.test.ts` |
| `fristV2`: Kalendertag 23:59 in der Zone, Versatz, unbekannter Termin | … › fristV2 … | `tests/lagebild/v2-redaktion.test.ts` |
| Kreismeldung im Beispielprofil: ohne Eingangsschema Schemabefund, mit Eingangsschema der eigenen Kennung ohne Befund und nicht fremd | UP-2026-W45-06: Eingangsschema der eigenen Kennung (Profilformat 1.33) › … | `tests/lagebild/v2-redaktion.test.ts` |
| Eingangsschema aus der Zusammenstellung erzeugt, alle Ebenen, Quellenkategorien A/B/W/M/P | … › das Eingangsschema ist aus der Zusammenstellung erzeugt … | `tests/lagebild/v2-redaktion.test.ts` |

Angepasst mit geändertem Soll: `tests/lagebild/fremdschema.test.ts` (Eingangsschema der eigenen Kennung ist seit Profilformat 1.33 zulässig, ohne Warnung). Stabilisiert ohne geändertes Soll: `tests/lagebild/baustein.test.ts` (Vergleich der Beispieldateien ohne den Zeitstempel `importiertAm`, der bei zwei Aufrufen an einer Millisekundengrenze verschieden sein kann). `tests/format/thessa-baustein.test.ts` und `tests/format/ksnv-baustein.test.ts` unverändert; sie prüfen die neu gepinnte Prüfsumme des Kernschemas.

## Paket 6, Teil Profile: Profile auf LEAD-Meldung-v2 (0.9.0, UP-2026-W45-06, KL-2026-W45-03, -04)

Soll unabhängig vom Code: die Befunddatei (Schema aus der Zusammenstellung, beide Prüfebenen, „Beispiel laden“ mit derselben Zahl an Meldungen und Sachverhalten, Prüfsteine bleiben v1), das KRITIS-LEAD-Szenario `orkantief-ilka-sonneberg` (Kennungen und `meldung_id` der Betreibermeldungen, Lagemeldung Nr. 4 mit der Anforderung bis 15.10., 12:00 Uhr) und die eingefrorenen v1-Fassungen unter `tests/fixtures/` (Beispielprofil 1.44.0 ohne SOP-Teile B bis D, Beispiele von Beispiel- und Landesprofil; Stand `main` vor 0.9.0).

| Soll | Test | Datei |
|---|---|---|
| Schemata gleich den Zusammenstellungen (Beispiel, Eingang, Land, Vorlage mit eigenem Modul); Profile 2.0.0, 2.0.0, 1.0.0 laden ohne Warnung mit `LEAD-Meldung-v2` und Variablen des Absenders | UP-2026-W45-06: Profile auf LEAD-Meldung-v2 › Schemata aus den Zusammenstellungen … | `tests/profil/v2-umstellung.test.ts` |
| Alle Beispielmeldungen: Schema ohne Befund, Referenzprüfung ohne Fehler, Migrationsangabe, FIKTIV | … › alle Meldungen bestehen beide Prüfebenen | `tests/profil/v2-umstellung.test.ts` |
| „Beispiel laden“: 7/8, 4/4, 4/6 Meldungen/Sachverhalte; Dateinamen und Kennungen wie in der v1-Fassung | … › „Beispiel laden“ zeigt dieselbe Zahl … | `tests/profil/v2-umstellung.test.ts` |
| Kreismeldungen im Beispielprofil gegen das Eingangsschema ohne Befund, gegen das Profilschema mit Befund | … › Meldungen eines Kreises lesen im Beispielprofil … | `tests/profil/v2-umstellung.test.ts` |
| Bezug als Verdichtung mit `meldung_id` einer Meldung des Beispiels (außer KRITIS-LEAD), Eingangsmeldungen verweisen auf Meldungen des Beispiels, Zugang nie null | … › Bezug und Eingangsmeldungen … | `tests/profil/v2-umstellung.test.ts` |
| KL-2026-W45-03: fünf Bezüge wie Lagemeldung Nr. 4, Q3/Q4/Q5 als Eingangsmeldungen, Fortschreibung von …0701, Kennungen unverändert | KL-2026-W45-03, -04 › KL-2026-W45-03 … | `tests/profil/v2-umstellung.test.ts` |
| KL-2026-W45-04: eine Frist 15.10., 12:00 Uhr, Grundlage Anforderung in Lagemeldung Nr. 4, Bedingung mit 16.10., 10:00 Uhr, Empfehlung E1 mit Termin | … › KL-2026-W45-04 … | `tests/profil/v2-umstellung.test.ts` |
| Kennzahlen der Landesmeldung gleich dem Baustein (Übernahme ändert nichts), Ausschnitt im Raum, Hinweis „Kennzahl als Beleg prüfen“ | Kräftelage im Lagezentrum aus dem Kennzahlen-Baustein › … | `tests/profil/v2-umstellung.test.ts` |
| Beschriftung der Übersichten nach dem Objekt: „Beurteilung: erheblich“, Chips „Ereignisart(en)“, Rohtabelle mit Pfadbeschriftung | UX-2026-W45-06 …, -14, -25; UX-2026-W46-04; UX-2026-W44-09 … | `tests/ui/ux-2026-w45.test.ts`, `tests/ui/ux-2026-w46.test.ts`, `tests/ui/lagebild.test.ts` |
| Leere v2-Meldung mit Kopf (Fassung, `meldung_id`, Zeitzone) als Entwurf schemagültig | Beispielprofil LEAD › eine leere Meldung …; Musterprofil › lädt … | `tests/profil/profile.test.ts` |
| Browser: Entwurf speichern und wieder öffnen ohne Rückfrage zu Datentypen (null ist leer), sechs Schritte, Sprungziele mit „Übergreifende Lage“, Chips „Beurteilung“, drei Bereiche der Eingabehilfen; Baukasten am importierten v1-Beispielprofil | Meldung: Entwurf als JSON speichern …; Meldung: letzter Schritt …; Meldung (breit, 390 px) …; UX-2026-W44-04, -09; Tastatur …; geöffnete Bereiche …; Zeitstrahl (breit, 390 px) … | `tests/browser/hauptablauf.spec.ts`, `tests/browser/sprungziele.spec.ts`, `tests/browser/ux-2026-w44.spec.ts`, `tests/browser/eingabehilfen.spec.ts`, `tests/browser/baukasten.spec.ts`, `tests/browser/speicherfehler.spec.ts`, `tests/browser/wiederherstellung.spec.ts`, `tests/browser/testlaeufe.spec.ts` |
| Forschung mit v2: T4 mit Versatz, Kennzahlen aus Objekten, Prüffall Reparatur an v2-Feldern, Musterfassung v2 mit den Prüfsummen der Pläne, Fallreihe mit Quellenverzeichnis, Tendenzrichtung und Achsenobjekten | Vergleichslauf Ilka …; Prüffall Reparatur …; Musterfassung in der App …; TP-2026-W44-62 … | `tests/forschung/*.test.ts`, `tests/ui/testlaeufe.test.ts` |

Auf die eingefrorene v1-Fassung umgestellt, ohne geändertes Soll (prüfen die v1-Wege der App): Kennsätze, Fristen und Zeitstrahl im Text, Fortschreibung, Kurzfassung, Redaktionscheck, Migration v1 → v2, Eingangsschema `LEAD-Meldung-Land-v1`, Übergangsregel h, Prüfsteine, Profilformat 1.23 und Pflichtkennsätze (`tests/kern/*`, `tests/pipeline/*`, `tests/lagebild/*`, `tests/ui/erfassung.test.ts`, `tests/ui/eingabehilfen.test.ts`, `tests/ui/fortschreibung.test.ts`, `tests/ui/orientierung.test.ts`, `tests/format/lead-meldung-v2.test.ts`, `tests/kern/v2-app.test.ts`, `tests/evaluation/pruefsteine.test.ts`, `tests/profil/anweisungen-kopplung.test.ts`, `tests/profil/zeitstrahl-profil.test.ts`, `tests/profil/vorlage.test.ts`). Angepasst mit geändertem Soll (Inhalte der Profile 2.0.0): `tests/profil/landesprofil.test.ts`, `tests/profil/profile.test.ts`, `tests/profil/fassungen.test.ts`, `tests/profil/feldhilfen.test.ts`, `tests/profil/lernschleife-w45.test.ts`, `tests/profil/profilansicht.test.ts`, `tests/profil/sop-redaktion.test.ts`, `tests/profil/sop-integration.test.ts`, `tests/ui/meldung-schritte.test.ts` (sechs Schritte mit „Übergreifende Lage“), `tests/ui/profile.test.ts`, `tests/pipeline/v2-pipeline.test.ts` (Abschnitt 6 „Wertzustände und Leerwerte“; Zuordnung der Kennsätze nur bei v1-Feldern in der Anweisung), `tests/ui/erfassung.test.ts` (Vorlage mit Stufe unter `bewertung.beurteilung.stufe`), `tests/lagebild/lagebild.test.ts` (schlankes Profil aus der Vorlage ohne Tendenz und Land).

## Grunddesign 1.11: Schema von „Automatisch“ hell (Nachtrag zu 0.9.0, OF-10 aus Thessa)

Soll unabhängig von `design/rahmen.json`: Entscheidung des Herausgebers vom 14.11.2026.

| Soll | Test | Datei |
|---|---|---|
| „Automatisch“ setzt in KI-LEAD hell „Neutral · Hell“, dunkel „Neutral · Night Mode“, bei „mehr Kontrast“ das Kontrastschema, auch mit aktivem Profil mit eigenem Farbschema; LD-F05 nennt den Normalfall und den Vorrang eines eingebetteten oder festen Schemas, LD-F01 das feste Schema einer App ohne Profile als Schema von „Automatisch“ hell und behält „Werte außerhalb des Katalogs gibt es nicht“ | Grunddesign › LD-F05: „Automatisch“ hell „Neutral · Hell“, festes oder eingebettetes Schema geht vor (seit Grunddesign 1.11, OF-10 aus Thessa) | `tests/format/lead-design.test.ts` |

## Vergleichslauf Ilka vor und nach der Umstellung auf LEAD-Meldung-v2 (0.9.1, offener Punkt 2 in LEAD-MELDUNG-V2.md)

Soll unabhängig vom Code: die beiden Reihendateien des Herausgebers vom 14.11.2026 (dieselbe Variante `A-anthropic-standard` mit App 0.8.3/Profil 1.44.0 und App 0.9.0/Profil 2.0.0) und das Ergebnis unter `evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md`.

| Soll | Test | Datei |
|---|---|---|
| Dieselbe Konfiguration aus zwei Ständen bleibt getrennt, Kennung und Konfiguration nennen App- und Profilversion; Bezug die erste passende Reihe, `--bezug` wählt den anderen Stand; Hinweis im Bericht; ein Stand allein behält die bisherige Kennung, zwei Dateien desselben Stands werden vereinigt | Auswertung der Vergleichsläufe › seit 0.9.1: dieselbe Konfiguration aus verschiedenen App- oder Profilversionen bleibt getrennt | `tests/forschung/vergleichsauswertung.test.ts` |
| LIESMICH der ZIP-Datei nennt die Schemakennung der Entwürfe | Vergleichslauf Ilka › ZIP enthält Reihendatei, Übersicht, Laufprotokolle, Entwürfe und Vergleiche | `tests/forschung/vergleichslauf.test.ts` |

Stabilisiert ohne geändertes Soll: `tests/browser/hinweisband.spec.ts` › Schrittleiste der Erfassung und Lagenradar stehen unter dem Kopfbereich (scrollt erst nach dem Laden der Maske und wiederholt das Scrollen bis zum kompakten Kopf; Fehlschlag in WebKit in der CI zu PR #175).

## Anbietervergleich KW 46: Material ohne Einrückung, Schätzung nach v2 (0.9.2, AV-2026-W46-01, -02)

Soll unabhängig vom Code: Ergebnisbericht `evaluation/abnahmen/2026-11-14-lead-meldung-v2-ilka-ergebnis.md` (Folgerung „Eingangsmaterial für S1 und S2“) und die Freigabe des Herausgebers vom 14.11.2026 zur Befunddatei `ki-lead-befund_kosten_2026-W46.json`.

| Soll | Test | Datei |
|---|---|---|
| Eingangsmeldungen gehen ohne Einrückung und Zeilenumbruch in Material und Prompt, der Inhalt bleibt gleich | JSON-Material ohne Einrückung › AV-2026-W46-01: Eingangsmeldungen Ilka (v2) ohne Zeilenumbruch und mit unverändertem Inhalt, auch im Prompt | `tests/pipeline/material.test.ts` |
| Sonstiges JSON ohne Leerraum | JSON-Material ohne Einrückung › AV-2026-W46-01: sonstiges JSON ohne Leerraum | `tests/pipeline/material.test.ts` |
| Kennzahlen-Baustein (Projektion) ohne Zeilenumbruch | JSON-Material ohne Einrückung › AV-2026-W46-01: Kennzahlen-Baustein (Projektion) ohne Zeilenumbruch | `tests/pipeline/material.test.ts` |
| Obergrenzen der Schätzung für S1 Haiku „high“ (240 s, 0,25 USD) und die Verdichtung mit Opus „medium“ (780 s, 3,35 USD) nach der Regel aus den Läufen vom 14.11.2026; Kenndaten der Laufprotokolle liegen in den Spannen | Schätzung von Dauer und Kosten › nutzt Messwerte für gemessene Kombinationen; › AV-2026-W43-05, -15: Messwerte des Vergleichslaufs liegen in den Spannen | `tests/pipeline/schaetzung.test.ts` |

## Verhältniswerte, Beobachtungszeitraum und Ausschnittregel je Format (0.9.3, SR-2026-W46-01 bis -06)

Soll unabhängig vom Code: die Befunddatei `ki-lead-befund_schwesterrepos_2026-W46.json` mit den Entscheidungen des Herausgebers vom 14.11.2026, von Hand gerechnete Summen an abgewandelten Kopien der fiktiven Thessa-Bausteine (Orkantief „Ilka“) und eine von Hand gebaute fiktive Kennzahl (Niveau relativ zur Baseline).

| Soll | Test | Datei |
|---|---|---|
| Kennzahl mit Art `verhaeltnis`, Erhebung `berechnet`, Beobachtungszeitraum, Bezugsgröße und `vorlaeufig` ist nach Bundes- und Landesschema gültig, ohne Befund der Referenzprüfung; unvollständiger Zeitraum, Uhrzeit im Zeitraum, Bezug ohne Gegenstand, unbekannte Art und `vorlaeufig` als Text sind ungültig | LEAD-Meldung-v2: Verhältniswerte … › SR-2026-W46-01: Kennzahl mit Art verhaeltnis … ist gültig; › SR-2026-W46-01: ungültig nach Schema bei … | `tests/format/lead-meldung-v2.test.ts` |
| Referenzprüfung: von nach bis ist ein Fehler (auch in der Bezugsgröße); Zeitraum nach t0 ist ein Fehler, am Tag von t0 nicht, bei prognostizierten Werten zulässig; Bezugsgröße außerhalb eines Verhältniswerts ergibt einen Hinweis | › SR-2026-W46-01: von nach bis …; › SR-2026-W46-01: Beobachtungszeitraum nach t0 …; › SR-2026-W46-03: Bezugsgröße … | `tests/format/lead-meldung-v2.test.ts` |
| Rechenhilfe und Summenprüfung: zwei Verhältniswerte überschneidungsfreier Räume getrennt (94 + 97 = 191 % unzulässig), berechnete Werte getrennt, verschiedene Beobachtungszeiträume in getrennten Gruppen und als unzulässige Summe; Zeitraum im Text der Rechenhilfe | SR-2026-W46-05 und -06 › SR-2026-W46-05: … | `tests/kern/bausteinverdichtung.test.ts` |
| Land-Baustein ist erfasster Ausschnitt, außer das Format führt `raum_vollstaendig`; Thessa und KSNV unverändert, derzeit kein Format mit der Eigenschaft | › SR-2026-W46-06: … | `tests/kern/bausteinverdichtung.test.ts` |
| Übernahme stellt Beobachtungszeitraum, Bezugsgröße und Vorläufigkeit aus dem Baustein wieder her und nennt sie als Abweichung | SR-2026-W46-05: Beobachtungszeitraum, Bezugsgröße und Vorläufigkeit werden aus dem Baustein wiederhergestellt | `tests/pipeline/v2-pipeline.test.ts` |

Mitgeführt ohne geändertes Soll: Kern-Pin von Thessa und KSNV (`tests/format/thessa-baustein.test.ts`, `tests/format/ksnv-baustein.test.ts`) mit neuer Prüfsumme; Profilversionen in `tests/profil/v2-umstellung.test.ts` (2.1.0, 2.1.0, 1.1.0).

## Änderung und Abschluss aus dem Feld nach Profil (0.9.4, KL-2026-W46-01)

Soll unabhängig vom Code: die Befunddatei `ki-lead-befund_kritis_2026-W46.json` mit den Entscheidungen des Herausgebers vom 15.11.2026 (erster belegter Pfad gilt; ein Abschluss mit Ende oder Ergebnis ist ausgesagt) und von Hand gesetzte Abwandlungen der festen Beispielmeldung TH 10:30; kein Zufall.

| Soll | Test | Datei |
|---|---|---|
| Mit Pfadliste liest der Check Änderung und Abschluss aus einem Modul, wenn der Sachverhalt keine Bewertung trägt; die Bewertung geht vor; ein Abschluss mit Ergebnis ohne Ende ist ausgesagt | KL-2026-W46-01: Rollen … › KL-2026-W46-01: mit Pfadliste liest der Check Modulfelder … | `tests/lagebild/aenderung-abschluss-rollen.test.ts` |
| Ohne Rollen unverändert: nur die Felder der Bewertung | › KL-2026-W46-01: ohne Rollen unverändert … | `tests/lagebild/aenderung-abschluss-rollen.test.ts` |
| Ein Pfad als Text genügt; leerer Text im ersten Pfad weicht dem zweiten; ohne zweiten bleibt der Befund „Feld ohne Inhalt“ | › KL-2026-W46-01: ein Pfad als Text genügt … | `tests/lagebild/aenderung-abschluss-rollen.test.ts` |
| Abschluss ohne Ende und ohne Ergebnis bleibt „kein Abschluss ausgesagt“, mit Ende wie bisher | › KL-2026-W46-01: Abschluss ohne Ende und ohne Ergebnis … | `tests/lagebild/aenderung-abschluss-rollen.test.ts` |
| Laden: Text oder Liste ohne Befund, unbekannter Pfad im Sachverhalt als Warnung, andere Typen als Fehler | KL-2026-W46-01: Prüfung der Rollen beim Laden … › … | `tests/lagebild/aenderung-abschluss-rollen.test.ts` |

Mitgeführt ohne geändertes Soll: bestehende Tests des Redaktionschecks auf v2-Feldern (`tests/lagebild/v2-redaktion.test.ts`).

## Zeitfelder als Wanduhrzeit (0.9.5, Entscheidung des Herausgebers vom 16.11.2026)

Soll unabhängig vom Code: die Entscheidungen des Herausgebers vom 16.11.2026 (Art des Felds aus dem Schema, Zeitzone als Auswahl, fremder Versatz umgerechnet und erst bei Änderung gespeichert), feste Zeitpunkte an den Umstellungen 2026 (29.03., 25.10.) und die feste Beispielmeldung TH 10:30; kein Zufall.

| Soll | Test | Datei |
|---|---|---|
| Art des Felds aus dem Schema: Meldezeitpunkt Zeitpunkt, Meldezeitraum Zeitangabe, Text- und Zonenfeld keine | Zeitfelder als Wanduhrzeit › Art des Felds aus dem Schema … | `tests/kern/zeit-wanduhr.test.ts` |
| Versatz in Winter- und Sommerzeit, doppelte Stunde die frühere, ausgefallene Stunde nach vorn | › Versatz beim Speichern … | `tests/kern/zeit-wanduhr.test.ts` |
| Eigener Versatz ohne Hinweis, fremder mit lesbarem Hinweis, Kalendertag unverändert, hin und zurück derselbe Zeitpunkt | › Umrechnung beim Lesen … | `tests/kern/zeit-wanduhr.test.ts` |
| Kontrollzeile mit Wochentag und MEZ/MESZ, ungültiger Tag leer; lesbare Zeitzonen | › Kontrollzeile …, › lesbare Zeitzonen | `tests/kern/zeit-wanduhr.test.ts` |
| Meldezeitpunkt in Tag und Uhrzeit, Kontrollzeile, Speichern mit +02:00 bzw. +01:00, schemagültig | Zeitfelder nach LEAD-Meldung-v2 als Wanduhrzeit › Meldezeitpunkt … | `tests/ui/zeitfelder-v2.test.ts` |
| Kalendertag bleibt Kalendertag, „Leeren“ ergibt `null` | › Zeitangabe: bloßer Kalendertag … | `tests/ui/zeitfelder-v2.test.ts` |
| Fremder Versatz: Ortszeit mit „umgerechnet aus …“, keine Änderung beim Öffnen | › fremder Versatz … | `tests/ui/zeitfelder-v2.test.ts` |
| Zone der Meldung vor der des Profils; Zeitzone als Auswahl mit lesbarem Namen | › Zone der Meldung …, › Zeitzone als Auswahl … | `tests/ui/zeitfelder-v2.test.ts` |

Mitgeführt mit geändertem Soll: `tests/ui/maske-v2.test.ts` (Meldezeitpunkt in Tag und Uhrzeit statt Textfeld).

## Prüfsteine nach Schemakennung (Nachtrag vom 20.11.2026 zu 0.9.5, Befunddatei `ki-lead-befund_erfassungstest_2026-W47.json`, ET-2026-W47-01, Freigabe des Herausgebers vom 20.11.2026, Variante A)

Soll unabhängig vom Code: die Befunddatei mit der Entscheidung des Herausgebers vom 20.11.2026 (Prüfsteine bis KW 46/2026 in v1, ab KW 47/2026 in v2; Kennzeichnung über `status`, `entstehung.verfahren`, `absender.stelle` und `freigabe` ohne Namen; Prüfung gegen das Schema des Beispielprofils), die feste v2-Meldung der Koordinierungsstelle aus „Ilka“ und von Hand gesetzte Abwandlungen; kein Zufall.

| Soll | Test | Datei |
|---|---|---|
| Jeder Prüfstein ist nach seiner Schemakennung gekennzeichnet und gegen das Schema dieser Kennung gültig; die Begleitnotiz nennt dasselbe Schema | Prüfsteine › jeder Prüfstein hat Meldung und gültige Begleitnotiz … | `tests/evaluation/pruefsteine.test.ts` |
| v2-Meldung mit Kennzeichnung besteht Kennzeichnung und Schema des Beispielprofils, nicht das v1-Schema; Abwandlungen (Status „freigegeben“ oder „zur_freigabe“, Verfahren „manuell“, Stelle ohne oder mit verschobenem Präfix, Namen unter `freigabe.erfasst` oder `freigabe.freigegeben`, unbekannte Kennung) werden abgelehnt | Prüfsteine › ET-2026-W47-01: v2-Meldungen werden über status, entstehung, absender und freigabe gekennzeichnet … | `tests/evaluation/pruefsteine.test.ts` |

Mitgeführt ohne geändertes Soll: Migration v1 → v2 der Prüfsteine nur noch für Prüfsteine in v1 (`tests/format/lead-meldung-v2.test.ts`, `tests/kern/v2-app.test.ts`). Mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Beispiel- und Landesprofil 2.2.0).

## Versatz an den Umstellungen in LEAD-Meldung-v2 (0.9.6, Grunddesign 1.12, LD-T04)

Soll unabhängig vom Code: Grunddesign LD-T04 in Fassung 1.12 mit Nachtrag vom 20.11.2026 (in der doppelten Stunde die frühere, eine ausgefallene Uhrzeit um den Sprung nach vorn; Entscheidungen des Herausgebers vom 16. und 20.11.2026) und feste Zeitpunkte an den Umstellungen 2026 (29.03., 25.10.) in Europe/Berlin; für den Gleichlauf `wanduhrMitVersatz` aus `src/kern/zeit.ts` als zweite, unabhängige Umsetzung

| Soll | Test | Datei |
|---|---|---|
| 25.10.2026: 02:00 bis 02:59 mit +02:00 (die frühere Stunde), ab 03:00 +01:00; derselbe Zeitpunkt wie `zeitpunktInZone` | mitVersatz an den Umstellungen › Ende der Sommerzeit … | `tests/kern/zeit-gleichlauf.test.ts` |
| 29.03.2026: 02:00 bis 02:59 rücken auf 03:00 bis 03:59 +02:00, kein falscher Zeitpunkt; Sekunden bleiben | › Beginn der Sommerzeit … | `tests/kern/zeit-gleichlauf.test.ts` |
| Außerhalb der Umstellungen bleibt der Text, Versatz der Jahreszeit; Unlesbares ergibt `null` | › außerhalb der Umstellungen … | `tests/kern/zeit-gleichlauf.test.ts` |
| `mitVersatz` und `wanduhrMitVersatz` ergeben für jede Minute gleiche Werte: Europe/Berlin an den Umstellungen 2026 und 2027 und einem gewöhnlichen Tag, America/New_York, Australia/Lord_Howe (Sprung um 30 Minuten), UTC | Gleichlauf mitVersatz und wanduhrMitVersatz › … | `tests/kern/zeit-gleichlauf.test.ts` |
| Migration: Zeitpunkte an beiden Umstellungen nach derselben Regel | LEAD-Meldung-v2: Migration aus v1 › Zeitpunkte erhalten den Versatz der Zone … | `tests/format/lead-meldung-v2.test.ts` |

Mitgeführt mit geändertem Soll: `tests/format/lead-meldung-v2.test.ts` (Titel und zwei Erwartungen an den Umstellungen ergänzt). Unverändert: `evaluation/material/ilka-musterfassung.v2.json` mit `entstehung.erstellt` „2026-10-25T02:30+01:00“ aus der Überführung vom 14.11.2026 (gültiger Zeitpunkt, die spätere 02:30; Datei über Prüfsummen an die Pläne gebunden, Entscheidung des Herausgebers vom 20.11.2026).

## Auswahlwerte, Radarachsen und Prüfmeldungen in Klartext (0.9.7)

Soll unabhängig vom Code: Nebenbefunde und Entscheidungen des Herausgebers vom 21.11.2026 (Anzeige übersetzen, Schemawerte unverändert; neue Radarachsen offen, Grund leer; alle Prüfmeldungen in Klartext) und Kodierleitfaden, Grundregeln 5 und 10 (offene Achse mit Status „offen“ und Grund).

| Soll | Test | Datei |
|---|---|---|
| Neue Achse: `{stufe: null, status: "offen", begruendung: "", quellen: []}` aus der Vorgabe des Modulschemas | Neue Radarachsen: offen, Grund leer › Vorgabe „offen“ … | `tests/kern/pruefmeldungen-klartext.test.ts` |
| Unbearbeitetes Radar: ein Befund „noch nicht bewertet: D1 … D8“ am Radar, kein Typfehler; in der Maske erst nach Bearbeitung sichtbar | › ein Befund je Radar … | `tests/kern/pruefmeldungen-klartext.test.ts` |
| „belegt“ ohne Stufe, Grund trotz Stufe, „offen“ ohne Grund mit Begründung: je ein Befund in Worten des Kodierleitfadens; übrige Achsen „noch nicht bewertet“ | › Status „belegt“ ohne Stufe … | `tests/kern/pruefmeldungen-klartext.test.ts` |
| Leerer Pflichtwert ist kein falscher Datentyp (`leer`) | › leere Pflichtangabe … | `tests/kern/pruefmeldungen-klartext.test.ts` |
| Keine zulässige Form: Befunde der nächstliegenden Form (Quellen oder Fehlanzeige), die Form „leer“ nicht genannt | keine zulässige Form … › … | `tests/kern/pruefmeldungen-klartext.test.ts` |
| Maske zeigt „ungefähr“, speichert „ungefaehr“ | UP-2026-W45-03: Erfassungsmaske … › Auswahlwerte in Anzeigeform … | `tests/ui/maske-v2.test.ts` |
| Anzeigeform: Umlaute und Leerzeichen, Profil (`werte`) geht vor, jeder umschriebene Auswahlwert der Profile hat eine | Auswahlwerte in ihrer Anzeigeform › … | `tests/kern/pruefmeldungen-klartext.test.ts` |
| Zurücksetzen einer Stufe: gewählter Grund bleibt, sonst keiner | UP-2026-W45-03: Radarachsen als Objekte › Stufe setzen … | `tests/kern/v2-darstellung.test.ts` |

Mitgeführt mit geändertem Soll: `tests/kern/validierung.test.ts` (Wortlaut der Meldungen), `tests/kern/v2-darstellung.test.ts` (Legende „kein Beleg“).

## Gebietssuche und amtliche Gebietsschlüssel (0.9.8)

Soll unabhängig vom Code: Aufbau von Amtlichem Regional- und Gemeindeschlüssel nach Destatis (Land 2, Regierungsbezirk 1, Kreis 2, Gemeindeverband 4, Gemeinde 3 Stellen; AGS ohne Gemeindeverband), ISO 3166-2:DE, Satzarten und Textkennzeichen von GV-ISys, von Hand nachgesehene Einträge der Quartalsausgabe zum 30.09.2026 und die Entscheidungen des Herausgebers vom 21.11.2026.

| Soll | Test | Datei |
|---|---|---|
| „DE-TH“ → „16“, Regionalschlüssel → Gemeindeschlüssel; Lage am Präfix, „DE“ umfasst alle Ziffernschlüssel | Schlüsselregel › … | `tests/kern/gebiete.test.ts` |
| Ausgabe 30.09.2026: 16 Länder, 401 Kreise, 10.943 Gemeinden; jede Gemeinde in einem Kreis außer drei Gebieten ohne Kreis | Verzeichnis aus GV-ISys › … | `tests/kern/gebiete.test.ts` |
| Alle meldenden Gebiete des Landesprofils finden ihren Schlüssel; Art im Namen trennt Kreis und Stadt; mehrdeutige Namen ergeben nichts | Name → Schlüssel nur bei Eindeutigkeit › … | `tests/kern/gebiete.test.ts` |
| Suche: Namensanfang, Land des Profils, höhere Ebene zuerst; Suche nach Schlüssel | Suche › … | `tests/kern/gebiete.test.ts` |
| Skript: Anzeigenamen, Ebenen, Gemeindeverbände und Regionen entfallen, Stand aus dem Titel, Excel lesen | Gebietsverzeichnis aus GV-ISys › … | `tests/format/gebietsverzeichnis.test.ts` |
| Nachbearbeitung: ergänzen, ersetzen, entfernen, umrechnen, Staaten bleiben; Hinweis `GEBIET_SCHLUESSEL` | Gebietsschlüssel nach dem Gemeindeverzeichnis › … | `tests/pipeline/gebiete-nachbearbeitung.test.ts` |
| Maske: Vorschlag mit Tastatur, vorgegebene Namen mit Schlüssel, Umrechnung beim Verlassen, Referenzraum nur Name | Gebietssuche › … | `tests/ui/gebiet-feld.test.ts` |
| Rechtevermerk der Herausgeber wortgleich in LICENSE-CONTENT, Lizenztext und Daten; REUSE-Zuordnung Nr. 5 f | Lizenztexte unter LICENSES/ › Nr. 5 f …; Abgleich mit reuse lint | `tests/lizenzen/reuse.test.ts` |

Mitgeführt mit geändertem Soll: `tests/pipeline/v2-pipeline.test.ts` (Absender „16“ statt „DE-TH“), `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.3.0 und 1.2.0), `tests/lizenzen/reuse.test.ts` (sieben Lizenztexte).

## Beschriftungen und Leitfragen der Erfassungsmaske (0.9.9)

Soll unabhängig vom Code: Beratung und Entscheidungen des Herausgebers vom 21.11.2026 zur Seite „Ereignisse und Sachverhalte“ (keine technischen Feldnamen und Werte in der Maske, „Empfehlung“ statt „Auftrag“ nur in der Beschriftung, keine Abschnittsverweise in Feldhinweisen, verbindlicher Verweis auf den Kodierleitfaden nach SOP-LEAD A.10.2 einmal je Schritt).

| Soll | Test | Datei |
|---|---|---|
| Jedes Feld eines Sachverhalts, der Beziehungen und der Fehlanzeige hat eine Beschriftung (Radarachsen, Objekte in Listen, Auswahl- und Kennungslisten ausgenommen) | Maske „Ereignisse und Sachverhalte“ › … jedes Feld … | `tests/profil/maske-texte.test.ts` |
| Kein Auswahlwert mit Unterstrich; „Fortschreibung (neuer Stand)“, „Verhältnis“, „Empfehlung“, „Fristen“, „Lücke“ | › … Auswahlwerte ohne Unterstrich … | `tests/profil/maske-texte.test.ts` |
| Feldhinweise ohne „Kodierleitfaden“, „SOP-LEAD“, „Abschnitt“ und ohne technische Werte; Einleitung des Schritts nennt den Kodierleitfaden | › … Feldhinweise … | `tests/profil/maske-texte.test.ts` |
| Darstellungsdatei der Vorlage im Format gleich dem Beispielprofil (Felder, Werte) | › Vorlage im Format … | `tests/profil/maske-texte.test.ts` |
| Titel eines Listeneintrags zeigt Auswahlwerte in Anzeigeform, freier Text bleibt | I114-A2: Elementtitel und Name › Auswahlwerte im Titel … | `tests/kern/listen.test.ts` |

Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.4.0 und 1.3.0), `tests/ui/ux-2026-w45.test.ts` (Spalte „Raum › Nähere Eingrenzung“).

## Reihenfolge im Sachverhalt, Kodierleitfaden verlinkt, Zusatz klein (0.9.10)

Soll unabhängig vom Code: Rückmeldung und Entscheidungen des Herausgebers vom 21.11.2026 (Zusatz „(optional)“ klein wie der Pflichtzusatz; Kodierleitfaden einmal zentral verlinkt, im Schritt aufklappbar; Lagenradar zwischen Analyse und Bewertung), Arbeitsanweisung Erfassung Abschnitt 4.1 und 4.4 (Ereignisart, Analyse, Achsen, danach Beurteilung), Grunddesign 1.13 LD-E01.

| Soll | Test | Datei |
|---|---|---|
| „(optional)“, „(nur bei …)“ abgetrennt; „(t0)“, „(URL)“, „(Modul)“ bleiben; in der Maske leiser Zusatz, zugänglicher Name vollständig | Beschriftung mit Zusatz › … | `tests/ui/maske-reihenfolge.test.ts` |
| Genannte Felder zuerst, übrige in Schemareihenfolge; Analyse vor Fachmodul vor Bewertung in Beispiel-, Landes- und Musterprofil | Reihenfolge der Unterfelder › … | `tests/ui/maske-reihenfolge.test.ts` |
| Prüfung beim Laden: `reihenfolge` als Liste, unbekannte Namen als Warnung; Link auf fehlende Datei als Warnung; mitgelieferte Profile ohne Befund | › Prüfung beim Laden …; Kodierleitfaden in der Einleitung › Link auf eine fehlende Datei … | `tests/ui/maske-reihenfolge.test.ts` |
| Link auf Paketdatei wird Knopf, Klick öffnet den Kodierleitfaden darunter, zweiter Klick schließt | Kodierleitfaden in der Einleitung › … | `tests/ui/maske-reihenfolge.test.ts` |

Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.5.0 und 1.4.0), `tests/format/lead-design.test.ts` (Kopfkommentar Grunddesign 1.13).

## Nummern und Verweise (0.9.11)

Soll unabhängig vom Code: Entscheidungen des Herausgebers vom 21.11.2026 (App vergibt Nummern, Verweise und Belege als Auswahl, keine eigene Übersicht), Kodierleitfaden Abschnitt 6 und 8.3 (Nummern Q1 …, K1 …, Z1 … eindeutig in der Meldung) und Referenzprüfung von LEAD-Meldung-v2 (M, E, F, K je Sachverhalt eindeutig).

| Soll | Test | Datei |
|---|---|---|
| Buchstabe aus dem Muster des Feldes `id`; Listen ohne Nummer ohne Buchstaben | Nummern › Buchstabe … | `tests/ui/nummern-verweise.test.ts` |
| Nächste Nummer auf die höchste folgend, Lücken bleiben; M je Liste, Z über die Meldung, Q | Nummern › nächste Nummer …; › neue Maßnahme M3 … | `tests/ui/nummern-verweise.test.ts` |
| Nummer im Kopf des Eintrags | Nummern › Nummer im Kopf … | `tests/ui/nummern-verweise.test.ts` |
| Verweisliste über die Indizes des Feldes; Auswahl mit Nummer und Titel, ohne eigenen Eintrag | Verweise › … | `tests/ui/nummern-verweise.test.ts` |
| Belege mit Titel, unbekannte „nicht vorhanden“, „Hinzufügen …“ | Verweise › Belege … | `tests/ui/nummern-verweise.test.ts` |
| Prüfung beim Laden: Ziel ohne Nummern Warnung, falsche Angaben Fehler, Profile ohne Befund | Verweise › Prüfung beim Laden … | `tests/ui/nummern-verweise.test.ts` |

Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.6.0 und 1.5.0).

## Dokumentationsprüfung KW 49 (0.9.12)

Soll unabhängig vom Code: Befunddatei `ki-lead-befund_dokumentation_2026-W49.json`, Freigabe des Herausgebers vom 01.12.2026 (DK-2026-W49-01 und -02 Option B: Spezifikation 5.1 „bei nicht freigegebener Meldung“, Spezifikation 5.4 und KI-VERORDNUNG 6.1 „SOP (Entstehung)“ zeigen die gespeicherte Angabe; DK-2026-W49-03 bis -06: Dokumentation folgt dem Bestand).

| Soll | Test | Datei |
|---|---|---|
| Vermerk entfällt bei v2 erst mit „freigegeben“, „entwurf“ und „zur_freigabe“ mit Vermerk; v1 unverändert | Management Summary › DK-2026-W49-01 … | `tests/pipeline/kurzfassung.test.ts` |
| Spalte „SOP (Entstehung)“ aus `regelwerk.sop`, „keine“ bei leerer Liste, „nicht dokumentiert“ ohne Angabe | SOP-Integration laut SOP-Übersicht › DK-2026-W49-02 … | `tests/profil/sop-integration.test.ts` |
| KI-VERORDNUNG 6.1 nennt das Entstehungsfeld jedes mitgelieferten Profils | Nachzug der Dokumentation › DK-2026-W49-03 … | `tests/dokumente/doku-nachzug.test.ts` |
| SICHERHEIT 3.1 nennt jede Datenhülle, DATENSCHUTZ 4 jede liefernde App der Kennzahlen-Bausteine | Nachzug der Dokumentation › DK-2026-W49-04 … | `tests/dokumente/doku-nachzug.test.ts` |
| Spezifikation nennt jedes mitgelieferte Profil mit Namen und Schemakennung | Nachzug der Dokumentation › DK-2026-W49-05 … | `tests/dokumente/doku-nachzug.test.ts` |
| Menüpfade „Einstellungen → …“ in `docs/` beginnen mit einem Bereich der Einstellungen (Ausnahme NATIV.md benannt) | Nachzug der Dokumentation › DK-2026-W49-06 … | `tests/dokumente/doku-nachzug.test.ts` |

## Sammellauf offener Befunde KW 48 (0.9.13)

Soll unabhängig vom Code: Befunddatei `ki-lead-befund_offen_2026-W48.json` mit den Abnahmen der Befunde, Freigabe des Herausgebers vom 01.12.2026 (KL-2026-W46-02 mit den Vorentscheidungen vom 15.11.2026; KL-2026-W47-02 Variante B). Gegenprobe: alle neuen Tests scheitern am Stand vor diesem Pull Request.

| Soll | Test | Datei |
|---|---|---|
| „gleich“ verlangt einen gesetzten passenden Wert, „nicht_gleich“ gilt auch ohne Wert | KL-2026-W46-02 › Bedingung … | `tests/ui/nur-wenn.test.ts` |
| Leeres Modul mit nicht erfüllter Bedingung entfällt, bei erfüllter erscheint es; nichts wird gespeichert | KL-2026-W46-02 › Maske: leeres Modul … | `tests/ui/nur-wenn.test.ts` |
| Belegtes Modul bleibt mit Hinweis „Für diese Meldung nicht vorgesehen (Bedingung: …)“ sichtbar, nichts wird gelöscht | KL-2026-W46-02 › Maske: belegtes Modul … | `tests/ui/nur-wenn.test.ts` |
| Schritt, dessen Felder alle ausgeblendet sind, entfällt | KL-2026-W46-02 › Schritt … | `tests/ui/nur-wenn.test.ts` |
| Laden: falsche Form Fehler, unbekanntes oder zusammengesetztes Bedingungsfeld Warnung, mitgelieferte Profile ohne Befund | KL-2026-W46-02 › Laden … | `tests/ui/nur-wenn.test.ts` |
| Kontrollzeile nennt in der doppelten Stunde die Zone des gespeicherten Versatzes (MEZ bei +01:00 und Z, MESZ bei +02:00) | Zeitfelder: Befunde KW 47/48 › KL-2026-W47-01 …; Zeitfelder nach LEAD-Meldung-v2 › KL-2026-W47-01 … | `tests/kern/zeit-wanduhr.test.ts`, `tests/ui/zeitfelder-v2.test.ts` |
| 2026-02-30 und 2026-02-30T10:00+01:00 erscheinen nicht als Datum, beim Öffnen wird nichts gespeichert | Zeitfelder: Befunde KW 47/48 › KL-2026-W47-02 …; Zeitfelder nach LEAD-Meldung-v2 › KL-2026-W47-02 … | `tests/kern/zeit-wanduhr.test.ts`, `tests/ui/zeitfelder-v2.test.ts` |
| Referenzprüfung meldet ungültige Kalendertage als Fehler | Zeitfelder: Befunde KW 47/48 › KL-2026-W47-02 (B) … | `tests/kern/zeit-wanduhr.test.ts` |
| „-00:00“ ergibt in UTC kein „umgerechnet aus“, in Europe/Berlin „… Uhr UTC“ | Zeitfelder: Befunde KW 47/48 › OB-2026-W48-03 … | `tests/kern/zeit-wanduhr.test.ts` |

Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.8.0). OB-2026-W48-01 und -02 ändern nur den Kodierleitfaden; ein eigener Test entfällt (`automatisierbar` nicht gesetzt), die Ableitung des Landesprofils prüft `tests/profil/landesprofil.test.ts`.

## Erprobung zur Radar-Kodierung, Befunde KW 49 (Profile 2.9.0)

Befunddatei `ki-lead-befund_erprobung-lagenradar_2026-W49.json`, freigegeben vom Herausgeber am 02.12.2026. EL-2026-W49-01 bis -07 ändern Kodierleitfaden, einen Feldhinweis der Darstellungsdatei und SOP-LEAD A.5; `automatisierbar` ist nicht gesetzt, ein eigener Test entfällt. Die Ableitung des Landesprofils prüfen die vorhandenen Profiltests, die Feldhinweise `tests/profil/maske-texte.test.ts`.

Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.9.0).

## Sammellauf offener Befunde KW 49 (0.9.14)

Soll unabhängig vom Code: Befunddatei `ki-lead-befund_offen_2026-W49.json` mit den Abnahmen der Befunde, Freigabe des Herausgebers vom 07.12.2026 (KL-2026-W49-01 Variante A, OB-2026-W49-01 und -03 Variante B); Verläufe von Hand aus der festen Beispielmeldung TH 10:30, Gemeindeverband nach GV-ISys 30.09.2026 (Verwaltungsgemeinschaft Heldburger Unterland, 160695004). Gegenprobe: die Tests zu KL-2026-W49-01 (5 von 8), OB-2026-W49-01 und -03 scheitern am Stand vor diesem Pull Request.

| Soll | Test | Datei |
|---|---|---|
| Verlauf Erstmeldung → Fortschreibung → Berichtigung: zwei aktuelle Stände aus der Berichtigung, vier überholte Fassungen gekennzeichnet, Zählung 2 statt 6 | Fassungen im Lagebild › KL-2026-W49-01: Verlauf … | `tests/lagebild/fassungen.test.ts` |
| Rohtabelle mit Spalte „Fassung“ nur bei überholten Fassungen | Fassungen im Lagebild › KL-2026-W49-01: Rohtabelle … | `tests/lagebild/fassungen.test.ts` |
| Ohne `beziehungen` keine Auflösung über den Zeitstempel, „Fortschreibung (Kennung)“ bleibt zu klären | Fassungen im Lagebild › KL-2026-W49-01: erkannt über die Beziehungen … | `tests/lagebild/fassungen.test.ts` |
| Redaktionscheck ohne Befunde aus überholten Fassungen, formal aufgelöste Fortschreibung ohne Befund | Fassungen im Lagebild › KL-2026-W49-01: Redaktionscheck … | `tests/lagebild/fassungen.test.ts` |
| Je Art ein Kettenbefund an einem konstruierten Fall; ohne Fehlbildung keiner | Fassungen im Lagebild › KL-2026-W49-01: Kettenbefunde … | `tests/lagebild/fassungen.test.ts` |
| Nicht fortgeschriebener Sachverhalt bleibt aktuell, Befund Abschnitt 3 „zu klären“; ID-Konflikt ist ein Fehler | Fassungen im Lagebild › KL-2026-W49-01: nicht fortgeschriebener … | `tests/lagebild/fassungen.test.ts` |
| Gleiche meldung_id, Inhalt nur in `entstehung.erstellt` verschieden: kein Konflikt | Fassungen im Lagebild › KL-2026-W49-01: gleiche meldung_id … | `tests/lagebild/fassungen.test.ts` |
| Übergabe wählt ganz überholte Fassungen nicht vor und nennt den Grund | Fassungen im Lagebild › KL-2026-W49-01: Übergabe … | `tests/lagebild/fassungen.test.ts` |
| Verbandsdatei aus derselben Ausgabe; jedes Mitglied im Verzeichnis und im Kreis des Verbands | Gemeindeverbände: Daten und Auflösung › KL-2026-W49-02: Verbandsdatei … | `tests/ui/gebietsverbaende.test.ts` |
| Skript liest Satzart 50 mit Mitgliedern aus Satzart 60, ohne verbandsfreie Gemeinden | Gemeindeverbände: Daten und Auflösung › KL-2026-W49-02: Skript … | `tests/ui/gebietsverbaende.test.ts` |
| Auflösung ohne doppelte, Namen aus dem Verzeichnis; Beschreibung nennt den Verband einmal | Gemeindeverbände: Daten und Auflösung › KL-2026-W49-02: Auflösung … | `tests/ui/gebietsverbaende.test.ts` |
| Suche ab drei Zeichen, nicht für Schlüssel; Hinweis bei 9-stelligem Schlüssel, auch im Prüfschritt | Gemeindeverbände: Daten und Auflösung › KL-2026-W49-02: Suche … | `tests/ui/gebietsverbaende.test.ts` |
| Maske: Verband als Vorschlag mit Art, Zahl der Gemeinden und Kreis; Wahl setzt Gemeinden und Beschreibung | Gemeindeverbände in der Maske › KL-2026-W49-02: Raum eines Sachverhalts … | `tests/ui/gebietsverbaende.test.ts` |
| Beispiel- und Landesprofil vergeben in der Maske sechs Zufallszeichen; andere Formate vier | Kennungen aus der Maske › OB-2026-W49-01: … | `tests/ui/kennung-maske.test.ts` |
| Kollisionsmenge der Maske enthält vier- und sechsstellige Kennungen; die Vergabe weicht aus | Kennungen aus der Maske › OB-2026-W49-01: Kollisionsmenge … | `tests/ui/kennung-maske.test.ts` |
| Ausgabe aus der Maske: Zeilen ohne Angabe erhalten t0, vorhandene bleiben, nach t0 und ohne t0 keine Angabe; kein neuer Referenzbefund | erstmals_gemeldet bei Handerfassung › OB-2026-W49-03: … | `tests/ui/erstmals-gemeldet.test.ts` |
| JSON-Ausgabe aus dem Prüfschritt trägt `erstmals_gemeldet` | erstmals_gemeldet bei Handerfassung › OB-2026-W49-03: die JSON-Ausgabe … | `tests/ui/erstmals-gemeldet.test.ts` |
| NATIV.md nennt den Bereich der Einstellungen (Ausnahme entfällt) | Nachzug der Dokumentation › DK-2026-W49-06 … | `tests/dokumente/doku-nachzug.test.ts` |

Die übrigen Doku-Befunde (OB-2026-W49-02, -05 bis -11) ändern nur Dokumente; `automatisierbar` ist dort entweder nicht gesetzt oder als Wächter allgemein (etwa Speicherschlüssel in DATENSCHUTZ.md) nicht Teil der Freigabe.

## SOP-Fassungen als Tags (Entscheidung des Herausgebers vom 17.12.2026)

Soll unabhängig vom Code: Entscheidung des Herausgebers vom 17.12.2026 (nur Tags, keine ZIP-Dateien im Repository und keine Releases; bisherige Fassungen rückwirkend; ohne neue Fassung keine Sicherung).

| Soll | Test | Datei |
|---|---|---|
| Oberste Fassung eines SOP-Verlaufs, auch zweistellig; „Unveröffentlicht“ zählt nicht | SOP-Fassungen: Verlauf lesen › oberste Fassung … | `tests/ci/sop-fassungen.test.ts` (neu) |
| Tagname `sop/<profil>/<fassung>` und Nachricht mit Fassung, Datum und Commit | SOP-Fassungen: Verlauf lesen › Tagname und Nachricht | `tests/ci/sop-fassungen.test.ts` (neu) |
| Je Fassung ein Tag auf ihrem ersten Stand; Stände ohne Verlauf zählen nicht | SOP-Fassungen: Planung › je Fassung ein Tag … | `tests/ci/sop-fassungen.test.ts` (neu) |
| Ohne neue Fassung kein Tag; bestehende Tags bleiben, Abweichung als Hinweis | SOP-Fassungen: Planung › ohne neue Fassung … | `tests/ci/sop-fassungen.test.ts` (neu) |
| Fassungen vor der ältesten gesicherten bleiben ohne Tag, Lücken danach und neue Fassungen erhalten einen | SOP-Fassungen: Planung › Fassungen vor der ältesten … | `tests/ci/sop-fassungen.test.ts` |
| Hinweise zu Änderung ohne neue Fassung, Rückkehr zu einer Fassung und Fassungen ohne eigenen Stand | SOP-Fassungen: Planung › Hinweise … | `tests/ci/sop-fassungen.test.ts` (neu) |
| Lauf in einem Repository: Probelauf legt nichts an, Anlegen rückwirkend mit Datum des Commits, zweiter Lauf ohne neue Fassung legt nichts an | SOP-Fassungen: Lauf in einem Repository › legt fehlende Tags an … | `tests/ci/sop-fassungen.test.ts` (neu) |
| Workflow startet nach Änderungen an SOP-Ordnern auf main oder von Hand, Probelauf voreingestellt | Workflow „SOP-Fassungen sichern“ › startet … | `tests/ci/sop-fassungen.test.ts` (neu) |
| Nur Tags: Schreibrecht nur im Job „tags“, keine Releases, keine Stückliste, kein Zenodo | Workflow „SOP-Fassungen sichern“ › legt nur Tags an … | `tests/ci/sop-fassungen.test.ts` (neu) |
| Artefakt nur aus einem bestehenden Tag und nach Prüfung der Angabe | Workflow „SOP-Fassungen sichern“ › stellt eine gesicherte Fassung … | `tests/ci/sop-fassungen.test.ts` (neu) |

Mitgeführt mit geändertem Soll: `tests/ci/actions.test.ts` (TP-2026-W44-36: fünf Workflow-Dateien, 22 Einbindungen).

## Sicherung des Repositorys (Entscheidung des Herausgebers vom 18.12.2026)

Soll unabhängig vom Code: Entscheidung des Herausgebers vom 18.12.2026 (täglich; Git-Bundle mit allen Refs und Metadaten als JSON; nur FTPS; sieben Tagesdateien und je Monat eine Datei, nichts wird gelöscht; Zugang nur über Secrets).

| Soll | Test | Datei |
|---|---|---|
| Zielnamen nach Berliner Datum, Wochentag rollierend, Monat bleibend, auch über Jahreswechsel und Sommerzeit | Sicherung: Namen und Zugang › Zielnamen … | `tests/ci/sicherung.test.ts` (neu) |
| Basisadresse nur mit `ftp://` und relativem Zielordner, ohne `..` | Sicherung: Namen und Zugang › Basisadresse … | `tests/ci/sicherung.test.ts` (neu) |
| Zugangsdaten nur in der Konfigurationsdatei für curl, Sonderzeichen maskiert | Sicherung: Namen und Zugang › Zugangsdaten … | `tests/ci/sicherung.test.ts` (neu) |
| TLS ist Pflicht; erst `.part`, dann löschen und umbenennen | Sicherung: Namen und Zugang › Übertragung … | `tests/ci/sicherung.test.ts` (neu) |
| Archiv mit allen Zweigen und Tags, Prüfsummen und Stand; Wiederherstellung aus dem Bundle vollständig | Sicherung: Archiv und Wiederherstellung › enthält … | `tests/ci/sicherung.test.ts` (neu) |
| Ohne Secrets bricht der reguläre Lauf ab; der Probelauf meldet sie | Sicherung: Archiv und Wiederherstellung › ohne Secrets … | `tests/ci/sicherung.test.ts` (neu) |
| Workflow täglich und von Hand, Probelauf voreingestellt, nicht in Forks | Workflow „Repository sichern“ › läuft täglich … | `tests/ci/sicherung.test.ts` (neu) |
| Nur lesend: keine Schreibrechte, keine Tags, keine Releases, keine Stückliste, kein Zenodo | Workflow „Repository sichern“ › liest nur … | `tests/ci/sicherung.test.ts` (neu) |
| Zugang nur über Secrets, ohne Actions Dritter und ohne Ausgabe der Zugangsdaten | Workflow „Repository sichern“ › Zugang nur über Secrets … | `tests/ci/sicherung.test.ts` (neu) |

Mitgeführt mit geändertem Soll: `tests/ci/actions.test.ts` (TP-2026-W44-36: sechs Workflow-Dateien, 24 Einbindungen).

## Modellauswahl, Stand 22.12.2026 (0.9.15)

Soll unabhängig vom Code: Dokumentationen und Preisseiten von Anthropic, OpenAI und Mistral, abgerufen am 22.12.2026; Umfang nach der Freigabe des Herausgebers vom selben Tag.

| Soll | Test | Datei |
|---|---|---|
| Nachfolger zusätzlich wählbar, bisherige Modelle bleiben | Auswahl und Abkündigungen seit 0.9.15 › bietet die Nachfolger … | `tests/pipeline/modellkunde.test.ts` |
| Standard-Profile und Vermerke ohne die neuen, nicht erprobten Modelle | Auswahl und Abkündigungen seit 0.9.15 › kein Standard-Profil … | `tests/pipeline/modellkunde.test.ts` |
| Mistral Medium 3.5 mit Abschaltung und Ersatz, andere Modelle ohne Hinweis | Auswahl und Abkündigungen seit 0.9.15 › Mistral Medium 3.5 … | `tests/pipeline/modellkunde.test.ts` |
| Listenpreise der neuen Modelle, Vorgänger unverändert | Modelle seit 0.9.15 › kennt die Listenpreise … | `tests/anbieter/preise.test.ts` |

Mitgeführt mit erweitertem oder geändertem Soll: `tests/pipeline/aufwand.test.ts` (Stufen der neuen Modelle), `tests/pipeline/recherche-pflicht.test.ts` (keine erzwungene Suche), `tests/pipeline/schaetzung.test.ts` und `tests/anbieter/preise.test.ts` (Preis von Large 4), `tests/ui/einstellungen.test.ts` und `tests/ui/modellwahl.test.ts` (Hinweis auf die Abschaltung).

## Prüfschritt: Entstehung nach LEAD-Meldung-v2 (0.9.16)

Soll unabhängig vom Code: Fehlermeldung des Herausgebers vom 22.12.2026; Aufbau von `entstehung` nach `formate/lead-meldung-v2/kern.schema.json`.

| Soll | Test | Datei |
|---|---|---|
| Prüfschritt nach KI-Erfassung nach v2 zeigt Werkzeug, Modelle je Stufe, SOP und Kodierleitfaden als Text | Prüfschritt: Entstehung › LEAD-Meldung-v2 nach KI-Erfassung … | `tests/ui/pruefen-entstehung.test.ts` (neu) |
| SOP-Angabe: „keine“, „nicht dokumentiert“ oder keine Zeile | Prüfschritt: Entstehung › LEAD-Meldung-v2 ohne SOP … | `tests/ui/pruefen-entstehung.test.ts` (neu) |
| Angaben nach v1 unverändert | Prüfschritt: Entstehung › v1-Profil … | `tests/ui/pruefen-entstehung.test.ts` (neu) |

## Sichtbarer KI-Vermerk in Ausgaben und Auswertung (0.9.17)

Soll unabhängig vom Code: Freigabe des Herausgebers vom 23.12.2026 (EG-2026-W52-01 bis -08), Grunddesign 1.14 (LD-M04), Status und Verfahren nach `formate/lead-meldung-v2/kern.schema.json`.

| Soll | Test | Datei |
|---|---|---|
| „freigegeben“ nur beim Status „freigegeben“, bei v1 „final“, nie „geprüft“; ohne KI-Herkunft kein Vermerk | Sichtbarer Vermerk zur KI-Herkunft › nennt nach … (2), bleibt ohne KI-Herkunft leer … | `tests/dokumente/kennzeichnung.test.ts` |
| Zahl der KI-Entwürfe und der Meldungen ohne Herkunftsangabe | Sichtbarer Vermerk zur KI-Herkunft › zählt in einer Zusammenstellung … | `tests/dokumente/kennzeichnung.test.ts` |
| PDF der Meldung und des Lagebilds: Vermerk vor dem Inhalt | Sichtbarer Vermerk zur KI-Herkunft › steht im PDF … (2) | `tests/dokumente/kennzeichnung.test.ts` |
| Kopiervorlage: Vermerk je Sachverhalt in HTML und Klartext | EG-2026-W52-01 … | `tests/lagebild/herkunft.test.ts` |
| Management Summary: Vermerk am Text und beim Kopieren; „Meldungstext zum Kopieren“ mit Vermerk der Meldung | EG-2026-W52-02, -07 … | `tests/ui/kurzfassung-lauf.test.ts` |
| Marke „KI-Entwurf“ unter „Sachverhalte“ und „Kopiervorlage“ | EG-2026-W52-05 … | `tests/ui/ux-2026-w45.test.ts` |
| Migration weist auf unbekanntes oder fehlendes Verfahren hin | weist auf ein in v2 nicht vorgesehenes … | `tests/format/lead-meldung-v2.test.ts` |

Mitgeführt mit geändertem Soll: `tests/dokumente/kennzeichnung.test.ts` (Fußzeile und Kopfzeile der Management Summary), `tests/ui/meldung-schritte.test.ts` und `tests/browser/hauptablauf.spec.ts` („Meldungstext zum Kopieren“ statt „Feldauszug“), `tests/pipeline/v2-pipeline.test.ts` (Importpfad), `tests/format/lead-design.test.ts` (Kopfkommentar Grunddesign 1.14).

## Freigegebene Meldung ändern (0.9.18)

Soll unabhängig vom Code: Entscheidung des Herausgebers vom 23.12.2026 (EG-2026-W52-11, Weg D); `docs/LEAD-MELDUNG-V2.md`, Abschnitte 1, 2 und 6.

| Soll | Test | Datei |
|---|---|---|
| Neue Fassung als Entwurf ohne Freigabe, eigene Kennung, ein Verweis, Original und Inhalt unverändert, schemagültig | neue Fassung nach LEAD-Meldung-v2 › Berichtigung … | `tests/kern/neuefassung.test.ts` (neu) |
| Fortschreibung setzt den Meldezeitpunkt auf jetzt | neue Fassung nach LEAD-Meldung-v2 › Fortschreibung … | `tests/kern/neuefassung.test.ts` (neu) |
| Auswertung erkennt die frühere Fassung als überholt, kein Konflikt der Kennungen | neue Fassung nach LEAD-Meldung-v2 › die Auswertung … | `tests/kern/neuefassung.test.ts` (neu) |
| Freigabe erkennen und entfernen, v2 und v1; was als Änderung gilt | Freigabe erkennen und entfernen (3) | `tests/kern/neuefassung.test.ts` (neu) |
| Rückfrage einmal je freigegebener Fassung; Wege, Fokus und Tab; Abbrechen ohne Wirkung | freigegebene Meldung ändern › fragt …, bietet …, Abbrechen … | `tests/ui/neue-fassung.test.ts` (neu) |
| Eingetragene Freigabe entfällt; nach finaler Ausgabe gilt die Meldung als freigegeben | freigegebene Meldung ändern › eine nur eingetragene …, nach „Final …“ … | `tests/ui/neue-fassung.test.ts` (neu) |
| Tippen geht nach der Rückfrage an derselben Stelle weiter; Escape | Berichtigen …, Escape … | `tests/browser/neue-fassung.spec.ts` (neu) |

Mitgeführt: `tests/ui/eingabehilfen.test.ts` (Beispielmeldung als Entwurf ohne Zeichnung, Soll unverändert), `tests/pipeline/v2-pipeline.test.ts` (Importpfad `uuidV7`), `tests/format/lead-design.test.ts` (Kopfkommentar Grunddesign 1.15).

## Sammellauf offener Befunde KW 52 (0.9.19)

Soll unabhängig vom Code: Freigabe des Herausgebers vom 25.12.2026 (GK-2026-W51-01 bis -10); Kodierleitfaden 8.2 und 8.3, Arbeitsanweisung Verdichtung Regel 8, Schema `LEAD-Meldung-v2`.

| Soll | Test | Datei |
|---|---|---|
| Fristen der übergreifenden Lage im Fristenblock und in „Handlungsrelevant bis“, wortgleiche einmal | GK-2026-W51-01: … | `tests/pipeline/v2-pipeline.test.ts` |
| Steuerungsblock der Verdichtung nennt nur die Art „verdichtung“ | GK-2026-W51-02: … | `tests/pipeline/v2-pipeline.test.ts` |
| Hinweis zur Kennung nennt sechs Zufallszeichen (je Darstellungsdatei nach v2) | GK-2026-W51-03: … (4) | `tests/profil/maske-texte.test.ts` |
| „leer = unbekannt“ nur, wo das Schema null oder leer zulässt | GK-2026-W51-04: … (4) | `tests/profil/maske-texte.test.ts` |
| Anderer Veröffentlichungstag ist eine andere Quelle, andere Uhrzeit nicht | GK-2026-W51-05: … | `tests/pipeline/v2-pipeline.test.ts` |
| READMEs nennen die Schemakennung des Profils, v1 nur als früheren Stand | GK-2026-W51-06: … | `tests/dokumente/doku-nachzug.test.ts` |
| Migrationsbeispiel nennt vorhandene Meldungen nach v1 | GK-2026-W51-07: … | `tests/dokumente/doku-nachzug.test.ts` |
| Vorrang der Gebietssuche je mitgeliefertem Profil; „Neustadt“ im Landesprofil zuerst in Thüringen | GK-2026-W51-08: … | `tests/ui/gebiet-feld.test.ts` |
| Pfad im Prüfbericht zeigt im vorgelegten Entwurf auf die fehlerhafte Zeile; Bezug nach entferntem Eintrag; Stellen der App ohne Reparaturaufruf | GK-2026-W51-09: Prüfbericht der Reparatur … (3) | `tests/pipeline/v2-pipeline.test.ts` |
| Profil ohne Lagenradar nennt es in keinem Feldtext | GK-2026-W51-10: … | `tests/profil/maske-texte.test.ts` |

Mitgeführt mit geändertem Soll: `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.12.1 und 1.5.1).

## Aufgeräumte Erfassung, erster Teil (0.9.20)

Soll unabhängig vom Code: Entscheidungen des Herausgebers vom 27.12.2026 zur aufgeräumten Erfassung; Grunddesign 1.17 (LD-A03, LD-E05), Profilformat 1.42.

| Soll | Test | Datei |
|---|---|---|
| Neue Meldung: Schritt 1 ohne offene Eingabefelder, Werte als Text, Zweck je Zeile | Schritt „Absender und Zeitpunkt“ › neue Meldung … | `tests/ui/bloecke.test.ts` (neu) |
| „Ändern“, Rückkehr zur Zeile, Werte statt Zweck, fehlende Pflichtangabe offen, Sprung öffnet | Schritt „Absender und Zeitpunkt“ (4) | `tests/ui/bloecke.test.ts` (neu) |
| Kennung des ersten Sachverhalts, folgt dem Gebiet nur ohne Inhalt; kein Befundpunkt vor der ersten Eingabe; Beispielmeldung mit Rückfrage | Neue Meldung (3) | `tests/ui/bloecke.test.ts` (neu) |
| Fehlanzeige im Schritt der Sachverhalte, über der Liste | Fehlanzeige › … | `tests/ui/bloecke.test.ts` (neu) |
| `bloecke` beim Laden geprüft, kein Feld fällt durch die Einteilung | Profilformat 1.42 (5) | `tests/ui/bloecke.test.ts` (neu) |
| Vier Bildschirmgrößen: alle Schritte sichtbar, kein Überlauf, Schritt 1 höchstens eine Bildschirmhöhe, axe-core mit offenen Blöcken | Handy, iPad hoch, iPad quer, Computer (je 3) | `tests/browser/erfassung-aufgeraeumt.spec.ts` (neu) |
| Rückmeldung zu PR #219, 01: jede begonnene, wiederhergestellte oder geladene Meldung fragt vor dem Beispiel nach, auch nach Ansichtswechsel und Neuladen | Rückmeldung zu PR #219 › 01 … (2), 01 … | `tests/ui/bloecke.test.ts`, `tests/browser/erfassung-aufgeraeumt.spec.ts` |
| 02: von Hand gesetzte und geladene Kennungen bleiben beim Gebietswechsel | Rückmeldung zu PR #219 › 02 … (2) | `tests/ui/bloecke.test.ts` |
| 03: Widerspruch zwischen Gebiet und Schlüssel in der zugeklappten Zeile, passender Schlüssel ohne Hinweis | Rückmeldung zu PR #219 › 03 … | `tests/ui/bloecke.test.ts` |
| 04: geöffneter Entwurf mit denselben Befundzahlen wie vor dem Speichern | Rückmeldung zu PR #219 › 04 … | `tests/ui/bloecke.test.ts` |
| 05: „Schritt n von m“ in der KI-Erfassung, nur schmal | Rückmeldung zu PR #219 › 05 … | `tests/browser/erfassung-aufgeraeumt.spec.ts` |
| Fehlanzeige am Handy ohne Scrollen; Schrittnummern bei 100 bis 200 % Schrift ohne Überlappung | Rückmeldung zu PR #219 (5) | `tests/browser/erfassung-aufgeraeumt.spec.ts` |

Mitgeführt, weil der Absender jetzt erst nach „Ändern“ Eingabefelder hat (Soll unverändert): `tests/ui/app.test.ts`, `tests/ui/neue-fassung.test.ts`, `tests/browser/hauptablauf.spec.ts`, `neue-fassung.spec.ts`, `speicherfehler.spec.ts`, `wiederherstellung.spec.ts`. `hinweisband.spec.ts` und `sprungziele.spec.ts` prüfen das Scrollen ab Schritt 2, weil Schritt 1 auf einen Bildschirm passt; `baukasten.spec.ts` misst zum nächsten Element, weil der erste Sachverhalt jetzt eine Kennung hat. Mit geändertem Soll: `tests/ui/feld-verschachtelt.test.ts` („Noch keine Einträge.“), `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.14.0 und 1.6.0).

## Aufgeräumte Erfassung, zweiter Teil (0.9.21)

Soll unabhängig vom Code: Entscheidungen des Herausgebers vom 21.11. und 27.12.2026 zur aufgeräumten Erfassung; Grunddesign 1.18 (LD-E06), Profilformat 1.43; LEAD-Meldung-v2 (Fehlanzeige nur ohne Sachverhalte und ohne übergreifende Lage).

| Soll | Test | Datei |
|---|---|---|
| Eingangsfrage: Fehlanzeige vorbelegt und schemagültig, Rückfrage vor jedem Verlust, Abbrechen ändert nichts, zurück zu „Ja“ mit Kennung, Datei mit beidem, freigegebene Meldung wird neue Fassung | Eingangsfrage „Gibt es etwas zu melden?“ (5) | `tests/ui/abschnitte.test.ts` (neu) |
| Sachverhalt: nur die Bezeichnung offen, sechs Abschnitte mit Inhalt, Eingabe am richtigen Pfad, Sprung öffnet Abschnitt und Block, kurze Frage und „Mehr dazu“ | Sachverhalt in Abschnitten (4) | `tests/ui/abschnitte.test.ts` (neu) |
| Übergreifende Lage bei weniger als zwei Sachverhalten übersprungen, über die Leiste erreichbar | Übergreifende Lage › … | `tests/ui/abschnitte.test.ts` (neu) |
| `bloecke` am Objekt beim Laden geprüft, kein Unterfeld fällt durch die Einteilung | Profilformat 1.43 (2) | `tests/ui/abschnitte.test.ts` (neu) |
| Vier Bildschirmgrößen: Schritt 2 als Überblick, ohne Überlauf, axe-core zugeklappt, ganz geöffnet und als Fehlanzeige | Schritt 2: Überblick … (4) | `tests/browser/erfassung-aufgeraeumt.spec.ts` |
| 200 % Schriftgröße am Handy ohne Überlauf | Schritt 2 läuft bei 200 % … | `tests/browser/erfassung-aufgeraeumt.spec.ts` |
| Rückmeldung zu PR #220, 01: gesetzte und geladene Kennungen entfallen nur nach Rückfrage, die unberührte der App ohne | Rückmeldung zu PR #220 › 01 … (2) | `tests/ui/abschnitte.test.ts` |
| 02: Fehlanzeige im Block eines Profils folgt der Eingangsfrage, Datei mit beidem bleibt zugänglich | Rückmeldung zu PR #220 › 02 … | `tests/ui/abschnitte.test.ts` |
| 03: Fehlanzeige ohne Forderung nach einem Sachverhalt, Meldung ohne beides mit Hinweis | Rückmeldung zu PR #220 › 03 … | `tests/ui/abschnitte.test.ts` |
| 04: zugeklappt nichts verschwiegen, auch im Landesprofil; Vorgaben zählen nicht; Zahl auf dem Handy nicht abgeschnitten | Rückmeldung zu PR #220 › 04 … (2), Zugeklappte Abschnitte … | `tests/ui/abschnitte.test.ts`, `tests/browser/erfassung-aufgeraeumt.spec.ts` |
| Fehlanzeige: Vorbelegung folgt dem Meldekopf bis zur Bearbeitung; leere Grundlage als Ausfüllhinweis | Rückmeldung zu PR #220 › H1 …, H2 … | `tests/ui/abschnitte.test.ts` |
| Zwischenstand ohne Hinweis auf eine andere Profilversion | Zwischenstand › … | `tests/ui/bloecke.test.ts` |

Mitgeführt, weil die Felder eines Sachverhalts jetzt in Abschnitten stehen (Soll unverändert; `allesAufklappen` in `tests/support/dom.ts` und `tests/browser/hilfen.ts`): `tests/ui/erfassung.test.ts`, `gebiet-feld.test.ts`, `gebietsverbaende.test.ts`, `kennung-maske.test.ts`, `maske-v2.test.ts`, `nummern-verweise.test.ts`, `nur-wenn.test.ts`, `tests/browser/eingabehilfen.spec.ts`, `sprungziele.spec.ts`, `ux-2026-w44.spec.ts`. Mit geändertem Soll: `tests/ui/maske-reihenfolge.test.ts` (Reihenfolge der Abschnitte statt der Gruppen), `tests/ui/bloecke.test.ts` (Fehlanzeige als Eingangsfrage), `tests/profil/v2-umstellung.test.ts` (Profilversionen 2.15.0 und 1.7.0).

## Kopfbereich bei großer Schrift und starkem Zoom (0.9.22)

Soll unabhängig vom Code: Entscheidung des Herausgebers vom 27.12.2026 zu Befund 05 der Rückmeldung zu PR #220; Grunddesign 1.19 (LD-R01, LD-R04).

| Soll | Test | Datei |
|---|---|---|
| Grenze bei 40 % der Fensterhöhe | scrolltMit … | `tests/ui/kopfkompakt.test.ts` |
| Bei 200 % Schrift und 400 % Zoom mit Maus und Tastatur bedienbar, kein Überlauf | LD-R01: Kopfbereich scrollt mit … (3) | `tests/browser/hinweisband.spec.ts` |
| Übliche Größen: Kopfbereich bleibt stehen, Wechsel in beide Richtungen | LD-R01: bei üblicher Schrift … | `tests/browser/hinweisband.spec.ts` |

## Aufgeklappte Bereiche als Kästen (0.9.23)

Soll unabhängig vom Code: Vorgabe des Herausgebers vom 28.12.2026 (andere Hintergrundfarbe für aufgeklappte Bereiche, mehrere offene bleiben einzelne Kästen); Grunddesign 1.20 (LD-E07).

| Soll | Test | Datei |
|---|---|---|
| Vier Bildschirmgrößen: eigene Fläche, Abstand zwischen offenen Bereichen, Bereich im Bereich abgesetzt, Text bleibt an seiner Stelle | LD-E07: aufgeklappte Bereiche … (4) | `tests/browser/erfassung-aufgeraeumt.spec.ts` |
| Text, Link, Eingaberand, Fokus und Signalfarben auf der Fläche der Kästen lesbar, jedes Schema | … Kontraste eingehalten (je Schema; Paare in `KONTRASTPAARE` ergänzt) | `tests/darstellung/farbschemas.test.ts` |

Mit geändertem Soll: „Schritt 1 ist höchstens eine Bildschirmhöhe lang …“ (ein offener Block nimmt mindestens die ganze Breite der Zeilen ein und bleibt in der Karte, statt genau so breit zu sein).

## Pflichtfelder betreten und Felder leeren (0.9.24)

Soll unabhängig vom Code: Rückmeldung des Herausgebers vom 28.12.2026 (ein Feld gilt schon nach dem Hineinklicken als Fehler und lässt sich nicht leeren); Grunddesign 1.21 (LD-E02).

| Soll | Test | Datei |
|---|---|---|
| Hineinklicken markiert nichts; anfangs leeres Pflichtfeld ohne Befund leerbar, Prüfschritt meldet es; entfernte Vorbelegung zeigt den Befund | LD-E02: Pflichtfelder ohne vorschnellen Befund (3) | `tests/ui/leeren.test.ts` |
| Nach dem Leeren ist die Meldung wie zu Beginn, auch in freiwilligen Gruppen; keine 0 aus einem geleerten Zahlenfeld; freiwillige Auswahl zurücknehmbar | Leeren stellt den Ausgangszustand her (5) | `tests/ui/leeren.test.ts` |
| Nur ganz leere, nicht verlangte Gruppen entfallen; Listeneinträge und Fehlanzeige bleiben | mitAngabe | `tests/ui/leeren.test.ts` |

Mit geändertem Soll: „TP-2026-W44-15: leeres Pflichtfeld trägt aria-invalid …“ (Befund nach dem Prüfschritt statt nach dem Betreten).

## Vier Analysebereiche (0.9.25)

Soll unabhängig vom Code: Bezeichnungen und Reihenfolge der Meldevorlage (docs/GRUNDLAGEN.md, Arbeitsanweisung Kurzfassung); Rückmeldung des Herausgebers vom 28.12.2026.

| Soll | Test | Datei |
|---|---|---|
| Management Summary, Auszug ohne KI und Kopiervorlage mit vier Bereichen in fester Reihenfolge, jede Frist im Auszug; ältere Pakete und Profile ohne den Block | Vier Analysebereiche (10) | `tests/kern/analysebereiche.test.ts` |
| Reiter „Sachverhalte“: Bewertung und vier Bereiche mit Inhalt | aufgeklappt stehen Bewertung und die vier Analysebereiche … | `tests/ui/sachverhaltsliste.test.ts` |
| Erfassung: vier Abschnitte unter ihren Namen hintereinander (drei Profile) | … die vier Analysebereiche stehen unter ihren Namen hintereinander (3) | `tests/ui/abschnitte.test.ts` |
| Dasselbe auf dem Handy, Pflichtzusatz sichtbar, kein Überlauf | Die vier Analysebereiche stehen unter ihren Namen … | `tests/browser/erfassung-aufgeraeumt.spec.ts` |

Mit geändertem Soll: Sachverhalt mit acht statt sechs Abschnitten; „Lage und Auswirkungen“ entfällt (`tests/ui/abschnitte.test.ts`, `tests/ui/maske-reihenfolge.test.ts`, `tests/browser/eingabehilfen.spec.ts`).

## Skalendivergenz (Beispielprofil 2.17.0)

Soll unabhängig vom Code: Wortlaut der vierten Prüffrage nach Entscheidung des Herausgebers vom 28. und 29.12.2026.

| Soll | Test | Datei |
|---|---|---|
| SOP-LEAD A.5 mit vier Prüffragen im freigegebenen Wortlaut und der KRITIS-Prüfung, Arbeitsanweisungen passend; Beispiel nennt die Stufen seines Lagenradars, eigener Absatz in Ausgaben | Skalendivergenz (2) | `tests/profil/skalendivergenz.test.ts` |
