# Erste Schritte

AIDE+ ist eine IDE, die auf Android läuft. Damit schreibst, baust und installierst du Android-Apps direkt auf dem Smartphone oder Tablet.

## 1. Installieren

1. Öffne die [Download-Seite](/download) und lade die mit „Empfohlen“ markierte APK der neuesten Version.
2. Erlaube deinem Browser oder Dateimanager in den Systemeinstellungen „Unbekannte Apps installieren“.
3. Öffne die APK, um sie zu installieren.

> Neuere Versionen enthalten mehrere APKs mit verschiedenen Paketnamen, etwa `io.github.zeroaicy.aide`, `io.github.zeroaicy.aide.beta` und `io.github.zeroaicy.aide1`. Sie lassen sich nebeneinander installieren. Meist reicht die empfohlene.

## 2. Einrichten

Beim ersten Start führt dich der Einrichtungsassistent durch diese Schritte:

| Schritt | Was passiert |
| --- | --- |
| Bedingungen | Nutzungsbedingungen lesen und annehmen |
| Berechtigungen | Speicherzugriff und weitere nötige Berechtigungen erteilen |
| Nutzungsstatistik | Sendet nur eine zufällige ID, die App-Version und das Gerätemodell; im Assistenten oder in den Einstellungen abschaltbar. Code und Projektnamen werden nicht gesendet |
| Build-Werkzeuge | Die zum Bauen nötigen Werkzeuge installieren |
| Grundeinstellungen | Design, Editoroptionen und mehr wählen |

Über das Menü der Startseite kannst du den Assistenten erneut starten. Fehlt der Speicherzugriff, führt dich auch die Startseite zurück zur Einrichtung.

## 3. Startseite

![Startseite mit letzten Projekten](/shots/home.webp)

Unten auf der Startseite findest du **Projekte**, **Plugins** und **Geteilt**. Anlegen, Öffnen und Klonen von Projekten stecken in der runden Schaltfläche unten rechts im Bereich Projekte. Mehr dazu unter [Startseite, Plugins und Teilen](/docs/home-plugins).

Startseite überspringen: **Einstellungen → Oberfläche und Gesten → Start und Layout → Beim Start Editor öffnen**. Mit **Menü → Startseite** kommst du aus dem Editor zurück.

> In dieser Doku ist „Menü“ das Hauptmenü oben rechts im Editor und „Einstellungen“ steht für **Menü → Mehr → Einstellungen**. Das Suchfeld auf der ersten Seite der Einstellungen springt direkt zu jeder Option.

## 4. Der erste Build

![Mit einer Vorlage beginnen](/shots/templates.webp) ![Bearbeiten mit Vervollständigung](/shots/editor.webp)

1. Lege im Bereich Projekte ein Android-App-Projekt an.
2. Warte, bis die Abhängigkeiten geladen sind und die Code-Analyse fertig ist.
3. Tippe in der Leiste auf Ausführen. Nach dem Build wird die APK installiert.

Den Verlauf siehst du in der Build-Ansicht. Siehe [Debugging und Logcat](/docs/debug-logcat).
