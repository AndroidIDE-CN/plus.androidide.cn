# Signierung und Schutz

## Signierung

Einen Keystore erstellst du unter **Einstellungen → Signieren, Installieren und Ausführen → APK-Signierung → Keystore-Datei erstellen**. In derselben Gruppe lässt sich ein eigenes Zertifikat für Debug-APKs einschalten.

So signierst du ein Modul:

1. Öffne die Projekteigenschaften (Dialog der Projekteigenschaften im Dateibrowser → **Visuell bearbeiten**) und dann das Modul.
2. Füge unter **Signierung** den Keystore hinzu.
3. Wähle unter **Build-Typen** den Eintrag aus den vorhandenen `signingConfigs`.

```groovy
android {
    signingConfigs {
        release {
            storeFile file("release.jks")
            storePassword "******"
            keyAlias "key0"
            keyPassword "******"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

ApkSign unterstützt die Signaturschemata v1, v2, v3 und v4. v4 ist standardmäßig aus; mit `enableV4Signing true` in der Signierungskonfiguration schaltest du es ein. Bewahre den Keystore sicher auf: Ohne ihn kannst du eine veröffentlichte App nicht mehr aktualisieren.

## Schutz-Plugins

Eingerichtet werden sie auf der Modulseite der Projekteigenschaften:

| Plugin | Zweck |
| --- | --- |
| StringFog | Verschlüsselt Strings |
| BlackObfuscator | Verschleiert den Kontrollfluss |
| DexVMP | Führt Methoden in einer VM aus; Namen von VM-Bibliothek, Brückenbibliothek und Loader-Klasse sind wählbar |
| DPT Shell | Verpackt die fertige APK, auch bei Debug-Builds |

- Die Arbeitsverzeichnisse der Plugins werden nach dem Packen geleert.
- Zu große Methoden oder DEX-Dateien werden übersprungen oder stapelweise verarbeitet, damit der Speicher reicht.
- Für Bibliotheksmodule und AAB steht der Schutz nicht zur Verfügung.

> Beachte Open-Source-Lizenzen: Wer auf AGPL-Code aufbaut, muss den Quellcode veröffentlichen; der Schutz darf nicht dazu dienen, diese Pflicht zu umgehen.
