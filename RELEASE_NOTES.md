# BMEditor 0.1.9

## New

- OpenCode joins Claude Code and Copilot CLI in the assistant panel: pick
  it in Settings, Assistant. It sees BMEditor as its IDE and shows each
  edit as a diff to accept or reject, as the others do. Use the providers
  you connected in OpenCode itself, or pick OpenCode Zen, OpenCode Go or
  your own provider with a model and API key in Settings.
- The OpenCode API key is kept in Windows Credential Manager, the macOS
  Keychain or the Secret Service, not in settings.json. A key an earlier
  version saved there moves over at start, and Settings warns while a key
  is still in plain text. A WSL or SSH host never stores it: the window
  hands it over while it is connected.
- Review assistant edits in a separate popup window: turn it on in
  Settings, Assistant. The popup has the language server's colouring and
  help, and its files close once every edit is accepted or rejected.
- Alt+\ asks Copilot for a suggestion in the file, even with suggestions
  while typing off and whichever assistant runs in the side panel.

## Improved

- Saving a setting that the running BMEditor server is too old to know
  now says so, instead of quietly dropping it.

## Fixed

- Moving through a list such as Open Folder or Go to File with the arrow
  keys scrolls it along, and the choice no longer jumps to the row where
  the pointer last was.
- Copilot shows Accept and Reject for a single edit too.
- Completions no longer open by themselves inside comments; Ctrl+Space
  still asks for them there.
- A completion such as `make(chan struct{})` keeps its arguments instead
  of being cut to `make()`.
- OpenCode in WSL reaches the editor's tools on Windows.
- Signing in to OpenCode, and listing its models, no longer hangs when
  BMEditor was started from a terminal.
- Listing OpenCode's models no longer leaves an OpenCode service running
  in the background.
