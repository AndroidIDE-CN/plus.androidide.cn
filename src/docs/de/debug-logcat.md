# Debugging und Logcat

## Build-Ansicht

Die Build-Ansicht behält vom letzten Build:

- Phasen und Fortschritt
- die Ausgabe der Compiler
- Fehlerdetails und den Fehlerverlauf

Sie erscheint beim Ausführen und lässt sich nach einem Fehler aus der Fehlerliste öffnen. Du kannst den Build stoppen und die Ausgabe kopieren.

## Logcat

AIDE+ hat zwei Logcat-Ansichten mit gemeinsamer Quelle, gemeinsamen Filtern, Pausenzustand und Verlauf:

- **LogCat-Seite**: **Menü → Mehr → Ansicht → LogCat**
- **Schwebendes Logcat**: **Menü → Mehr → Ansicht → Schwebendes Logcat** oder „Im schwebenden Fenster öffnen“ im Menü der LogCat-Seite. An der Titelleiste ziehen zum Verschieben, an der Ecke unten rechts zum Ändern der Größe; zur Blase verkleinern, antippen zum Öffnen, lange drücken zum Schließen.

Die Quelle steht standardmäßig auf „Automatisch“ und probiert su → Shizuku → ADRT:

| Quelle | Hinweise |
| --- | --- |
| su | Benötigt Root und liest alle Protokolle |
| Shizuku | Liest Protokolle über Shizuku |
| ADRT | Liest Protokolle von Debug-Apps, die aus AIDE+ gestartet wurden, ohne Root |

- Filtern lässt sich nach Mindeststufe, Tag, Prozess, „Nur die App des aktuellen Projekts“ und Regeln. Eine Regel pro Zeile, etwa `tag:MyApp level:W,E`; ein vorangestelltes `-` schließt aus. Auch die Suche versteht `tag:`, `package:mine`, `level:` und `is:crash`.
- Am Ende der Liste folgt Logcat neuen Einträgen, beim Hochscrollen bleibt es stehen. Beim erneuten Öffnen werden die Einträge aus der Zwischenzeit ergänzt; langes Drücken kopiert einen Eintrag.
- Für Prozess- und Tag-Filter gibt es Editoren mit durchsuchbaren Listen.
- Das schwebende Fenster benötigt die Berechtigung „Über anderen Apps einblenden“ und funktioniert auch ab Android 12.

## Debugging mit ADRT

ADRT ist die Komponente von AIDE für das Debugging zur Laufzeit:

- Sie wird nur in Debug-Varianten eingefügt (auch `debug-aide`), nie in Release-Varianten.
- Für normale Debug-Builds steuert **Einstellungen → Signieren, Installieren und Ausführen → Ausführen → ADRT-Protokollinjektion aktivieren** die Protokollinjektion. Sie ist standardmäßig aus; schalte sie ein, damit Logcat die Protokolle deiner App zeigt.
- `debug` liefert Protokolle; `debug-aide` zusätzlich Haltepunkte und zeilenweises Debugging.
- Starte die gebaute Debug-App einmal, damit sich ADRT zur Laufzeit verbinden kann.

### Haltepunkte

Ab Android 9 kannst du jede debugfähige Variante debuggen, in Java und Kotlin. Drücke lange auf den Code und wähle **Haltepunkt**; auch bedingte und Ausnahme-Haltepunkte sind möglich. Einzelschritt, Hinein- und Herausspringen stehen im Hauptmenü. Während des Debuggings kannst du Variablen ansehen und ändern sowie Ausdrücke auswerten. Für App-Protokolle in Logcat die Protokollinjektion einschalten; `debug-aide` steht für Haltepunkte weiterhin zur Verfügung. Auch Lua lässt sich mit Haltepunkten debuggen.

## Gespeicherte Protokolle

Die Protokolle von AIDE+ selbst findest du unter **Menü → Werkzeuge → Gespeicherte Protokolle verwalten** oder **Einstellungen → Info → Gespeicherte Protokolle verwalten**. Dort kannst du sie ansehen, teilen oder löschen oder für eine Fehlermeldung alle zusammen teilen.
