# TaskDen Project Context

## Project Overview
**TaskDen** (by WardenStack) is a standalone desktop utility designed to act as a local runner and configuration manager. It abstracts CLI execution into a GUI, allowing developers to configure, organize, and execute local scripts using version-controllable YAML files ("Tasks").

The project utilizes a **Workspace** (folder-based) paradigm similar to modern IDEs (VS Code, JetBrains).

## Package Manager
**This project uses yarn.** Always use `yarn` instead of `npm` for running scripts, installing dependencies, or executing tests.

## Current Status
This repository is currently in the **Active Implementation** phase. The core Electron-React architecture is built, featuring a three-pane layout, workspace management, YAML-based task parsing, and real-time execution feedback.

For the latest alignment between the implementation and requirements, refer to:
- **[docs/meeting-notes/product-alignment-meeting.md](docs/meeting-notes/product-alignment-meeting.md):** The latest product reconciliation report.
- **[docs/Implementation_Progress_Report.md](docs/Implementation_Progress_Report.md):** Detailed technical summary of the current build.

## Key Documentation
- **[docs/BRD.md](docs/BRD.md):** The Business Requirements Document. Contains the executive summary, business goals, scope, functional/non-functional requirements, and the technical stack overview.
- **[docs/UI.md](docs/UI.md):** The UI Specification. Details the layout structure (three-pane layout), component specifications (File Explorer, Monaco Editor, Console), and interaction design.

## Technical Vision (Inferred from BRD)
- **Application Framework:** Electron (Node.js backend, Chromium frontend).
- **UI Framework:** React with TypeScript.
- **Editor:** Monaco Editor (via `@monaco-editor/react`) for YAML editing with syntax highlighting.
- **Execution Engine:** Node.js `child_process.spawn` for asynchronous OS-level command execution.
- **Storage:** Local flat files (YAML) within the Workspace.

## Directory Structure
- `docs/`: Contains all foundational documentation.
  - `BRD.md`: Business Requirements.
  - `UI.md`: User Interface Specification.

## Usage for Gemini
When interacting with this project:
1. Refer to `docs/BRD.md` for technical stack and functional requirements.
2. Refer to `docs/UI.md` for UI/UX patterns and component logic.
3. Once implementation begins, ensure alignment with the YAML schema defined in the BRD.


# Explicit Logging: 
Always start your response by stating 'Subagent [Name] active' to confirm context.