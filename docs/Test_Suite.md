# Test Suite Plan: TaskDen

## 1. Objective
To ensure reliability, cross-platform stability, and correct abstraction of OS-level executions based on the Product Manager's feature audit.

## 2. Testing Layers

### 2.1 Unit Tests (Jest / Vitest)
*Targeting the Main Process (Node) logic and UI Utilities.*
*   **YAML Parser Tests:**
    *   *Test:* Valid YAML parses into correct JS object map.
    *   *Test:* Invalid YAML properties correctly throw/return schema validation errors.
*   **Environment Resolution Tests:**
    *   *Test:* Absolute paths remain absolute.
    *   *Test:* Relative working directories successfully resolve against the active Workspace root.
*   **State Management (Zustand):**
    *   *Test:* Adding a file updates the active node tree correctly.
    *   *Test:* Deleting the active selected task resets the header selection automatically.

### 2.2 Integration Tests (IPC Layer)
*Targeting the communication between Renderer and Main.*
*   *Test:* Triggering `runTask` from frontend successfully emits the `start` IPC event.
*   *Test:* Streaming 1,000 lines of mock log output via IPC does not drop packets or crash the renderer.
*   *Test:* Emitting `stopTask` successfully kills the underlying Node process and returns an exit code.

### 2.3 End-to-End (E2E) UI Tests (Playwright for Electron / Spectron)
*Simulating real user workflows outlined in the PM use cases.*
*   **Case 1: Workspace Initialization:** Load a mock folder. Verify sidebar populates with correct file names.
*   **Case 2: Task Execution & Output:** 
    1. Select a mock task that echos "Hello World".
    2. Click Play.
    3. Assert the Console UI updates to contain "Hello World".
*   **Case 3: Error Handling:**
    1. Run a script that exits with code 1.
    2. Assert Console output renders the failure in a dedicated highlighted color and shows exit code.
*   **Case 4: Forced Termination:**
    1. Run a script designed to hold via sleep.
    2. Click Stop button.
    3. Assert process shuts down gracefully and UI Stop button reverts back to Play.

## 3. Automation Strategy
Given the cross-platform requirement, E2E tests must be run via GitHub Actions on `ubuntu-latest`, `windows-latest`, and `macos-latest` runners to ensure `child_process.spawn` behaviors are consistent across OS shells (Bash vs PowerShell).
