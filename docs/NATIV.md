# Native Apps (iOS, iPadOS, Android)

KI-LEAD läuft als native App über [Capacitor](https://capacitorjs.com/) (MIT). Dieselbe Web-App wie im Browser wird in eine native Hülle eingebettet; es gibt keinen getrennten Quellcode für die Apps. App-Kennung: `de.pereirawolf.kilead`.

## Was die native App zusätzlich kann

- **Schlüsselbund des Systems:** Unter „Einstellungen → KI-Anbieter und API → Ablage der API-Schlüssel“ lässt sich der iOS-Keychain bzw. der Android-Keystore wählen (Plugin [`@aparajita/capacitor-secure-storage`](https://github.com/aparajita/capacitor-secure-storage), MIT, Version fest auf 8.0.1). Einträge tragen das Präfix `ki-lead.`, werden nie in die iCloud synchronisiert und sind unter iOS nur auf diesem Gerät und nur entsperrt lesbar.
- Alle anderen Ablagen (Gerätespeicher, nur Sitzung, mit Passphrase verschlüsselt) gibt es wie im Browser. Ist der Schlüsselbund nicht verfügbar, bleibt die App mit den anderen Ablagen voll nutzbar.
- Android sichert keine App-Daten in die Cloud (`allowBackup="false"`), damit Meldungen und Schlüssel nicht unbemerkt das Gerät verlassen.

Die Dateien der App liegen in der App selbst; ein Service Worker wird dort nicht angemeldet. Die KI-Funktionen rufen wie im Browser direkt `api.anthropic.com`, `api.openai.com`, `api.eu.mistral.ai` bzw. `api.mistral.ai` auf. Ob Mistral den direkten Aufruf aus der WebView zulässt (CORS), prüft die Mistral-Probe nur im Browser, nicht in der App ([Spezifikation](SPEZIFIKATION.md), offener Punkt 15).

## Ordner im Repository

| Ordner | Inhalt |
|---|---|
| `capacitor.config.json` | App-Kennung, Name, Webordner `dist` |
| `ios/` | Xcode-Projekt (Swift Package Manager, kein CocoaPods) |
| `android/` | Gradle-Projekt (minSdk 24, targetSdk 36) |
| `public/icons/icon.svg` | Vorlage der festgeschriebenen App-Symbole und Startbildschirme für Web, iOS und Android ([app-symbol.md](app-symbol.md)) |

Build-Ergebnisse, kopierte Webdateien und lokale Einstellungen schließt `.gitignore` aus.

Lizenzhinweise: Die Apps übernehmen mit `dist` die Dateien `lizenzen.md` (gebündelte Pakete) und `lizenzen-ergaenzend.md` (native Bibliotheken mit Apache-Lizenz und NOTICE von Cordova). Nach dem ersten Xcode-Build `ios/App/CapApp-SPM/Package.resolved` einchecken, damit die Version von KeychainSwift feststeht ([THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md), Abschnitt 4).

## Versionen

Die Version der Apps folgt `package.json`: Versionsname wie die App (`0.5.1`), Buildnummer daraus abgeleitet (0.5.1 → 501). Bei einer neuen Version sind `android/app/build.gradle` (`versionName`, `versionCode`) und im Xcode-Projekt `MARKETING_VERSION` und `CURRENT_PROJECT_VERSION` anzupassen; `tests/nativ/projekt.test.ts` prüft die Übereinstimmung.

## iOS und iPadOS (Mac)

Voraussetzungen: macOS mit aktuellem Xcode, Node.js 22 (siehe `.nvmrc`), Apple-Developer-Konto.

1. `npm ci`
2. `npm run app:ios` baut die Web-App, überträgt sie ins Xcode-Projekt und öffnet Xcode.
3. In Xcode unter „Signing & Capabilities“ das eigene Team wählen (Kennung `de.pereirawolf.kilead` bleibt).
4. Auf einem Simulator oder angeschlossenen Gerät starten und die Abnahmepunkte unten prüfen.
5. Für TestFlight: „Product → Archive“, dann „Distribute App → App Store Connect“. Die Angabe zur Verschlüsselung ist gesetzt (nur Standard-HTTPS, `ITSAppUsesNonExemptEncryption = false`).

## TestFlight ohne Mac (GitHub Actions)

Der Workflow „iOS für TestFlight“ (`.github/workflows/ios-testflight.yml`, seit 20.12.2026) baut die App auf einem macOS-Runner von GitHub, signiert sie über einen API-Schlüssel von App Store Connect und lädt sie zu TestFlight hoch. Ein eigener Mac ist nicht nötig; Zertifikate und Profile legt Xcode in der Cloud selbst an. TestFlight verteilt nur an eingeladene Personen; die App erscheint nicht im App Store.

**Einmalig einrichten**

1. **Apple Developer Program** (99 USD im Jahr) für das eigene Konto abschließen. Team-ID unter [developer.apple.com/account](https://developer.apple.com/account) → „Membership details“ notieren.
2. **App anlegen:** In [App Store Connect](https://appstoreconnect.apple.com) → „Apps“ → „+“ → „Neue App“: Plattform iOS, Name „KI-LEAD“ (oder ein freier Name), Sprache Deutsch, Bundle-ID `de.pereirawolf.kilead` (vorher unter „Certificates, Identifiers & Profiles“ → „Identifiers“ als explizite App-ID registrieren, falls sie in der Auswahl fehlt), SKU frei, etwa `ki-lead`.
3. **API-Schlüssel:** App Store Connect → „Benutzer und Zugriff“ → „Integrationen“ → „App Store Connect API“ → „Teamschlüssel“ → „+“, Zugriff **Admin** (nur damit darf Xcode das Verteilungszertifikat in der Cloud anlegen). Die Datei `AuthKey_XXXXXXXXXX.p8` lässt sich nur einmal herunterladen; Schlüssel-ID und Issuer-ID notieren.
4. **Secrets im Repository:** GitHub → „Settings“ → „Environments“ → „New environment“ `testflight` (empfohlen: „Required reviewers“ auf das eigene Konto, „Deployment branches“ auf `main`). Darin vier Secrets:

   | Secret | Inhalt |
   |---|---|
   | `APPLE_TEAM_ID` | Team-ID (10 Zeichen) |
   | `ASC_KEY_ID` | Schlüssel-ID des API-Schlüssels |
   | `ASC_ISSUER_ID` | Issuer-ID (UUID) |
   | `ASC_KEY_P8` | gesamter Inhalt der `.p8`-Datei, mit `-----BEGIN PRIVATE KEY-----` und `-----END PRIVATE KEY-----` |

**Build hochladen:** „Actions“ → „iOS für TestFlight“ → „Run workflow“ (Zweig `main`). Der Lauf dauert etwa 10 bis 20 Minuten, danach verarbeitet Apple den Build meist 5 bis 30 Minuten. Die Buildnummer setzt der Workflow aus der Version und der Laufnummer zusammen (0.9.14 → `914.7`), damit jeder Upload neu ist; die Projektdateien bleiben unverändert. Für öffentliche Repositorys kostet der macOS-Runner nichts.

**Tester einladen** (App Store Connect → die App → „TestFlight“):

- **Intern** (Vorgabe „nur_intern“): bis zu 100 Personen, die im App-Store-Connect-Team sind (Rolle etwa „Developer“ oder „Marketing“). Gruppe unter „Interne Tests“ anlegen, Personen hinzufügen; der Build steht ohne Prüfung durch Apple sofort bereit. Für die eigene Nutzung auf iPhone und iPad genügt das: sich selbst in eine interne Gruppe aufnehmen.
- **Extern** (Lauf mit „nur_intern“ aus): bis zu 10 000 Personen per E-Mail oder öffentlichem Link, etwa Mitwirkende des Repositorys ohne Platz im Team. Der erste Build einer Version geht in die Beta-Prüfung von Apple (meist unter einem Tag); dafür verlangt App Store Connect Testinformationen (Beschreibung, Kontakt, Datenschutz-URL, siehe [DATENSCHUTZ.md](DATENSCHUTZ.md)).
- Auf iPhone und iPad die App **TestFlight** aus dem App Store installieren, die Einladung annehmen, „Installieren“. Ein TestFlight-Build läuft 90 Tage; neue Builds kommen über TestFlight als Update.

Scheitert „Archivieren“ mit einem Fehler zur Signierung, fehlt meist die App-ID, die App in App Store Connect oder die Rolle „Admin“ des Schlüssels. Die Xcode-Fassung des Runners steht im Protokoll unter „Version und Buildnummer“.

## Android

Voraussetzungen: Android Studio mit Android SDK, JDK 21, Node.js 22 (siehe `.nvmrc`).

1. `npm ci`
2. `npm run app:android` baut die Web-App, überträgt sie ins Gradle-Projekt und öffnet Android Studio.
3. Im Emulator oder auf einem Gerät starten.
4. Für eine APK: „Build → Build App Bundle(s) / APK(s) → Build APK(s)“; für eine veröffentlichte Fassung mit eigenem Signaturschlüssel signieren.

Nach jeder Änderung an der Web-App genügt `npm run app:sync`.

## Abnahme M5 (Spezifikation Abschnitt 9)

Je auf iPad, iPhone und Android-Emulator:

- Installation und Start; Symbol und Startbildschirm erscheinen
- Offline: im Flugmodus starten, Profil wählen, Lagebild-Beispiel laden, PDF ausgeben
- Unter „Einstellungen“ die Ablage „Schlüsselbund des Systems“ wählen, Schlüssel speichern, App beenden und neu starten: Schlüssel ist noch da, „Verbindung prüfen“ gelingt (mit Netz)
- Ablage zurück auf „Gerätespeicher“: Schlüssel zieht mit um
- Eine KI-Erfassung mit Anthropic, eine mit OpenAI und eine mit Mistral bis S1
- „Einstellungen → Über KI-LEAD“: Impressum und Datenschutzhinweise öffnen sich im Browser des Systems, nicht in der App (seit 0.5.5)

Nicht hier geprüft: Die nativen Builds selbst wurden in der Entwicklungsumgebung nicht übersetzt (kein Xcode, kein Android SDK); die Projektdateien prüfen die Regressionstests. Der Workflow „iOS für TestFlight“ ist bis zu seinem ersten Lauf mit den Zugangsdaten des Herausgebers ebenfalls unerprobt.
