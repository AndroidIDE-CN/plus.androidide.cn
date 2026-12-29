# Java, Kotlin and other languages

## Java syntax

The default analyzer already understands part of the Java 8, 9 and 11 syntax, so everyday code needs no extra setup.

For newer Java, enable **ECJ** (the Eclipse Java compiler). Follow the version labels shown in the app:

1. Open **Settings → Code & compiler → Compiler** and turn on **Enable Eclipse Compiler for Java [ecj]**.
2. Restart AIDE Plus. You can now compile up to **Java 26**, including lambdas. If a project specifies a newer release, AIDE Plus uses the highest level supported by ECJ.

ECJ only takes over analysis and compilation. Completion and navigation can use the experimental JDT engine:

| Setting | Location |
| --- | --- |
| JDT member completion | Settings → Code & compiler → Completion |
| Full JDT completion (standalone Java engine) | Settings → Code & compiler → Completion |
| JDT navigation and parameter hints | Settings → Code & compiler → Navigation & sources |
| Background code analysis | Settings → Code & compiler → Error checking |

### Formatting

**Settings → Code & compiler → Eclipse Java format** sets indentation, line width, brace position, blank lines, and comment and annotation wrapping. Enable it, then use **Menu → Format code**.

### New class parsing library

**Settings → Code & compiler → New class parsing library** reads newer class files and the Java 8 API. Restart after changing it, then run **Menu → More → Project → Refresh build**.

Java projects can also use the Android API, which is handy for UI-less tools.

## Kotlin

Kotlin completion, live errors, import fixes and navigation use the AIDE Plus engine with Kotlin 2.5 support. Navigation, find usages and rename work between Java and Kotlin; find implementations, call hierarchy, type hierarchy, change signature, extract method, inline variable, inline method and move class are also available. Refactorings check whether the result can still compile and explain when they cannot proceed.

1. Install the Kotlin compiler in **Settings → Build & run → Native code → Toolchain manager**.
2. In **Settings → Code & compiler → Compiler**, turn on **Enable Kotlin compilation**, and **Package Kotlin stdlib automatically** if needed.
3. After a restart, `.kt` files are built.

| Setting | Location | Purpose |
| --- | --- | --- |
| Kotlin semantic completion | Code & compiler → Completion | Semantic completion, falling back to keywords |
| Kotlin live errors | Code & compiler → Error checking | Errors while editing, no build needed |
| Full check with the Kotlin compiler | Code & compiler → Error checking | Checks the whole module after you stop typing |
| Kotlin warnings in the error list / editor | Code & compiler → Error checking | Separate switches |

**Quick fixes**: long-press the error and choose **Fix (Kotlin)**. 30+ fixes cover imports, typos, initialization, types, open/override, `@Composable`, `@OptIn` and more. The info button in the error list shows suggestions and the full diagnostic.

**Code style**: **Settings → Formatting and code style**.

## Language servers and other languages

Official plugins provide language servers for Python, TypeScript / JavaScript, Go, Rust, PHP, Dart / Flutter, Swift and Lua. Install them from **Home → Plugins → Repository**. Completion, diagnostics, navigation, quick fixes, refactoring and import organization appear in the editor menu and the **Code** menu.

The Swift plugin uses SourceKit-LSP in a Linux terminal environment. Swift packages can run console programs, and SwiftUI code supports live editor previews and full-screen running. This is a compatible implementation, not Apple's SwiftUI, and does not support UIKit.

Python, Node.js, Go, Rust, PHP and Dart / Flutter projects open directly; tap Run to execute them in the selected terminal environment. After starting a development server such as Vite, Flutter Web or PHP, open the web preview in the editor.

## Jump to source

In **Settings → Code & compiler → Navigation & sources**:

- **Jump to library sources**: downloads `-sources.jar` while resolving Maven dependencies and opens real sources.
- **Show decompiled source for classes**: shows Java decompiled by the built-in CFR when no source exists (read-only, still navigable); the decompiler engine can be changed on the same page.

Sources for `android.jar` need to be downloaded first: **Settings → Code & compiler → SDK & platform data → Android SDK platforms**.

## Editor tips

See [Editor and previews](/docs/editor-preview).
