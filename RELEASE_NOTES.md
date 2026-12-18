# BMEditor 0.2.0

This one closes the 0.1 family. The 0.1 releases made BMEditor an editor
you can work in every day. 0.2 starts with a debugger that does more than
stop: a profiler that shows where the time goes and what runs,
breakpoints on functions and on values, and two programs debugged side by
side.

## New

- A profiler, built on the debugger, so it works with any language that
  has one. Press Record in the Recording panel (or Debug: Record What
  Runs), use the program, then stop. You get a call tree, the functions
  sorted by their own time so the bottlenecks come first, and the threads
  with what each ran and when it started. It also answers "what runs when
  I click this?". Record the program while it sits idle first, and that
  work is left out of the next recording.
  - Export a recording to a file and open it again later, or export it as
    folded stacks for flame graph tools such as speedscope.
  - Pick the sessions and threads to record, when you only care about a
    few.
  - Over each function the editor shows who calls it, its time in the last
    recording, and on request how many times it is called and from where.
- Function breakpoints. Debug: Add Function Breakpoint… suggests the
  project's functions as you type, so you do not have to spell a name the
  way the debugger wants it.
- Break when a value changes. Right-click a variable or a watch, or use
  the button that shows on hover, to stop when it is written, read or
  touched.
- Several debug sessions at once. Name launches and group them as
  compounds in Project Settings, and F5 starts them together. Stop ends
  them all, and each one can also be stopped alone. Threads and Call Stack
  show every session, and a stop brings its session forward.
- Floating panels. Any bottom panel, including the debugger's and those
  extensions add, can float in its own window over the editor. Drop a tab
  on another window to join them. A window can be hidden and brought back,
  and the layout is kept.
- Go to Declaration and Show Type Hierarchy, when the language server
  offers them.
- Claude Code can read the Output panel and the Debug Console, change the
  project's settings, record a program, set function and value
  breakpoints, and pick which debug session it works on.
- For extension writers: `api.ui.prompt` and `api.ui.ask` for an
  extension's own tree, and `api.session.renamed` and `api.session.close`
  to keep tabs in step when it moves or deletes files.

## Improved

- Search in all files is much faster on large projects: 224k files went
  from 22 seconds to under 5 on Windows. Results show as they are found,
  a new search cancels the old one, and a progress bar shows how far it
  got.
- Variables load when you open them, and long lists scroll smoothly, so a
  map or slice with thousands of items opens at once.
- Completion inserts a macro's parameters with Tab between them, shows a
  constructor as a call, and asks the server again as you type when its
  list was cut short.
- The signature hint has buttons to switch between overloads.
- F5, F10 and the Debug buttons use the project's own debugger when the
  project file names one.
- The bottom panel's tabs can be reordered, and the order is kept.

## Fixed

- A recording no longer freezes a program that loads a lot of symbols.
  A sample that holds the program over three seconds ends the recording
  and says why.
- Recording no longer stops the program when the debugger reports the
  pause as an exception.
- Ctrl+click while the language server is still starting no longer opens
  every queued click at once later.
- Clicking an `#include` opens the header.
- Git no longer fails on files inside a submodule.
- A hover with both docs and an error scrolls instead of spilling out of
  its box.
- A long path in a toast's title wraps instead of running out of it.
- Deleting files asks with a plain confirm dialog, without a filter box.
- The terminal's selection is easier to see.
