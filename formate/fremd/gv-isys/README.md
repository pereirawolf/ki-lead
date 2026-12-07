# Gebietsverzeichnis aus dem Gemeindeverzeichnis GV-ISys

Amtliche Schlüssel und Namen für die Gebietssuche der App (seit 0.9.8). Herausgeber der Daten: Statistische Ämter des Bundes und der Länder, Gemeindeverzeichnis-Informationssystem GV-ISys. Gebietsstand und Ausgabe stehen in jeder Datei unter `stand` und `quelle`.

| Datei | Inhalt | Laden in der App |
|---|---|---|
| `gebiete-kern.json` | Bund (`DE`), Länder (2 Stellen), Regierungsbezirke bzw. Statistische Regionen (3), Kreise und kreisfreie Städte (5) | mit der App |
| `gebiete-gemeinden.json` | Gemeinden und gemeindefreie Gebiete, Amtlicher Gemeindeschlüssel (8 Stellen) | erst bei Bedarf (ab dem dritten Zeichen einer Suche, in der KI-Nachbearbeitung) |
| `gebiete-verbaende.json` | Gemeindeverbände (Satzart 50: Ämter, Samtgemeinden, Verbandsgemeinden, Verwaltungsgemeinschaften, Kirchspielslandgemeinden, Verwaltungsverbände, erfüllende Gemeinden; Regionalschlüssel, 9 Stellen) mit den Gemeindeschlüsseln ihrer Mitglieder (seit 0.9.14) | erst bei Bedarf (ab dem dritten Zeichen einer Suche in einer Liste von Gebieten) |

Format `ki-lead-gebiete/1`: `format`, `stand` (JJJJ-MM-TT), `quelle`, `rechte`, `inhalt` und `eintraege` als Liste von `[Schlüssel, Name, Ebene]` mit einer Zeile je Eintrag, damit eine neue Ausgabe im Git-Verlauf lesbar ist. Die Regionen in Baden-Württemberg bleiben außen vor. Gemeindeverbände liegen nicht im Präfix der Gemeindeschlüssel und stehen deshalb nicht im Verzeichnis, sondern seit 0.9.14 (KL-2026-W49-02, Entscheidung des Herausgebers vom 07.12.2026, die die vom 21.11.2026 erweitert) in `gebiete-verbaende.json`, Format `ki-lead-verbaende/1`: Einträge `[Schlüssel, Name, Art, [Gemeindeschlüssel …]]`, ohne verbandsfreie Gemeinden. Die Maske bietet einen Verband in Listen von Gebieten an und löst ihn bei der Auswahl in seine Gemeinden auf; sein Name geht in die Beschreibung des Raums. So bleibt die Überschneidungsprüfung am Präfix erhalten. Kreise tragen ihre Art vorn („Landkreis Sonneberg“, „Kreisfreie Stadt Erfurt“), Gemeinden den Namen der Ausgabe („Sonneberg, Stadt“).

## Erneuern

Quartals- oder Jahresausgabe im Excel-Format („Alle politisch selbständigen Gemeinden …“) laden und das Skript aufrufen:

```
node scripts/gebietsverzeichnis.mjs AuszugGV3QAktuell.xlsx
```

Das Skript schreibt alle drei Dateien neu. Die erste Fassung von `gebiete-verbaende.json` (Gebietsstand 30.09.2026) ist aus KRITIS-LEAD übernommen, das sie mit demselben Verfahren aus derselben Ausgabe erzeugt hat; ein Test prüft, dass alle Mitglieder im Verzeichnis der Gemeinden stehen. Danach `npm test` ausführen: `tests/kern/gebiete.test.ts` nennt die Zahl der Einträge der Ausgabe zum 30.09.2026 und ist mit einer neuen Ausgabe anzupassen. Gebietsänderungen (etwa Gemeindefusionen zum Jahresbeginn) sind im Unterschied der Dateien zu sehen.

## Rechte

© Daten (im Auftrag der Herausgebergemeinschaft Statistische Ämter des Bundes und der Länder) Statistisches Bundesamt (Destatis), 2026. Vervielfältigung und Verbreitung, auch auszugsweise, mit Quellenangabe gestattet. Siehe `LICENSE-CONTENT`, Nr. 5 f, und `LICENSES/LicenseRef-Destatis-Quellenangabe.txt`. Diese Beschreibung steht wie der übrige Ordner `formate/` unter CC BY 4.0.
