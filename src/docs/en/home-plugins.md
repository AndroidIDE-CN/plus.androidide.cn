# Home, plugins and sharing

Launching AIDE+ opens the home screen, with **Projects**, **Plugins** and **Share** at the bottom. **Menu → Home** in the editor brings you back at any time.

## Projects

![Home and recent projects](/shots/home.webp) ![Start from a template](/shots/templates.webp)

The Projects tab merges your history and the projects in `AppProjects` into one list:

- Grouped by folder with pinned projects first; sort by last opened, last modified, name or path, or search.
- Each project shows its icon (`.idea/icon.svg`, launcher icon and so on), type, module count, Git branch and package name.
- **Long-press** a project or tap its more button for details, share as a zip without build output, copy, rename and delete. Copying creates a new project name, app name and package name without changing the original. The detail page can search local and remote-tracking branches.
- A deleted project can be undone immediately or recovered from **Recently deleted** in the Home menu for 7 days. Deleting removes the project contents, so check the confirmation first.

The round button at the bottom right has three actions:

| Action | Notes |
| --- | --- |
| New project | Pick a template; Gradle templates use AGP 8.13 style (`plugins`, `namespace`, compileSdk 36). The Console category includes a Kotlin console project |
| Open project | Browse and open a folder in place inside the app without copying the whole project; cloud folders opened through Other locations show copied file counts |
| Clone Git repository | Enter the repository URL |

> If you downloaded the old “More” templates, reinstall the built-in ones under “More” in the new project dialog.

## Plugins

![Plugin repository](/shots/plugins.webp) ![Icon library](/shots/icons.webp)

The Plugins page has **Local** and **Repository** tabs. Common tools such as the icon library, Import plugin and Plugin development docs sit at the top. Local contains installed plugins and built-in components:

- Each plugin and each built-in category has its own entry. Tap it to toggle individual components (editor previews, file previews, Markdown extensions, decompilers), adjust related settings and see its ID, source and description.
- **Import plugin**: install a `.aplug` package, or open one from a file manager with AIDE+. Java and Lua plugins are supported; pure declarative plugins need no code, and Java packages can contain only class files for compilation on import. Descriptions can be translated in one tap.
- **Repository**: browse plugins to install or update and see their provider, source verification, features, requirements, license and status. A separate community group is not officially released; the app explains this before installation. See [Plugin development and repository](/docs/plugin-dev).
- Plugins run in a separate process by default; a crash disables the plugin without taking down the app, and features that cannot run isolated are shown as requiring the app process. Plugins have all AIDE+ permissions, so only install trusted ones. Uninstall from the detail page.

## Share

The Share tab has **Featured** and **Discover**, with tag filters. **Import** opens the clone dialog with the repository URL filled in.

- **Featured**: projects reviewed by maintainers.
- **Discover**: public GitHub repositories with the `aide-plus-project` topic. Add the topic to your repository to appear here, no review needed.
- Anonymous GitHub search allows about 10 requests per minute; wait a moment if you hit the limit.

## Initial setup

First launch opens the setup wizard: terms → permissions → build tools → basic settings → done. Run it again from the home screen menu.

To skip the home screen: **Settings → Interface and gestures → Startup and layout → Open editor on launch**.
