# BMEditor 0.2.1

The Go debugger grows up. It used to start a program and step through it;
now it also attaches to one that runs already, calls its functions, opens
core dumps and reaches a Delve on another machine. Go programs can be
profiled without stopping them, and PDFs open in the editor.

## New

- Attach to a running Go program. Debug: Attach to a Running Go Program…
  lists them, or waits for one to start. **Shift+F5** detaches and leaves
  the program running.
- Call a function of the paused program with `call double(21)` in the Debug
  Console, or Debug: Call Function….
- Set a variable's value with a double click, stop only on some of a
  breakpoint's hits (`== 5`, `> 5`, `% 5`), and see a panic's message and
  stack in the Debug Console. The first two work with any debugger that
  offers them.
- Go profiles. A profile link over tests and benchmarks, and Go: Profile
  Running Program… for one that serves `net/http/pprof`, show CPU time,
  memory, goroutines, blocking or lock contention in the Recording panel.
  The program is not paused for it. pprof files can be opened and saved.
- Debug a Go binary that is built already, or open a core dump to look at
  its goroutines, stacks and variables.
- Connect to a Delve that runs on another machine. The editor finds your
  sources by itself.
- Goroutines… in the Threads panel hides the runtime's own goroutines,
  filters them by place, or names them by their pprof labels.
- Extended Go debugging, a setting that is off by default, adds three more
  to programs started with F5: write a core dump, jump to another line of
  the function, and list the goroutines waiting on a channel. A program you
  attached to has them already.
- A Go launch can also debug the programs it starts.
- PDFs open in the editor, up to 256 MB. Zoom with Ctrl+wheel, fit the
  page to the pane, and select and copy text. Scripts inside a PDF never
  run.
- The Debug button has a menu to pick the launch F5 starts, as Run has for
  its profiles, and the button in Run and Debug names what it will start.
- Find in a file shows how many matches there are and which one you are on.
- **Ctrl+K Ctrl+C** comments the selected lines and **Ctrl+K Ctrl+U**
  uncomments them.

## Improved

- A text file over 8 MB can be opened, up to 256 MB: the editor says how
  large it is and asks first, where it used to call the file binary.
- A file keeps its scroll position when you switch tabs, and so does the
  Markdown preview.
- Long lines in a Markdown preview's code block scroll sideways.

## Changed

- Stop on an attached program now detaches, for every debugger, C and C++
  too. Debug: End the Attached Program… ends it.
