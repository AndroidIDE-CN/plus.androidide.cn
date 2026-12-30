import features from './features.en'

export default {
  menu: {
    home: 'Home',
    feature: 'Features',
    docs: 'Docs',
    plugins: 'Plugins',
    download: 'Download',
    about: 'About',
    totals: 'Usage statistics',
    navigation: 'Toggle navigation',
    siteDesc: {
      home: 'AIDE+ official website: write, build and debug apps on Android phones and tablets.',
      feature: 'Explore AIDE+ features for builds, debugging, terminals, AI and plugins, with where to find each one.',
      plugins: 'Official and community AIDE+ plugins: languages, previews, build and app protection tools.',
      docs: 'AIDE+ user documentation: quick start, plugin development, builds, debugging, terminals and FAQ.',
      download: 'Download AIDE+ recommended, Beta and side-by-side packages, read release notes and check SHA-256.',
      about: 'AIDE+ project members, community links and open-source notice.'
    },
    color: {
      preset: "Preset Colors",
      custom: "Custom Color",
      mono: "Black & white (default)"
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      auto: 'System'
    },
    submenu: {
      language: "Language Setting",
      theme: "Mode Setting",
      color: "Color Setting"
    }
  },
  common: {
    loading: 'Loading…',
    retry: 'Retry',
    viewOnGithub: 'View on GitHub',
    loadFailed: 'Failed to load. Check your network and try again.',
    backToTop: 'Back to top',
    close: 'Close'
  },
  footer: {
    copyright: 'Copyright © 2024-{year} AndroidIDE-CN · AIDE+',
    madeWith: 'Release data from GitHub'
  },
  home: {
    badge: 'An Android IDE for phones and tablets',
    title: 'AIDE+',
    subtitle: 'Open a Gradle project, edit Java, Kotlin or C/C++, press Run, and the APK is built and installed on the same device. No computer needed. Python, Node.js, Go, Rust, PHP and Flutter projects run in the built-in Linux environment.',
    download: 'Download',
    docs: 'Read the docs',
    latest: 'Latest {version}',
    requirement: 'Android 8.0 or later · arm64-v8a',
    alpha: 'Current releases are alpha versions. Keep a copy of important projects in Git or with the in-app project backup.',
    stats: {
      stars: 'Stars',
      forks: 'Forks',
      downloads: 'APK downloads',
      releases: 'Releases'
    },
    highlightsTitle: 'What it does',
    highlights: {
      editor: {title: 'Editor', desc: 'Code folding, bookmarks, local history and smart indentation for many languages. The symbol bar, toolbar and shortcuts are customizable, and files of tens of MB open fine.'},
      analysis: {title: 'Java and Kotlin analysis', desc: 'Completion, live errors, quick fixes and parameter hints. Navigation, find usages and rename work across both languages.'},
      preview: {title: 'Previews and designer', desc: 'Preview layout XML, Jetpack Compose, Markdown, HTML and vector images, and edit layouts in a visual designer.'},
      build: {title: 'On-device builds', desc: 'Multiple modules, build variants, Maven dependencies, KSP, ViewBinding, DataBinding and Compose, with APK, AAR and JAR output.'},
      native: {title: 'C/C++ and toolchains', desc: 'CMake and ndk-build. Download NDK r17 to r31, CMake, SDK build tools and LLVM inside the app.'},
      debug: {title: 'Debugging and logs', desc: 'Breakpoints for Java and Kotlin on Android 9 or later, with conditions, stepping and expression evaluation. LogCat comes as a page and a floating window.'},
      terminal: {title: 'Terminal and Linux', desc: 'The system shell, Ubuntu, Debian and Arch Linux, without root. Full Gradle can run there too.'},
      ai: {title: 'AI assistant', desc: 'Bring your own model to read, search and edit the open project. Diffs are shown first, and writes and commands ask for approval by default.'},
      plugins: {title: 'Plugins', desc: 'Written in Java or Lua. Official plugins add language services for Python, TypeScript, Go, Rust and more, plus App Bundle and app protection tools.'}
    },
    shotsTitle: 'Screenshots',
    shotsDesc: 'Tap an image to enlarge it. The app is shown in Chinese; English is available in its settings.',
    stepsTitle: 'Get started in three steps',
    steps: {
      download: {title: 'Download', desc: 'The three APKs have the same features. Most people only need the one marked Recommended.'},
      setup: {title: 'Initial setup', desc: 'On first launch, the wizard grants permissions and installs build tools.'},
      build: {title: 'Create or open a project', desc: 'Start from a template, open a local project or clone a Git repository, then press Run.'}
    },
    communityTitle: 'Feedback and discussion',
    communityDesc: 'Report bugs and ideas in GitHub Issues with the app version, device, Android version and steps to reproduce. For questions, use Discussions, the QQ group or the channel.'
  },
  plugins: {
    title: 'Plugins',
    intro: 'Install plugins in the app under Home → Plugins → Repository. This page lists everything in the public catalog, read from the AIDE-Plus-Plugins repository.',
    search: 'Search plugins',
    count: '{n} plugins',
    noMatch: 'No matching plugins',
    official: 'Official',
    community: 'Community',
    categories: {
      language: 'Languages',
      preview: 'Previews',
      build: 'Build and protection',
      tools: 'Tools'
    },
    download: 'Download {name}',
    installTitle: 'Install and develop',
    install: 'You can also download an .aplug file and choose it in Home → Plugins → Import plugin. Plugins have all of the permissions of AIDE+, so only install ones you trust.',
    develop: 'Plugin development guide',
    repo: 'Plugin repository',
    detail: {
      details: 'Details of {name}',
      back: 'Back',
      translate: 'Translate',
      translateTo: 'Translate to {lang}',
      original: 'Show original',
      translating: 'Translating…',
      translated: 'Translated automatically by {service}; it may be inaccurate.',
      failed: 'Translation failed. Check your network and try again.',
      hint: 'Text without a translation is sent to an online translation service when you pick a language.',
      notes: 'What’s new',
      languages: 'Supported languages',
      templates: 'Project templates',
      settings: 'Settings',
      info: 'Plugin information',
      version: 'Version',
      size: 'Size',
      downloads: 'Downloads',
      date: 'Updated',
      api: 'Plugin API',
      apiValue: '{api} or later',
      licenseLabel: 'License',
      author: 'Author',
      kind: 'Type',
      kinds: {java: 'Java plugin', lua: 'Lua plugin', declarative: 'Declarative plugin'},
      desktop: 'Desktop version',
      desktopYes: 'Supported',
      homepage: 'Project page',
      history: 'Previous versions',
      how: 'How to install',
      howText: 'In the app, open Home → Plugins → Repository, find “{name}” and tap Install. Or download the .aplug file and use Import plugin.',
      times: '{n} downloads',
      sort: 'Sort by',
      sorts: {name: 'Name', date: 'Recently updated', downloads: 'Most downloaded'},
      downloadFile: 'Download .aplug',
      advisory: 'Security notice',
      fixed: 'Version {version} fixes this. Update if you have an older one.',
      noFix: 'There is no fixed version yet. Avoid installing it for now.',
      comma: ', ',
      access: 'Interfaces its code uses',
      accessNote: 'Found by scanning the package, including libraries in it. Calls built at run time may be missed. A plugin always has every permission AIDE+ has.',
      accessNone: 'No notable interfaces found',
      accessFeatures: 'AIDE+ features: {list}'
    },
    access: {
      ai: 'Use the AI model you set up',
      network: 'Access the network',
      process: 'Run programs on the device',
      server: 'Start a language server',
      terminal: 'Use the terminal or console',
      files: 'Write or delete files (possibly only its own data)',
      code: 'Load more code or native libraries',
      reflection: 'Reach internal interfaces by reflection',
      clipboard: 'Use the clipboard',
      apps: 'View or install apps',
      edit: 'propose changes to project files',
      project: 'read the project structure',
      build: 'take part in builds',
      editor: 'editor actions, completion and highlighting',
      preview: 'file previews',
      actions: 'menu actions and navigation',
      mcp: 'tools for the AI assistant and MCP',
      language: 'language support and decompilers',
      content: 'project templates and courses'
    }
  },
  shots: {
    home: 'Home and recent projects',
    templates: 'Start from a template',
    editor: 'Editing with completion',
    preview: 'Layout preview',
    designer: 'Visual layout designer',
    terminal: 'Built-in terminal',
    plugins: 'Plugin repository',
    toolchain: 'Toolchain manager',
    icons: 'Icon library',
    tablet: 'Tablet: code and preview side by side'
  },
  features: {
    title: 'Features',
    intro: 'AIDE+ rewrites the build system, language support and toolchains of AIDE. Implemented features by area, with where to open each one and how to use it (based on the 2.3.5.8-alpha8 UI).',
    plannedTitle: 'Planned',
    planned: [],
    filterAll: 'All',
    search: 'Search features',
    noMatch: 'No matching features',
    where: 'Where',
    how: 'How',
    count: '{n} features',
    cat: features
  },
  docs: {
    title: 'Docs',
    toc: 'Contents',
    showImages: 'Show images',
    hideImages: 'Hide images',
    prev: 'Previous',
    next: 'Next',
    edit: 'Found a mistake? Report it on GitHub',
    notFound: 'Document not found',
    items: {
      'getting-started': 'Getting started',
      'home-plugins': 'Home, plugins and sharing',
      'plugin-dev': 'Plugin development and repository',
      'project-build': 'Projects and builds',
      'java-compiler': 'Java and Kotlin',
      'ndk-cmake': 'NDK and CMake',
      'editor-preview': 'Editor and previews',
      'debug-logcat': 'Debugging and Logcat',
      'signing-protection': 'Signing and protection',
      'terminal': 'Terminal and AI assistant',
      'faq': 'FAQ'
    }
  },
  download: {
    title: 'Download AIDE+',
    subtitle: 'APKs are published on GitHub Releases. If downloads are slow, pick a proxy or use Lanzou Cloud (mainland China). Proxies are run by third parties; use SHA-256 to verify files.',
    latest: 'Latest release',
    prerelease: 'Pre-release',
    publishedAt: 'Published {date}',
    downloads: '{count} downloads',
    recommended: 'Recommended',
    packageName: 'Package {name}',
    sha256: 'SHA-256',
    copy: 'Copy',
    copied: 'Copied',
    lanzou: 'Lanzou Cloud',
    mirror: 'Download source',
    mirrors: {
      github: 'GitHub',
      test: 'Test speed',
      failed: 'Unavailable',
      untested: 'Not tested',
      fastest: 'Use the fastest',
      hint: 'Proxies are run by third parties and may stop working at any time. The test downloads a small file over your network and checks it against GitHub. Proxies marked “Not tested” cannot be tested from a web page, but you can still select them.'
    },
    extras: 'Plugin API and checksums',
    changelog: 'What’s new',
    history: 'Previous releases',
    showMore: 'Show release notes',
    showLess: 'Hide',
    refresh: 'Refresh',
    noAssets: 'This release has no downloadable package',
    empty: 'No release information yet',
    allReleases: 'All releases',
    source: {
      api: 'Live · GitHub API',
      cache: 'Cached · {time}',
      snapshot: 'Offline snapshot · {time} (GitHub API unavailable)'
    },
    packagesTitle: 'Which package should I download?',
    packagesDesc: 'Newer releases ship several APKs with different package names. They can be installed side by side without replacing each other. Most people should pick the recommended io.github.zeroaicy.aide; use another package name to keep an older build or try new features.',
    tipsTitle: 'Install tips',
    tips: [
      'Allow “Install unknown apps” in system settings before installing.',
      'Compare the SHA-256 after downloading to make sure the file is complete.',
      'A new version with the same package name upgrades the old one and keeps your projects.',
      'If downloads are slow, switch the download source or get the APK from the QQ group.'
    ]
  },
  about: {
    title: 'About AIDE+',
    intro: 'AIDE+ is an Android IDE that continues from AIDE. It is maintained by the AndroidIDE-CN community and runs directly on phones and tablets.',
    noticeTitle: 'About the source code',
    notice: 'This project used to be open source under AGPLv3. Some people and organizations used the code without following the license and hid their DEX files behind VMP to avoid publishing source, so the source was closed on August 3, 2025, and the GitHub repository now only hosts releases and feedback. Any derivative of the AGPL versions published before that date must still publish its modified source, credit the original and keep the AGPLv3 license.',
    membersTitle: 'Team',
    roles: {
      founder: 'Founder',
      collaborator: 'Collaborators',
      helper: 'Helped the project'
    },
    communityTitle: 'Feedback and discussion',
    community: {
      issues: 'Issues',
      discussions: 'Discussions',
      qqGroup: 'QQ group',
      qqChannel: 'QQ channel'
    },
    reposTitle: 'Related repositories',
    repos: {
      main: 'APKs, release notes and issues',
      plugins: 'Official and community plugins, guides and samples',
      translations: 'App translations; new languages are welcome',
      ndk: 'arm64 NDK downloaded by the app',
      cmake: 'arm64 CMake downloaded by the app',
      sdk: 'arm64 SDK build tools downloaded by the app',
      llvm: 'arm64 LLVM downloaded by the app',
      tools: 'Other arm64 components downloaded by the app',
      site: 'Source of this website and the docs'
    },
    thanksTitle: 'Thanks',
    thanksDesc: 'AIDE+ integrates or draws on many open source projects, mainly the ones below. The full list of third-party licenses is in the app under Settings › About. If we missed you or your project, please tell us.',
    thanks: {
      integrated: 'Integrated',
      plugins: 'Used by official plugins',
      referenced: 'Borrowed from or inspired by'
    }
  }
}
