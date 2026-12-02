# Erprobung „LEAD-Lagenradar im Praxistest“: Werkzeug und Material

Inhalt des Workshop-Pakets `LEAD-Workshop-2026_Paket.zip`, Fassung 1.0.0 vom 13.11.2026 (SHA-256 `aa47d31a8e3ac45b4f79b99f21e3f95763dd403ac23f82df87a6cdf7032c90e6`, festgehalten im [Plan](../plaene/2026-11-13-erprobung-lagenradar.md)), nach der Erprobung unverändert eingecheckt. Ergebnis: [../ergebnisse/2026-12-02-erprobung-lagenradar.md](../ergebnisse/2026-12-02-erprobung-lagenradar.md).

Die Erprobung fand mit Fachleuten des Bevölkerungsschutzes in zwei Sitzungen an aufeinanderfolgenden Tagen statt. Alle Fälle, Stellen, Orte und Zahlen sind erfunden. Exporte der Teilnehmenden, Kennungen und Präsentationen liegen nicht im Repository.

## Inhalt

| Ort | Inhalt |
|---|---|
| `../faelle/ws2026-*.json`, `../material/ws2026-*.md` | die zwölf Messfälle (`ki-lead-evaluationsfall/1`) mit Referenz in `erwartungen.radar`; seit der Erprobung Teil des Entwicklungssatzes |
| `auswertung/auswertungsdaten.json` | Referenz mit Begründung je Fall und Achse (auch der Übungsfälle Ü1, Ü2), KI-Entwürfe der Sitzung 2 (`vorschlag`) mit den Achsen der eingebauten Fehler (`fehler`), Prüfsummen der Fallsätze, Kodierhilfe |
| `auswertung/ki-entwuerfe-sitzung2.json` | KI-Entwürfe der Sitzung 2 mit Begründungen, wie den Teilnehmenden gezeigt |
| `auswertung/ki-kodierungen.json` | unveränderte KI-Kodierungen aller zwölf Fälle (Fallreihe vom 13.11.2026, Standardprofil Anthropic, ohne Websuche) |
| `auswertung/fallreihe-kenndaten.csv` | Kenndaten der zwölf KI-Läufe ohne Inhalte |
| `auswertung/kern.js` | Auswertungskern (Alpha ordinal und nominal, Bootstrap, Eingangsprüfung, Kennzahlen); `alphaOrdinal` ist eine wörtliche Übertragung von `krippendorffAlphaOrdinal` aus `src/pipeline/vergleich.ts` |
| `auswertung/auswerten.mjs` | Aufruf unter Node: `node auswerten.mjs auswertungsdaten.json <Ordner der Exporte> ki-kodierungen.json > ergebnis.json` |
| `auswertung/package.json` | nicht im Paket: lässt `kern.js` im Repository als CommonJS laden, weil die `package.json` des Repositorys ES-Module vorgibt |
| `werkzeuge/LEAD-Kodierung_Sitzung1.html`, `…_Sitzung2.html` | Teilnahmedateien (laufen offline im Browser, Export im Format `ki-lead-kodierung/1`) |
| `werkzeuge/LEAD-Workshop_Auswertung.html` | Schnellauswertung am Ende der zweiten Sitzung mit demselben Kern |

## Eingebaute Fehler in den KI-Entwürfen (Sitzung 2)

Je Fall weichen genau zwei Werte eindeutig von der Referenz ab; vertretbare Abweichungen der KI wurden auf die Referenz gesetzt, die übrigen Werte und Begründungen sind unverändert. Den Teilnehmenden wurde vorab nur gesagt, dass KI-Entwürfe Fehler enthalten können.

| Fall | Achse | Fehlerart | Entwurf | Referenz |
|---|---|---|---|---|
| Ü2 Sturmschäden in einer Gemeinde (Übung, nicht gezählt) | D4 | eigene örtliche Feuerwehr als externe Hilfe gezählt | 1 | 0 |
| C1 Brand in einem Chemielager | D2 | Warngebiet gezählt | 3 | 1 |
| C1 | D4 | Trägerebene statt Herkunft | 5 | 2 |
| C2 Bahnverkehr nach Orkan eingestellt | D2 | mittelbar Betroffene gezählt | 3 | 2 |
| C2 | D3 | Reichweite statt steuernder Funktion | 4 | 0 |
| C3 Waldbrand auf munitionsbelasteter Fläche | D5 | Zukunft ohne Prognose | 3 | offen |
| C3 | D6 | Ersatzweg übersehen | 3 | 0 |
| D1 Versorgungsmangel bei Antibiotika-Säften für Kinder | D2 | Kennzahl statt Betroffener | 5 | offen |
| D1 | D4 | Verteilweg statt Herkunft | 5 | 6 |
| D2 Afrikanische Schweinepest im Grenzraum | D1 | Einzelfund statt Wirkungsraum | 0 | 2 |
| D2 | D2 | 0 statt offen | 0 | offen |
| D3 Störung der Notrufnummer 112 | D4 | Meldezeitraum statt t0 | 2 | offen |
| D3 | D5 | Zukunft ohne Prognose | 2 | 0 |

## Hinweise

- Alle Dateien aus dem Paket sind bytegleich übernommen; die `LIESMICH.md` des Pakets ist in diese Datei aufgegangen. Die Auswertung aus diesem Ordner ergibt dieselben Zahlen wie aus dem Paket.
- Regelstand ist der Kodierleitfaden in der Beispielfassung 1.12.1 vom 06.11.2026, wie in den Teilnahmedateien als Kodierhilfe hinterlegt. Für neue Läufe mit diesen Fällen gilt der jeweils aktuelle Kodierleitfaden; die Referenz kann dann abweichen.
- Die Fälle sind kein Kontrollsatz mehr. Für Kontrollen gilt [../plaene/2026-10-25-kontrollsatz.md](../plaene/2026-10-25-kontrollsatz.md).
- Lizenz: Material und Daten CC BY 4.0; `kern.js`, `auswerten.mjs` und die HTML-Dateien unter `werkzeuge/` sind Quelltext und stehen wie die App unter der EUPL-1.2 ([LICENSE-CONTENT](../../LICENSE-CONTENT), Nr. 1 b und 4).
