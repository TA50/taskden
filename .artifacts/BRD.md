# Business Requirements Document: TaskDen

## 1. Executive Summary

*   **Product Name:** TaskDen
*   **Organization:** WardenStack
*   **Description:** A standalone desktop utility acting as a local runner and configuration manager. It abstracts CLI execution into a GUI, allowing developers to configure, organize, and execute local scripts using version-controllable YAML files ("Tasks"). It utilizes a Workspace (folder-based) paradigm similar to VS Code and JetBrains IDEs.

### Current Status
As of the latest Product Alignment Meeting (refer to `docs/meeting-notes/product-alignment-meeting.md`), an active implementation exists in the `src/` directory. This BRD has been updated to reflect the current technical stack and implementation status.

## 2. Business Goals

*   **Centralize Execution:** Provide a single desktop interface to run local scripts and CLI tools without a full IDE overhead.
*   **Standardize Configuration:** Store script parameters in human-readable, easily version-controlled YAML files.
*   **Simplify Onboarding:** Enable users to execute complex workflows via GUI interactions rather than memorizing CLI syntax.
*   **Context Isolation:** Ensure each Task runs in its defined environment and working directory without polluting the host terminal.

## 3. Scope Boundaries

*   **In Scope:** Cross-platform desktop UI (Windows, macOS, Linux), YAML configuration management with syntax highlighting, hierarchical Workspace folder organization, process execution, stream capturing, environment variable injection.
*   **Out of Scope:** Debugging capabilities, remote execution (SSH), cloud syncing, database storage, automated scheduling (cron).

## 4. Functional Requirements

*   **Workspace Management:** Open a root directory from the host OS. The file explorer and execution contexts are scoped strictly to this folder.
*   **Task CRUD Operations:** Create, read, update, and delete YAML Task files within the active Workspace.
*   **Task Selector Dropdown:** A top menu dropdown listing all valid Tasks in the Workspace. It defaults to the active/visible editor tab but allows manual selection without changing the view.
*   **Execution Action:** A global "Run" button executes the Task currently selected in the dropdown.
*   **Executor Agnosticism:** Launch arbitrary executables (e.g., `bash`, `pwsh`, `dotnet`, `docker`).
*   **Parameter Injection:** Apply working directories (resolved relative to the Workspace root), command-line arguments, and environment variables.
*   **Stream Capture:** Intercept and display `stdout` and `stderr` in a real-time, integrated console view.
*   **Process Management:** Provide UI controls to forcefully terminate running processes.
*   **Syntax Highlighting:** Render YAML files using a syntax-aware text editor (Monaco Editor).

## 5. Non-Functional Requirements

*   **Framework:** Built with Electron, ensuring true cross-platform compatibility across Windows, macOS, and Linux.
*   **Storage:** Local flat files only. The host OS file system acts as the single source of truth via Node.js native APIs.
*   **Performance:** Asynchronous process handling (via Node.js `child_process`) to ensure the renderer (UI) thread remains smooth during heavy CLI execution.
*   **Offline Operation:** Zero internet connectivity required to function or execute tools.
*   **Portability:** YAML Tasks must be standalone for easy commit to Git repositories.

## 6. Technical Stack

*   **Application Framework:** Electron (Node.js backend, Chromium frontend).
*   **UI Framework:** React with TypeScript (industry standard for complex Electron UIs).
*   **Editor Integration:** Native Monaco Editor integration (via `@monaco-editor/react`) for robust YAML syntax highlighting and validation.
*   **YAML Parsing:** `js-yaml` npm package.
*   **Execution Engine:** Node.js `child_process` (specifically `spawn`) to execute OS-level commands, stream `stdout`/`stderr` asynchronously, and manage process lifecycles.
*   **State Management:** Zustand (`useStore`) for frontend state; Electron IPC (Inter-Process Communication) for bridging the UI with the file system and execution engine.

## 7. Task YAML Schema

```yaml
name: "Task Name"
description: "Optional context"
executor: "pwsh"
workingDirectory: "./src"
command: "build.ps1"
arguments:
  - "--configuration"
  - "Release"
environment:
  ASPNETCORE_ENVIRONMENT: "Development"
  CUSTOM_VAR: "true"
```
