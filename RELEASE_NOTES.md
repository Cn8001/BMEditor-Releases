# BMEditor 0.1.10

## New

- Select several files and folders in the Explorer. Ctrl+click (Cmd+click
  on macOS) adds a row, and takes it out again when it is already
  selected; Shift+click selects every row from the last one clicked.
  Delete removes them all after one question, and dragging one of them
  moves them all.
- New Project can put Karpathy's coding guidelines in the project's
  CLAUDE.md, for every kind of project: think before coding, keep it
  simple, change only what was asked, and check the work against a goal.
  They come from andrej-karpathy-skills (MIT).
- Shift+Alt+F formats any language whose language server formats, with
  the tab's indentation.
- For extension writers:
  - `api.debug.start` starts a debug session with the arguments the
    extension works out itself, after its own build.
  - `api.lsp.request` and `api.lsp.on` reach a language's server for its
    own requests and notifications, such as clangd's switchSourceHeader
    and inactiveRegions.
  - `formatOnSave` formats the extension's languages before they are
    saved.
  - A project kind's `detectIf` tells a folder by what a file in it holds,
    such as a `.sln` of C++ projects from one of C# projects.

## Improved

- Languages of one extension that use the same language server share one
  process: a single clangd serves both C and C++, with one index.
- C and C++ macros are coloured as constants, and a C++ concept as a type.
- A file stays open in its language server for as long as its tab is
  open. Switching tabs no longer makes clangd parse a big C++ file again,
  with its colours gone until it is done.
- When a slow language server runs out of time colouring a file, the
  editor asks it again.
- The status bar keeps a narrower slot for a server's progress, and the
  items beside it no longer move when the work ends.

## Fixed

- Accepting or rejecting an assistant's edit no longer closes a file you
  had open yourself; only a tab the edit opened closes.
- Completion in an `#include` line shows file and folder icons.
- Completions no longer open by themselves inside C and C++ comments.
- The Explorer's Files switch stays inside a narrow sidebar instead of
  running over the editor.
