# Editor und Vorschau

> „Menü“ ist das Hauptmenü oben rechts im Editor, das „Kontextmenü“ erscheint, wenn du lange auf Code drückst.

## Hilfen beim Bearbeiten

![Bearbeiten mit Vervollständigung](/shots/editor.webp)

Alles lässt sich unter **Einstellungen → Editor** einzeln schalten:

| Einstellung | Wirkung |
| --- | --- |
| Einrückungslinien | Zeigen die Einrückungsebenen, ohne die Datei zu ändern |
| Klammerpaar-Linien | Heben die aktuelle Ebene der Klammern in Java/Kotlin/C/C++/JSON/JSONC und der Tags in XML/SVG/HTML hervor |
| Intelligente Klammerpaare | Ergänzen Klammern und Anführungszeichen, umschließen die Auswahl, löschen paarweise; schließen XML-/SVG-Tags und Attributwerte |
| Diagnosen in der Codezeile | Zeigen hinter dem Code eine kurze Fehlermeldung; antippen für Vorschläge und die vollständige Meldung |

Auf derselben Seite findest du Schriften, automatisches Speichern, asynchrones Einlesen großer Dateien und **Codehervorhebung → TextMate-Grammatiken**.

Die Symbolleiste steht unter **Einstellungen → Schnelleingabe und Tastenkürzel**: 1 bis 4 Zeilen, eigene Symbole und Codebausteine je Sprache sowie Tastenkürzel für Hardwaretastaturen.

## Dateistruktur

**Menü → Dateistruktur** listet Klassen, Methoden und Felder der aktuellen `.java`-, `.kt`- oder `.class`-Datei auf:

- Oben suchen, nach allem / Typen / Methoden / Feldern filtern, zum Springen antippen.
- Java-Methoden lassen sich als **Flussdiagramm** anzeigen und als Mermaid kopieren.

## Navigation und Verwendungen

- **Menü → Finden…** enthält Verwendungen suchen, Suche in Datei und Projekt und Sprung zur Zeile.
- Zwischen `native`-Methoden in Java bzw. `external`-Methoden in Kotlin und JNI-Funktionen in C/C++ kannst du hin und her springen; die Verwendungssuche führt auch die Gegenseite auf.
- Verweise auf Schnittstellen, Stubs und Methoden aus AIDL springen zur Deklaration in der `.aidl`-Datei.
- Quellcode von Bibliotheken und Decompiler: siehe [Java und Kotlin](/docs/java-compiler).

## Kontextmenü

Lange auf Code drücken bietet: Übersetzen, Korrigieren, **Fix (Kotlin)**, Gehe zu, **Dokumentation anzeigen** und **Haltepunkt**. Refactorings und Codeaktionen erscheinen nur, wenn die aktuelle Sprache sie unterstützt, darunter Umbenennen, Variable inlinen, Variable einführen, Methode extrahieren, Signatur ändern, Klasse verschieben, Importe ordnen, try-catch ergänzen, Ressource extrahieren, umschließen mit (`if`, `for`, `try` und mehr) und Methoden überschreiben. Refactorings, die weitere Dateien betreffen, listen diese vorher zur Bestätigung auf; Anlegen, Umbenennen oder Löschen von Dateien wird dabei nicht unterstützt. Bei markiertem Code gibt es außerdem **KI-Assistent fragen**.

**Suchen und Bearbeiten**: Die Projektsuche unterstützt Groß-/Kleinschreibung, ganze Wörter, reguläre Ausdrücke, einen Dateibereich und die letzten Suchen. Die Suchleiste in der Datei zeigt die Nummer des Treffers und kann ersetzen, auch schrittweise rückgängig. Im Menü Code stehen Gleiche Wörter gemeinsam ändern, Zuletzt Kopiertes einfügen und Groß-/Kleinschreibung umschalten. Über dem Editor gibt es Änderungsmarken, Lesezeichen und das erneute Öffnen von Dateien. Gelöschte Dateien lassen sich sofort zurückholen oder 7 Tage lang unter „Zuletzt gelöscht“ wiederherstellen. Nicht gespeicherte Änderungen sind nach einem Beenden der App beim nächsten Öffnen wieder da.

