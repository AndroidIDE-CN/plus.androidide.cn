# Java, Kotlin und weitere Sprachen

## Java-Syntax

![Bearbeiten mit Vervollständigung](/shots/editor.webp)

AIDE+ bringt zwei Java-Compiler mit. Beide prüfen die Syntax nach `sourceCompatibility` des Moduls:

| Compiler | Syntax | Hinweise |
| --- | --- | --- |
| **ECJ** (Java-Compiler von Eclipse) | Java 8 bis 26 | Standard; mit Records, Sealed Classes, Pattern Matching und `import module java.base` |
| Integrierter AIDE-Compiler | Java 8 bis 22 | Aktiv, wenn ECJ aus ist; `module-info`, `import module` und Casts auf Schnittmengentypen gehen nicht, dann wird ECJ vorgeschlagen |

Umschalten unter **Einstellungen → Sprachdienste → Compiler-Implementierung → Eclipse Compiler for Java [ecj] aktivieren**, danach neu starten. Verlangt ein Projekt eine neuere Version, gilt die höchste, die ECJ unterstützt.

Dass sich die Syntax kompilieren lässt, macht neuere Bibliotheksklassen nicht verfügbar: Welche `java.*`-Klassen du nutzen kannst, hängt weiter von compileSdk und der Android-Version des Geräts ab.

Mit ECJ hilft JDT bei Vervollständigung und Navigation. Jeder Teil hat einen eigenen Schalter:

| Einstellung | Standard | Ort |
| --- | --- | --- |
| JDT-Member-Vervollständigung aktivieren | An | Einstellungen → Sprachdienste → Semantische Vervollständigung |
| Vollständige JDT-Vervollständigung (eigene Java-Engine, experimentell) | Aus | Einstellungen → Sprachdienste → Semantische Vervollständigung |
| JDT-Definitionssprünge und Parameterhinweise aktivieren | An | Einstellungen → Sprachdienste → Navigation und Quelltext |
| „Variable extrahieren“ mit JDT | An | Einstellungen → Sprachdienste → Navigation und Quelltext |
| Code-Analyse im Hintergrund | An | Einstellungen → Sprachdienste → Fehlerprüfung |

### Formatierung

**Einstellungen → Formatierung und Codestil → Eclipse-Java-Format** regelt Einrückung, Zeilenlänge, Klammern, Leerzeilen sowie den Umbruch von Kommentaren und Annotationen. Aktivieren und dann mit **Menü → Code formatieren** anwenden.

### Java-Projekte und die Android-API

Auch Java-Projekte können die Android-API nutzen, praktisch für Werkzeuge ohne Oberfläche.

## Kotlin

Vervollständigung, Fehlerprüfung in Echtzeit, Importkorrekturen und Navigation für Kotlin kommen aus der AIDE+-Engine und unterstützen Kotlin 2.5. Navigation, Verwendungssuche und Umbenennen funktionieren zwischen Java und Kotlin; dazu kommen Implementierungen suchen, Aufruf- und Typhierarchie, Signatur ändern, Methode extrahieren, Variable oder Methode inlinen und Klasse verschieben. Refactorings prüfen, ob das Ergebnis noch kompiliert, und erklären, wenn sie nicht möglich sind.

1. Installiere den Kotlin-Compiler unter **Einstellungen → Terminal und nativer Code → Unterstützung für nativen Code → Werkzeugketten**.
2. Schalte unter **Einstellungen → Sprachdienste → Compiler-Implementierung** die Option **Kotlin-Kompilierung aktivieren** ein, bei Bedarf auch **Kotlin-Standardbibliothek automatisch paketieren**.
3. Nach einem Neustart werden `.kt`-Dateien mitgebaut.

| Einstellung | Ort | Zweck |
| --- | --- | --- |
| Semantische Kotlin-Vervollständigung aktivieren | Sprachdienste → Semantische Vervollständigung | Vorschläge nach Bedeutung, sonst Schlüsselwörter |
| Kotlin-Fehlerprüfung in Echtzeit | Sprachdienste → Fehlerprüfung | Fehler beim Schreiben, ohne Build |
| Vollständige Prüfung mit dem Kotlin-Compiler | Sprachdienste → Fehlerprüfung | Prüft das ganze Modul, sobald du nicht mehr tippst |
| Kotlin-Warnungen in der Fehlerliste / im Editor anzeigen | Warnungen | Zwei getrennte Schalter |

**Schnellkorrekturen**: Drücke lange auf den Fehler und wähle **Fix (Kotlin)**. Über 30 Korrekturen decken Importe, Tippfehler, Initialisierung, Typen, open/override, `@Composable`, `@OptIn` und mehr ab. Die Info-Schaltfläche in der Fehlerliste zeigt Vorschläge und die vollständige Meldung.

**Codestil**: **Einstellungen → Formatierung und Codestil**.

## Sprachserver und weitere Sprachen

Offizielle Plugins liefern Sprachserver für Python, TypeScript / JavaScript, Go, Rust, PHP, Dart / Flutter, Swift und Lua. Du installierst sie unter **Startseite → Plugins → Repository**. Vervollständigung, Diagnosen, Navigation, Schnellkorrekturen, Refactoring und das Ordnen der Importe stehen dann im Editormenü und im Menü **Code**.

Das Swift-Plugin nutzt SourceKit-LSP in einer Linux-Terminalumgebung. Swift-Pakete können Konsolenprogramme ausführen, SwiftUI-Code bietet eine Live-Vorschau im Editor und läuft im Vollbild. Das ist eine kompatible Umsetzung, nicht das SwiftUI von Apple; UIKit wird nicht unterstützt.

Projekte mit Python, Node.js, Go, Rust, PHP und Dart / Flutter lassen sich direkt öffnen; Ausführen startet sie in der gewählten Terminalumgebung. Läuft ein Entwicklungsserver wie Vite, Flutter Web oder PHP, kannst du die Webvorschau im Editor öffnen.

## Zum Quellcode springen

Die beiden Schalter liegen unter **Einstellungen → Sprachdienste → Navigation und Quelltext** und **Einstellungen → Dekompilieren**:

- **Zum Quellcode von Bibliotheken springen**: lädt beim Auflösen der Maven-Abhängigkeiten die `-sources.jar` und öffnet den echten Quellcode.
- **Dekompilierten Quelltext von Klassen anzeigen**: zeigt ohne Quellcode das vom eingebauten CFR dekompilierte Java (schreibgeschützt, Navigation funktioniert); den Decompiler wählst du unter **Einstellungen → Dekompilieren**.

Quellen für `android.jar` musst du zuerst laden: **Einstellungen → Sprachdienste → SDK und Plattformdaten → Android-SDK-Plattformen**.

## Tipps zum Editor

Siehe [Editor und Vorschau](/docs/editor-preview).
