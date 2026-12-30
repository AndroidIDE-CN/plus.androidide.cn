# Projekte und Builds

AIDE+ hat den Build-Dienst von AIDE neu geschrieben und folgt bei Ressourcen, R-Klassen und DEX dem Android Gradle Plugin (AGP).

## Werkzeuge

- **aapt2** ersetzt aapt beim Kompilieren und Linken der Ressourcen.
- **D8** ersetzt dx bei der DEX-Umwandlung und kann Code auch verschleiern.
- Erzeugung der R-Klassen und Aufteilung der DEX-Dateien sind nach dem Vorbild von AGP neu geschrieben, damit große Projekte nicht mehr am Speicher scheitern.
- ViewBinding, DataBinding, Annotationsprozessoren, Core Library Desugaring, `androidResources` und vollständige `BuildConfig`.
- Ausrichtung der APK-Ressourcen und Signaturen v1, v2 und v3; v4 wird in der Signierungskonfiguration eingeschaltet.
- Ausgabe als APK, AAR und JAR; für AAB das Plugin App Bundle installieren. Builds laufen im Hintergrund weiter, der Fortschritt steht in einer Benachrichtigung. Downloads lassen sich in der Downloadverwaltung anhalten, fortsetzen und wiederholen.

> AIDE+ nutzt einen eigenen Build-Ablauf und führt keine Gradle-Plugins aus; übersprungene Plugins werden gemeldet. Für vollständiges Gradle gibt es den Build per Gradle-Befehl.

## Gradle-Dateien

AIDE+ hat einen eigenen Gradle-Parser. Er liest deine `build.gradle` direkt, ohne Gradle auf dem Gerät zu starten:

```groovy
dependencies {
    implementation 'androidx.appcompat:appcompat:1.7.0'
    implementation platform('com.squareup.okhttp3:okhttp-bom:4.12.0')
    compileOnly 'org.projectlombok:lombok:1.18.34'
    runtimeOnly 'org.slf4j:slf4j-simple:2.0.13'
    implementation('com.example:library:1.0') {
        exclude group: 'com.example', module: 'unused'
    }
}
```

- Unterstützt werden `implementation`, `api`, `compileOnly`, `runtimeOnly`, `libgdxNatives` und `exclude`.
- Der Maven-Downloader versteht BOMs, übernimmt Versionen aus Eltern-POMs und überspringt optional-/provided-Abhängigkeiten.
- Versionsbereiche werden auf die höchste passende Version aufgelöst, SNAPSHOTs mit Zeitstempel funktionieren, Downloads werden mit sha1 geprüft.
- Versionskataloge in `gradle/libs.versions.toml` lassen sich visuell bearbeiten und auf Updates prüfen.
- Bei Multiplatform-Bibliotheken wird automatisch die Android-Variante verwendet.
- Beim Bearbeiten von Gradle-Skripten werden ungültige Eigenschaften, Module, Plugins und Versionsverweise gemeldet; die Vervollständigung richtet sich nach dem Gradle und den Plugins des Projekts. Dazu kommen Abhängigkeitsbaum, Abhängigkeitssuche und Updateprüfung für Versionskataloge.

## Projekteigenschaften

Öffne im Dateibrowser den Dialog der Projekteigenschaften und tippe auf **Visuell bearbeiten**, um die Seite im Vollbild zu öffnen. Projekt und Module haben getrennte Seiten, jedes Modul ist nach Kategorien gegliedert:

- Android-Vorgaben: `compileSdk`, `minSdk`, `ndkVersion`, `buildToolsVersion`, `testInstrumentationRunner`, `multiDexEnabled` und mehr.
- Build-Typen, Signierung, Abhängigkeiten und Schutz-Plugins.
- Beim Speichern bleiben unveränderte Teile des Skripts erhalten, die Datei wird nicht komplett neu geschrieben.

## Build-Ansicht

Beim Ausführen erscheint eine eigene Build-Seite mit Schritten je Modul, Fortschritt und Ausgabe, die du stoppen oder kopieren kannst. Nach einem Fehler lässt sie sich auch aus der Fehlerliste öffnen.

Drücke lange auf Ausführen, um die Standardkonfiguration des Projekts zu sehen. Unter **Build-Konfigurationen** kopierst du Vorgaben eines Plugins oder ordnest Codeerzeugung, eigene Befehle, Gradle-Aufgaben und native Builds als Schritte an, führst sie einmal aus oder machst sie zum Standard. Aufgaben vor dem Build laufen bei jedem Start; nach dem Packen wechselt die Benachrichtigung zur Prüfung der Ausgabe.

## Weitere Build-Optionen

Diese Optionen findest du in den **Einstellungen**:

| Gruppe | Optionen |
| --- | --- |
| Erstellen → SDK und Abhängigkeiten | Datei android.jar, Maven-Repository aktualisieren, lokale Maven-Repositories |
| Erstellen → Kompilieren und Verpacken | aapt2, offizieller Manifest-Merger, Dexer-Optimierungen, DEX-Dateien zusammenführen, in separatem Prozess kompilieren |
| Erstellen → Build-Ausgabe | APK-Build-Pfad umleiten (project/build/bin/), ausführliche Build-Schritte, nach jedem Build benachrichtigen |
| Erstellen → Java-Projekte | API-Beschränkung für Java-Projekte aufheben, DEX-minSdk für Java-Projekte |
| Signieren, Installieren und Ausführen → Installation | Mit Shizuku installieren, benutzerdefinierter Installer |
| Signieren, Installieren und Ausführen → Ausführen | Ohne Rückfrage ausführen (Root), ADRT-Protokollinjektion |
| Terminal und nativer Code → Terminal | Terminalumgebungen |

## Build per Gradle-Befehl

Brauchst du echtes Gradle, etwa für eigene Plugins, aktiviere **Einstellungen → Terminal und nativer Code → Gradle-Befehls-Builds**. Ausführen kann dann Folgendes starten:

- den Standard-Build (den eingebauten von AIDE+)
- eine ausgewählte Gradle-Aufgabe
- einen eigenen sh-Befehl

In derselben Gruppe gibt es drei weitere Punkte:

- **Build-Container**: wo die Befehle laufen (Termux, eine Linux-Distribution oder die System-Shell); folgt standardmäßig dem Terminal.
- **Umgebungsvariablen**: je Zeile ein `KEY=VALUE`, etwa `JAVA_HOME=/usr/lib/jvm/java-17`.
- **Eigene Build-Befehle**: sh-Befehle im Menü von Ausführen, etwa `./gradlew assembleDebug`.

Nach einem erfolgreichen Build im Terminal wird die neue APK angeboten: Du kannst sie installieren oder mit einer Signierungskonfiguration aus den Projekteigenschaften neu signieren. Auf der Seite der Terminalumgebungen richtest du JDK 17, das Android SDK und aapt2 mit einem Tippen ein. Siehe [Terminal und KI-Assistent](/docs/terminal).
