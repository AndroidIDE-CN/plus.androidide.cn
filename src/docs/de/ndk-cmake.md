# NDK und CMake

AIDE+ baut nativen Code mit CMake und bringt eine Verwaltung für NDK und CMake mit.

## Werkzeugketten installieren

![Werkzeugketten](/shots/toolchain.webp)

Öffne **Einstellungen → Terminal und nativer Code → Unterstützung für nativen Code → Werkzeugketten** (auch über **Einstellungen → Info → Native und Kotlin-Toolchains**), wähle eine Version und tippe auf **Herunterladen und installieren**:

| Werkzeug | Versionen |
| --- | --- |
| NDK | r17 bis r31, auch OLLVM und als Beta markierte Versionen; die Liste wird aus dem Online-Index aktualisiert |
| CMake | Verfügbare Versionen 3.x und 4.x, nach Hauptversion gruppiert und mit passendem NDK-Bereich |

- Downloads werden mit SHA-256 geprüft und lassen sich fortsetzen.
- Jede Version hat ein eigenes Verzeichnis, mehrere können gleichzeitig installiert sein.
- Nach dem Entpacken werden die Ausführungsrechte von `cmake` und zugehörigen Werkzeugen repariert. Erlaubt der App-Speicher keine Ausführung, laufen sie über den Android-Linker. Der Online-Index lässt sich ohne neue App-Version aktualisieren; nicht erreichbare Repositorys werden einzeln aufgeführt.
- Bei klassischen ndk-build-Projekten nach der Installation zusätzlich **Für ndk-build verwenden** antippen. CMake-Projekte nehmen die Version aus der Projektkonfiguration.
- Testversionen wie NDK r31 Beta sind im Versionsnamen gekennzeichnet. CMake 3.31 benötigt NDK r25 oder neuer.
- Beta- und Parallelversionen können mit **NDK / CMake der Haupt-App verwenden** deren Installation mitbenutzen (gleiche Signatur vorausgesetzt).
- Unten auf der Seite lassen sich installierte Versionen entfernen und der Download-Zwischenspeicher leeren.

## Im Projekt verwenden

Gib das CMake-Skript und die NDK-Version in der `build.gradle` des Moduls an:

```groovy
android {
    ndkVersion "27.1.12297006"
    externalNativeBuild {
        cmake {
            path "src/main/cpp/CMakeLists.txt"
            version "3.22.1"
        }
    }
}
```

`ndkVersion` lässt sich auch in den Projekteigenschaften auswählen; der übrige Gradle-Text bleibt dabei unverändert.

## Fehlerbehebung

- **NDK nicht gefunden**: Prüfe unter Werkzeugketten, ob die zu `ndkVersion` passende Version installiert ist.
- **cmake lässt sich nicht ausführen**: Installiere die Version unter Werkzeugketten neu; dabei werden die Rechte erneut repariert.
- Siehe auch [AIDE-Ndk-Install](https://github.com/ZeroAicy/AIDE-Ndk-Install).