## Vorschau

![Layout-Vorschau](/shots/preview.webp)

### Compose-Vorschau

1. Öffne eine Kotlin-Datei mit `@Preview`-Funktionen.
2. Tippe oben rechts im Editor auf die Vorschau, um zwischen Quelltext und Vorschau zu wechseln.
3. Beim Öffnen werden Kotlin und Java des Moduls samt ungespeicherter Änderungen inkrementell auf Basis des letzten Builds kompiliert. Tippe auf einen Kompilierfehler, um zur Zeile zu springen.

Automatische Aktualisierung: **Einstellungen → Sprachdienste → Compiler-Implementierung → Compose-Vorschau automatisch aktualisieren** (1,5 s nach der letzten Eingabe). Zuvor muss die Kotlin-Kompilierung aktiviert sein, siehe [Java und Kotlin](/docs/java-compiler).

Auf großen Bildschirmen stehen Code und Vorschau nebeneinander; beim Umschalten bleibt die Position erhalten. `#Preview` und `PreviewProvider` von SwiftUI nutzen die Live-Vorschau des Swift-Plugins. Auch Layout-XML, Vektorgrafiken und HTML haben eine Vorschau.

### Markdown-Vorschau

Öffne eine `.md`-Datei und tippe oben rechts auf die Vorschau. Unterstützt werden Mermaid-Diagramme, KaTeX-Formeln, Codehervorhebung, Fußnoten, `[TOC]` mit Links auf Überschriften, GitHub-Hinweise (`> [!NOTE]`), Emoji-Kürzel und YAML-Kopfdaten, alles offline.

### Dateivorschau

Tippe im Dateibrowser auf eine Datei, die kein Code ist:

| Typ | Vorschau |
| --- | --- |
| Bilder, Audio, Video, PDF, Schriften | Direkte Anzeige mit Leiste am oberen Rand |
| jar / aar / zip / apk | Nach Paketen durchsuchen; bei APKs mit Symbol, Name, Paket und Version |
| CSV / TSV, JSON / YAML / TOML / properties | Tabelle oder Baum, direkt bearbeitbar; das Format bleibt erhalten, Rückgängig ist möglich |
| SQLite | Tabellen, schreibgeschützt |
| Zertifikate, Keystores | Fingerabdrücke; bei Keystores nach Eingabe des Passworts |
| .dex, .class | Klassenlisten und dekompilierter Quelltext |
| .so, resources.arsc, binäres Manifest | ABI, Abschnitte und exportierte Symbole, Ressourcentabellen |
| Alles andere | Hex-Ansicht und durchsuchbarer Text mit Zeilennummern |

Nicht benötigte Vorschauen schaltest du unter **Startseite → Plugins** ab. Seltenere Vorschauen und Decompiler gibt es als Plugins im **Repository**, das hält die App kleiner. Passt das tatsächliche Format eines Bildes nicht zur Endung, lässt sich mit einem Tippen die Endung berichtigen oder die Datei umwandeln.

## Layouts und Manifest

![Visueller Layout-Designer](/shots/designer.webp) ![Tablet: Code und Vorschau nebeneinander](/shots/tablet.webp)

- Bei geöffneter Layout-XML öffnet **Menü → Design** den visuellen Layout-Designer.
- **Menü → Manifest-Editor** öffnet den Manifest-Editor.
- Bei `build.gradle` und ähnlichen Dateien erreichst du die visuelle Bearbeitung über **Vorschau** oben rechts im Editor, eine eigene Zeile am oberen Rand gibt es nicht mehr. Der Codestil steht jetzt unter **Einstellungen → Formatierung und Codestil**.
