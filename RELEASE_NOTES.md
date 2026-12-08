# BMEditor 0.1.11

## Improved

- Project Settings shows each setting as what it is: an on/off setting as
  a checkbox, a choice as a dropdown, and a path with buttons to pick a
  file or a folder. A setting that also has a global value offers Global
  setting, so the project can always go back to it.
- Project Settings shows only what the project needs. An extension's
  settings appear when the project is one of its kinds or holds files of
  its languages, so a C++ project with C# tools in it gets both. The rest
  are one click away under Show more, and are saved as they were.
- A Go project's program to run is picked from a list of its main
  packages, and the program to debug has a Browse button. A program
  inside the project is written as `${workspaceFolder}/...`, so the
  project file works on every checkout.
- The Go version in the status bar shows only in a Go project or while a
  Go file is open.

## Fixed

- Opening a dialog closes the editor's Find and Replace panel.
- In New Project, Enter in the folder picker of a remote window no longer
  starts a clone into the old location, and Esc closes only the picker,
  not the dialog behind it.
- Esc in a list opened from the Extension Manager closes only the list,
  not the Extension Manager.
