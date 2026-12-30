# Terminal und KI-Assistent

## Integriertes Terminal

![Integriertes Terminal](/shots/terminal.webp)

Öffne es mit **Menü → Werkzeuge → Terminal anzeigen** oder drücke im Dateibrowser lange auf einen Ordner und wähle **Im Terminal öffnen**. Neue Sitzungen beginnen im Projektverzeichnis.

- Tab-Leiste über die volle Breite, darunter die Werkzeuge
- 7 eingebaute Farbschemata, dazu App-Design oder Termux-Standard; zusätzliche Tasten in den Terminalfarben, Tastenkombinationen und Tastenwiederholung
- Auswahlgriffe, Suche und Konfiguration über `~/.termux`
- „Mehr“ bietet Abbrechen, Textexport, Sitzungsdiagnose und eine durchsuchbare Linkliste

## Umgebungen

Verwaltet werden sie unter **Einstellungen → Terminal und nativer Code → Terminal → Terminalumgebungen**. Lade Abbilder von Linux-Distributionen wie Ubuntu, Debian und Arch Linux herunter oder nutze die System-Shell.

- Termux-Umgebungen werden nicht mehr zum Download angeboten. Früher in AIDE+ installierte funktionieren weiter und lassen sich verwalten. Mit einer separat installierten Termux-App verbindest du dich über das SSH-Plugin aus dem Plugin-Repository. Linux-Abbilder werden im Hintergrund geladen, mit Pause und Fortsetzen.
- Dieselbe Distribution lässt sich mehrfach installieren, etwa als `ubuntu1` und `ubuntu2`.
- „Mehr“ neben einer Umgebung bietet **Umgebung umbenennen**, **Umgebung sichern** (`.aide-env.tar.gz`), **Umgebungssicherung wiederherstellen** und **Paketquellen** (APT oder pacman).
- **Terminalumgebungen mit uProot ausführen** ist der Standard und beschleunigt Paketinstallation, Kompilieren und andere dateilastige Vorgänge. Macht ein Programm Probleme, schalte es ab, um PRoot zu nutzen; das gilt nur für neu gestartete Befehle.
- Experimentelle Backends: **Linux mit Cortex ausführen** und Root-chroot (benötigt su). Cortex braucht ein passendes Laufzeitpaket, chroot nutzbare Mount- und PID-Namensräume; keines davon ist eine Sicherheits-Sandbox.

> Sicherungen sind nicht verschlüsselt und können private Schlüssel, Passwörter und Token enthalten. Exportiere sie nur an vertrauenswürdige Orte.

### Gradle-Umgebung mit einem Tippen

Die Seite der Umgebungen kann in einem Linux-Container eine Gradle-Umgebung einrichten, mit JDK 17, Android SDK und einem aapt2 für neuere AGP-Versionen. Nutze sie zusammen mit dem [Build per Gradle-Befehl](/docs/project-build).

## KI-Assistent

Öffne ihn mit **Menü → Werkzeuge → KI-Assistent** oder tippe auf den **KI**-Griff am rechten Rand des Editors (schaltbar unter **Einstellungen → KI-Assistent → KI-Griff anzeigen**, zum Verschieben ziehen). Bei markiertem Code gibt es außerdem **KI-Assistent fragen**.

1. Tippe beim ersten Mal auf **Modell einrichten**, wähle den API-Typ (OpenAI-kompatibel, OpenAI Responses, Anthropic oder Gemini) und gib Endpunkt, API-Schlüssel und Modellnamen ein. Du kannst mehrere Profile speichern und von Hand oder bei Fehlern wechseln.
2. Stelle Fragen oder lass Code ändern; Bilder und Dokumente lassen sich anhängen. Änderungen erscheinen zuerst als Diff, die letzte Runde lässt sich rückgängig machen; das Schreiben von Dateien und Ausführen von Befehlen fragt standardmäßig nach.
3. Im Menü der Seite findest du Verlauf, neuen Chat, Export sowie Einstellungen für Skills, entferntes MCP, Unteragenten, Langzeitgedächtnis und Websuche.

## Lokaler MCP-Server

**Einstellungen → KI-Assistent → MCP-Server für andere Apps → Lokaler MCP-Server** stellt MCP auf `127.0.0.1` bereit. So können Claude Code, Codex und andere KI-Clients in Termux das aktuelle Projekt und seine Fehler lesen:

- Standardmäßig nur lesend; soll ein Client bearbeiten, schalte auf derselben Seite **Dateiänderungen erlauben** ein.
- Port, Token und Verbindungsdaten stehen auf derselben Seite.

## Übersetzung

Unter **Einstellungen → Übersetzung** findest du die Code-Übersetzung (für Hinweise in der Vervollständigung) und die Textübersetzung mit wählbarem Dienst. Zum Übersetzen lange auf Code drücken und **Übersetzen** wählen.
