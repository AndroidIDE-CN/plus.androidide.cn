// Texte der Funktionsseite: t ist die Funktion, where der Weg dorthin, how die Nutzung (beide optional).
// Die Wege entsprechen der Oberfläche von 2.3.5.8-alpha8; „Menü“ ist das Hauptmenü oben rechts im Editor.
export default {
  home: {
    title: 'Startseite, Plugins und Teilen',
    items: [
      {
        t: 'Material-Startseite mit den Bereichen Projekte / Plugins / Geteilt am unteren Rand',
        where: 'AIDE+ starten; aus dem Editor: Menü → Startseite',
        how: 'Startseite überspringen: Einstellungen → Oberfläche und Gesten → Start und Layout → Beim Start Editor öffnen'
      },
      {
        t: 'Eine Projektliste aus Verlauf und AppProjects, nach Ordnern gruppiert, mit Anheften, Sortieren, Suche, Symbol, Modulanzahl, Git-Branch und Paketname',
        where: 'Startseite → Projekte',
        how: 'Projekt lange drücken oder „Mehr“ antippen: Details, als ZIP teilen (ohne Build-Ausgaben), umbenennen, löschen'
      },
      {
        t: 'Projekt anlegen, öffnen oder klonen',
        where: 'Startseite → Projekte → runde Schaltfläche unten rechts',
        how: 'Ordner werden in der App ausgewählt und direkt geöffnet; Cloud-Ordner über „Anderer Ort“ werden mit Fortschrittsanzeige kopiert. Auch Kotlin-Konsolenprojekte sind möglich'
      },
      {
        t: 'Einrichtungsassistent beim ersten Start: Bedingungen, Berechtigungen, Build-Werkzeuge, Grundeinstellungen',
        where: 'Erscheint beim ersten Start; erneut über das Menü der Startseite → Einrichtungsassistent'
      },
      {
        t: 'Plugin-Seite mit den Bereichen Lokal und Repository; eingebaute Funktionen sind gruppiert und einzeln abschaltbar',
        where: 'Startseite → Plugins',
        how: 'Plugin antippen, um einzelne Markdown-Erweiterungen, Dateivorschauen oder Decompiler abzuschalten; Einträge im Repository zeigen Herkunft und Updates'
      },
      {
        t: 'Plugins von Drittanbietern (.aplug, Java oder Lua), Beschreibungen mit einem Tippen übersetzbar',
        where: 'Startseite → Plugins → Plugin importieren',
        how: 'Plugins haben alle Berechtigungen von AIDE+, installiere daher nur vertrauenswürdige; deinstalliert wird auf der Detailseite. Selbst schreiben: Doku → Plugin-Entwicklung'
      },
      {
        t: 'Geteilte Projekte: empfohlene und auf GitHub gefundene Projekte mit einem Tippen importieren',
        where: 'Startseite → Geteilt',
        how: 'Mit dem Thema aide-plus-project erscheint dein GitHub-Repository unter „Entdecken“'
      },
      {
        t: 'Projektvorlagen im Stil von AGP 8.13 (plugins-Block, namespace, compileSdk 36)',
        where: 'Startseite → Projekte → runde Schaltfläche → Neues Projekt',
        how: 'Wer die alten Vorlagen unter „Mehr“ heruntergeladen hat, installiert dort im Dialog die mitgelieferten neu'
      }
    ]
  },
  build: {
    title: 'Build-System',
    items: [
      {t: 'Neu geschriebener Build-Dienst: aapt2 statt aapt, D8 statt dx, auch mit Verschleierung durch D8'},
      {t: 'Erzeugung der R-Klassen und Aufteilung der DEX-Dateien nach dem Vorbild von AGP, damit große Projekte nicht mehr am Speicher scheitern'},
      {t: 'ViewBinding, DataBinding, Annotationsprozessoren, Core Library Desugaring, androidResources und vollständige BuildConfig'},
      {t: 'Aktualisierter Manifest-Merger, Ausrichtung der APK-Ressourcen, Signaturen v1 bis v4'},
      {
        t: 'Eigene Build-Seite mit Schritten je Modul, Fortschritt, Ausgabe und Fehlerverlauf; Stoppen und Kopieren möglich',
        where: 'Erscheint beim Ausführen; auch aus der Fehlerliste'
      },
      {
        t: 'Build per Gradle-Befehl: Ausführen bietet den Standard-Build, Gradle-Aufgaben oder eigene sh-Befehle an',
        where: 'Einstellungen → Terminal und nativer Code → Gradle-Befehls-Builds',
        how: 'In derselben Gruppe Build-Container, Umgebungsvariablen (etwa JAVA_HOME) und eigene Befehle festlegen; danach zeigt Ausführen ein Build-Menü'
      },
      {
        t: 'Nach einem erfolgreichen Build im Terminal wird die neue APK zum Installieren oder Neusignieren angeboten',
        where: 'Erscheint nach ./gradlew assembleDebug oder Ähnlichem im integrierten Terminal',
        how: '„Neu signieren…“ nutzt die Signierungskonfigurationen aus den Projekteigenschaften'
      },
      {
        t: 'Installation ohne Rückfrage repariert, dazu Shizuku und eigene Installer; mit Root wird die APK gestreamt',
        where: 'Einstellungen → Signieren, Installieren und Ausführen → Installation / Ausführen'
      },
      {
        t: 'API-Beschränkung von Java-Projekten aufheben und APKs nach project/build/bin/ ausgeben',
        where: 'Einstellungen → Erstellen → Java-Projekte / Build-Ausgabe'
      }
    ]
  },
  java: {
    title: 'Java',
    items: [
      {t: 'Syntax von Java 8 bis 26: Records, Sealed Classes, switch-Ausdrücke, Pattern Matching, Textblöcke, Modulimporte und mehr; Java-Projekte können die Android-API nutzen'},
      {
        t: 'Zwei Compiler: ECJ als Standard bis Java 26, der integrierte AIDE-Compiler bis Java 22',
        where: 'Einstellungen → Sprachdienste → Compiler-Implementierung → Eclipse Compiler for Java [ecj] aktivieren',
        how: 'ECJ ist standardmäßig an; nach dem Umschalten neu starten'
      },
      {
        t: 'Eclipse-Java-Formatierung: Einrückung, Zeilenlänge, Klammern, Leerzeilen, Umbruch von Kommentaren und Annotationen',
        where: 'Einstellungen → Formatierung und Codestil → Eclipse-Java-Format',
        how: 'Erst aktivieren, dann mit Menü → Code formatieren anwenden'
      },
      {
        t: 'JDT-Member-Vervollständigung, Definitionssprünge und Parameterhinweise sind standardmäßig an; die vollständige JDT-Vervollständigung ist experimentell und aus',
        where: 'Einstellungen → Sprachdienste → Semantische Vervollständigung / Navigation und Quelltext',
        how: 'Wirkt nach einem Neustart; bei Problemen abschalten'
      },
      {
        t: 'Fehler und semantische Hervorhebung offener Java-Dateien werden im Hintergrund ermittelt, mit kurzer Meldung und Vorschlägen',
        where: 'Einstellungen → Sprachdienste → Fehlerprüfung → Code-Analyse im Hintergrund'
      }
    ]
  },
  kotlin: {
    title: 'Kotlin',
    items: [
      {
        t: 'Vervollständigung, Fehlerprüfung in Echtzeit, Importkorrekturen und Navigation aus der AIDE+-Engine (unterstützt Kotlin 2.5)',
        where: 'Einstellungen → Sprachdienste → Semantische Vervollständigung → Semantische Kotlin-Vervollständigung aktivieren; Fehlerprüfung → Kotlin-Fehlerprüfung in Echtzeit'
      },
      {
        t: 'Kotlin-Kompilierung (kotlinc und KSP teilen sich einen Compiler), Standardbibliothek wird automatisch eingepackt',
        where: 'Einstellungen → Sprachdienste → Compiler-Implementierung → Kotlin-Kompilierung aktivieren',
        how: 'Zuerst den Kotlin-Compiler unter Werkzeugketten installieren, dann neu starten'
      },
      {
        t: 'Vollständige Prüfung des Moduls mit dem Compiler-Frontend, etwa eine Sekunde nach der letzten Eingabe',
        where: 'Einstellungen → Sprachdienste → Fehlerprüfung → Vollständige Prüfung mit dem Kotlin-Compiler'
      },
      {
        t: 'Über 30 Schnellkorrekturen: Importe, Tippfehler, Initialisierung, Typen, open/override, Composable, OptIn und mehr',
        where: 'Fehler lange drücken → Fix (Kotlin)',
        how: 'In der Fehlerliste zeigt die Info-Schaltfläche Vorschläge und die vollständige Meldung'
      },
      {
        t: 'Kotlin-Warnungen in Fehlerliste und Editor getrennt abschaltbar',
        where: 'Einstellungen → Warnungen'
      },
      {
        t: 'Einstellungen zum Kotlin-Codestil',
        where: 'Menü → Mehr → Formatieren → Code Style einstellen'
      }
    ]
  },
  deps: {
    title: 'Gradle und Abhängigkeiten',
    items: [
      {t: 'Neu geschriebener Gradle-Parser mit runtimeOnly, compileOnly, libgdxNatives und exclude'},
      {t: 'Neuer Maven-Downloader: BOMs, Versionen aus Eltern-POMs, ohne optional-/provided-Abhängigkeiten, SNAPSHOTs mit Zeitstempel, sha1-Prüfung'},
      {t: 'Fehlende Abhängigkeiten werden vor der Analyse geladen, gemeinsame nur einmal aufgelöst, nicht erreichbare Repositorys übersprungen'},
      {t: 'Bei Multiplatform-Bibliotheken wird automatisch die Android-Variante gewählt; AndroidX ist der Standard'},
      {
        t: 'libs.versions.toml visuell bearbeiten und auf Updates prüfen',
        where: 'Projekteigenschaften → Abhängigkeiten; Updateprüfung unter Einstellungen → Sprachdienste → SDK und Plattformdaten'
      },
      {
        t: 'Maven-Repository aktualisieren oder das Maven-Verzeichnis ändern',
        where: 'Einstellungen → Erstellen → SDK und Abhängigkeiten'
      }
    ]
  },
  native: {
    title: 'NDK und CMake',
    items: [
      {
        t: 'Verwaltung für Android-SDK-Plattformen, NDK r17 bis r31 (auch Beta), CMake und den Kotlin-Compiler',
        where: 'Einstellungen → Terminal und nativer Code → Unterstützung für nativen Code → Werkzeugketten',
        how: 'Version wählen und „Herunterladen und installieren“ antippen (SHA-256-geprüft, fortsetzbar); für ndk-build-Projekte zusätzlich „Für ndk-build verwenden“'
      },
      {
        t: 'Beta- und Parallelversionen können NDK und CMake der Haupt-App mitbenutzen',
        where: 'Werkzeugketten → NDK / CMake der Haupt-App verwenden',
        how: 'Setzt dieselbe Signatur wie die Haupt-App voraus; sonst gilt die eigene Installation'
      },
      {t: 'CMake-Builds mit Reparatur der Ausführungsrechte und automatischen Ausweichwegen ab Android 10'},
      {
        t: 'Android-SDK-Plattformen herunterladen, ohne ein Projekt zu öffnen',
        where: 'Einstellungen → Sprachdienste → SDK und Plattformdaten → Android-SDK-Plattformen'
      },
      {
        t: 'Nativen Code parallel kompilieren',
        where: 'Einstellungen → Terminal und nativer Code → Unterstützung für nativen Code → Parallele Erstellung'
      }
    ]
  },
  editor: {
    title: 'Editor',
    items: [
      {
        t: 'Einrückungslinien, Linien für Klammer- und Tag-Paare, intelligente Klammerpaare und Diagnosen in der Codezeile',
        where: 'Einstellungen → Editor',
        how: 'Alles einzeln schaltbar; ein Tippen auf die Diagnose zeigt Vorschläge und die vollständige Meldung'
      },
      {
        t: 'Dateistruktur für .java, .kt und .class, mit Flussdiagrammen für Java-Methoden',
        where: 'Menü → Dateistruktur',
        how: 'Suchen, nach Typen, Methoden oder Feldern filtern, zum Springen antippen; Flussdiagramme lassen sich als Mermaid kopieren'
      },
      {
        t: 'Sprachübergreifende Navigation und Verwendungssuche: Java native / Kotlin external ↔ JNI-Funktionen, AIDL-Schnittstellen → .aidl-Deklaration',
        where: 'Menü → Finden… → Verwendungen suchen; oder Code lange drücken → Gehe zu'
      },
      {
        t: 'Zum Quellcode von Bibliotheken und android.jar springen oder dekompilierten Quelltext anzeigen (CFR ist eingebaut)',
        where: 'Einstellungen → Sprachdienste → Navigation und Quelltext; Einstellungen → Dekompilieren',
        how: 'Quellen der Android-Plattform zuerst in der SDK-Verwaltung laden; den Decompiler wählst du unter Einstellungen → Dekompilieren'
      },
      {
        t: 'Dokumentation anzeigen, Auswahl übersetzen, KI-Assistent fragen',
        where: 'Code im Editor lange drücken'
      },
      {
        t: 'Verwaltung der TextMate-Grammatiken mit Gruppen, Suche, Schaltern und Dateizuordnung',
        where: 'Einstellungen → Syntaxhervorhebung → Codehervorhebung → TextMate-Grammatiken'
      },
      {
        t: 'Symbolleiste mit 1 bis 4 Zeilen, Rückgängig, Wiederholen und Speichern; eigene Symbole und Codebausteine je Sprache',
        where: 'Einstellungen → Schnelleingabe und Tastenkürzel'
      },
      {
        t: 'Stellt je Projekt die letzten Dateien, Tabs und die Cursorposition wieder her; große Dateien werden asynchron geladen',
        where: 'Automatisch; Schalter für das asynchrone Einlesen unter Einstellungen → Editor → Bearbeitungsverhalten → Asynchrones Einlesen im Editor aktivieren'
      },
      {
        t: 'Visueller Layout-Designer und Manifest-Editor',
        where: 'Bei geöffneter Layout-XML: Menü → Design; beim Manifest: Menü → Manifest-Editor'
      },
      {
        t: 'Signatur ändern, Methode extrahieren, inlinen, umschließen und Methoden überschreiben; Projektsuche mit Bereich und regulären Ausdrücken',
        where: 'Code lange drücken oder Menü → Code',
        how: 'Es erscheinen nur Aktionen, die die aktuelle Sprache unterstützt; betrifft ein Refactoring weitere Dateien, werden sie vorher zur Bestätigung aufgelistet'
      }
    ]
  },
  preview: {
    title: 'Vorschau',
    items: [
      {
        t: 'Compose-Vorschau: Kotlin-Dateien mit Preview-Annotation wechseln zwischen Quelltext und Vorschau',
        where: 'Vorschau-Schaltfläche oben rechts im Editor',
        how: 'Beim Öffnen wird das Modul samt ungespeicherter Änderungen inkrementell kompiliert; die automatische Aktualisierung steht unter Einstellungen → Sprachdienste → Compiler-Implementierung'
      },
      {
        t: 'Markdown-Vorschau mit Mermaid, KaTeX, Codehervorhebung, Fußnoten, [TOC] und GitHub-Hinweisen, vollständig offline',
        where: '.md-Datei öffnen und oben rechts auf die Vorschau tippen'
      },
      {
        t: 'Dateivorschau: Bilder, Archive (jar/aar/zip/apk), Audio und Video, PDF, SQLite, Zertifikate, Schriften, .so/.dex, Hex',
        where: 'Datei im Dateibrowser antippen',
        how: 'Nicht benötigte Vorschauen unter Startseite → Plugins abschalten'
      },
      {
        t: 'Bearbeitbare Vorschau: CSV/TSV als Tabelle, JSON/YAML/TOML/properties als Baum; das Format bleibt erhalten, Rückgängig ist möglich',
        where: 'Datei im Dateibrowser öffnen'
      },
      {
        t: 'Gliederung für SVG, plist und .proto; Keystores (mit Passwort); DEX-Klassenlisten mit Dekompilierung einzelner Klassen; resources.arsc und binäre Manifeste',
        where: 'Datei im Dateibrowser öffnen'
      }
    ]
  },
  debug: {
    title: 'Debugging und Protokolle',
    items: [
      {
        t: 'Neu geschriebenes LogCat mit automatischer Quelle (su / Shizuku / ADRT), Filtern nach Stufe und Regeln sowie Suche',
        where: 'Menü → Mehr → Ansicht → LogCat',
        how: 'Eine Regel pro Zeile, etwa tag:MyApp level:W,E; ein vorangestelltes - schließt aus'
      },
      {
        t: 'Schwebendes LogCat, das sich verschieben, in der Größe ändern und zur Blase verkleinern lässt',
        where: 'Menü → Mehr → Ansicht → Schwebendes Logcat',
        how: 'Benötigt die Berechtigung „Über anderen Apps einblenden“; Blase antippen zum Öffnen, lange drücken zum Schließen'
      },
      {
        t: 'Die ADRT-Protokollinjektion gilt nur noch für normale Debug-Builds; Haltepunkte (debug-aide) sind nicht betroffen',
        where: 'Einstellungen → Signieren, Installieren und Ausführen → Ausführen → ADRT-Protokollinjektion aktivieren',
        how: 'Standardmäßig aus; einschalten, wenn LogCat die Protokolle deiner App zeigen soll'
      },
      {
        t: 'Debugging mit Haltepunkten: Fortsetzen, Einzelschritt, hinein, heraus, Stoppen',
        where: 'Code lange drücken → Haltepunkt; die Debug-Befehle stehen im Hauptmenü'
      },
      {
        t: 'Gespeicherte Protokolle verwalten: ansehen, teilen, löschen oder alle als Archiv teilen',
        where: 'Menü → Werkzeuge → Gespeicherte Protokolle verwalten; oder Einstellungen → Info'
      }
    ]
  },
  protect: {
    title: 'Signierung und Schutz',
    items: [
      {
        t: 'Keystores erstellen und Debug-APKs mit eigenem Zertifikat signieren',
        where: 'Einstellungen → Signieren, Installieren und Ausführen → APK-Signierung → Keystore-Datei erstellen'
      },
      {
        t: 'Build-Typen verwenden einen vorhandenen Eintrag aus signingConfigs',
        where: 'Projekteigenschaften → Modul → Signierung / Build-Typen',
        how: 'Zuerst den Keystore unter Signierung hinzufügen, dann im Build-Typ auswählen'
      },
      {
        t: 'Schutz-Plugins StringFog, BlackObfuscator, DexVMP und DPT Shell',
        where: 'Projekteigenschaften → Modul → Schutz-Plugins verwalten',
        how: 'DexVMP erlaubt eigene Namen für VM-Bibliothek, Brückenbibliothek und Loader-Klasse; nicht für Bibliotheksmodule und AAB'
      },
      {t: 'Arbeitsverzeichnisse der Plugins werden nach dem Packen geleert; zu große Methoden oder DEX-Dateien werden übersprungen oder stapelweise verarbeitet'}
    ]
  },
  terminal: {
    title: 'Terminal und Umgebungen',
    items: [
      {
        t: 'Integriertes Terminal: Tabs über die volle Breite, Auswahlgriffe, 7 Farbschemata, zusätzliche Tasten, Suche und ~/.termux',
        where: 'Menü → Werkzeuge → Terminal anzeigen; oder Ordner lange drücken → Im Terminal öffnen',
        how: '„Mehr“ bietet Abbrechen, Textexport, Sitzungsdiagnose und eine Linkliste'
      },
      {
        t: 'Umgebungen: Linux-Distributionen (Ubuntu, Debian, Arch), früher installierte Termux-Umgebungen und die System-Shell',
        where: 'Einstellungen → Terminal und nativer Code → Terminal → Terminalumgebungen',
        how: 'Download im Hintergrund mit Pause und Fortsetzen, Offline-Installation und sicherem Zurücksetzen'
      },
      {
        t: 'Mehrere Instanzen je Distribution; umbenennen, als .aide-env.tar.gz sichern, wiederherstellen, APT-/pacman-Quellen bearbeiten',
        where: 'Seite der Umgebungen → „Mehr“ neben einer Umgebung',
        how: 'Sicherungen sind nicht verschlüsselt und können Schlüssel oder Token enthalten'
      },
      {
        t: 'Gradle-Umgebung mit einem Tippen einrichten (JDK 17, Android SDK und ein aapt2 für neuere AGP-Versionen)',
        where: 'Seite der Umgebungen'
      },
      {
        t: 'Terminalumgebungen laufen standardmäßig mit uProot, umschaltbar auf PRoot; experimentell gibt es Cortex und Root-chroot',
        where: 'Einstellungen → Terminal und nativer Code → Terminal → Terminalumgebungen',
        how: 'Macht ein Programm Probleme, uProot abschalten und PRoot nutzen; experimentelle Backends gelten nur für neu gestartete Linux-Sitzungen'
      },
      {
        t: 'Projekte mit Python, Node.js, Go, Rust, PHP, Dart / Flutter und Swift direkt öffnen und ausführen; Webseiten eines laufenden Entwicklungsservers im Editor ansehen',
        where: 'Startseite → Projekte → Projekt anlegen oder öffnen; Sprachserver kommen aus dem Plugin-Repository'
      },
      {
        t: 'Das SSH-Plugin verbindet mit externen Umgebungen wie Termux auf dem Gerät, für Terminal, Builds und Sprachserver; SwiftUI bietet eine Live-Vorschau',
        where: 'Startseite → Plugins → Repository'
      }
    ]
  },
  ai: {
    title: 'KI-Assistent und MCP',
    items: [
      {
        t: 'KI-Assistent, der Projektdateien liest, durchsucht und ändert, mit Diff vorab und Rückgängig für die letzte Runde',
        where: 'Menü → Werkzeuge → KI-Assistent; oder den KI-Griff am rechten Rand des Editors antippen',
        how: 'Beim ersten Mal „Modell einrichten“ antippen, API-Typ wählen, API-Schlüssel und Modellnamen eingeben'
      },
      {
        t: 'OpenAI-kompatible, Anthropic- und OpenAI-Responses-APIs; Skills, entferntes MCP, Unteragenten, Gedächtnis und Websuche',
        where: 'Menü oben rechts im KI-Assistenten'
      },
      {
        t: 'Fragen zum markierten Code',
        where: 'Code markieren → KI-Assistent fragen'
      },
      {
        t: 'Lokaler MCP-Server, über den Claude Code, Codex und andere Clients in Termux das Projekt und seine Fehler lesen',
        where: 'Einstellungen → KI-Assistent → MCP-Server für andere Apps → Lokaler MCP-Server',
        how: 'Standardmäßig nur lesend; zum Bearbeiten „Dateiänderungen erlauben“ einschalten. Die Verbindungsdaten stehen auf derselben Seite'
      },
      {
        t: 'Code- und Textübersetzung mit wählbarem Dienst; fehlende Übersetzungen von Strings ergänzen',
        where: 'Einstellungen → Übersetzung → Code-Übersetzung / Textübersetzung'
      },
      {
        t: 'KI-Griff ein- oder ausblenden',
        where: 'Einstellungen → KI-Assistent → KI-Griff anzeigen',
        how: 'Der Griff lässt sich nach oben oder unten ziehen'
      },
      {
        t: 'Gemini, mehrere gespeicherte Modellprofile mit Wechsel von Hand oder bei Fehlern, Bild- und Dokumentanhänge sowie Chat-Export',
        where: 'KI-Assistent → Menü oben rechts / Modell einrichten'
      }
    ]
  },
  ui: {
    title: 'Einstellungen, Werkzeuge und Oberfläche',
    items: [
      {
        t: 'Einstellungen auf Basis von AndroidX Preference, nach Aufgaben gruppiert und mit Suche',
        where: 'Menü → Mehr → Einstellungen',
        how: 'Suchbegriff eingeben und Treffer antippen, um direkt dorthin zu springen'
      },
      {
        t: 'Projekteigenschaften im Vollbild, mit getrennten Seiten für Projekt und Module und durchsuchbaren Auswahllisten',
        where: 'Dialog der Projekteigenschaften im Dateibrowser → Visuell bearbeiten',
        how: 'Beim Speichern bleiben unveränderte Teile des Gradle-Skripts erhalten'
      },
      {
        t: 'Symbolbibliothek: 18 Symbolsätze und Import von Alibaba Iconfont, Export als SVG / PNG / Vector mit Lizenz',
        where: 'Menü → Werkzeuge → Symbolbibliothek; oder die Werkzeuge oben unter Startseite → Plugins',
        how: 'Menü der Symbolbibliothek → Weitere Symbolbibliotheken; „Zum Projekt hinzufügen“ in der Vorschau wählt Modul und Format'
      },
      {
        t: 'Projektsicherung und Lizenzgenerator',
        where: 'Menü → Werkzeuge → Projektsicherung / Lizenz'
      },
      {
        t: 'Updateprüfung: stabile, Beta- und Parallelversion laden jeweils ihr eigenes Paket; Versionshinweise lassen sich übersetzen',
        where: 'Einstellungen → Info → Nach Updates suchen',
        how: 'Bei Bedarf „Beim Start nach Updates suchen“ abschalten'
      },
      {
        t: 'Mehr Arbeitsspeicher für AIDE+ (ab Android 11)',
        where: 'Einstellungen → Diagnose und Labor'
      }
    ]
  }
}
