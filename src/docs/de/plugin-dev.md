# Plugin-Entwicklung und Repository

AIDE+ kann Plugins von Drittanbietern importieren (`.aplug`-Pakete). Sie ergänzen Datei- und Editor-Vorschauen, Markdown-Syntax und -Stile, Decompiler, Sprachserver, Projektvorlagen, Build-Schritte, Editoraktionen und Werkzeuge für KI und MCP. Die aktuelle Host-API ist **35**. Setze `minHostApi` auf die Stufe, die deine Funktionen benötigen; sie darf nicht über der Host-API liegen. Es gibt drei Arten:

| Art | Geeignet für | Kompilieren nötig | Host-API |
|---|---|---|---|
| **Lua-Plugin** | Dateivorschauen, Editor-Vorschauen, Markdown-Stile und -Skripte | Nein, nur zippen | ab 2 |
| **Java-Plugin** | Alles Genannte, dazu neue Markdown-Syntax, Decompiler und native Ansichten | javac + d8, oder nur Klassendateien | ab 16 (Plugins mit Einstiegsklasse) |
| **Deklaratives Plugin** | Projektvorlagen, Projekttypen, Einrückung/Formatierung und Dateisymbole | Keine Einstiegsklasse nötig | je nach Funktion |

Für eine schnelle Vorschau oder einen Stil nimm Lua. Java brauchst du für commonmark-Syntaxerweiterungen oder native Android-Ansichten. In der App legst du ein Lua-Plugin über **Startseite → Plugins → Menü → Neues Plugin-Projekt** an. Oder du erstellst ein Gradle-Projekt für ein Java-Plugin und tippst auf Ausführen: Es wird gepackt und die Importbestätigung geöffnet. Im Menü der Plugin-Seite stehen auch das Plugin-Entwicklerhandbuch und „Plugin packen und importieren“.

## Installieren und verwalten

![Plugin-Repository](/shots/plugins.webp)

- Importieren: **Startseite → Plugins → Plugin importieren**, dann die `.aplug`-Datei wählen. Vor der Bestätigung zeigt AIDE+ die Angaben zum Plugin und die SHA-256 der Datei.
- Verwalten: Die Plugin-Seite hat die Bereiche **Lokal** und **Repository**. Tippe unter Lokal auf ein installiertes Plugin, um es zu deaktivieren oder zu deinstallieren, sein Protokoll zu lesen und zu sehen, was es bereitstellt (alle registrierten Einträge).
- Aktualisieren: ein Paket mit derselben `id` importieren. Der Dialog zeigt die Versionsänderung; die alte Version wird erst deaktiviert und dann ersetzt.

## Im Repository veröffentlichen

Der Bereich Repository listet Plugins zum Installieren oder Aktualisieren auf, mit geprüfter Herkunft, Funktionen, Anforderungen, Lizenz und Status. Das Community-Repository nimmt fertige `.aplug`-Pakete an, keinen Quellcode. Es ist kein offizieller Veröffentlichungsweg; darauf weist die App vor der Installation hin.

