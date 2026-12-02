# KI-Gegenprüfung menschlicher Radar-Kodierungen: Werkzeug und Auswertung

Plan: [../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md](../plaene/2026-12-02-ki-gegenpruefung-kodierungen.md). Frage: Kann eine KI menschliche Radar-Kodierungen nachträglich verbessern, oder setzt sie nur ihre eigene Sicht durch? Gegenstück zu W4 der [Erprobung zur Reliabilität der Radar-Kodierung](../erprobung-lagenradar/README.md).

Die Kodierungen stammen aus der Erprobung mit Fachleuten des Bevölkerungsschutzes in zwei Sitzungen an aufeinanderfolgenden Tagen. Eingabedatensatz, Exporte und Rohantworten liegen nicht im Repository; der Plan nennt die Prüfsumme des Eingabedatensatzes.

## Inhalt

| Datei | Zweck |
|---|---|
| `eingabe-bauen.mjs` | baut den Eingabedatensatz `ki-lead-gegenpruefung-eingabe/1` aus den Exporten der Erprobung: je Kodierung zufällige Laufkennung, Fall-ID, Art (`selbst`, `geprueft`) und acht Werte; `--ohne KENNUNG,…` nimmt Kennungen heraus |
| `werkzeug/LEAD-Gegenpruefung.html` | eigenständiges Werkzeug für den Browser: lädt den Eingabedatensatz, führt die Aufrufe nach Plan aus (Bedingungen P und K, Anthropic, OpenAI, Mistral), hält die Kostenbremse ein, setzt nach Abbruch fort und exportiert Ergebnis (`ki-lead-gegenpruefung-ergebnis/1`) und Rohantworten (`ki-lead-gegenpruefung-roh/1`); mit simulierten Antworten für Testläufe |
| `werkzeug/einbetten.mjs` | übernimmt Kodierhilfe und Fallmaterial wörtlich aus den Teilnahmedateien der Erprobung in das Werkzeug; `--pruefen` meldet einen veralteten Stand |
| `auswertung/auswerten.mjs` | Auswertung nach Plan, nur aus Eingabedatensatz, Exporten und Referenz; Alpha mit `../erprobung-lagenradar/auswertung/kern.js`; Ausgabe `ki-lead-gegenpruefung-auswertung/1` ohne Laufkennungen |

## Ablauf

1. Eingabedatensatz bauen (außerhalb des Repositorys): `node eingabe-bauen.mjs <Ordner der Exporte> <Ziel.json>`; die ausgegebene SHA-256 steht im Plan.
2. `werkzeug/LEAD-Gegenpruefung.html` im Browser öffnen, Eingabedatensatz laden, Prüfsumme mit dem Plan abgleichen.
3. Je Anbieter: Schlüssel eingeben, „Verbindung prüfen“, Budgetgrenze nach Plan, Lauf starten; nach Abbruch fortsetzen. Danach Ergebnis und Rohantworten exportieren.
4. Auswertung: `node auswertung/auswerten.mjs --eingabe <Eingabedatensatz> --ergebnisse <Ordner der Ergebnis-Exporte> [--zweitreferenz <Datei>] > ausgabe.json`.

Der API-Schlüssel bleibt im Arbeitsspeicher der Seite; er wird weder im Browser gespeichert noch exportiert. Der Stand der Aufrufe liegt im Browser (IndexedDB) je Eingabedatensatz, Anbieter und Simulation.

## Test

`tests/evaluation/gegenpruefung.test.ts` prüft ohne KI-Aufruf: Gleichstand von Kodierhilfe und Fallmaterial mit den Teilnahmedateien, Prompts und Prüfsummen im Plan, Aufbau der Anfragen je Anbieter, Lesen der Antworten, Kostenbremse und Fortsetzen mit simulierten Antworten, keine Schlüssel in Exporten, Auswertung einschließlich der Kontrolle Alpha vor der Prüfung = Ergebnis der Erprobung.

Lizenz: Quelltext (`*.mjs`, HTML-Werkzeug) unter EUPL-1.2, diese Beschreibung unter CC BY 4.0 ([LICENSE-CONTENT](../../LICENSE-CONTENT), Nr. 1 b und 4).
