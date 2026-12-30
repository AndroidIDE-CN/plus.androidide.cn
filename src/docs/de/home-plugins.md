# Startseite, Plugins und Teilen

Beim Start öffnet AIDE+ die Startseite mit **Projekte**, **Plugins** und **Geteilt** am unteren Rand. Aus dem Editor kommst du jederzeit mit **Menü → Startseite** zurück.

## Projekte

![Startseite mit letzten Projekten](/shots/home.webp) ![Mit einer Vorlage beginnen](/shots/templates.webp)

Der Bereich Projekte fasst den Verlauf und die Projekte in `AppProjects` in einer Liste zusammen:

- Nach Ordnern gruppiert, angeheftete Projekte zuerst; sortieren nach zuletzt geöffnet, zuletzt geändert, Name oder Pfad, oder suchen.
- Jedes Projekt zeigt sein Symbol (`.idea/icon.svg`, App-Symbol und so weiter), Typ, Modulanzahl, Git-Branch und Paketnamen.
- **Lange drücken** oder „Mehr“ antippen: Details, als ZIP ohne Build-Ausgaben teilen, kopieren, umbenennen und löschen. Beim Kopieren entstehen neuer Projektname, App-Name und Paketname, das Original bleibt unverändert. Auf der Detailseite lassen sich lokale und Remote-Tracking-Branches suchen.
- Ein gelöschtes Projekt lässt sich sofort zurückholen oder 7 Tage lang über **Zuletzt gelöscht** im Menü der Startseite wiederherstellen. Beim Löschen wird der Projektinhalt entfernt, lies also zuerst die Rückfrage.

Die runde Schaltfläche unten rechts bietet drei Aktionen:

| Aktion | Hinweise |
| --- | --- |
| Neues Projekt | Vorlage wählen; Gradle-Vorlagen folgen dem Stil von AGP 8.13 (`plugins`, `namespace`, compileSdk 36). In der Kategorie Konsole gibt es ein Kotlin-Konsolenprojekt |
| Projekt öffnen | Ordner in der App auswählen und direkt öffnen, ohne das ganze Projekt zu kopieren; bei Cloud-Ordnern über „Anderer Ort“ wird die Zahl der kopierten Dateien angezeigt |
| Git-Repository klonen | URL des Repositorys eingeben |

> Hast du die alten Vorlagen unter „Mehr“ heruntergeladen, installiere dort im Dialog „Neues Projekt“ die mitgelieferten neu.

## Plugins

![Plugin-Repository](/shots/plugins.webp) ![Symbolbibliothek](/shots/icons.webp)

Die Plugin-Seite hat die Bereiche **Lokal** und **Repository**. Oben stehen häufige Werkzeuge wie die Symbolbibliothek, „Plugin importieren“ und das Plugin-Entwicklerhandbuch. Unter Lokal findest du installierte Plugins und eingebaute Komponenten:

- Jedes Plugin und jede eingebaute Kategorie hat einen eigenen Eintrag. Antippen, um einzelne Komponenten (Editor-Vorschauen, Dateivorschauen, Markdown-Erweiterungen, Decompiler) zu schalten, zugehörige Einstellungen zu ändern und ID, Herkunft und Beschreibung zu sehen.
- **Plugin importieren**: ein `.aplug`-Paket installieren oder es im Dateimanager mit AIDE+ öffnen. Java- und Lua-Plugins werden unterstützt; rein deklarative Plugins brauchen keinen Code, und Java-Pakete dürfen auch nur Klassendateien enthalten, die beim Import kompiliert werden. Beschreibungen lassen sich mit einem Tippen übersetzen.
- **Repository**: Plugins zum Installieren oder Aktualisieren durchsehen, mit Anbieter, geprüfter Herkunft, Funktionen, Anforderungen, Lizenz und Status. Community-Plugins stehen in einer eigenen Gruppe und werden nicht offiziell veröffentlicht; darauf weist die App vor der Installation hin. Siehe [Plugin-Entwicklung und Repository](/docs/plugin-dev).
- Plugins laufen standardmäßig in einem eigenen Prozess. Stürzt eines ab, wird es deaktiviert, ohne die App mitzureißen; Funktionen, die sich nicht trennen lassen, sind entsprechend gekennzeichnet. Plugins haben alle Berechtigungen von AIDE+, installiere daher nur vertrauenswürdige. Deinstalliert wird auf der Detailseite.

## Geteilt

Der Bereich Geteilt hat **Empfohlen** und **Entdecken**, mit Filtern nach Schlagwort. **Importieren** öffnet den Klondialog mit bereits eingetragener URL.

- **Empfohlen**: von den Betreuern geprüfte Projekte.
- **Entdecken**: öffentliche GitHub-Repositorys mit dem Thema `aide-plus-project`. Füge es deinem Repository hinzu, um hier zu erscheinen; eine Prüfung ist nicht nötig.
- Die anonyme GitHub-Suche erlaubt etwa 10 Anfragen pro Minute. Ist die Grenze erreicht, warte einen Moment.

## Einrichtung

Beim ersten Start öffnet sich der Einrichtungsassistent: Bedingungen → Berechtigungen → Build-Werkzeuge → Grundeinstellungen → Fertig. Über das Menü der Startseite lässt er sich erneut starten.

Startseite überspringen: **Einstellungen → Oberfläche und Gesten → Start und Layout → Beim Start Editor öffnen**.
