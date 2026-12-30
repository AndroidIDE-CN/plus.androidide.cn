# Java, Kotlin and other languages

## Java syntax

![Editing with completion](/shots/editor.webp)

AIDE+ ships two Java compilers. Both check syntax against the module’s `sourceCompatibility`:

| Compiler | Syntax | Notes |
| --- | --- | --- |
| **ECJ** (Eclipse Java compiler) | Java 8 to 26 | The default; covers records, sealed classes, pattern matching and `import module java.base` |
| AIDE’s built-in compiler | Java 8 to 22 | Used when ECJ is off; `module-info`, `import module` and intersection casts are not supported and suggest ECJ instead |

Switch in **Settings → Language services → Compiler implementation → Enable Eclipse Compiler For Java [ecj]**, then restart. If a project specifies a newer release, the highest level supported by ECJ is used.

Being able to compile the syntax does not make newer library classes available: which `java.*` classes you can use still depends on the project’s compileSdk and the device’s Android version.

With ECJ, JDT helps with completion and navigation. Each part has its own switch:

| Setting | Default | Location |
| --- | --- | --- |
| Enable JDT member completion | On | Settings → Language services → Semantic completion |
| Full JDT completion (standalone Java completion engine, experimental) | Off | Settings → Language services → Semantic completion |
| Enable JDT navigation and parameter hints | On | Settings → Language services → Navigation and sources |
| Extract variable with JDT | On | Settings → Language services → Navigation and sources |
| Background code analysis | On | Settings → Language services → Error checks |

### Formatting

**Settings → Formatting and code style → Eclipse Java format** sets indentation, line width, brace position, blank lines, and comment and annotation wrapping. Enable it, then use **Menu → Format code**.

### Java projects and the Android API

Java projects can also use the Android API, which is handy for UI-less tools.

## Kotlin

Kotlin completion, live errors, import fixes and navigation use the AIDE+ engine with Kotlin 2.5 support. Navigation, find usages and rename work between Java and Kotlin; find implementations, call hierarchy, type hierarchy, change signature, extract method, inline variable, inline method and move class are also available. Refactorings check whether the result can still compile and explain when they cannot proceed.

1. Install the Kotlin compiler in **Settings → Terminal and native code → Native code support → Toolchains**.
2. In **Settings → Language services → Compiler implementation**, turn on **Enable Kotlin compilation**, and **Package Kotlin stdlib automatically** if needed.
3. After a restart, `.kt` files are built.

| Setting | Location | Purpose |
| --- | --- | --- |
| Kotlin semantic completion | Language services → Semantic completion | Semantic completion, falling back to keywords |
| Kotlin live errors | Language services → Error checks | Errors while editing, no build needed |
| Full check with the Kotlin compiler | Language services → Error checks | Checks the whole module after you stop typing |
| Kotlin warnings in the error list / editor | Warnings | Separate switches |

**Quick fixes**: long-press the error and choose **Fix (Kotlin)**. 30+ fixes cover imports, typos, initialization, types, open/override, `@Composable`, `@OptIn` and more. The info button in the error list shows suggestions and the full diagnostic.

**Code style**: **Settings → Formatting and code style**.

## Language servers and other languages

Official plugins provide language servers for Python, TypeScript / JavaScript, Go, Rust, PHP, Dart / Flutter, Swift and Lua. Install them from **Home → Plugins → Repository**. Completion, diagnostics, navigation, quick fixes, refactoring and import organization appear in the editor menu and the **Code** menu.

The Swift plugin uses SourceKit-LSP in a Linux terminal environment. Swift packages can run console programs, and SwiftUI code supports live editor previews and full-screen running. This is a compatible implementation, not Apple's SwiftUI, and does not support UIKit.

Python, Node.js, Go, Rust, PHP and Dart / Flutter projects open directly; tap Run to execute them in the selected terminal environment. After starting a development server such as Vite, Flutter Web or PHP, open the web preview in the editor.

## Jump to source

The two switches are in **Settings → Language services → Navigation and sources** and **Settings → Decompiler**:

- **Jump to library sources**: downloads `-sources.jar` while resolving Maven dependencies and opens real sources.
- **Show decompiled source for classes**: shows Java decompiled by the built-in CFR when no source exists (read-only, still navigable); change the decompiler engine in **Settings → Decompiler**.

Sources for `android.jar` need to be downloaded first: **Settings → Language services → SDK and platform data → Android SDK platforms**.

## Editor tips

See [Editor and previews](/docs/editor-preview).
