# Architecture Document: TaskDen

## 1. System Overview
TaskDen is a desktop application conceptualized as a localized task runner. To fulfill cross-platform functional requirements without network dependencies, the application is built on the **Electron JS** framework.

## 2. Core Technologies
*   **Container/Backend:** Electron (Node.js runtime, V8 Engine).
*   **Frontend UI:** React.js via TypeScript.
*   **Code Editor Component:** Monaco Editor (`@monaco-editor/react`).
*   **Configuration Parsing:** `js-yaml`.
*   **State Management:** Zustand.

## 3. Architectural Design

### 3.1 Dual-Process Architecture
We adhere to Electron's standard separation of concerns:
*   **Main Process (Node.js):** Handles OS-level interactions, file system I/O (Workspace loading, YAML parsing, File CRUD), and heavy lifting (`child_process.spawn`).
*   **Renderer Process (Chromium/React):** Manages the entire visual presentation (Three-pane layout: Explorer, Editor, Console) and User state.

### 3.2 Inter-Process Communication (IPC) Bridge
With `contextIsolation` fully enabled for security, React communicates with the Node layer via a secure `preload.js` bridge exposing specific APIs. The exposed APIs encompass workspace management, file operations, process execution, and a dedicated stream for real-time console output:
*   `window.api.selectWorkspace()`
*   `window.api.listTasks(path)`
*   `window.api.saveTask(path, filename, content)`
*   `window.api.readTask(path, filename)`
*   `window.api.runTask(path, filename)`
*   `window.api.stopTask()`
*   `window.api.createResource(path, name, isFolder)`
*   `window.api.renameResource(path, oldName, newName)`
*   `window.api.deleteResource(path, name)`
*   `window.api.onConsoleData(callback(data))`

The `onConsoleData` bridge ensures only a single listener is maintained (`ipcRenderer.removeAllListeners('console-data')` before registering) to prevent memory leaks and duplicate outputs.

### 3.3 Execution Engine & `taskRunner` Utility
The core execution logic resides in the `taskRunner` utility and the IPC `run-task` handler.
*   **Parsing (`parseTaskConfig`):** The YAML content is parsed using `js-yaml`. It validates and extracts necessary fields like `name`, `executor`, `command`, `workingDirectory`, `arguments`, and `environment`.
*   **Preparation (`prepareExecution`):** Implements "smart interpretation". If the executor is a known shell (`bash`, `sh`, `zsh`, `pwsh`) and the command is an inline script (doesn't contain `.`), the engine automatically formats the command into an inline script array using the `-c` flag, safely quoting arguments that contain spaces.
*   **Execution:** The `run-task` IPC handler calls Node's `child_process.spawn()`, passing the prepared arguments and setting the current working directory (`cwd`) relative to the workspace path.
*   **Lifecycle Management:** Any previously running task is forcefully terminated (`SIGTERM`) before launching a new one to guarantee only one task runs concurrently.
*   **Streaming Output:** `process.stdout.on('data')` and `process.stderr.on('data')` streams are piped through the IPC `console-data` channel down to the React frontend in real-time, categorized by output type (`stdout`, `stderr`, `exit`).

### 3.4 State Management (Zustand)
The React frontend leverages **Zustand** for centralized and lightweight state management. The global store handles complex multi-pane synchronization, avoiding prop-drilling.

**Store Responsibilities:**
*   **Workspace state:** Holds the active `workspace` path and recursively fetches `tasks` (a nested `FileNode` structure parsed by `walkDir`).
*   **Editor state:** Manages `openTabs` (array of file paths), `activeTask`, and the current `editorContent`.
*   **Execution state:** Tracks `isRunning` status.
*   **Console state:** Manages `consoleLogs` as a categorized history buffer (`type: 'stdout' | 'stderr' | 'exit'`).
*   **UI state:** Manages transient notifications through a `toasts` array system.

## 4. Diagrammatic Flow (Execution Flow)
```mermaid
sequenceDiagram
    participant UI (React)
    participant Preload (Bridge)
    participant Main (Node)
    participant taskRunner
    participant OS (Terminal)

    UI->>Preload: runTask(workspacePath, filename)
    Preload->>Main: ipcMain.handle('run-task')
    Main->>taskRunner: parseTaskConfig(content)
    taskRunner-->>Main: TaskConfig object
    Main->>taskRunner: prepareExecution(workspacePath, config)
    taskRunner-->>Main: { execBase, args, cwd }
    Main->>OS: spawn(execBase, args, env)
    OS-->>Main: process ID generated
    Main-->>Preload: return true
    Preload-->>UI: Update UI to "Running" state
    
    loop Real-time Output
        OS-->>Main: stdout/stderr chunks
        Main-->>Preload: webContents.send('console-data', { type, text })
        Preload-->>UI: useStore.addConsoleLog()
    end
    
    OS-->>Main: Process Entry (Exit Code)
    Main-->>Preload: webContents.send('console-data', { type: 'exit', text: code })
    Preload-->>UI: Update UI (Reset Run button)
```
