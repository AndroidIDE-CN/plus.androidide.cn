import features from './features.zh'

export default {
  menu: {
    home: "首页",
    feature: "功能特性",
    docs: "使用文档",
    plugins: "插件",
    download: "下载",
    about: "关于",
    totals: "使用统计",
    navigation: "打开或收起导航",
    siteDesc: {
      home: "AIDE+ 官网：在 Android 手机和平板上编写、构建、调试应用的开发环境。",
      feature: "按分类查看 AIDE+ 的构建、调试、终端、AI 助手与插件功能，以及每项功能的打开位置。",
      plugins: "AIDE+ 官方与社区插件：语言支持、预览、构建与应用保护工具。",
      docs: "AIDE+ 使用文档：快速开始、插件开发、构建、调试、终端和常见问题。",
      download: "下载 AIDE+ 推荐版、Beta 版与共存版，查看更新说明与 SHA-256。",
      about: "了解 AIDE+ 项目成员、社区入口与开源说明。"
    },
    color: {
      preset: "预设颜色",
      custom: "自选颜色",
      mono: "黑白（默认）"
    },
    theme: {
      light: "亮色模式",
      dark: "暗色模式",
      auto: "跟随系统"
    },
    submenu: {
      language: "语言设置",
      theme: "主题设置",
      color: "颜色设置"
    }
  },
  common: {
    loading: "加载中…",
    retry: "重试",
    viewOnGithub: "在 GitHub 查看",
    loadFailed: "加载失败，请检查网络后重试",
    backToTop: "回到顶部",
    close: "关闭"
  },
  footer: {
    copyright: "Copyright © 2024-{year} AndroidIDE-CN · AIDE+",
    madeWith: "数据来自 GitHub Releases"
  },
  home: {
    badge: "手机和平板上的 Android IDE",
    title: "AIDE+",
    subtitle: "打开 Gradle 项目，编辑 Java、Kotlin 或 C/C++ 代码，点运行，就能在本机构建并安装 APK，不需要电脑。Python、Node.js、Go、Rust、PHP 和 Flutter 项目也能在内置的 Linux 环境里运行。",
    download: "立即下载",
    docs: "使用文档",
    latest: "最新版本 {version}",
    requirement: "Android 8.0 及以上 · arm64-v8a",
    alpha: "目前发布的都是 alpha 版本，重要项目请用 Git 或应用内的项目备份另存一份。",
    stats: {
      stars: "Star",
      forks: "Fork",
      downloads: "安装包下载",
      releases: "发布版本"
    },
    highlightsTitle: "能做什么",
    highlights: {
      editor: {title: "编辑器", desc: "代码折叠、书签、本地历史和多语言智能缩进；符号栏、工具栏和快捷键都能自定义，几十 MB 的文件也能打开。"},
      analysis: {title: "Java 与 Kotlin 分析", desc: "补全、实时错误、快速修复和参数提示；跳转、查找用法和重命名在两种语言之间互通。"},
      preview: {title: "预览与设计器", desc: "布局 XML、Jetpack Compose、Markdown、HTML 和矢量图可以预览，布局还能用可视化设计器编辑。"},
      build: {title: "本机构建", desc: "支持多模块、构建变体、Maven 依赖、KSP、ViewBinding、DataBinding 和 Compose，可生成 APK、AAR 和 JAR。"},
      native: {title: "C/C++ 与工具链", desc: "支持 CMake 与 ndk-build；NDK r17 至 r31、CMake、SDK 构建工具和 LLVM 可在应用内下载。"},
      debug: {title: "调试与日志", desc: "Android 9 及以上可断点调试 Java 与 Kotlin，支持条件断点、单步和计算表达式；LogCat 有页面和悬浮窗两种形式。"},
      terminal: {title: "终端与 Linux", desc: "系统 Shell、Ubuntu、Debian 和 Arch Linux，不需要 root；也能在里面运行完整的 Gradle。"},
      ai: {title: "AI 助手", desc: "接入自己的模型，读取、搜索和修改当前项目；修改前显示差异，写入和执行命令默认先征得同意。"},
      plugins: {title: "插件", desc: "用 Java 或 Lua 编写。官方插件提供 Python、TypeScript、Go、Rust 等语言服务，以及 App Bundle 和应用保护等工具。"}
    },
    shotsTitle: "界面预览",
    shotsDesc: "点图可以放大，界面可能随版本变化。",
    stepsTitle: "三步开始",
    steps: {
      download: {title: "下载安装", desc: "三个安装包功能相同，一般只需要标记为“推荐”的那一个。"},
      setup: {title: "完成初始设置", desc: "首次启动按向导授予权限、安装构建工具。"},
      build: {title: "新建或打开项目", desc: "从模板新建、打开本地项目或克隆 Git 仓库，然后点运行。"}
    },
    communityTitle: "反馈与交流",
    communityDesc: "问题和建议请提交到 GitHub Issues，并写明版本、设备型号、Android 版本和复现步骤；使用上的讨论可以到 Discussions、QQ 群或频道。"
  },
  plugins: {
    title: "插件",
    intro: "插件可以在应用的“首页 → 插件 → 仓库”里直接安装。这里列出公开目录中的全部插件，数据来自 AIDE-Plus-Plugins 仓库。",
    search: "搜索插件",
    count: "共 {n} 个插件",
    noMatch: "没有匹配的插件",
    official: "官方",
    community: "社区",
    categories: {
      language: "语言支持",
      preview: "预览",
      build: "构建与保护",
      tools: "工具"
    },
    download: "下载 {name}",
    installTitle: "安装与开发",
    install: "也可以下载 .aplug 文件，在“首页 → 插件 → 导入插件”里选择它安装。插件拥有 AIDE+ 的全部权限，请只安装可信来源的插件。",
    develop: "插件开发文档",
    repo: "插件仓库",
    detail: {
      details: '查看 {name} 的详情',
      back: '返回',
      translate: '翻译',
      translateTo: '翻译成{lang}',
      original: '显示原文',
      translating: '正在翻译…',
      translated: '由 {service} 自动翻译，可能不准确。',
      failed: '翻译失败，请检查网络后重试。',
      hint: '点语言后，还没有译文的内容会发给在线翻译服务。',
      notes: '本版更新',
      languages: '支持的语言',
      templates: '新建项目模板',
      settings: '可调整的设置',
      info: '插件信息',
      version: '版本',
      size: '大小',
      downloads: '下载次数',
      date: '更新日期',
      api: '插件接口',
      apiValue: '{api} 及以上',
      licenseLabel: '许可证',
      author: '作者',
      kind: '类型',
      kinds: {java: 'Java 插件', lua: 'Lua 插件', declarative: '纯声明插件'},
      desktop: '电脑版',
      desktopYes: '可用',
      homepage: '项目主页',
      history: '历史版本',
      how: '怎么安装',
      howText: '在应用的“首页 → 插件 → 仓库”里找到“{name}”，点安装。也可以下载 .aplug 文件，用“导入插件”安装。',
      times: '{n} 次下载',
      sort: '排序',
      sorts: {name: '名称', date: '最近更新', downloads: '下载最多'},
      downloadFile: '下载 .aplug',
      advisory: '安全公告',
      fixed: '{version} 已经修复，装了旧版的请尽快更新。',
      noFix: '还没有修好的版本，建议先不要安装。',
      comma: '、',
      access: '代码里用到的接口',
      accessNote: '由扫描插件包得出，包括它带的库；运行时才拼出的调用可能看不到。插件始终拥有 AIDE+ 的全部权限。',
      accessNone: '没有发现要说明的接口',
      accessFeatures: 'AIDE+ 功能：{list}'
    },
    access: {
      ai: '调用你配置的 AI 模型',
      network: '联网',
      process: '在设备上运行程序',
      server: '启动语言服务器程序',
      terminal: '使用终端或控制台',
      files: '写入或删除文件（可能只是它自己的数据）',
      code: '加载其他代码或原生库',
      reflection: '用反射访问内部接口',
      clipboard: '使用剪贴板',
      apps: '查看或安装应用',
      edit: '提出对项目文件的修改',
      project: '读取项目结构',
      build: '参与构建',
      editor: '编辑器操作、补全与高亮',
      preview: '文件预览',
      actions: '菜单操作与跳转',
      mcp: '给 AI 助手与 MCP 用的工具',
      language: '语言支持与反编译',
      content: '项目模板与课程'
    }
  },
  shots: {
    home: "首页与最近项目",
    templates: "从模板新建项目",
    editor: "编辑代码与补全",
    preview: "布局预览",
    designer: "可视化布局设计器",
    terminal: "内置终端",
    plugins: "插件仓库",
    toolchain: "工具链管理",
    icons: "图标库",
    tablet: "平板横屏，代码与预览分屏"
  },
  features: {
    title: "功能特性",
    intro: "AIDE+ 在 AIDE 的基础上重写了构建、语言支持和工具链。下面按模块列出已经实现的功能，并注明每项功能的打开位置和使用方式（按 2.3.5.8-alpha8 版本界面整理）。",
    plannedTitle: "计划实现",
    planned: [],
    filterAll: "全部",
    search: "搜索功能",
    noMatch: "没有匹配的功能",
    where: "打开位置",
    how: "使用方式",
    count: "共 {n} 项功能",
    cat: features
  },
  docs: {
    title: "使用文档",
    toc: "目录",
    showImages: "显示图片",
    hideImages: "隐藏图片",
    prev: "上一篇",
    next: "下一篇",
    edit: "发现错误？到 GitHub 反馈",
    notFound: "没有找到这篇文档",
    items: {
      "getting-started": "快速开始",
      "home-plugins": "首页、插件与共享",
      "plugin-dev": "插件开发与仓库",
      "project-build": "项目与构建",
      "java-compiler": "Java 与 Kotlin",
      "ndk-cmake": "NDK 与 CMake",
      "editor-preview": "编辑器与预览",
      "debug-logcat": "调试与 Logcat",
      "signing-protection": "签名与加固",
      "terminal": "终端与 AI 助手",
      "faq": "常见问题"
    }
  },
  download: {
    title: "下载 AIDE+",
    subtitle: "安装包发布在 GitHub Releases；下载慢可以换加速线路或用蓝奏云。加速线路由第三方提供，可用 SHA-256 核对文件。",
    latest: "最新版本",
    prerelease: "预发布",
    publishedAt: "发布于 {date}",
    downloads: "{count} 次下载",
    recommended: "推荐",
    packageName: "包名 {name}",
    sha256: "SHA-256",
    copy: "复制",
    copied: "已复制",
    lanzou: "蓝奏云",
    mirror: "下载线路",
    mirrors: {
      github: "GitHub 直连",
      test: '测速',
      failed: '不可用',
      untested: '未测',
      fastest: '选用最快的线路',
      hint: '加速站由第三方提供，随时可能失效。测速会从你的网络下载一个小文件，并核对内容是否与 GitHub 上的一致；标“未测”的站不支持网页测速，可以直接选用。'
    },
    extras: "插件开发接口与校验文件",
    changelog: "更新内容",
    history: "历史版本",
    showMore: "展开更新说明",
    showLess: "收起",
    refresh: "刷新",
    noAssets: "这个版本没有可下载的安装包",
    empty: "暂时没有获取到发布信息",
    allReleases: "查看全部发布",
    source: {
      api: "实时数据 · GitHub API",
      cache: "缓存数据 · {time}",
      snapshot: "离线快照 · {time}（GitHub API 暂不可用）"
    },
    packagesTitle: "该下载哪个安装包？",
    packagesDesc: "新版本同时提供几个包名不同的 APK，它们可以同时安装、互不覆盖。一般用户下载标记为“推荐”的 io.github.zeroaicy.aide 即可；想同时保留一份旧版本或测试新功能时，再选择其它包名。",
    tipsTitle: "安装提示",
    tips: [
      "安装前请在系统设置中允许“安装未知应用”。",
      "下载完成后可以核对 SHA-256，确认文件完整。",
      "同一包名的新版本会覆盖安装旧版本，项目数据会保留。",
      "下载缓慢时可以切换下载线路，或到 QQ 群获取安装包。"
    ]
  },
  about: {
    title: "关于 AIDE+",
    intro: "AIDE+ 是在 AIDE 基础上继续开发的 Android IDE，由 AndroidIDE-CN 社区维护，直接运行在手机和平板上。",
    noticeTitle: "关于源代码",
    notice: "本项目曾以 AGPLv3 协议开源。后来有个人和组织未遵守协议使用代码，并用虚拟机保护（VMP）等手段加固 DEX 规避公开义务，因此项目于 2025 年 8 月 3 日闭源，GitHub 仓库此后只发布安装包和收集反馈。任何基于此前公开的 AGPL 版本的衍生作品，仍须公开修改后的源代码、注明来源并保持 AGPLv3 协议。",
    membersTitle: "项目成员",
    roles: {
      founder: "项目创始人",
      collaborator: "项目合作者",
      helper: "提供帮助"
    },
    communityTitle: "反馈与交流",
    community: {
      issues: "问题反馈",
      discussions: "使用讨论",
      qqGroup: "QQ 群",
      qqChannel: "QQ 频道"
    },
    reposTitle: "相关仓库",
    repos: {
      main: "安装包、更新说明与问题反馈",
      plugins: "官方与社区插件、开发文档和示例",
      translations: "界面翻译，欢迎补充新的语言",
      ndk: "应用内下载的 arm64 NDK",
      cmake: "应用内下载的 arm64 CMake",
      sdk: "应用内下载的 arm64 SDK 构建工具",
      llvm: "应用内下载的 arm64 LLVM",
      tools: "应用内下载的其他 arm64 组件",
      site: "官网与使用文档的源码"
    },
    thanksTitle: "特别感谢",
    thanksDesc: "AIDE+ 集成或参考了许多开源项目，主要有下面这些。完整的第三方许可清单见应用内的“设置 › 关于 › 第三方许可”；如果漏了你或你的项目，请联系我们补上。",
    thanks: {
      integrated: "集成",
      plugins: "官方插件使用",
      referenced: "借鉴或参考"
    }
  }
}
