# LEAD-Beispiel – Land Thüringen (fiktive Inhalte)

Beispielprofil auf Landesebene: Ein Lagezentrum des Landes führt die Lagemeldungen der 17 Landkreise und 5 kreisfreien Städte zu einem landesweiten Lagebild zusammen. Gebietsnamen sind real, alle Inhalte erfunden. Namen und Kreisschlüssel der Kreise und kreisfreien Städte: Thüringer Landesamt für Statistik, CSV-Export der Verwaltungsstruktur (https://statistik.thueringen.de/datenbank/verwaltungsstruktur.asp), Gemeindestruktur Stand 01.01.2026, abgerufen am 02.11.2026; Landkreise mit „Landkreis“ vor dem Namen, sofern er nicht auf „kreis“ endet (Liste in `scripts/landesprofil.mjs`). Das Profil ist keine Vorgabe des Freistaats Thüringen oder einer seiner Behörden und bezieht kein Landesrecht ein.

- **Arbeitsweise:** wie im Beispielprofil der Koordinierungsstelle (`profile/lead-beispiel`): Meldungsformat LEAD-Meldung-v2, Lagenradar, wöchentliche, mittel- bis langfristige Perspektive (SOP-LEAD A.1 Nr. 1); der Meldetakt ist unter `variablen.meldetakt` änderbar.
- **Meldung:** Schema `LEAD-Meldung-v2` (bis Profil 1.x `LEAD-Meldung-Land-v1` mit Feld `kreis`); die meldende Gebietskörperschaft steht in `absender.gebiet.name`, bei der eigenen Meldung das Land.
- **Abgeleitet:** Schema, Darstellungsdatei, Kontakte, Arbeitsanweisungen und Kodierleitfaden erzeugt `npm run profil:land` aus dem Beispielprofil; nicht von Hand ändern.
- **SOP-Sammelmappe:** liegt nicht in diesem Ordner. Die App ergänzt sie beim Laden aus `profile/lead-beispiel/sop/` (`src/profil/geteilt.ts`); ein Export des Profils aus der App enthält sie vollständig.
- **Beispiele:** `beispiele/hochwasser-saale` und `beispiele/orkantief-ilka` (FIKTIV), im Lagebild ladbar; zur Ilka-Lage die Kennzahlen-Bausteine aus Thessa in `beispiele/orkantief-ilka-thessa`, die „Beispiel laden“ seit App 0.8.2 als Material mitlädt (Liste „Material: Kennzahlen-Bausteine“ mit Rechenhilfe, Übergabe an die KI-Verdichtung).

Lizenz: CC BY 4.0 (`LICENSE-CONTENT`); Schema, Manifest und Kontakte zusätzlich CC0 1.0.
