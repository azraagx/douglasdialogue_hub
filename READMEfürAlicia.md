# #DOUGLASDialogue Hub

## Übergabe, Einrichtung und Nutzung

Der #DOUGLASDialogue Hub ist ein interaktiver Web-Prototyp zur Orientierung im jährlichen #DOUGLASDialogue. Er begleitet die Phasen Objective Setting, Mid-Year und Year-End und bündelt Informationen, Hilfestellungen und Lerninhalte an einem Ort.

Diese Dokumentation richtet sich sowohl an Personen, die den Hub ansehen und evaluieren möchten, als auch an diejenigen, die Inhalte pflegen oder das Projekt technisch weiterentwickeln möchten.

Technische Grundlage: React, TypeScript und Vite. Der Hub benötigt keinen eigenen Backend-Server, kein Login und keine Datenbank. Zum lokalen Öffnen wird ein lokaler Webserver verwendet. Die Oberfläche ist derzeit auf Englisch verfügbar; Deutsch ist laut Projektplanung vorgesehen.

## Inhalt

- [1. Voraussetzungen](#1-voraussetzungen)
- [2. Projekt erhalten und öffnen](#2-projekt-erhalten-und-öffnen)
- [3. Einmalige Einrichtung](#3-einmalige-einrichtung)
- [4. Website starten und nutzen](#4-website-starten-und-nutzen)
- [5. Windows und Firmenrechner](#5-windows-und-firmenrechner)
- [6. Täglicher Git-Ablauf](#6-täglicher-git-ablauf) (optional)
- [7. Wo ändere ich was?](#7-wo-ändere-ich-was)
- [8. Fertige Version bauen und veröffentlichen](#8-fertige-version-bauen-und-veröffentlichen)
- [9. Alle Befehle auf einen Blick](#9-alle-befehle-auf-einen-blick)
- [10. Häufige Probleme](#10-häufige-probleme)

---

## 1. Voraussetzungen

Für die lokale Betrachtung genügt Node.js mit npm und ein Webbrowser. Git und Visual Studio Code sind nur für die entsprechende Art der Weiterarbeit erforderlich.

| Programm | Zweck | Download |
|---|---|---|
| Node.js (aktuelle LTS-Version, passend zum Projekt) | Lokaler Start und Installation der Abhängigkeiten | https://nodejs.org |
| Webbrowser (z. B. Edge, Chrome, Safari) | Website betrachten | bereits auf den meisten Rechnern vorhanden |
| Visual Studio Code (optional) | Projektdateien betrachten und bearbeiten | https://code.visualstudio.com |
| Git (optional) | Repository klonen und Änderungen verwalten | https://git-scm.com |

Node.js mit den Standardeinstellungen installieren. Die im Projekt ggf. unter `engines` in `package.json` angegebene Versionsanforderung beachten. Nach der Installation das Terminal bzw. VS Code neu öffnen.

Unter Windows: Eingabeaufforderung (Command Prompt) über das Startmenü öffnen. Unter macOS: Terminal über die Spotlight-Suche öffnen. Alternativ in VS Code **Terminal → Neues Terminal** wählen.

```bash
node -v
npm -v
```

Wenn beide Befehle eine Versionsnummer anzeigen, ist die Grundlage eingerichtet. Wer Git verwendet, kann zusätzlich `git --version` prüfen.

## 2. Projekt erhalten und öffnen

### Variante A: ZIP-Datei (empfohlen für die Übergabe)

1. Die bereitgestellte ZIP-Datei herunterladen und vollständig entpacken (Windows: Rechtsklick → Alle extrahieren; macOS: Doppelklick auf das Archiv).
2. Den entpackten Projektordner öffnen. Der richtige Ordner enthält die Datei `package.json`, die README sowie die Ordner `src` und `public`.
3. Optional: In Visual Studio Code **Datei → Ordner öffnen** wählen und genau diesen Ordner auswählen. Nur bei vertrauenswürdiger Herkunft die Sicherheitsabfrage bestätigen.
4. Ein Terminal in diesem Ordner öffnen. In VS Code dazu **Terminal → Neues Terminal** wählen. Ohne VS Code kann im Terminal `cd ` (mit Leerzeichen) eingegeben und der Projektordner aus Finder oder Explorer in das Terminal gezogen werden. Anschließend Enter drücken.

Für diesen Weg sind weder ein GitHub-Konto noch Git notwendig.

### Variante B: GitHub (optional)

Bei vorhandenem Zugriff auf das Repository auf GitHub **Code → Download ZIP** wählen und wie in Variante A vorgehen. Alternativ über **Code** die tatsächliche HTTPS-Adresse kopieren und mit `git clone` gefolgt von dieser Adresse das Repository klonen. Anschließend den geklonten Ordner öffnen. Bei einem privaten Repository muss zuvor der Zugriff freigegeben sein.

## 3. Einmalige Einrichtung

Im Terminal des Projektordners ausführen:

```bash
npm install
```

Dieser Befehl lädt die benötigten Bibliotheken aus dem Internet. Der Ordner `node_modules` wird automatisch erzeugt und muss nicht mitgeliefert werden. Nach Abschluss erscheint wieder die Eingabeaufforderung. Bei einem neuen Projektstand mit geänderten Abhängigkeiten den Befehl erneut ausführen.

Bei einer PowerShell-Sperre unter Windows stattdessen `npm.cmd install` verwenden (siehe Abschnitt 5).

## 4. Website starten und nutzen

### Website öffnen

```bash
npm run dev
```

Im Terminal erscheint eine lokale Adresse, beispielsweise `http://localhost:5173/`. Diese Adresse in den Browser kopieren oder im Terminal anklicken. Maßgeblich ist immer die tatsächlich angezeigte Adresse.

Das Terminal während der Nutzung geöffnet lassen. Zum Beenden im Terminal **Strg + C** drücken (auch auf dem Mac). Beim nächsten Start genügt normalerweise `npm run dev` im Projektordner; eine erneute Installation ist nicht erforderlich.

Die Website bitte nicht durch Doppelklick auf eine `index.html` öffnen. Die lokale Adresse ist nur auf dem Rechner verfügbar, auf dem der Server gestartet wurde.

### Orientierung und Evaluation

Die folgenden Bereiche beschreiben die in der Projektdokumentation vorgesehenen Inhalte und Funktionen. Über die Navigation des Hubs können die verfügbaren Bereiche geöffnet werden; Breadcrumbs dienen der Orientierung.

| Bereich | Zweck und Möglichkeiten zum Ausprobieren |
|---|---|
| Objective Setting | Informationen zur Zielvereinbarung, Prozessschritte und Checklisten ansehen. |
| Mid-Year | Hinweise zum unterjährigen Dialog und nächste Schritte ansehen. |
| Year-End | Informationen zum Jahresabschlussdialog und zur Bewertung ansehen. |
| Knowledge Center | FAQs und weiterführende Artikel lesen; die Suchfunktion ausprobieren. |
| Copilot-Prompts | Vorbereitete Prompts für die Gesprächsvorbereitung ansehen. |
| Learning Nuggets | Kompakte Lerninhalte erkunden. |
| Kompetenzen und Bewertung | Kompetenzinformationen, Bewertungsskala und Gewichtung ansehen. |
| Dialogue Guide | Fragen und Hilfestellungen ausprobieren; die Antworten beruhen auf lokalen, regelbasierten Inhalten. |

Für die Evaluation bietet sich an, alle drei Phasen zu besuchen, Checklisten zu testen, nach einem Begriff zu suchen und die Hilfestellungen auf Verständlichkeit zu prüfen. Die Tabelle ist eine Funktionsübersicht, keine verbindliche Liste der acht einzelnen Seiten oder Menübezeichnungen.

Der Hub ist ein Prototyp. Checklisten-Häkchen bleiben im eigenen Browser; offizielle HR-Prozessschritte erfolgen ausschließlich in SAP SuccessFactors. Externe Links können Unternehmenszugänge voraussetzen. Bitte keine personenbezogenen Daten oder vertraulichen Gesprächsinhalte zum Testen eingeben.

### Alternative: fertige Website ohne lokale Einrichtung

Wenn zusätzlich eine von Douglas freigegebene, gehostete Version bereitgestellt wird, genügt das Öffnen des entsprechenden Links im Browser. Dafür ist keine Installation erforderlich. Eine solche Adresse ist in dieser Dokumentation noch nicht enthalten. Die technische Erstellung der fertigen Version ist in Abschnitt 8 beschrieben.

## 5. Windows und Firmenrechner

Falls PowerShell meldet, dass die Ausführung von Skripts deaktiviert ist, muss die Sicherheitseinstellung nicht geändert werden. Stattdessen folgende Befehle verwenden:

```bash
npm.cmd install
npm.cmd run dev
```

Auch `npm.cmd run build` und `npm.cmd run preview` sind möglich. Alternativ in VS Code über das Auswahlmenü des Terminals **Command Prompt** wählen und die normalen npm-Befehle verwenden.

Falls die Installation von Node.js, der Download von Abhängigkeiten oder der lokale Server durch Unternehmensrichtlinien blockiert wird, bitte die zuständige IT kontaktieren oder eine freigegebene gehostete Version nutzen. Keine Sicherheitsrichtlinien umgehen.

---

Die folgenden Abschnitte richten sich vor allem an Personen, die den Hub pflegen, verändern oder veröffentlichen möchten. Für die reine Betrachtung sind sie nicht erforderlich.

## 6. Täglicher Git-Ablauf

### Die goldene Regel

Vor Arbeitsbeginn den aktuellen Stand holen. Vor dem Push prüfen, ob der Arbeitsbranch mit dem Hauptzweig abgeglichen werden muss. So hast du den neuesten Stand der anderen und vermeidest Konflikte.

### Schritt für Schritt

**1. Auf den Hauptzweig wechseln und den neuesten Stand holen** (falls er `master` statt `main` heißt, die folgenden Befehle entsprechend anpassen; zuvor `git status` prüfen).

```bash
git checkout main
```

```bash
git pull
```

**2. Einen eigenen Branch für deine Änderung erstellen**

Nie direkt auf `main` arbeiten. Der Branch-Name sagt kurz, worum es geht:

```bash
git checkout -b feature/neue-faq-eintraege
```

Übliche Präfixe: `feature/…` (neue Funktion), `fix/…` (Fehler beheben), `content/…` (Texte ändern), `design/…` (Optik).

**3. Änderungen machen und lokal prüfen**

Dateien bearbeiten, mit `npm run dev` im Browser kontrollieren. Vor dem Commit einmal den Build testen, er findet Tippfehler im Code:

```bash
npm run build
```

**4. Ansehen, was sich geändert hat**

```bash
git status
```

**5. Änderungen vormerken und committen**

```bash
git add .
```

```bash
git commit -m "Zwei neue FAQs zum Mid-Year ergänzt"
```

Die Nachricht beschreibt kurz und konkret, **was** du geändert hast.

**6. Vor dem Push noch einmal den neuesten Stand holen**

```bash
git pull origin main
```

Gibt es dabei einen Konflikt, zeigt VS Code die betroffenen Stellen farbig an. Entscheide, welche Version bleibt, speichere, dann `git add .` und `git commit`.

**7. Branch hochladen (push)**

```bash
git push -u origin feature/neue-faq-eintraege
```

Ab dem zweiten Push auf demselben Branch reicht:

```bash
git push
```

**8. Pull Request erstellen**

Auf GitHub erscheint ein Hinweis „Compare & pull request“. Klicke darauf, beschreibe kurz deine Änderung und bitte jemanden um Review. Nach der Freigabe wird der Branch in `main` gemergt.

**9. Danach aufräumen**

```bash
git checkout main
```

```bash
git pull
```

### Git in VS Code ohne Terminal

Links in der Seitenleiste ist das Symbol **Quellcodeverwaltung** (drei verbundene Punkte). Dort kannst du Änderungen ansehen, mit **+** vormerken, eine Nachricht eingeben, **Commit** klicken und über **…** pullen und pushen. Unten links in der Statusleiste wechselst du den Branch.

---

## 7. Wo ändere ich was?

Die zentralen redaktionellen Inhalte liegen als Daten in `src/content/`. Für reine Textänderungen musst du keinen Layout-Code anfassen.

| Was | Datei |
|---|---|
| Phasen-Daten, SAP-/Copilot-Link, Support-Kontakt | `src/content/config.ts` |
| Phasen, Prozessschritte, Checklisten, „Next steps“ | `src/content/phases.ts` |
| FAQs und Artikel im Knowledge Center | `src/content/knowledge.ts` |
| Die sechs Copilot-Prompts | `src/content/prompts.ts` |
| Die drei Learning Nuggets | `src/content/nuggets.ts` |
| Kompetenzen, Bewertungsskala, Gewichtung | `src/content/competencies.ts` |
| Antworten des Dialogue Guide | `src/content/assistant.ts` |
| Navigation und Breadcrumbs | `src/content/navigation.ts` |
| Sprachen (EN aktiv, DE geplant) | `src/content/i18n.ts` |
| Bilder, Icons, Logos | `public/media/` |
| Farben, Schrift, Abstände | `src/styles/tokens.css`, `src/styles/douglas.css` |

Mehr Details, z. B. was pro Zyklus angepasst werden muss: **[MAINTENANCE.md](MAINTENANCE.md)** (auf Englisch).

### Projektstruktur

```
douglasdialogue-hub/
├── public/media/        Bilder, Icons, Logos
├── src/
│   ├── content/         alle Texte und Daten  ← hier wird am meisten geändert
│   ├── components/      wiederverwendbare Bausteine (Header, Suche, Checkliste …)
│   ├── pages/           die 8 Seiten
│   ├── styles/          Design (CSS)
│   └── lib/             Hilfsfunktionen (Suche, Assistent, Routing)
├── scripts/             Build-Hilfen, Sitemap-/Wireframe-Erzeugung
├── docs/                Sitemap & Wireframes (PDF)
├── package.json         Abhängigkeiten und Befehle
└── README.md            diese Datei
```

---

## 8. Fertige Version bauen und veröffentlichen

```bash
npm run build
```

Das erzeugt den Ordner **`dist/`**. Dessen kompletten Inhalt lädst du auf einen geeigneten statischen Webserver, z. B. in einen Unterordner wie `/hr/dialogue-hub/`. Laut Projektstruktur hat jede der acht Seiten ihre eigene `index.html`. Vor Veröffentlichung den Zielpfad und sämtliche Navigationslinks prüfen.

Die fertige Version lokal ansehen:

```bash
npm run preview
```

Dann die angezeigte Adresse öffnen, z. B. `http://localhost:4173`.

---

## 9. Alle Befehle auf einen Blick

| Befehl | Windows-Alternative | Was passiert |
|---|---|---|
| `npm install` | `npm.cmd install` | Abhängigkeiten installieren (einmalig, nach `package.json`-Änderungen) |
| `npm run dev` | `npm.cmd run dev` | Entwicklungsserver starten, Seite unter `localhost:5173` |
| `npm run build` | `npm.cmd run build` | Code prüfen und fertige Website in `dist/` erzeugen |
| `npm run preview` | `npm.cmd run preview` | fertige Website lokal ansehen |
| `npm run typecheck` | `npm.cmd run typecheck` | nur den Code prüfen |
| `git pull` | | neuesten Stand holen |
| `git checkout -b name` | | neuen Branch erstellen |
| `git status` | | Änderungen anzeigen |
| `git add .` | | alle Änderungen vormerken |
| `git commit -m "…"` | | Änderungen speichern |
| `git push` | | Änderungen hochladen |
| `Strg + C` | | laufenden Server beenden |

---

## 10. Häufige Probleme

| Problem | Lösung |
|---|---|
| `npm` wird nicht erkannt | Node.js ist nicht installiert, oder VS Code wurde danach nicht neu gestartet. |
| „Ausführung von Skripts ist deaktiviert“ | `npm.cmd` statt `npm` verwenden, siehe [Abschnitt 5](#5-windows-ausführung-von-skripts-ist-deaktiviert). |
| `package.json` nicht gefunden | Du bist im falschen Ordner. Mit `cd ordnername` in den Projektordner wechseln. |
| Seite bleibt weiß oder zeigt Fehler | Im Terminal nach roter Fehlermeldung schauen. Oft hilft `npm install` und danach erneut `npm run dev`. |
| Port 5173 ist belegt | Ein anderer Server läuft noch. Ihn mit `Strg + C` beenden, oder Vite nimmt automatisch den nächsten Port (siehe Terminal). |
| `git push` wird abgelehnt | Erst `git pull origin main`, Konflikte lösen, dann erneut pushen. |
| Merge-Konflikt | In VS Code die markierten Stellen auswählen („Accept Current / Incoming / Both“), speichern, `git add .`, `git commit`. |
| Versehentlich auf `main` gearbeitet | Noch nicht committed? `git checkout -b feature/name` nimmt die Änderungen in einen neuen Branch mit. |

---

### Gut zu wissen

- **Prototyp:** Der Hub ist ein Prototyp. Er verarbeitet keine personenbezogenen Daten. Checklisten-Häkchen bleiben nur im eigenen Browser.
- **SAP SuccessFactors:** Offizielle Schritte erfolgen ausschließlich dort, der Hub erklärt sie nur.
- **Dialogue Guide:** Er arbeitet regelbasiert mit lokalen Inhalten und ist nicht mit einer KI verbunden.
- **Keine Geheimnisse im Code:** Niemals Passwörter, API-Keys oder Mitarbeitendendaten ins Repository committen.
