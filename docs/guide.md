# The BMEditor guide

BMEditor is a desktop IDE that any language can plug into through
extensions, with Go built in, batteries included. If you have used VS Code,
most of it will feel familiar within a few minutes: the same keys, the same
panels in the same places. What it adds is a debugger that is set up the
moment you open a project, a coding agent and Docker next to your code, and a
way to bring in other languages without a marketplace.

This guide walks through it in the order you will probably meet things.
Skim the headings and jump to what you need.

## Getting it running

Download `bmeditor-windows-amd64-installer.exe` from the
[Releases](https://github.com/Cn8001/BMEditor-Releases/releases) page and run it.
It installs for you, with no administrator rights, and adds a Start menu
entry and a `bmeditor` command, so `bmeditor .` in a new terminal opens that
folder. BMEditor updates itself. Remove it from Settings > Apps; your
settings stay.

If you would rather not install it, `bmeditor-windows-amd64.exe` is the
whole program on its own: keep it wherever you like.

The installer sets up WebView2 if it is missing. With the plain exe on
Windows 10, if the window stays blank, install the WebView2 Runtime from
Microsoft.

For Go work you need Go itself on your PATH, and git if you want to see
changes. The language server (gopls) and the debugger (dlv) are installed
with `go install`; the editor offers to install dlv the first time you
debug.

## Your first project

The start page has three ways in:

- **New Project** (Ctrl+Shift+N) makes a folder for you: a Go module with a
  `main.go`, an empty project, or a kind an extension adds. It can also clone
  a git repository as the new project's folder. A Go module can start with
  the standard layout and a `CLAUDE.md` with the Go rules. Any kind can
  start with
  [Karpathy's coding guidelines](https://github.com/multica-ai/andrej-karpathy-skills)
  in its `CLAUDE.md`, so Claude Code thinks before coding, keeps it simple
  and changes only what was asked.
- **Open Project** opens a `.bmproj` file.
- **Open Folder** (Ctrl+O) opens any folder. If it has no project file yet,
  one is made for it.

A project is just a `<name>.bmproj` file in the folder's root. It holds the
project's name, its kind and its settings, and it is meant to go into git
with your code, so everyone on the team gets the same run and debug setup.
The tabs you had open are kept separately, in a hidden `.bmeditor` file that
BMEditor adds to `.gitignore` for you.

Recent projects are listed on the start page, and in the project menu at
the top left.

## Finding your way around

The window has the usual parts:

- The **top bar**: the project menu on the left, then Run, Debug, Build,
  Test and Vet, the Make menu when there is a Makefile, and the agent and
  Docker buttons on the right. It doubles as the title bar: drag its empty
  parts to move the window and double-click to maximise.
- The **Explorer** on the left (Ctrl+B to hide it). It follows whatever tab
  is active, opening folders as needed, so you always see where you are.
  Ctrl+click (Cmd+click on macOS) selects more than one file or folder, and
  takes a selected one out again; Shift+click selects every row from the
  last one clicked. Delete then removes them all, and dragging one moves
  them all.
- The **editor** in the middle, with tabs above and breadcrumbs under them.
  The mouse wheel scrolls either sideways when it does not fit.
- The **bottom panel** (Ctrl+J): Problems, Output, Terminal and the Debug
  Console, plus Call Stack, Threads and Recording while debugging. Any of
  them can float in a window of its own; see
  [Arranging the panels](#arranging-the-panels).
- The **side panel** on the right, for Docker and your coding agent: Claude
  Code, GitHub Copilot CLI or OpenCode.
- The **status bar** at the bottom: the git branch, error and warning
  counts, the cursor position, indentation, encoding, line endings and the
  language. Click any of the last four to change it. In a Go project, or
  with a Go file open, it also shows the Go version.

When you forget where something is, press **Ctrl+Shift+P**. The command
palette lists every command with its shortcut, and you can type to filter.

## Moving through code

- **Ctrl+P** jumps to any file by typing part of its name or path.
- **Ctrl+Shift+O** jumps to a function or type in the current file.
- **Ctrl+G** goes to a line.
- **Ctrl+Shift+F** searches every file, and can replace across them.
- **F12** or **Ctrl+click** goes to a definition. Pressed on the definition
  itself, it shows where it is used. **Shift+F12** lists the usages directly.
- **Go to Declaration** (in the command palette) goes from a definition to
  where it is declared, such as from a function in a `.cpp` file to its
  header. It is there when the file's language server supports it, as
  clangd does.
- **Show Type Hierarchy** (in the command palette) lists the classes the one
  under the cursor derives from and those derived from it. Each level opens
  with the arrow keys or a click, and Enter goes to the class.

Tabs work as you expect: drag to reorder, middle-click to close, Ctrl+Tab to
switch. With many files open, the tab you switch to always scrolls into
view, and the mouse wheel scrolls the tab strip.

## Writing Go

Open a `.go` file and gopls starts behind the scenes. You get:

- **Completion** that writes the import for you when you pick something
  from another package. Packages you already import come first.
- **Hover** for docs and types, and **Ctrl+Shift+Space** for the parameters
  of the call you are in.
- **Errors and warnings** as you type, underlined in the code, listed in
  Problems, counted in the status bar, and marked on the scrollbar so you can
  spot one far down the file. The buttons over the Problems list hide errors,
  warnings, infos or hints from it. The eye on a row ignores that kind of
  problem in this project, in the code too; **ignored** brings kinds back. An
  error cannot be ignored.
- **Go checks**, in Settings, says how much of what gopls finds shows, in the
  code and in Problems. **Errors only**; **Errors and likely bugs**, with go
  vet and staticcheck's warnings; **Standard**, the default, with
  simplifications, unused and deprecated code and newer ways to write it; or
  **Everything**, with style too, such as a package without a comment. A
  project can choose its own in Project Settings. Ctrl+. offers the fixes of
  what does not show as well.
- **Rename** (F2) across the whole project.
- **The light bulb** (Ctrl+.) on a line with a problem: the fixes gopls
  offers, plus "Fix with Claude", or whichever coding agent you use.
- **Inlay hints**, the parameter names and inferred types written into the
  code. Turn them on and off from the palette.

When you save, goimports tidies the imports and gofmt formats the file. You
can turn that off in Settings if you would rather not.

A few Go chores are one command away in the palette: add or remove struct
tags, implement an interface, organize imports, `go mod tidy`, `go get`, and
`go generate` for the current file.

Moving a file or folder in the Explorer by dragging it updates the imports
that pointed at it.

## CMake files

`CMakeLists.txt` and `.cmake` files are coloured. For completion and help on
hover, click **Install cmake-language-server** in the status bar with one
open. BMEditor asks first, then downloads it from PyPI, about 3 MB, and uv
and Python as well if they are missing. On another machine it is installed
there. It asks `cmake` for the commands and variables it completes, so have
cmake on your PATH. Building a CMake project takes the C/C++ extension.

## Running and testing

- **F5** runs the program, **Ctrl+Shift+B** builds it, and Test and Vet
  are in the top bar. Output streams into the Output panel. A
  `file:line:col` error in it is also in Problems, one click from the line.
  Where there is no Run, as for a PowerShell script, F5 debugs. Before
  BMEditor 0.2.2, F5 debugs and Ctrl+F5 runs.
- **Shift+F5** stops whatever is running.
- **Run with Arguments** asks for the arguments once. To keep them, and to
  set environment variables, open Project Settings (Ctrl+Shift+,), where they
  are saved with the project. Build flags such as `-tags=desktop` go there
  too; Run and Debug both build with them.
- **Run profiles** are other ways to run the same Go project, such as a
  game's player instead of its editor. Make them in Project Settings with
  **New** beside Profile, and pick one there or in the Run menu. A profile
  sets its own program, arguments, build flags and working folder, and adds
  to the environment; what it leaves empty comes from Default.

Over every test function there are **run test** and **debug test** links,
and over the file you can run all its tests. In `go.mod` there are links for
`go mod tidy` and adding a dependency.

## Debugging

Press **Ctrl+F5** (F5 before BMEditor 0.2.2). For Go, BMEditor starts Delve
and runs the package of the file you are in, from the module root, the same
way `make run` would.

Click in the gutter, or press **F9**, to set a breakpoint. Right-click one
to give it a condition (stop only when `i > 10`) or to make it a log point
that prints a message instead of stopping.

When the program stops:

- the editor jumps to the line and centres it. If it stopped inside Go's
  runtime, after a panic for instance, it shows the line of your code that
  led there;
- the value of each variable is written at the end of its line, and
  hovering a name shows its value;
- a yellow arrow marks the line the program is on;
- the **Run and Debug** view on the left has the variables, your watch
  expressions and every breakpoint;
- the **Call Stack** (Ctrl+Alt+C) and **Threads** (Ctrl+Alt+H) windows are
  in the bottom panel while the session runs.

Step with **F10** (over), **F11** (into) and **Shift+F11** (out), continue
with **F5**, restart with **Ctrl+Shift+F5**, stop with **Shift+F5**. When
nothing runs yet, F10 starts the program and stops where it begins:
`main`, `WinMain`, or a script's first line.

The Call Stack lists the frames of the current thread. Frames outside your
project are folded into **[External Code]**; right-click for Show External
Code, to copy the stack, or to ask your agent about a frame. Double-click a
caller to see its line: it gets a green arrow, and the yellow one stays
where the program is. The Threads window lists every thread, or every
goroutine in Go, with where it is; double-click one to make it current, and
the steps move it. While paused, the debug toolbar has the same Thread and
Frame pickers.

**Just My Code** is on unless you turn it off (Debug: Turn Off Just My
Code). Steps then go only through your project's code: F11 on a call into
the standard library steps over it, and a stop shows your line that led
there. A file outside the folder that you do end up in, such as Go's
standard library, opens read-only, with a lock on its tab. A frame with no
source at all, such as assembly, shows a **Source Not Found** page.

The **Debug Console** (Ctrl+Shift+Y) does two jobs. While a Go program
runs, what you type there is the program's input, so a program that reads
from stdin works; Ctrl+D ends the input. While it is paused, it evaluates
expressions in the current frame.

Stuck on a stop? **Debug: Ask Claude about this Stop** hands your agent where
the program is and what its variables hold, and **Debug: Ask Claude about
the Threads** where every thread waits, for deadlocks and leaks. With
another [coding agent](#coding-agents), they carry its name.

### Other ways to stop

- **Function breakpoints**: Debug: Add Function Breakpoint… stops when a
  function is called. As you type, it suggests the project's functions;
  pick one and the debugger stops on its first line.
- **Break when a value changes**: right-click a variable or a watch while
  paused, or click the button that shows when you hover it. You can stop
  when it is written, read, or either. Not every debugger can do this; the
  menu says so when yours cannot.

These show up when the debugger supports them.

### Profiling: where the time goes

The **Recording** panel is a profiler. It answers "what is slow?" and
"what runs when I click this?". It works through the debugger, so any
language with a debugger can be profiled.

1. Start debugging, then press **Record** in the Recording panel (or
   Debug: Record What Runs).
2. Do the thing in the program.
3. Press the button again to stop.

The editor pauses the program many times a second for a moment and notes
every thread's stack. You get a **Calls** tree of who called what, a
**Functions** list sorted by **Self**, the time spent in a function's own
code, so the slow ones are on top, and a **Threads** list with what each
thread ran and when it started. Click a row to open its line. Times are
estimates: the more samples, the closer.

A program does plenty of work while it waits, such as timers and polling.
Press **Idle baseline** and leave it alone for a few seconds first; that
work is then left out of the next recording.

Some more:

- The checklist button records only the sessions and threads you pick.
  Fewer threads hold the program for less.
- Export saves a recording in the project, to open again later with the
  folder button, or as folded stacks for flame graph tools such as
  speedscope.
- Over each function the editor shows **callers**, its time in the last
  recording, and **count calls**, which counts each call and where it came
  from. Counting stops the program briefly on every call, so leave it off
  for functions called thousands of times a second.
- If a sample holds the program longer than three seconds, for example
  while the debugger loads symbols, the recording stops and tells you why,
  so the program does not freeze.

### Go profiles

Go can profile itself, without a debugger and without pausing. That is
more exact than a recording, and the result shows in the same panel.

- **profile**, over a test or benchmark, runs it and takes one profile:
  CPU, memory, blocking or lock contention. Nothing is left in the project.
- **Go: Profile a Running Program…** asks a program that imports
  `net/http/pprof` for a profile: CPU for as long as you say, memory in
  use, allocations, goroutines, blocking or lock contention.
- **Go: Open a Profile…** opens a file that Go or another tool wrote. The
  save button writes one that `go tool pprof` reads.

The line under the list says what the numbers are. CPU time is not time on
the clock: two busy cores add up to two seconds a second, and waiting does
not count. Memory is estimated from a sample of the allocations.

### Changing the paused program

- Double-click a variable (or right-click it, **Set Value…**) to give it a
  new value.
- In a Go program, `call double(21)` in the Debug Console, or Debug: Call
  Function…, calls a function of the program from the top frame. Every
  goroutine runs until it returns, so it can reach a breakpoint; Continue
  then finishes the call. A function the program never uses is not in the
  build and cannot be called.
- When a call does not come back, **Pause** interrupts it in a program you
  attached to. In one started with Debug it does so with extended Go debugging
  on (see below); without it, only Stop ends the call.
- Right-click a breakpoint, **Hit count…**, to stop only on some of its
  hits: `== 5` on the fifth, `> 5` on each after it, `% 5` on every fifth.

### Attaching to a running Go program

**Attach to Process…** in the Run and Debug view (or Debug: Attach to a
Running Go Program…) lists the Go programs that run, those with the most
debug information first. Pick one and debug it as if Debug had started it.
**Wait for a Program to Start…**, at the end of the list, attaches to the
next program that starts with the name you give.

**Shift+F5** detaches: the program runs on without the debugger. To end it
too, use Debug: End the Attached Program….

- Build the program with `go build -gcflags='all=-N -l'` to see every
  variable. `go run` leaves the debug information out, so a program
  started with it cannot be debugged this way.
- On Linux the system may refuse. Many distributions let a debugger attach
  only to programs it started; the editor then shows the command that
  allows it.

### Debugging Go on another machine

Start the program there under a headless Delve:

```
dlv exec ./app --headless --accept-multiclient --listen=127.0.0.1:2345
```

then use **Debug: Connect to a Running Delve…** and give its address.
**Shift+F5** removes your breakpoints and leaves the program running. A
Delve started without `--accept-multiclient` serves one session only, and a
program it started ends with it; the editor says so when it connects.

The editor finds the program's sources in your project by itself. If your
breakpoints stay hollow, add a Go launch in Project Settings that says
which folder here is which folder there.

Delve's port has no password, and whoever reaches it can run anything as
that user. Keep it on `127.0.0.1` and reach it through SSH:
`ssh -L 2345:127.0.0.1:2345 host`.

### More ways to debug Go

- **Debug: Debug a Go Binary…** debugs a program that is built already,
  with the arguments and environment of the project's run profile.
- **Debug: Open Go Core Dump…** shows a program as a core dump kept it: its
  goroutines, stacks and variables. It asks for the dump, then for the
  program that made it. Nothing runs, so there is no stepping and no
  calling.
- **Goroutines…** in the Threads panel hides the runtime's own goroutines,
  lists only those at a place in your code, or names them by their pprof
  labels. It stays for later sessions.
- A result with fields or elements opens in the Debug Console while the
  program stays at that stop. `dlv help` there lists what else Delve can
  do, such as `dlv examinemem` to read memory.
- A Go launch in Project Settings can also debug the programs it starts.
  Give a regular expression for their command lines.

### Extended Go debugging

These need Delve in its server mode. A program you attached to has it
already. For programs started with Debug, turn on **Extended Go debugging** in
Settings, or accept when the editor offers it.

- **Debug: Write a Core Dump…** saves the paused program's memory to a file
  that Open Go Core Dump… opens. The file holds everything the program had
  in memory, passwords included, and can be gigabytes. The program waits
  until it is written; the toolbar shows how far it is and cancels it.
- Right-click a line number's margin, **Jump Here Without Running the Lines
  Between**, or use **Debug: Jump to Cursor**, to go on from another line of
  the function the program is paused in. It needs Delve 1.27.2. Go works
  some values out as it builds, so a variable can still get the value the
  skipped lines would have led to. A jump from or to the `func` line is
  refused, as it would crash the program.
- Right-click a channel under Variables, **Show Goroutines Waiting on It**,
  to list them in the Threads panel.

A launch that also debugs the programs it starts does not use this mode.

### Several programs at once

A frontend and its backend, or a server and its client, often need to be
debugged together. In **Project Settings, Debug launches**, add a launch
for each program (a language's debugger, or a debugger command, with a
run profile), then a **compound** that ticks them, and set
**Debug (Ctrl+F5) starts** to the compound. Debug then starts them side by
side. **Debug: Start…** starts any one of them next to what is already
running.

The debug toolbar has a session picker while more than one runs. Variables,
watches and the Debug Console show the session picked there, and a session
that stops comes forward by itself. Threads lists the threads of every
paused session, with a Session column; double-click one to switch to it.
**Shift+F5** stops them all, and the button next to the picker stops just
the one shown.

### Arranging the panels

Every panel in the bottom panel can float. Click **Float in a Window** at
the right of its bar, and it opens over the editor; move it by its title
and resize it from a corner. Drag its tab onto another window to put them
together, or onto the bottom panel to dock it again. A floating window can
be hidden and comes back with its tab or its shortcut. With the terminal
floating, Ctrl+` opens and closes it with the bottom panel. Drag the bottom
panel's tabs to reorder them. The layout is kept for next time.

### Debugging something other than Go

Out of the box, Debug is for Go. Other languages get a debugger from an
extension. The C/C++ extension, for instance, builds your solution, CMake or
Makefile project and debugs its startup project with GDB or LLDB. In a very
large program LLDB reads debug symbols as they are needed and looks for a
breakpoint only in the module its file is built into, where it can tell;
the extension's settings change that.

For anything else, open **Project Settings, Debug (Ctrl+F5)**. Every field you
leave empty keeps the normal behaviour, so fill in only what you need:

| Field | For example |
|---|---|
| Debugger | `gdb-multiarch -i dap`, any program that speaks the Debug Adapter Protocol |
| Mode | Launch the program, or Attach to one already running |
| Attach to | `localhost:1234` |
| Program | `${workspaceFolder}/build/kernel.elf`, or Browse… for it |
| Build before debugging | `make kernel` |

Attach is how you debug something the editor did not start. QEMU is a good
example: start it with `-s -S` in the terminal, and it waits for a debugger
on port 1234. Set Mode to Attach, Attach to `localhost:1234`, Program to
your ELF file with its symbols, and press Ctrl+F5. A gdbserver on a board works
the same way.

LLDB can also attach to a program already running on your machine by its
name: add a launch with the language `cpp`, Mode Attach and the program's
path, and leave Attach to empty. One copy of it has to be running.
[project-file.md](project-file.md#launches-and-compounds) has an example.

These fields are used by Ctrl+F5, F10 and every Debug button. To keep more than
one setup, such as one for the kernel and one for a tool next to it, add
them as named launches instead; see
[Several programs at once](#several-programs-at-once).

## Git, the light way

BMEditor reads git; it does not try to replace your git client. Commit,
branch, pull and push with GitHub Desktop, the command line, or whatever you
already use. What BMEditor gives you is the view while you code:

- **Change marks** beside the line numbers for added, changed and deleted
  lines. Click one to see the diff against the last commit, where you can
  keep each change or put it back.
- **Show Changes vs HEAD** from the palette does the same for the whole file.
- **The Explorer** colours changed files and the folders above them.
- **The branch in the status bar** is a button: click it for a list of every
  changed file, and pick one to open it on its diff.

### Merge conflicts

When a merge leaves conflicts, the conflicted files are red in the Explorer,
and so is every folder above them, even folded. Open one and each conflict
is laid out the way VS Code does it: your side (current) in olive, the
incoming side in sea-glass, and above it three choices: **Accept Current**,
**Accept Incoming** and **Accept Both**. Pick one, or edit the text yourself.
Once the markers are gone, save, and mark the file as resolved in your git
client.

## The terminal

**Ctrl+\`** opens a terminal in the bottom panel. It is a real one, running
your own shell (PowerShell on Windows), and you can open several.

- **Ctrl+Shift+C** copies, **Ctrl+Shift+V** or a **right-click** pastes.
  Ctrl+C is still the interrupt, as it should be.
- **Ctrl+click** a URL to open it in the browser.

## Coding agents

Press **Ctrl+Shift+C** to open your coding agent in the side panel. It starts
in your project folder, so it sees your code. There are three to choose from.
Click the name at the top of the panel, or pick one in Settings, under
Assistant:

| Agent | What it needs |
|---|---|
| **Claude Code** | the `claude` command |
| **GitHub Copilot CLI** | the `copilot` command (`npm install -g @github/copilot`) and a Copilot plan |
| **OpenCode** | the `opencode` command, which BMEditor offers to install. It uses its own login, or the provider, model and key you give it in Settings |

On Windows they run natively, or in WSL if that is where you have them.

When the agent asks to change a file, the file opens with the change as a
diff, and you accept or reject it before it is made. With Claude Code and
Copilot CLI you decide on each change; an OpenCode edit is accepted or
rejected as a whole. In Settings you can have the diffs in a window of their
own, or leave them in the agent's terminal.

There are a few ways to hand the agent something. These carry the name of
the agent you chose, such as Fix with Copilot:

- Select code and press **Ctrl+Alt+K**, or click the **Ask** button that
  appears beside the selection. The code goes into the agent's prompt with
  its file and line numbers, and waits there for your question.
- **Fix with** the agent in the light bulb, on a line with an error.
- **Ask** it **about this Stop** while debugging.

The agent can also work the editor itself. In Settings, under Assistant, turn
on **Let the assistant use the debugger** and **Let the assistant use
Docker**, then restart the agent in its panel. It can then set breakpoints,
start and step a session, read variables, record what the program runs and
break on a function or a value, or run docker commands in your project, and
you watch every step happen in the editor. It can also read the Output panel
and change the project's settings the way Project Settings does. Whether it
asks you before it uses these tools is up to the agent's own permissions.

### Copilot suggestions while you type

GitHub Copilot can suggest code in the editor too, whichever agent is in the
side panel. In Settings, under Copilot, turn on **Suggest while typing**,
download its language server and sign in. A suggestion shows in grey: **Tab**
takes it, **Ctrl+Right** takes its next word and **Esc** dismisses it.
**Alt+\\** asks for one. Copilot sends the code you edit to GitHub.

## Docker

**Ctrl+Shift+D** opens Docker in the side panel. Containers are grouped by
their compose project. From there you can start, stop, restart and remove
them, follow their logs, open a shell inside one, run an image, build the
project's Dockerfile, and bring any compose file in the project up or down.
It needs the docker CLI and a running daemon.

## Make

If the project has a Makefile, a **Make** menu appears in the top bar with
its targets. A `## description` comment after a target shows as its
description. A target runs into the Output panel.

## Previews

Three kinds of files can be shown rendered, beside the source or instead of
it. Use the buttons at the top right of the editor, or **Ctrl+Shift+V**:

- **Markdown**, with highlighted code blocks and the folder's images.
  Markdown files open side by side by default.
- **HTML pages**, with their CSS, scripts and images, in a sandbox that keeps
  their scripts away from the editor.
- **OpenAPI and Swagger specs** in YAML or JSON, drawn by Swagger UI. A file
  counts as one as soon as it starts with `openapi:` or `swagger:`.

All three update as you type.

A **PDF** opens as its pages, up to 256 MB. Ctrl+wheel zooms, and a button
fits the page to the pane. Text can be selected and copied. Scripts inside
the PDF never run, and its links and form fields do nothing.

## Extensions

Other languages and tools come as extensions. Open **Extensions**
(Ctrl+Shift+X) and install one from:

- a **git repository** on any server, typed in the box, such as
  `github.com/someone/bmext-lua`, with `#v1.2.0` for a version;
- a **folder** or a **.zip**, picked with the buttons next to the box.

Reload the window when asked, and the extension is live. **Update** fetches
it again from the same place.

First-party extensions are in
[BMEditorExtensions](https://github.com/Cn8001/BMEditorExtensions).

Some views can leave the editor's window. The C/C++ extension's Solution
Explorer sits beside the files, or in a window of its own that you can keep
on another screen: turn that on in **Settings**, on the extension's page.

An extension can add a language with its highlighting and language server, a
debugger, settings, project templates, and panels and commands of its own.
When a language's server can format, Shift+Alt+F formats its files with the
tab's indentation, and the extension can have them formatted on save too.
Extensions are written by other people and run on your machine, so install
the ones you trust.

Want to write one? See [extensions.md](extensions.md).

## Settings

**Settings** (Ctrl+,) are yours, for every project:

| Setting | |
|---|---|
| On save, fix imports and format Go files | goimports and gofmt |
| Tab size, Insert spaces | Go always uses tabs |
| Font size | for the editor and the terminals; Ctrl+= and Ctrl+- zoom too |
| Show the splash at start | |
| Go checks | how much of what gopls finds shows; see Writing Go |
| Assistant | the agent in the side panel, where its edits show, and whether it may use the debugger and Docker; see Coding agents |
| Copilot | suggestions while you type; see Coding agents |
| Each extension's settings | API keys and the like; secrets stay out of the window |

**Project Settings** (Ctrl+Shift+,) belong to the project and are saved in
its `.bmproj`:

| Field | |
|---|---|
| Name, Kind | |
| Run (F5): program | for Go, one of the project's main packages, or Automatic |
| Run (F5): profile | Default, or a run profile; see Running and testing |
| Run (F5): program arguments | quotes group words: `--name "Ada Lovelace"` |
| Run (F5): build flags | `-tags=desktop,production`, for go run and the debugger |
| Run (F5): environment | one `KEY=value` per line |
| Run (F5): working folder | a profile's own, such as `${workspaceFolder}/testdata` |
| Go checks | wins over the same setting in Settings |
| Debug (Ctrl+F5) | the debugger, mode, attach address, program and build; see Debugging |
| Extensions' project settings | they win over the same setting in Settings |

Each setting shows as what it is: a checkbox, a dropdown, or a path with
buttons to pick a file or a folder. A setting that Settings has too offers
**Global setting**, which leaves it to Settings.

Only what the project needs is shown. An extension's settings appear when
the project is one of its kinds or holds files of its languages, so a C++
project with C# tools in it gets both; a Go project leaves out Debug,
since Delve needs no setup. A setting that already has a value always
shows. The rest are under **Show more** at the bottom, and are kept as they
were when you save.

There is also a JSON view of the whole project file, checked when you save.
[project-file.md](project-file.md) lists every key it can hold.

Settings, recent projects and extensions live in `%AppData%\bmeditor` on
Windows and `~/.config/bmeditor` on Linux.

## Keys worth learning

| Keys | |
|---|---|
| Ctrl+Shift+P | everything else |
| Ctrl+P | go to file |
| Ctrl+Shift+F | find in files |
| F12 / Shift+F12 | definition / usages |
| F2 | rename |
| Ctrl+. | quick fix |
| Shift+Alt+F | format |
| Ctrl+D | select the next match too |
| Alt+Up / Alt+Down | move the line |
| Ctrl+/ | comment, or uncomment |
| Ctrl+K Ctrl+C / Ctrl+K Ctrl+U | comment / uncomment |
| F5 / Shift+F5 | run, or continue when paused / stop |
| Ctrl+F5 | debug |
| F9 | breakpoint |
| F10 / F11 / Shift+F11 | step over / into / out |
| Ctrl+Alt+C / Ctrl+Alt+H | call stack / threads |
| Ctrl+Shift+B | build |
| Ctrl+\` | terminal |
| Ctrl+J / Ctrl+B | bottom panel / sidebar |
| Ctrl+Shift+C / Ctrl+Shift+D | coding agent / Docker |
| Ctrl+Alt+K | send the selection to the agent |
| Ctrl+, / Ctrl+Shift+, | settings / project settings |

## About and licences

**About**, in the project menu, shows the version and what BMEditor was
built with. Its **Third-party licences** tab lists every package inside
BMEditor, and each opens to its full licence. The terms of use are in
[terms.md](terms.md).
