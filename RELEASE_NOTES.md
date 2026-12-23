# BMEditor 0.2.2

**F5 now runs your program and Ctrl+F5 debugs it.** It was the other way
round. This release also lets you decide how much Go and the Problems list
tell you, and CMake files get colours and a language server.

## Changed

- **F5** runs and **Ctrl+F5** debugs. While a program is paused, both
  continue it. Where there is nothing to run without a debugger, such as a
  PowerShell script, F5 still debugs.
- **F11** only steps into a function now. **F10** still starts the program
  and stops where it begins.

## New

- Go checks, in Settings, says how much of what gopls finds shows: errors
  only, likely bugs too, the standard set, or everything. A project can
  choose its own in Project Settings.
- Buttons over the Problems list hide errors, warnings, infos or hints. The
  eye on a row ignores that kind of problem in the project, and **ignored**
  brings it back.
- `CMakeLists.txt` and `.cmake` files are coloured. The status bar offers to
  download cmake-language-server for completion and help on hover; nothing
  is downloaded until you say so.
- Extensions can add items to the status bar.

## Improved

- The breadcrumbs scroll sideways with the mouse wheel when they do not
  fit, and show where the cursor is.
- The Explorer shows an extension's own icon for its files, as the tabs do.

## Fixed

- Attach to Process… is offered only in Go projects.
- The project kinds in Project Settings wrap instead of running out of the
  window.
