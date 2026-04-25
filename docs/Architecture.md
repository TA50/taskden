# Architecture Document: TaskDen

## 1. System Overview
TaskDen is a desktop application conceptualized as a localized task runner. To fulfill cross-platform functional requirements without network dependencies, the application will be built on the **Electron JS** framework.

## 2. Core Technologies
*   **Container/Backend:** Electron (Node.js runtime, V8 Engine).
*   **Frontend UI:** React.js via TypeScript.
*   **Code Editor Component:** Monaco Editor (`@monaco-editor/react`).
*   **Configuration Parsing:** `js-yaml`.

## 3. Architectural Design

### 3.1 Dual-Process Architecture
We adhere to Electron's standard separation of concerns:
*   **Main Process (Node.js):** Handles OS-level interactions, file system I/O (Workspace loading, YAML parsing, File CRUD), and heavy lifting (`child_process.spawn`).
*   **Renderer Process (Chromium/React):** Manages the entire visual presentation (Three-pane layout: Explorer, Editor, Console) and User state.

### 3.2 Inter-Process Communication (IPC) Bridge
With `contextIsolation` fully enabled for security, React will communicate with the Node layer via a secure `preload.js` bridge exposing specific APIs:
*   `window.api.readWorkspace(path)`
*   `window.api.saveTask(path, content)`
*   `window.api.runTask(taskId)`
*   `window.api.killTask(processId)`
*   `window.api.onConsoleStream(callback(data))`

### 3.3 Execution Engine (The Core mechanism)
*   When "Run" is triggered, the Renderer sends the parsed YAML task structure to the Main process.
*   Main uses Node's `child_process.spawn()`.
*   The `executor` (e.g., `bash`, `pwsh`) is launched with the defined `arguments`, `workingDirectory`, and `environment`.
*   `process.stdout.on('data')` and `process.stderr.on('data')` are piped through an IPC event channel down to the React frontend in real-time.

### 3.4 State Management
For complex multi-pane states (such as managing open tabs, current active task, and active workspace), the front-end will rely on a centralized state solution like **Zustand**. 
*   **Store:** Holds active workspace path, array of file nodes, open tabs, currently active tab, currently executing process ID, and console history buffer.

## 4. Diagrammatic Flow (Execution Flow)
```mermaid
sequenceDiagram
    participant UI (React)
    participant Preload (Bridge)
    participant Main (Node)
    participant OS (Terminal)

    UI->>Preload: executeTask({ executor, command })
    Preload->>Main: ipcMain.handle('execute')
    Main->>OS: spawn(executor, args, env)
    OS-->>Main: process ID generated
    Main-->>Preload: return PID
    Preload-->>UI: Update UI to "Running" state
    
    loop Real-time Output
        OS-->>Main: stdout/stderr chunks
        Main-->>Preload: ipcRenderer.send('stream', chunk)
        Preload-->>UI: Append to React Console State
    end
    
    OS-->>Main: Process Entry (Exit Code)
    Main-->>Preload: ipcRenderer.send('process-exit', code)
    Preload-->>UI: Update UI (Reset Run button)
```
