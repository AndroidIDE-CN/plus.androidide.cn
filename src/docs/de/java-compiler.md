# Java, Kotlin und weitere Sprachen

## Java-Syntax

![Bearbeiten mit Vervollständigung](/shots/editor.webp)

Die Standardanalyse versteht bereits Teile der Syntax von Java 8, 9 und 11; für gewöhnlichen Code musst du nichts einstellen.

Für neueres Java aktivierst du **ECJ** (den Java-Compiler von Eclipse):

1. Öffne **Einstellungen → Code und Compiler → Compiler** und schalte **Eclipse Compiler for Java [ecj] aktivieren** ein.
2. Starte AIDE+ neu. Nun kannst du bis **Java 26** kompilieren, auch mit Lambdas. Verlangt ein Projekt eine neuere Version, nutzt AIDE+ die höchste, die ECJ unterstützt.

ECJ übernimmt nur Analyse und Kompilierung. Für Vervollständigung und Navigation gibt es die experimentelle JDT-Engine:

| Einstellung | Ort |
| --- | --- |
| JDT-Member-Vervollständigung aktivieren | Einstellungen → Code und Compiler → Codevervollständigung |
| Vollständige JDT-Vervollständigung (eigene Java-Engine) | Einstellungen → Code und Compiler → Codevervollständigung |
| JDT-Definitionssprünge und Parameterhinweise aktivieren | Einstellungen → Code und Compiler → Navigation und Quelltext |
| Code-Analyse im Hintergrund | Einstellungen → Code und Compiler → Fehlerprüfung |

### Formatierung

**Einstellungen → Code und Compiler → Eclipse-Java-Format** regelt Einrückung, Zeilenlänge, Klammern, Leerzeilen sowie den Umbruch von Kommentaren und Annotationen. Aktivieren und dann mit **Menü → Code formatieren** anwenden.

### Neue Klassen-Bibliothek

**Einstellungen → Code und Compiler → Neue Klassen-Bibliothek** liest neuere Klassendateien und die Java-8-API. Nach dem Umschalten neu starten und **Menü → Mehr → Projekt → Build auffrischen** ausführen.

Auch Java-Projekte können die Android-API nutzen, praktisch für Werkzeuge ohne Oberfläche.

## Kotlin

Vervollständigung, Fehlerprüfung in Echtzeit, Importkorrekturen und Navigation für Kotlin kommen aus der AIDE+-Engine und unterstützen Kotlin 2.5. Navigation, Verwendungssuche und Umbenennen funktionieren zwischen Java und Kotlin; dazu kommen Implementierungen suchen, Aufruf- und Typhierarchie, Signatur ändern, Methode extrahieren, Variable oder Methode inlinen und Klasse verschieben. Refactorings prüfen, ob das Ergebnis noch kompiliert, und erklären, wenn sie nicht möglich sind.

1. Installiere den Kotlin-Compiler unter **Einstellungen → Build und Ausführung → Unterstützung für nativen Code → Werkzeugketten**.
2. Schalte unter **Einstellungen → Code und Compiler → Compiler** die Option **Kotlin-Kompilierung aktivieren** ein, bei Bedarf auch **Kotlin-Standardbibliothek automatisch paketieren**.
3. Nach einem Neustart werden `.kt`-Dateien mitgebaut.

| Einstellung | Ort | Zweck |
| --- | --- | --- |
| Semantische Kotlin-Vervollständigung aktivieren | Code und Compiler → Codevervollständigung | Vorschläge nach Bedeutung, sonst Schlüsselwörter |
| Kotlin-Fehlerprüfung in Echtzeit | Code und Compiler → Fehlerprüfung | Fehler beim Schreiben, ohne Build |
| Vollständige Prüfung mit dem Kotlin-Compiler | Code und Compiler → Fehlerprüfung | Prüft das ganze Modul, sobald du nicht mehr tippst |
| Kotlin-Warnungen in der Fehlerliste / im Editor anzeigen | Code und Compiler → Fehlerprüfung | Zwei getrennte Schalter |

**Schnellkorrekturen**: Drücke lange auf den Fehler und wähle **Fix (Kotlin)**. Über 30 Korrekturen decken Importe, Tippfehler, Initialisierung, Typen, open/override, `@Composable`, `@OptIn` und mehr ab. Die Info-Schaltfläche in der Fehlerliste zeigt Vorschläge und die vollständige Meldung.

**Codestil**: **Einstellungen → Formatierung und Codestil**.

## Sprachserver und weitere Sprachen

Offizielle Plugins liefern Sprachserver für Python, TypeScript / JavaScript, Go, Rust, PHP, Dart / Flutter, Swift und Lua. Du installierst sie unter **Startseite → Plugins → Repository**. Vervollständigung, Diagnosen, Navigation, Schnellkorrekturen, Refactoring und das Ordnen der Importe stehen dann im Editormenü und im Menü **Code**.

Das Swift-Plugin nutzt SourceKit-LSP in einer Linux-Terminalumgebung. Swift-Pakete können Konsolenprogramme ausführen, SwiftUI-Code bietet eine Live-Vorschau im Editor und läuft im Vollbild. Das ist eine kompatible Umsetzung, nicht das SwiftUI von Apple; UIKit wird nicht unterstützt.

Projekte mit Python, Node.js, Go, Rust, PHP und Dart / Flutter lassen sich direkt öffnen; Ausführen startet sie in der gewählten Terminalumgebung. Läuft ein Entwicklungsserver wie Vite, Flutter Web oder PHP, kannst du die Webvorschau im Editor öffnen.

## Zum Quellcode springen

Unter **Einstellungen → Code und Compiler → Navigation und Quelltext**:

- **Zum Quellcode von Bibliotheken springen**: lädt beim Auflösen der Maven-Abhängigkeiten die `-sources.jar` und öffnet den echten Quellcode.
- **Dekompilierten Quelltext von Klassen anzeigen**: zeigt ohne Quellcode das vom eingebauten CFR dekompilierte Java (schreibgeschützt, Navigation funktioniert); der Decompiler ist auf derselben Seite wählbar.

Quellen für `android.jar` musst du zuerst laden: **Einstellungen → Code und Compiler → SDK und Plattformdaten → Android-SDK-Plattformen**.

## Tipps zum Editor

Siehe [Editor und Vorschau](/docs/editor-preview).
