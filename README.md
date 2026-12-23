<p align="center"><img src="assets/logo.png" alt="BMEditor" width="128"></p>

<h1 align="center">BMEditor</h1>

<p align="center">Batteries included editor. Free to use.</p>

<p align="center"><a href="https://cn8001.github.io/BMEditor-Releases/">Website</a></p>

BMEditor is a desktop code editor that is ready to work as soon as it opens.
Coding agents, Docker, a debugger with a profiler, a terminal and live
previews for Markdown, HTML and OpenAPI are part of the editor itself, so
there is nothing to find or set up first. Go support is built in, and
other languages can be added through extensions. The layout and keyboard
shortcuts follow VS Code, which makes it easy to feel at home.

## What comes with it

- **Your coding agent** in the side panel: Claude Code, GitHub Copilot CLI or
  OpenCode. Its changes come in as a review, so you keep what you like.
  Select some code and press Ctrl+Alt+K to ask about it. If you allow it in
  Settings, the agent can also use the debugger and Docker. GitHub Copilot
  can suggest code while you type as well.
- **A debugger**, with Delve for Go. Breakpoints can have conditions or
  just log a message, stop on a function, or stop when a value changes, and
  you see each variable's value right in the code. It can also attach to a Go
  program that runs already, call its functions, open its core dump, or
  reach a Delve on another machine. Several programs can be debugged side by
  side. Other debuggers plug in too: the C/C++ extension
  brings GDB and LLDB, and Project Settings can attach to something already
  running, like QEMU.
- **A profiler** on top of the debugger. Record while you use the program
  and see which functions take the time, who calls them and what each
  thread does. Recordings can be saved and opened again, or exported for
  flame graph tools.
- **Docker** next to your code: containers by compose project, logs, a shell
  inside them, and compose up and down.
- **Previews** that follow your typing: Markdown, HTML pages, and OpenAPI or
  Swagger specs through Swagger UI. PDFs open in the editor too.
- **Go** without setup: gopls, completion that adds the imports, errors as
  you type, rename, quick fixes, formatting on save, and run, build, test and
  vet.
- **A terminal** with copy, paste and clickable links.
- **Git, to look at**: changed lines, diffs, a list of what changed, and
  merge conflicts you resolve in the file. Committing is left to your git
  client.
- **Extensions** for other languages and tools, from a git repository, a
  folder or a zip. First-party extensions are in
  [BMEditorExtensions](https://github.com/Cn8001/BMEditorExtensions).
- **Other machines**: open a folder in WSL, on a server or VM over SSH, on
  another Windows computer, or in a Docker container, from the same window.
  There is nothing to install there.
- A **Make** menu, if your project has a Makefile, and colours for **CMake**
  files, with a language server one click away.

## Five minutes to start

1. Download `bmeditor-windows-amd64-installer.exe` from
   [Releases](https://github.com/Cn8001/BMEditor-Releases/releases) and run it.
2. Have Go and git on your PATH.
3. **New Project** (Ctrl+Shift+N), pick Go module, and you have a `main.go`.
4. Press **F5** to run it, or click left of a line number for a breakpoint
   and press **Ctrl+F5** to debug it. Before BMEditor 0.2.2 the two keys
   are the other way round.
5. **Ctrl+Shift+P** opens the command palette, with every command and its
   shortcut.

## Read on

| | |
|---|---|
| [The guide](docs/guide.md) | everything BMEditor does, from your first project to debugging, profiling, coding agents, Docker, settings and shortcuts |
| [The project file](docs/project-file.md) | every key of a `.bmproj`: run options and profiles, a debugger of your own, debug launches and compounds, extensions' settings |
| [Working on another machine](docs/remote.md) | WSL, SSH hosts and containers |
| [Writing extensions](docs/extensions.md) | add a language, a debugger, settings, project templates, panels and commands |
| [Terms of use](docs/terms.md) | free to use, provided as is |
