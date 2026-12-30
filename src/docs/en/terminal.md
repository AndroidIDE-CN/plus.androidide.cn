# Terminal and AI assistant

## Built-in terminal

![Built-in terminal](/shots/terminal.webp)

Open it with **Menu → Tools → Show terminal**, or long-press a folder in the file browser and choose **Open in terminal**. New sessions start in the project root.

- A full-width tab bar with tool buttons below
- 7 built-in color schemes, plus the app theme or Termux defaults; extra keys that follow the terminal colors, modifier combos and key repeat
- Selection handles, search and `~/.termux` configuration
- “More” offers interrupt, text export, session diagnostics and a searchable link list

## Environments

Manage environments in **Settings → Terminal and native code → Terminal → Terminal environments**. Download Linux distro images such as Ubuntu, Debian and Arch Linux, or use the system shell.

- Termux environment downloads are no longer offered. Environments you installed earlier inside AIDE+ keep working and can still be managed. To use a separately installed Termux app, connect with the SSH plugin from the plugin repository. Linux image downloads run in the background with pause and resume.
- Install several instances of the same distro, such as `ubuntu1` and `ubuntu2`.
- “More” next to an environment can **Rename**, **Back up** (`.aide-env.tar.gz`), **Restore a backup** and edit **Software sources** (APT or pacman).
- **Run terminal environments with uProot** is the default and speeds up package installation, compilation and other heavy file operations. Turn it off to use PRoot if a program misbehaves; it only affects newly started commands.
- Experimental backends: **Use Cortex to run Linux** and a root chroot (needs su). Cortex requires a compatible runtime package and chroot requires usable mount and PID namespaces; neither is a security sandbox.

> Backups are not encrypted and may contain private keys, passwords and tokens. Only export them to a trusted location.

### One-tap Gradle environment

The environment page can set up a Gradle build environment in a Linux container, including JDK 17, the Android SDK and an aapt2 that works with newer AGP. Use it with [Gradle command builds](/docs/project-build).

## AI assistant

Open it with **Menu → Tools → AI assistant**, or tap the **AI** handle on the right edge of the editor (toggle it in **Settings → AI assistant → Show AI handle**; drag to move it). With code selected you can also choose **Ask AI assistant**.

1. On first use, tap **Configure model**, choose an API type (OpenAI-compatible, OpenAI Responses, Anthropic or Gemini) and enter the endpoint, API key and model name. You can save several configurations and switch between them manually or on failure.
2. Ask questions or ask it to change code, and attach images or documents. Changes show a diff first, and the last round can be undone; writing files and running commands ask for permission by default.
3. The page menu has history, new chat, export, and settings for skills, remote MCP, sub-agents, long-term memory and web search.

## Local MCP server

**Settings → AI assistant → MCP server for other apps → Local MCP server** serves MCP on `127.0.0.1`, so Claude Code, Codex and other AI clients in Termux can read the current project and its errors:

- Read-only by default; turn on **Allow file changes** on the same page if a client needs to edit.
- Port, token and connection details are on the same page.

## Translation

**Settings → Translation** has code translation (for completion hints) and text translation with selectable engines. Long-press code and choose **Translate** to use it.
