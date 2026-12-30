import features from './features.de'

export default {
  menu: {
    home: 'Startseite',
    feature: 'Funktionen',
    docs: 'Doku',
    plugins: 'Plugins',
    download: 'Download',
    about: 'Info',
    totals: 'Nutzungsstatistik',
    navigation: 'Navigation ein- oder ausblenden',
    siteDesc: {
      home: 'Offizielle Website von AIDE+: Android-Apps auf Smartphone und Tablet schreiben, bauen und debuggen.',
      feature: 'Funktionen von AIDE+ für Builds, Debugging, Terminal, KI und Plugins – jeweils mit dem Weg dorthin.',
      plugins: 'Offizielle und Community-Plugins für AIDE+: Sprachen, Vorschauen, Build- und App-Schutz-Werkzeuge.',
      docs: 'Dokumentation zu AIDE+: Erste Schritte, Plugin-Entwicklung, Builds, Debugging, Terminal und häufige Fragen.',
      download: 'AIDE+ herunterladen: empfohlene, Beta- und Parallelversion, mit Versionshinweisen und SHA-256.',
      about: 'Mitwirkende, Community und Hinweise zum Quellcode von AIDE+.'
    },
    color: {
      preset: 'Vorgegebene Farben',
      custom: 'Eigene Farbe',
      mono: 'Schwarzweiß (Standard)'
    },
    theme: {
      light: 'Hell',
      dark: 'Dunkel',
      auto: 'System'
    },
    submenu: {
      language: 'Sprache',
      theme: 'Darstellung',
      color: 'Farbe'
    }
  },
  common: {
    loading: 'Wird geladen…',
    retry: 'Erneut versuchen',
    viewOnGithub: 'Auf GitHub ansehen',
    loadFailed: 'Laden fehlgeschlagen. Prüfe deine Verbindung und versuche es erneut.',
    backToTop: 'Nach oben',
    close: 'Schließen'
  },
  footer: {
    copyright: 'Copyright © 2024-{year} AndroidIDE-CN · AIDE+',
    madeWith: 'Versionsdaten von GitHub'
  },
  home: {
    badge: 'Android-IDE für Smartphone und Tablet',
    title: 'AIDE+',
    subtitle: 'Öffne ein Gradle-Projekt, bearbeite Java, Kotlin oder C/C++ und tippe auf Ausführen: Die APK wird auf demselben Gerät gebaut und installiert, ganz ohne Computer. Projekte mit Python, Node.js, Go, Rust, PHP und Flutter laufen in der integrierten Linux-Umgebung.',
    download: 'Herunterladen',
    docs: 'Zur Doku',
    latest: 'Neueste Version {version}',
    requirement: 'Android 8.0 oder neuer · arm64-v8a',
    alpha: 'Die aktuellen Versionen sind Alpha-Versionen. Sichere wichtige Projekte zusätzlich mit Git oder der Projektsicherung in der App.',
    stats: {
      stars: 'Sterne',
      forks: 'Forks',
      downloads: 'APK-Downloads',
      releases: 'Versionen'
    },
    highlightsTitle: 'Was AIDE+ kann',
    highlights: {
      editor: {title: 'Editor', desc: 'Code-Faltung, Lesezeichen, lokaler Verlauf und intelligente Einrückung für viele Sprachen. Symbolleiste, Schnellleiste und Tastenkürzel sind anpassbar, auch Dateien mit mehreren zehn MB lassen sich öffnen.'},
      analysis: {title: 'Java- und Kotlin-Analyse', desc: 'Vervollständigung, Fehlerprüfung in Echtzeit, Schnellkorrekturen und Parameterhinweise. Navigation, Verwendungssuche und Umbenennen funktionieren über beide Sprachen hinweg.'},
      preview: {title: 'Vorschau und Designer', desc: 'Vorschau für Layout-XML, Jetpack Compose, Markdown, HTML und Vektorgrafiken; Layouts lassen sich auch visuell bearbeiten.'},
      build: {title: 'Builds auf dem Gerät', desc: 'Mehrere Module, Build-Varianten, Maven-Abhängigkeiten, KSP, ViewBinding, DataBinding und Compose. Ausgabe als APK, AAR und JAR.'},
      native: {title: 'C/C++ und Werkzeugketten', desc: 'CMake und ndk-build. NDK r17 bis r31, CMake, SDK-Build-Werkzeuge und LLVM lassen sich in der App herunterladen.'},
      debug: {title: 'Debugging und Protokolle', desc: 'Haltepunkte für Java und Kotlin ab Android 9, mit Bedingungen, Einzelschritten und Auswertung von Ausdrücken. LogCat gibt es als Seite und als schwebendes Fenster.'},
      terminal: {title: 'Terminal und Linux', desc: 'System-Shell, Ubuntu, Debian und Arch Linux, ganz ohne Root. Auch das vollständige Gradle läuft dort.'},
      ai: {title: 'KI-Assistent', desc: 'Liest, durchsucht und bearbeitet mit deinem eigenen Modell das geöffnete Projekt. Änderungen werden zuerst als Diff gezeigt; Schreibzugriffe und Befehle fragen standardmäßig nach.'},
      plugins: {title: 'Plugins', desc: 'In Java oder Lua geschrieben. Offizielle Plugins ergänzen Sprachserver für Python, TypeScript, Go, Rust und mehr sowie App Bundles und App-Schutz.'}
    },
    shotsTitle: 'Screenshots',
    shotsDesc: 'Zum Vergrößern antippen. Die App ist hier auf Chinesisch zu sehen; Deutsch lässt sich in ihren Einstellungen wählen.',
    stepsTitle: 'In drei Schritten starten',
    steps: {
      download: {title: 'Herunterladen', desc: 'Die drei APKs haben denselben Funktionsumfang. Meist reicht die mit „Empfohlen“ markierte.'},
      setup: {title: 'Einrichten', desc: 'Beim ersten Start erteilt der Assistent die Berechtigungen und installiert die Build-Werkzeuge.'},
      build: {title: 'Projekt anlegen oder öffnen', desc: 'Beginne mit einer Vorlage, öffne ein lokales Projekt oder klone ein Git-Repository und tippe dann auf Ausführen.'}
    },
    communityTitle: 'Feedback und Austausch',
    communityDesc: 'Fehler und Vorschläge gehören in die GitHub Issues, mit App-Version, Gerät, Android-Version und den Schritten zum Nachstellen. Für Fragen gibt es Discussions, die QQ-Gruppe und den QQ-Kanal.'
  },
  plugins: {
    title: 'Plugins',
    intro: 'In der App installierst du Plugins unter Startseite → Plugins → Repository. Hier stehen alle Plugins des öffentlichen Katalogs aus dem Repository AIDE-Plus-Plugins.',
    search: 'Plugins suchen',
    count: '{n} Plugins',
    noMatch: 'Keine passenden Plugins',
    official: 'Offiziell',
    community: 'Community',
    categories: {
      language: 'Sprachen',
      preview: 'Vorschauen',
      build: 'Build und Schutz',
      tools: 'Werkzeuge'
    },
    download: '{name} herunterladen',
    installTitle: 'Installieren und entwickeln',
    install: 'Du kannst auch eine .aplug-Datei herunterladen und unter Startseite → Plugins → Plugin importieren auswählen. Plugins haben alle Berechtigungen von AIDE+; installiere nur solche, denen du vertraust.',
    develop: 'Plugin-Entwicklerhandbuch',
    repo: 'Plugin-Repository',
    detail: {
      details: 'Details zu {name}',
      back: 'Zurück',
      translate: 'Übersetzen',
      translateTo: 'Ins {lang} übersetzen',
      original: 'Original anzeigen',
      translating: 'Wird übersetzt…',
      translated: 'Automatisch übersetzt von {service}, möglicherweise ungenau.',
      failed: 'Übersetzung fehlgeschlagen. Prüfe deine Verbindung und versuche es erneut.',
      hint: 'Bei der Wahl einer Sprache werden Texte ohne Übersetzung an einen Online-Übersetzungsdienst gesendet.',
      notes: 'Neuerungen',
      languages: 'Unterstützte Sprachen',
      templates: 'Projektvorlagen',
      settings: 'Einstellungen',
      info: 'Angaben zum Plugin',
      version: 'Version',
      size: 'Größe',
      downloads: 'Downloads',
      date: 'Aktualisiert',
      api: 'Plugin-API',
      apiValue: '{api} oder neuer',
      licenseLabel: 'Lizenz',
      author: 'Autor',
      kind: 'Art',
      kinds: {java: 'Java-Plugin', lua: 'Lua-Plugin', declarative: 'Deklaratives Plugin'},
      desktop: 'Desktop-Version',
      desktopYes: 'Unterstützt',
      homepage: 'Projektseite',
      history: 'Frühere Versionen',
      how: 'So installierst du es',
      howText: 'Öffne in der App Startseite → Plugins → Repository, suche „{name}“ und tippe auf Installieren. Oder lade die .aplug-Datei herunter und nutze „Plugin importieren“.',
      times: '{n} Downloads',
      sort: 'Sortieren',
      sorts: {name: 'Name', date: 'Zuletzt aktualisiert', downloads: 'Meiste Downloads'},
      downloadFile: '.aplug herunterladen',
      advisory: 'Sicherheitshinweis',
      fixed: 'Version {version} behebt das. Bitte ältere Versionen aktualisieren.',
      noFix: 'Es gibt noch keine korrigierte Version. Bitte vorerst nicht installieren.',
      comma: ', ',
      access: 'Vom Code genutzte Schnittstellen',
      accessNote: 'Durch Prüfen des Pakets samt seiner Bibliotheken ermittelt. Erst zur Laufzeit gebildete Aufrufe können fehlen. Ein Plugin hat immer alle Rechte von AIDE+.',
      accessNone: 'Keine nennenswerten Schnittstellen gefunden',
      accessFeatures: 'AIDE+-Funktionen: {list}'
    },
    access: {
      ai: 'Dein eingerichtetes KI-Modell nutzen',
      network: 'Auf das Netzwerk zugreifen',
      process: 'Programme auf dem Gerät ausführen',
      server: 'Einen Sprachserver starten',
      terminal: 'Terminal oder Konsole nutzen',
      files: 'Dateien schreiben oder löschen (evtl. nur eigene Daten)',
      code: 'Weiteren Code oder native Bibliotheken laden',
      reflection: 'Interne Schnittstellen per Reflection nutzen',
      clipboard: 'Zwischenablage nutzen',
      apps: 'Apps anzeigen oder installieren',
      edit: 'Änderungen an Projektdateien vorschlagen',
      project: 'Projektstruktur lesen',
      build: 'am Build mitwirken',
      editor: 'Editoraktionen, Vervollständigung und Hervorhebung',
      preview: 'Dateivorschau',
      actions: 'Menüaktionen und Navigation',
      mcp: 'Werkzeuge für KI-Assistent und MCP',
      language: 'Sprachunterstützung und Decompiler',
      content: 'Projektvorlagen und Kurse'
    }
  },
  shots: {
    home: 'Startseite mit letzten Projekten',
    templates: 'Mit einer Vorlage beginnen',
    editor: 'Bearbeiten mit Vervollständigung',
    preview: 'Layout-Vorschau',
    designer: 'Visueller Layout-Designer',
    terminal: 'Integriertes Terminal',
    plugins: 'Plugin-Repository',
    toolchain: 'Werkzeugketten',
    icons: 'Symbolbibliothek',
    tablet: 'Tablet: Code und Vorschau nebeneinander'
  },
  features: {
    title: 'Funktionen',
    intro: 'AIDE+ hat Build-System, Sprachunterstützung und Werkzeugketten von AIDE neu geschrieben. Hier stehen die Funktionen nach Bereichen, mit dem Weg dorthin und Hinweisen zur Nutzung (Stand: Oberfläche von 2.3.5.8-alpha8).',
    plannedTitle: 'Geplant',
    planned: [],
    filterAll: 'Alle',
    search: 'Funktionen suchen',
    noMatch: 'Keine passenden Funktionen',
    where: 'Wo',
    how: 'So geht’s',
    count: '{n} Funktionen',
    cat: features
  },
  docs: {
    title: 'Doku',
    toc: 'Inhalt',
    showImages: 'Bilder anzeigen',
    hideImages: 'Bilder ausblenden',
    prev: 'Zurück',
    next: 'Weiter',
    edit: 'Fehler gefunden? Auf GitHub melden',
    notFound: 'Dokument nicht gefunden',
    items: {
      'getting-started': 'Erste Schritte',
      'home-plugins': 'Startseite, Plugins und Teilen',
      'plugin-dev': 'Plugin-Entwicklung und Repository',
      'project-build': 'Projekte und Builds',
      'java-compiler': 'Java und Kotlin',
      'ndk-cmake': 'NDK und CMake',
      'editor-preview': 'Editor und Vorschau',
      'debug-logcat': 'Debugging und Logcat',
      'signing-protection': 'Signierung und Schutz',
      'terminal': 'Terminal und KI-Assistent',
      'faq': 'Häufige Fragen'
    }
  },
  download: {
    title: 'AIDE+ herunterladen',
    subtitle: 'Die APKs erscheinen in den GitHub Releases. Bei langsamen Downloads hilft ein Proxy oder Lanzou Cloud (Festlandchina). Proxys werden von Dritten betrieben; prüfe Dateien per SHA-256.',
    latest: 'Neueste Version',
    prerelease: 'Vorabversion',
    publishedAt: 'Veröffentlicht am {date}',
    downloads: '{count} Downloads',
    recommended: 'Empfohlen',
    packageName: 'Paket {name}',
    sha256: 'SHA-256',
    copy: 'Kopieren',
    copied: 'Kopiert',
    lanzou: 'Lanzou Cloud',
    mirror: 'Downloadquelle',
    mirrors: {
      github: 'GitHub',
      test: 'Geschwindigkeit testen',
      failed: 'Nicht verfügbar',
      untested: 'Nicht getestet',
      fastest: 'Schnellsten verwenden',
      hint: 'Proxys werden von Dritten betrieben und können jederzeit ausfallen. Der Test lädt eine kleine Datei über dein Netz und vergleicht sie mit GitHub. Proxys mit „Nicht getestet“ lassen sich im Browser nicht testen, können aber gewählt werden.'
    },
    extras: 'Plugin-API und Prüfsummen',
    changelog: 'Neuerungen',
    history: 'Frühere Versionen',
    showMore: 'Versionshinweise anzeigen',
    showLess: 'Ausblenden',
    refresh: 'Aktualisieren',
    noAssets: 'Zu dieser Version gibt es kein Paket',
    empty: 'Noch keine Versionsinformationen',
    allReleases: 'Alle Versionen',
    source: {
      api: 'Live · GitHub-API',
      cache: 'Zwischengespeichert · {time}',
      snapshot: 'Offline-Stand · {time} (GitHub-API nicht erreichbar)'
    },
    packagesTitle: 'Welches Paket brauche ich?',
    packagesDesc: 'Neuere Versionen enthalten mehrere APKs mit verschiedenen Paketnamen. Sie lassen sich nebeneinander installieren, ohne einander zu ersetzen. Für die meisten passt das empfohlene io.github.zeroaicy.aide; mit einem anderen Paketnamen kannst du eine ältere Version behalten oder Neues ausprobieren.',
    tipsTitle: 'Hinweise zur Installation',
    tips: [
      'Erlaube vor der Installation in den Systemeinstellungen „Unbekannte Apps installieren“.',
      'Vergleiche nach dem Download die SHA-256, um sicherzugehen, dass die Datei vollständig ist.',
      'Eine neue Version mit demselben Paketnamen aktualisiert die alte, deine Projekte bleiben erhalten.',
      'Ist der Download langsam, wechsle die Downloadquelle oder hole dir die APK aus der QQ-Gruppe.'
    ]
  },
  about: {
    title: 'Über AIDE+',
    intro: 'AIDE+ ist eine Android-IDE, die AIDE weiterführt. Sie wird von der Community AndroidIDE-CN gepflegt und läuft direkt auf Smartphone und Tablet.',
    noticeTitle: 'Zum Quellcode',
    notice: 'Das Projekt war früher unter der AGPLv3 quelloffen. Einige Personen und Organisationen nutzten den Code, ohne die Lizenz einzuhalten, und versteckten ihre DEX-Dateien hinter VMP, um den Quellcode nicht veröffentlichen zu müssen. Deshalb ist der Quellcode seit dem 3. August 2025 nicht mehr öffentlich; das GitHub-Repository dient nur noch für Veröffentlichungen und Feedback. Wer auf den davor veröffentlichten AGPL-Versionen aufbaut, muss weiterhin den geänderten Quellcode veröffentlichen, das Original nennen und die Lizenz AGPLv3 beibehalten.',
    membersTitle: 'Team',
    roles: {
      founder: 'Gründung',
      collaborator: 'Mitarbeit',
      helper: 'Unterstützung'
    },
    communityTitle: 'Feedback und Austausch',
    community: {
      issues: 'Issues',
      discussions: 'Discussions',
      qqGroup: 'QQ-Gruppe',
      qqChannel: 'QQ-Kanal'
    },
    reposTitle: 'Zugehörige Repositorys',
    repos: {
      main: 'APKs, Versionshinweise und Issues',
      plugins: 'Offizielle und Community-Plugins, Anleitungen und Beispiele',
      translations: 'Übersetzungen der App; neue Sprachen sind willkommen',
      ndk: 'arm64-NDK zum Download in der App',
      cmake: 'arm64-CMake zum Download in der App',
      sdk: 'arm64-SDK-Build-Werkzeuge zum Download in der App',
      llvm: 'arm64-LLVM zum Download in der App',
      tools: 'Weitere arm64-Komponenten zum Download in der App',
      site: 'Quellen dieser Website und der Doku'
    },
    thanksTitle: 'Danke',
    thanksDesc: 'AIDE+ enthält viele Open-Source-Projekte oder orientiert sich an ihnen, vor allem an den folgenden. Die vollständige Liste der Lizenzen steht in der App unter Einstellungen › Info. Fehlst du oder dein Projekt, sag uns bitte Bescheid.',
    thanks: {
      integrated: 'Enthalten',
      plugins: 'In offiziellen Plugins verwendet',
      referenced: 'Übernommen oder als Vorbild genutzt'
    }
  }
}
