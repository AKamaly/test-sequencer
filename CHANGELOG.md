# Changelog

## 0.1.3 (2026-12-15)

- Windows fixes, contributed by cophitho: batch files (`.bat`/`.cmd`) launch through `cmd.exe`;
  Abort and timeouts stop the whole process tree (`taskkill /T`); batch arguments containing `"`, `%`
  or a line break are refused before launch, so they cannot inject a second command; the Deployment
  Utility treats names that differ only in case as one file for a Windows station.

## 0.1.2 (2026-12-15)

- The TestFlow Agent moved to TestFlow's web app. The TestFlow Agent button opens it in your browser; the
  in-app agent pane and the Specifications pane are removed, and the app no longer needs a TestFlow sign-in.
- The repository history starts fresh at this version.

## 0.1.1 (2026-12-14)

- Auto-update: Windows and Linux (AppImage) update themselves from GitHub releases; macOS shows
  when a new version is out and opens the download page. Help > Check for Updates.
- Two example sequences on the Start screen, running on simulated instruments.
- `sq-convert` is built with the other command line tools; `npm run sq-*` runs them.
- Windows fixes: Windows short (8.3) path names in the git pane; the .NET host test build no
  longer races with itself.
- Installer file names have no spaces.

## 0.1.0 (2026-12-14)

First public release. Alpha.

- Sequence Editor: docking layout, Insertion Palette, steps grid, Step Settings, Variables,
  Types, Workspace, Find/Replace and Smart Rename, Station Options and the editor dialogs.
- Files: TestStand XML `.seq` read and write without loss (2019 and 2026 layouts), INI read,
  binary `.seq` through NI's converter or the TestFlow add-on, workspaces, station files,
  Users.ini, `sq-convert`, translators, `.tfseq`.
- Engine: the 37-action step execution order, the expression language with all 84
  functions, flow control, sequence calls (local, new thread, new execution, remote),
  callbacks, Sequential, Parallel and Batch process models, model plug-ins, debugging,
  profiler, crash recovery.
- Step types: tests, actions, Property Loader, synchronization, database, data streams,
  instrument class steps over SCPI, switching, custom step types.
- Adapters: Python, .NET, C/C++ DLL and CVI, ActiveX/COM, LabVIEW via LabFlow, SCPI,
  executable.
- Results: Execution window, HTML/XML/ATML/text/PDF reports, database logging in the
  default schema, offline results.
- Station: users and privileges, environments, localization, Tools menu, Simple and
  Full-featured operator interfaces, gRPC API with TypeScript, .NET and Python clients.
- Tools: Sequence Analyzer, diff and merge, documentation, git pane, Deployment Utility.
- TestFlow Agent pane and Specifications pane (moved to TestFlow's web app in 0.1.2).
