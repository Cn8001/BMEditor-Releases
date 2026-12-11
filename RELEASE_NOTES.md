# BMEditor 0.1.12

## New

- Call Stack and Threads windows, as in Visual Studio. They are in the
  bottom panel while a debug session runs, and the first stop brings up
  the Call Stack; Ctrl+Alt+C and Ctrl+Alt+H open them.
  - Call Stack lists the current thread's frames with Name and Location.
    Frames outside the project fold into [External Code]; a right click
    shows them, switches frame, copies the stack or asks Claude about a
    frame. A deep stack loads 40 frames at a time.
  - Threads lists every thread or goroutine with its ID, Name and
    Location, and has a search for programs with thousands of them. A
    double click or Enter makes one current: its stack, its line in the
    editor, and the steps move it.
  - While paused, the debug toolbar has Thread and Frame pickers.
  - Debug: Ask Claude about the Threads hands Claude where every thread
    waits, for deadlocks, leaks and races. With the debugger allowed in
    Settings, Claude Code can read the threads too, and the stack of any
    of them.
- A yellow arrow marks the line the program is on, and a green one the
  caller picked in the Call Stack, as in Visual Studio. They can be in
  different files.
- Just My Code, on by default. F10, F11 and Shift+F11 step through the
  project's code only, and a stop shows the project's line it came from.
  Debug: Turn Off Just My Code steps through everything.
- A frame whose source cannot be shown, such as assembly or a file that
  is not on this machine, opens a Source Not Found page instead of
  nothing.
- Files outside the open folder, such as Go's standard library or the
  module cache, open read-only when the debugger or Go to Definition
  leads there. Their tab has a lock.
- Run profiles: named ways to run the same project, as Visual Studio's
  launch profiles, such as a game's player instead of its editor. A
  profile sets its own program, arguments, build flags and working
  folder, and adds to the environment. Pick one in the Run menu or in
  Project Settings; Run and Debug use it.
- Build flags for Go, such as `-tags=desktop,production`, in Project
  Settings. `go run` and Delve both get them, so a program behind build
  tags runs and debugs.
- For extension writers:
  - `previews` show a tab rendered beside or instead of its text, with
    the Source, Split and Preview buttons and Ctrl+Shift+V, as the
    Markdown preview does. `api.ui.previewTab` switches between them.
  - A debugger's `entry` names where F10 and F11 stop, and `stdinArg`
    lets the Debug Console be the program's input.

## Improved

- F10 and F11 start the program and stop where it begins with every
  debugger, not only Delve: `main`, `wmain`, `WinMain` or `wWinMain`, past
  a C runtime's own main, or a script's first line.
- An extension's own Debug button, such as the C/C++ one that builds
  first, also stops on main after F10 or F11.
- The Debug button in Run and Debug names the run profile it starts.

## Fixed

- With gdb, F10 and F11 said they could not stop on main and left the
  breakpoint behind; they now stop there.
- A call stack that loaded after the program moved on no longer replaces
  the newer one.
- The project name's hint in the Explorer no longer stays on screen after
  the project closes.
- Project Settings stays in the middle of the window in its Code view.
