// The site introduces BMEditor; the guides in docs/ explain it, the version
// comes from RELEASE_NOTES.md and the extensions from their catalog, both
// read when the site is built.
import release from "virtual:release";

export const repo = "https://github.com/Cn8001/BMEditor-Releases";
export const extRepo = "https://github.com/Cn8001/BMEditorExtensions";
export const version = release.version;
export const images = release.images;
export const guide = (anchor = "") => `${repo}/blob/master/docs/guide.md${anchor ? `#${anchor}` : ""}`;
export const download = (file: string) => `${repo}/releases/latest/download/${file}`;

export interface Shot {
  src: string;
  label: string;
  alt: string;
}

export interface Feature {
  id: string;
  title: string;
  body: string[];
  keys?: [string, string][];
  shots?: Shot[];
  link: string;
}

export interface Group {
  title: string;
  features: Feature[];
}

export const groups: Group[] = [
  {
    title: "Write",
    features: [
      {
        id: "go",
        title: "Go, ready to go",
        link: guide("writing-go"),
        body: [
          "gopls starts as soon as you open a .go file: completion that writes the import for you, hover docs, errors as you type, rename across the project and quick fixes.",
          "Saving runs goimports and gofmt. Run, build, test and vet are a key away, with run test and debug test links over every test function.",
          "You choose how much of what gopls finds shows, from errors only to everything, for yourself or for one project. Problems can hide warnings or hints, or ignore one kind for good.",
        ],
        keys: [["F5", "Run"], ["Ctrl+Shift+B", "Build"], ["F2", "Rename"], ["Ctrl+.", "Quick fix"]],
        shots: [{ src: "img/editor.png", label: "Editor", alt: "BMEditor with a Go file open, the Explorer and the status bar" }],
      },
      {
        id: "claude",
        title: "Coding agents",
        link: guide("coding-agents"),
        body: [
          "Claude Code, GitHub Copilot CLI or OpenCode runs in the side panel, in your project folder. When it wants to change a file, the change opens as a diff, and you accept or reject it like a review.",
          "Select code and ask about it, fix an error from the light bulb, or ask about a debugger stop. If you allow it, the agent can also use the debugger and Docker while you watch.",
          "GitHub Copilot can suggest code while you type too, whichever agent you use.",
        ],
        keys: [["Ctrl+Shift+C", "Open the agent"], ["Ctrl+Alt+K", "Ask about the selection"]],
        shots: [{ src: "img/claude.png", label: "Review", alt: "Claude Code in the side panel with a proposed change shown as a review" }],
      },
      {
        id: "previews",
        title: "Live previews",
        link: guide("previews"),
        body: [
          "Markdown, HTML pages and OpenAPI or Swagger specs rendered beside the source or instead of it, updating as you type.",
          "HTML runs in a sandbox that keeps its scripts away from the editor; specs are drawn by Swagger UI. PDFs open in the editor too, with zoom and selectable text, and their scripts never run.",
        ],
        keys: [["Ctrl+Shift+V", "Toggle the preview"]],
        shots: [
          { src: "img/preview.png", label: "Markdown", alt: "README.md beside its live Markdown preview, with a rendered table" },
          { src: "img/openapi.png", label: "OpenAPI", alt: "openapi.yaml beside its Swagger UI preview, with three routes and a schema" },
        ],
      },
    ],
  },
  {
    title: "Run and fix",
    features: [
      {
        id: "debug",
        title: "Debugger",
        link: guide("debugging"),
        body: [
          "Ctrl+F5 starts Delve for Go. Breakpoints can have a condition, log a message, stop on a function by name or stop when a value changes. When the program stops, each variable's value is written at the end of its line.",
          "In Go, attach to a program that runs already, call its functions while it is paused, open a core dump, or connect to a Delve on another machine. Detach, and the program runs on.",
          "A frontend and its backend can be debugged side by side, started together by one key. Other debuggers plug in too: the C/C++ extension brings GDB and LLDB, and Project Settings can attach to something already running, like QEMU.",
        ],
        keys: [["Ctrl+F5", "Debug"], ["F9", "Breakpoint"], ["F10", "Step over"], ["F11", "Step into"]],
        shots: [{ src: "img/debug.png", label: "Debugging", alt: "A Go program stopped at a breakpoint with variable values written in the code" }],
      },
      {
        id: "profiler",
        title: "Profiler",
        link: guide("profiling-where-the-time-goes"),
        body: [
          "Press Record, use the program, stop. You see which functions take the time, who calls them and what each thread was doing, with the bottlenecks on top.",
          "It works through the debugger, so any language with a debugger can be profiled. Save a recording to compare later, or export it for flame graph tools.",
          "Go has pprof profiles as well: CPU, memory and lock contention of a test, a benchmark or a live program, without pausing it.",
        ],
        shots: [{ src: "img/profiler.png", label: "Recording", alt: "The Recording panel with functions sorted by their own time" }],
      },
      {
        id: "docker",
        title: "Docker",
        link: guide("docker"),
        body: [
          "Containers grouped by their compose project, next to your code. Start, stop and remove them, follow their logs, open a shell inside one, and bring any compose file up or down.",
        ],
        keys: [["Ctrl+Shift+D", "Open Docker"]],
        shots: [{ src: "img/docker.png", label: "Docker", alt: "The Docker view with containers grouped by compose project" }],
      },
      {
        id: "terminal",
        title: "Terminal and Make",
        link: guide("the-terminal"),
        body: [
          "A real terminal running your own shell, with copy, paste and clickable links, and as many as you like.",
          "If the project has a Makefile, a Make menu lists its targets, with the descriptions from their comments. CMake files are coloured, and their language server is one click away.",
        ],
        keys: [["Ctrl+`", "Terminal"], ["Ctrl+J", "Bottom panel"]],
        shots: [{ src: "img/terminal.png", label: "Terminal", alt: "The integrated terminal running go test" }],
      },
      {
        id: "git",
        title: "Git, to look at",
        link: guide("git-the-light-way"),
        body: [
          "Changed lines in the gutter, diffs, a list of what changed and merge conflicts you resolve right in the file.",
          "Committing is left to your git client, so nothing happens to your history behind your back.",
        ],
        shots: [{ src: "img/git.png", label: "Changes", alt: "Changed lines and a diff of a modified file" }],
      },
    ],
  },
  {
    title: "Anywhere",
    features: [
      {
        id: "remote",
        title: "Other machines",
        link: `${repo}/blob/master/docs/remote.md`,
        body: [
          "Open a folder in WSL, on a server or VM over SSH, on another Windows computer or inside a Docker container, from the same window.",
          "Terminals, Go, git, the debugger and your coding agent run on the other machine, next to the files. You install nothing there yourself.",
        ],
        shots: [{ src: "img/remote.png", label: "Connect", alt: "The dialog listing WSL distros, SSH hosts and running containers to connect to" }],
      },
      {
        id: "palette",
        title: "Feels like home",
        link: guide("keys-worth-learning"),
        body: [
          "The layout and keyboard shortcuts follow VS Code. The command palette has every command with its shortcut, and BMEditor updates itself.",
        ],
        keys: [["Ctrl+Shift+P", "Command palette"], ["Ctrl+P", "Go to file"], ["Ctrl+Shift+X", "Extensions"]],
        shots: [{ src: "img/palette.png", label: "Palette", alt: "The command palette open over the editor, with commands and their shortcuts" }],
      },
    ],
  },
];

for (const f of groups.flatMap((g) => g.features)) f.shots = f.shots?.filter((s) => release.images.includes(s.src));

export const allFeatures = groups.flatMap((g) => g.features);

// Display names in the catalog may still carry the repository prefix.
export const extensions = release.extensions.map((x) => ({
  ...x,
  title: x.displayName.replace(/^bmeditor-/, "").replace(/^./, (c) => c.toUpperCase()),
}));
