# Häufige Fragen

## Warum ist der Quellcode nicht mehr öffentlich?

Einige haben den Code unter Verstoß gegen die AGPLv3 genutzt und ihre DEX-Dateien mit VMP geschützt, um den Quellcode nicht veröffentlichen zu müssen. Deshalb veröffentlicht das Projekt seit dem 3. August 2025 keinen Quellcode mehr; im GitHub-Repository stehen nur noch APK-Versionen. Wer auf den früheren AGPL-Versionen aufbaut, muss weiterhin den Quellcode veröffentlichen, das Original nennen und die Lizenz AGPLv3 beibehalten.

## Worin unterscheiden sich die APKs auf der Download-Seite?

Es ist dieselbe Version mit verschiedenen Paketnamen; sie lassen sich nebeneinander installieren. Nimm das empfohlene `io.github.zeroaicy.aide`, außer du willst eine ältere Version behalten oder Neues testen.

## Der Download ist langsam

Wechsle auf der Download-Seite die Downloadquelle oder hole dir die APK aus der QQ-Gruppe. Prüfe danach die SHA-256.

## Beim Build geht der Speicher aus

Neuere Versionen erzeugen R-Klassen und DEX-Dateien nach dem Vorbild von AGP; damit ist das Problem in den meisten Projekten behoben. Tritt es weiter auf, schalte nicht benötigte Schutz-Plugins ab oder installiere die neueste Version.

## Abhängigkeiten lassen sich nicht herunterladen

- Prüfe, ob die Maven-Repositorys in deinem Netz erreichbar sind.
- Nicht erreichbare Repositorys werden automatisch übersprungen; trage unter `repositories` einen funktionierenden Spiegelserver ein.
- Beim Öffnen eines Projekts werden fehlende Abhängigkeiten vor der Analyse geladen. Warte, bis das fertig ist.

## Wie melde ich ein Problem?

- [GitHub Issues](https://github.com/AndroidIDE-CN/AIDE-Plus/issues)
- QQ-Gruppe 487145957
- [QQ-Kanal](https://pd.qq.com/s/auq589py2)

Nenne deine AIDE+-Version, Gerätemodell, Android-Version und die Schritte zum Nachstellen.
