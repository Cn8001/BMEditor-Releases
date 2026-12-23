# The project file

A project's settings are kept in a `.bmproj` file in its root folder, the
way a `.sln` sits beside a solution. Opening the file opens the folder. It
is plain JSON, meant to be committed, so everyone who clones the project
runs and debugs it the same way.

You rarely write it by hand: **Project Settings** (Ctrl+Shift+,) edits it,
and its **Code** view shows the whole file. This page is for reading one,
reviewing a change to it, or writing it yourself.

```json
{
  "name": "Ascdii",
  "kind": "go",
  "run": {
    "program": "./cmd/editor",
    "args": "--level \"First Steps\"",
    "buildFlags": "-tags=desktop",
    "env": ["LOG_LEVEL=debug"],
    "profile": "Player",
    "profiles": [
      {
        "name": "Player",
        "program": "./cmd/player",
        "buildFlags": "-tags=window",
        "cwd": "${workspaceFolder}/testdata"
      }
    ]
  },
  "settings": {
    "cpp.buildSystem": "cmake"
  }
}
```

Only `name` and `kind` are needed. Leave out what you do not use: an empty
field keeps the editor's normal behaviour.

## Top level

| Key | |
|---|---|
| `name` | the project's name, at most 64 characters; spaces are fine |
| `kind` | `go`, `empty`, or a kind an extension adds, such as `cpp`. A kind no installed extension knows opens as `empty` |
| `run` | how Run (F5) and Debug (Ctrl+F5) start the program; see below |
| `debug` | a debugger of your own instead of the language's, and named launches; see below |
| `goChecks` | how much of what gopls finds shows: `errors`, `bugs`, `standard` or `all`. Left out, each person's own setting applies (after BMEditor 0.2.1) |
| `settings` | extensions' settings for this project; see below |

## run

How the program starts. In Project Settings these are under **Run (F5)**,
for Go projects.

| Key | |
|---|---|
| `program` | the main package to start, as a folder of the project: `./cmd/api`. Empty picks the open file's package, the root's, or asks |
| `args` | the program's arguments, as one line. Quotes group words: `--name "Ada Lovelace"`. Nothing is expanded, so `$HOME` stays as written |
| `buildFlags` | `go build` flags, written like `args`: `-tags=desktop,production`. `go run` and the debugger's build both get them (BMEditor 0.1.12) |
| `env` | environment variables, `["KEY=value", ...]`, added to the editor's own |
| `profile` | the run profile Run and Debug use, by name. Empty is these options themselves, shown as Default (0.1.12) |
| `profiles` | the run profiles; see below (0.1.12) |

### Run profiles

A profile is another way to run the same project, such as a game's player
instead of its editor, as Visual Studio's launch profiles. Pick one in the
Run menu or in Project Settings, and it is saved as `profile`.

| Key | |
|---|---|
| `name` | how the Run menu shows it; at most 64 characters, unique, without spaces around it |
| `program`, `args`, `buildFlags` | as in `run`; each one set takes the place of the project's own |
| `env` | added to the project's `env`; a key set in both takes the profile's value |
| `cwd` | the folder the program starts in, such as `${workspaceFolder}/testdata`. Empty starts it in its module's root. Run needs it inside the module; Debug takes any folder |

## debug

What Debug uses instead of the language's debugger. For Go you need none of
it: Delve is built in. This is for the rest, such as a kernel under QEMU or
a board with gdbserver.

| Key | |
|---|---|
| `command` | a program that speaks the Debug Adapter Protocol, with its arguments: `gdb-multiarch -i dap` |
| `mode` | `launch` (the default) starts the program; `attach` connects to one already running |
| `target` | where `attach` connects: `localhost:1234` |
| `program` | the file debugged, with its symbols: `${workspaceFolder}/build/kernel.elf` |
| `prepare` | a command run before each session, to build what is debugged: `make kernel`. If it fails, the session does not start |

```json
"debug": {
  "command": "gdb-multiarch -i dap",
  "mode": "attach",
  "target": "localhost:1234",
  "program": "${workspaceFolder}/build/kernel.elf",
  "prepare": "make kernel"
}
```

### Launches and compounds

To keep several ways to debug, or to debug two programs at once, name them
(BMEditor 0.2.0). In Project Settings they are under **Debug launches**.

| Key | |
|---|---|
| `launches` | named ways to debug; see below |
| `compounds` | groups of launches that start side by side: `{ "name": ..., "launches": [names] }` |
| `start` | the launch or compound Debug starts, by name. Empty uses the fields above |

A launch has a `name` and the same keys as `debug` itself (`command`,
`mode`, `target`, `program`, `prepare`), plus:

| Key | |
|---|---|
| `language` | which language's debugger to start when there is no `command`: `go` for Delve, or a language an extension debugs |
| `profile` | the run profile it takes its program, arguments and environment from |

```json
"debug": {
  "launches": [
    { "name": "Server", "language": "go", "profile": "Server" },
    { "name": "Client", "language": "go", "profile": "Client" }
  ],
  "compounds": [
    { "name": "Server and client", "launches": ["Server", "Client"] }
  ],
  "start": "Server and client"
}
```

A launch can attach to a program that is already running. With the C/C++
extension's LLDB, `program` is enough to find it, while one copy of it runs:

```json
"debug": {
  "launches": [
    { "name": "Attach", "language": "cpp", "mode": "attach", "program": "C:/Games/Editor.exe" }
  ]
}
```

With `"language": "go"`, `program` is the running program's name or full
path. The launch asks which one when several run, and waits for it to start
when none does. Without `program` it lists the Go programs that run. With a
`target`, such as `localhost:2345`, it connects to a Delve that already runs
there (`dlv --headless`).

A launch with `"language": "go"` also takes:

| Key | |
|---|---|
| `program` | a package folder, a `.go` file, or a program built already, which is then debugged as it is |
| `followExec` | a regular expression: programs the debugged one starts are debugged too when their command line matches; `.*` for all |
| `substitutePath` | where the sources were when the program was built elsewhere: `[{ "from": "${workspaceFolder}", "to": "/build/app" }]` |

Use `language` here rather than `"command": "lldb-dap"`: a command of your
own starts the debugger without what the extension sets up for it.

Names are unique across launches and compounds, at most 64 characters.
**Debug: Start…** in the command palette starts any of them.

## settings

Extensions' settings for this project, by `extension.key`, every value a
string: `"cpp.buildSystem": "cmake"`, `"cpp.tests": "true"`. Which keys
there are is up to each extension, and Project Settings shows them under
the extension's name. A setting that Settings has too wins here when it is
set, and is left to Settings when it is left out.

## Variables

`${workspaceFolder}` is the project's folder. It can be used in
`debug.program` and a profile's `cwd`, so the file works on every checkout.
Other paths are written relative to the project folder, with forward
slashes.

## Checked when it is saved

Every key is checked: one that is misspelt or unknown is an error, not
ignored. So are a `program` outside the project, an unclosed quote in
`args` or `buildFlags`, an `env` entry that is not `KEY=value`, two
profiles with the same name, and a `profile` that names none of them. For
debug launches: a launch with neither `command` nor `language`, a compound
that names a launch that does not exist or names one twice, and a `start`
that names nothing. The Code view says which, and nothing is saved until
it is fixed.

## Not in this file

How you left the editor, such as the open tabs, is kept in `.bmeditor` in
the same folder, apart from the settings. It is yours alone, and the
editor adds it to the project's `.gitignore`.