Reiche dein `.aplug` und eine `info.json` im öffentlichen Repository [AIDE-Plus-Plugins](https://github.com/AndroidIDE-CN/AIDE-Plus-Plugins) unter `plugins/<Plugin-ID>/` ein. Nach dem Zusammenführen erscheint das Plugin automatisch unter Plugins → Repository → Community. Ablauf, Felder der `info.json` und Prüfungen stehen in der README des Repositorys.

## Paketformat

Eine `.aplug`-Datei ist ein ZIP mit diesen Dateien im Wurzelverzeichnis:

| Datei | Beschreibung |
|---|---|
| `aide-plugin.json` | Das Manifest, höchstens 64 KB |
| `classes.dex` | Code des Java-Plugins (gebaut mit d8, `--min-api 26`). Für Lua-Plugins nicht nötig |
| `classes.jar` | Seit Host-API 30 eine Alternative zu `classes.dex`; die App kompiliert sie beim Import. Für Lua- und deklarative Plugins nicht nötig |
| `*.lua` | Skripte des Lua-Plugins. Das Feld `lua` im Manifest nennt das Einstiegsskript, weitere werden mit `require` geladen |

## Das Manifest: aide-plugin.json

```json
{
  "id": "com.example.hello",
  "name": "Hello",
  "version": "1.0",
  "versionCode": 1,
  "author": "you",
  "homepage": "https://example.com",
  "description": "Default (English) description",
  "descriptions": { "zh-CN": "中文说明", "de": "Deutsche Beschreibung" },
  "lua": "main.lua",
  "minHostApi": 2
}
```

| Feld | Beschreibung |
|---|---|
| `id` | Pflichtfeld. Im Format eines Paketnamens, weltweit eindeutig und über alle Versionen gleich |
| `name`, `version`, `versionCode` | Anzeigename, Versionsname und Versionsnummer |
| `author`, `homepage` | Autor und Website. Die Website muss `https://` verwenden |
| `description` | Standardbeschreibung (Englisch) |
| `descriptions` | Optionale Beschreibungen nach Sprachkürzel, etwa `zh-CN`, `de`, `pt`. Fehlt die Sprache der Oberfläche, bietet die Plugin-Seite eine Übersetzung an |
| `entry` | Einstiegsklasse in Java. Sie implementiert `io.github.greglee.aide.plugin.AidePlugin` und hat einen Konstruktor ohne Argumente |
| `lua` | Einstiegsskript in Lua. Damit sind `entry` und `classes.dex` nicht nötig |
| `minHostApi` | Benötigte Version der Host-API. AIDE+ bietet derzeit 35. Richte dich nach den genutzten Funktionen: Für ein einfaches Lua-Vorschau-Plugin genügt 2, Java-Plugins mit `entry` brauchen mindestens 16, Pakete mit nur `classes.jar` mindestens 30 |

## Lua-Plugins

### Ein Plugin in drei Schritten

1. Lege einen Ordner mit `aide-plugin.json` (darin `"lua": "main.lua"` und `"minHostApi": 2`) und `main.lua` an.
2. Zippe die Dateien so, dass sie direkt im Wurzelverzeichnis liegen (ohne zusätzlichen Ordner), und benenne das Archiv in `.aplug` um:

   ```bash
   zip -r hello.aplug aide-plugin.json main.lua lib/
   ```

3. Importiere es über **Startseite → Plugins → Plugin importieren**. Zum Aktualisieren erneut zippen und importieren.

### Laufzeit

- Der Interpreter ist [LuaJ](https://github.com/luaj/luaj) 3.0.1 (Lua 5.2). Die Standardbibliothek ist verfügbar, `os.exit` ist abgeschaltet.
- Über `luajava` lassen sich Android- und Java-APIs aufrufen.
- `require "lib.ini"` lädt `lib/ini.lua` aus dem Paket.
- `print` schreibt in das Protokoll des Plugins. Der Lua-Code eines Plugins läuft nacheinander; Vorschauen werden in einem Hintergrundthread aufgerufen.

### Die globale Tabelle aide

| Element | Beschreibung |
|---|---|
| `aide.id`, `aide.version` | ID und Version des Plugins |
| `aide.hostApi` | Version der Host-API |
| `aide.locale` | Sprachkürzel der Oberfläche, etwa `zh-CN` |
| `aide.dataDir` | Eigener Datenordner des Plugins, wird bei der Deinstallation gelöscht |
| `aide.context` | Application-Context (ein luajava-Objekt) |
| `aide.log(...)` | Schreibt in das Protokoll auf der Detailseite und in das von AIDE+ |
| `aide.toast(text)` | Zeigt im Hauptthread einen kurzen Hinweis |
| `aide.markdown{ id, css, js }` | Ergänzt Stile und Seitenskripte für die Markdown-Vorschau |
| `aide.filePreview{ id, extensions, render, priority, previewText }` | Registriert eine Dateivorschau |
| `aide.editorPreview{ id, extensions, title, render, priority }` | Registriert eine Editor-Vorschau |
| `aide.onUnload(function)` | Wird vor dem Deaktivieren oder Deinstallieren aufgerufen |

- **Dateivorschau**: Beim Öffnen einer Datei mit passender Endung gibt `render(path, text, name, entry)` HTML zurück. Ein Fragment erhält die Stile der App, eine vollständige Seite wird unverändert gezeigt. `entry` ist der Name innerhalb eines Archivs oder `nil` bei Dateien auf dem Gerät. `priority` ist standardmäßig 150 und liegt damit über den eingebauten Vorschauen. Mit `previewText = true` öffnen sich Textdateien in der Vorschau statt im Editor.
- **Editor-Vorschau**: Oben rechts im Editor erscheint eine Vorschau-Schaltfläche. `text` in `render(path, text)` ist der aktuelle Inhalt des Editors samt ungespeicherter Änderungen; nach Änderungen wird die Vorschau aktualisiert.
- **Markdown**: `css` gilt für jede Markdown-Vorschau, `js` läuft nur auf Seiten, die Skripte erlauben.

Vorschauseiten erlauben Skripte, aber keinen Netzwerkzugriff. Links öffnen sich nur beim Antippen im Systembrowser (http und https). Fehler aus `render` erscheinen in der Vorschau.

### Beispiel: Vorschau für INI-Dateien

`aide-plugin.json`:

```json
{
  "id": "io.github.aideplus.sample.lua",
  "name": "INI Viewer (Lua)",
  "version": "1.0",
  "versionCode": 1,
  "author": "AIDE+",
  "homepage": "https://github.com/AndroidIDE-CN/AIDE-Plus",
  "description": "Previews .ini/.cfg files as tables and styles <kbd> keys in the Markdown preview.",
  "lua": "main.lua",
  "minHostApi": 2
}
```

`main.lua`:

```lua
local ini = require "lib.ini"   -- lib/ini.lua im Paket liest die Datei und erzeugt HTML

aide.log("loaded " .. aide.id .. " " .. aide.version .. " on host API " .. aide.hostApi)

-- Dateivorschau: .ini / .cfg aus der Dateiliste oder einem Archiv öffnen
aide.filePreview {
  id = "sample.lua.ini-file",
  extensions = { "ini", "cfg" },
  render = function(path, text, name, entry)
    return ini.html(text, name)
  end,
}

-- Editor-Vorschau: Schaltfläche beim Bearbeiten von .ini, aktualisiert nach Änderungen
aide.editorPreview {
  id = "sample.lua.ini-editor",
  extensions = { "ini", "cfg" },
  title = "INI",
  render = function(path, text)
    return ini.html(text, path and path:match("[^/]+$") or "INI")
  end,
}

-- Markdown: Stil für <kbd>-Tasten
aide.markdown {
  id = "sample.lua.kbd",
  css = "kbd{display:inline-block;padding:1px 6px;border:1px solid #9e9e9e;border-bottom-width:2px;border-radius:4px;font:12px monospace}",
}

aide.onUnload(function()
  aide.log("unloaded")
end)
```

Maskiere `&`, `<`, `>` und `"` in dem HTML, das `render` zurückgibt, damit Dateiinhalte nicht als Markup gelesen werden.

## Java-Plugins

### Die Einstiegsklasse

```java
public final class HelloPlugin implements AidePlugin {
    @Override
    public void onLoad(PluginContext context) {
        context.registerMarkdownExtension(new MyMarkdownExtension());   // Markdown-Syntax und -Stile
        context.registerEditorPreview(new MyEditorPreviewProvider());   // Editor-Vorschau
        context.registerFilePreview(new MyPreviewProvider());           // Dateivorschau
        context.registerDecompiler(new MyDecompiler());                 // Decompiler für .class
        context.log("loaded");
    }

    @Override
    public void onUnload() {
        // Eigene Threads beenden und Dateien schließen; Registrierungen entfernt der Host
    }
}
```

- `onLoad` läuft im Hauptthread (beim Start von Startseite oder Editor oder direkt nach Import oder Aktivierung). Verlege Langsames in einen eigenen Thread.
- Kollidiert eine Registrierungs-ID mit einem vorhandenen Eintrag (auch einem eingebauten), wird nur dieser übersprungen und eine Warnung protokolliert; der Rest des Plugins wird geladen. Konflikte stehen in den Plugin-Details.
- `context.getDataDir()` ist der eigene Datenordner des Plugins und wird bei der Deinstallation gelöscht. `context.getContext()` ist der Application-Context; halte keine Activity fest.
- `context.log(message)` und `context.log(message, error)` schreiben in das Protokoll des Plugins.

### Werkzeuge für KI-Assistent und MCP

Rufe in `onLoad` `context.registerMcpTool(tool)` auf; der eingebaute KI-Assistent und der lokale MCP-Server nutzen dasselbe Werkzeug. Die Schnittstelle ist `io.github.greglee.aide.plugin.McpTool` mit `id()`, `description()`, `kind()` und `call(argumentsJson, projectRoot)`. `kind()` gibt `READ_ONLY`, `WRITE` oder `EXECUTION` zurück und bestimmt, welche Datei- oder Ausführungsberechtigung nötig ist. Die Registrierung gibt es seit API 25, `kind` seit API 27. Lua-Plugins können nach der Prüfung von `aide.hasFeature("mcpTool")` `aide.mcpTool{ id, kind, description, inputSchema, call }` verwenden.

### KI aufrufen und Projektdateien ändern

Ab Host-API 34 fragen Java-Plugins mit `context.ai()` das Modell ab, das in AIDE+ eingerichtet ist. Mit `context.reviewChanges(projectRoot, changes)` schlagen sie neue, umbenannte oder gelöschte Dateien vor; geschrieben wird erst nach Vorschau und Bestätigung. Beide Aufrufe warten auf den Nutzer und gehören deshalb in einen Hintergrund-Thread.

- Beim ersten Aufruf wird je Plugin und Dienst-Domain gefragt: ablehnen, einmal erlauben oder immer erlauben. Aufrufe verbrauchen das Kontingent des Nutzers. Adresse und Schlüssel sieht das Plugin nicht.
- Prüfe zuerst `ai.configured()`; ohne Modell öffnet `ai.openSettings()` die Einstellungen. Die Desktop-Version ist noch nicht an eine KI angebunden und meldet „nicht eingerichtet“.
- Lua-Plugins nutzen `aide.ai.ask{ … }` und `aide.reviewChanges(root, { … })` nach der Prüfung von `aide.hasFeature("ai")` und `aide.hasFeature("reviewChanges")`.

### Erweiterungspunkte

| Methode | Schnittstelle | Zweck |
|---|---|---|
| `registerMarkdownExtension` | `io.github.greglee.aide.markdown.MarkdownExtension` | Neue Syntax über commonmark-Erweiterungen, dazu Stile und Skripte je Dokument |
| `registerEditorPreview` | `io.github.greglee.aide.editorpreview.EditorPreviewProvider` | Vorschau oben rechts im Editor, nur lesend oder mit Rückschreiben |
| `registerFilePreview` | `io.github.greglee.aide.viewer.PreviewProvider` | Vorschau für Dateien ohne Code und Einträge in Archiven |
| `registerDecompiler` | `io.github.greglee.aide.decompiler.Decompiler` | Dekompiliert .class-Dateien; wählbar unter **Einstellungen → Dekompilieren** |
| `registerBuildConfigPage` | `io.github.greglee.aide.build.plugin.BuildConfigPage` | Zusätzliche Seite mit Schnelleinstellungen unten in den Moduleigenschaften, nur bei passendem Modultyp (API 35) |

Genügt dir HTML als Ausgabe, können Java-Plugins dieselben HTML-Vorschauen wie Lua nutzen: `viewer.HtmlPreviewContent` und `editorpreview.HtmlEditorPreview`.

**Editor-Vorschau**: `priority(file)` läuft nach jeder Änderung im Hauptthread und muss daher schnell sein (Endung, Dateianfang). Gib `NONE` zurück, um nicht zuständig zu sein; der höhere Wert gewinnt. `create(host)` erzeugt je Editor ein `EditorPreview` mit `view()` und `show(file)`, optional auch `textChanged`, `actions`, `hide` und `destroy`. Bearbeitbare Vorschauen prüfen `host.isEditable()` und schreiben mit `host.replaceText(fullText)` zurück; die Datei gilt dann als geändert, und der Schritt lässt sich im Editor rückgängig machen.

**Dateivorschau**: Halte `priority(request)` schnell. Den Dateianfang prüfst du mit `request.head()` oder `request.startsWith(magic)` (bis 64 Byte). `create(pane, request)` gibt ein `PreviewContent` zurück; langsames Lesen gehört in `pane.load(owner, work, done, failed)`. Gibt `previewsText(ext)` true zurück, öffnet sich dieser Texttyp in der Vorschau. Bei gleicher Priorität gewinnt die spätere Registrierung.

**Markdown-Erweiterung**: `syntax()` gibt commonmark-Erweiterungen zurück (`Parser.ParserExtension` / `HtmlRenderer.HtmlRendererExtension`), `contribute(page, document)` ergänzt Stile und Skripte für das Dokument. Lade Skripte nur, wenn das Dokument sie braucht (`MarkdownPage.contains(document, NodeClass)`), und halte den Inhalt auch ohne Skripte lesbar.

**Decompiler**: Implementiere `id()`, `displayName(context)`, `version()` und `decompile(request)`. `request.internalName` ist der interne Name der obersten Klasse (etwa `a/b/C`), `request.classes.read(name)` gibt die Bytes der Klasse und ihrer inneren Klassen zurück. Greife nicht selbst auf das Dateisystem zu. Die Engine muss auf ART laufen und darf nur Java-APIs verwenden, die es unter Android gibt.

### Bauen und packen

1. Kompiliere mit `javac --release 11`. In den Klassenpfad gehören `android.jar`, die Plugin-API-Klassen von AIDE+ und commonmark 0.24.0. Sie werden nur zum Kompilieren gebraucht; zur Laufzeit stellt AIDE+ sie bereit.
2. Erzeuge die DEX-Datei mit d8 und min API 26, die Host-Klassen wieder nur im Klassenpfad:

   ```bash
   d8 --min-api 26 --lib android.jar --classpath <Host-Klassen> --classpath commonmark-0.24.0.jar \
      --output out/ $(find classes -name '*.class')
   ```

3. Zippe `aide-plugin.json` (mit gesetztem `entry`) und `classes.dex` und benenne die Datei in `.aplug` um.

Es geht auch ohne d8: Packe gewöhnliche Klassendateien mit `jar` in `classes.jar` und zippe sie mit dem Manifest. Die App kompiliert sie beim Import (seit Host-API 30).

> Nimm keine Klassen von AIDE+ oder commonmark in `classes.dex` auf, sie würden mit denen des Hosts kollidieren.

Das offizielle Beispiel ergänzt die Markdown-Vorschau um die Syntax `==Hervorhebung==`. Es registriert in `onLoad` eine `MarkdownExtension`, liest `==` mit einem eigenen commonmark-Trennzeichen, gibt es als `<mark>` aus und ergänzt in `contribute` Stile für helles und dunkles Design.

## Lebenszyklus und Sicherheit

- Plugins werden schreibgeschützt unter `files/plugins/<id>/plugin.aplug` im privaten Speicher der App installiert (Android 14 verlangt, dass dynamisch geladene DEX-Dateien schreibgeschützt sind). Sie laufen standardmäßig in einem eigenen Prozess mit eigenem Klassenlader; den App-Prozess solltest du nur nutzen, wenn eine Funktion ein Host-Objekt braucht, das sich nicht trennen lässt.
- Vor dem Laden eines Plugins wird eine Markierung geschrieben und danach entfernt. Stürzt die App beim Laden ab, wird das Plugin beim nächsten Start deaktiviert und der Grund angezeigt.
- Ladefehler, etwa eine fehlende Einstiegsklasse oder eine Ausnahme in `onLoad`, stehen auf der Detailseite. Bereits Registriertes wird zurückgenommen, der Rest der App läuft weiter.
- Beim Deaktivieren oder Deinstallieren entfernt der Host alle Registrierungen und ruft dann `onUnload` auf.

## Tipps zum Debugging

- Protokolliere großzügig mit `aide.log` oder `context.log`. Das Protokoll steht auf der Detailseite des Plugins.
- Bei Lua-Plugins erscheinen Fehler aus `render` in der Vorschau. Skript korrigieren, neu zippen und erneut importieren.
- Schreibe eine englische `description` und eine `descriptions["zh-CN"]`. Wer eine andere Sprache nutzt, kann sie auf der Plugin-Seite übersetzen.
