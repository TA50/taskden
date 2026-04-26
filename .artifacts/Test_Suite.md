# Test Suite Plan: TaskDen

## 1. Objective
To ensure reliability, cross-platform stability, and correct abstraction of OS-level executions based on the Product Manager's feature audit. This document outlines the strategies and current coverage for Unit, Integration (IPC), and End-to-End (E2E) testing.

## 2. Current Coverage & Testing Layers

### 2.1 Unit Tests (Vitest)
*Targeting the Main Process (Node) logic and UI Utilities.*

**Current Coverage:**
*   **`src/main/utils/taskRunner.ts`** (Implemented via Vitest)
    *   *YAML Parsing (`parseTaskConfig`):* 
        *   Successfully parses valid YAML into the correct JS object map.
        *   Throws errors when required fields (e.g., `name`) are missing.
        *   Throws errors on malformed YAML structures.
    *   *Execution Preparation (`prepareExecution`):*
        *   Resolves relative working directories successfully against the active Workspace root.
        *   Handles smart shell interpretation (e.g., translating `bash` execution to `bash -c "command"`).

**Planned Unit Tests:**
*   **State Management (Zustand):**
    *   *Test:* Adding a file updates the active node tree correctly.
    *   *Test:* Deleting the active selected task resets the header selection automatically.
*   **Task Execution Core:**
    *   *Test:* Verification of `child_process.spawn` parameter formatting.

### 2.2 Integration Tests (IPC Layer)
*Targeting the communication between Renderer and Main in the Electron environment.*

**Strategy:** 
The IPC layer is the backbone of TaskDen, connecting the React UI to the Node.js execution engine. We will use a mock-based approach for unit-testing the IPC handlers using Vitest, alongside end-to-end verifications to ensure payload integrity across the Electron boundary.

**Planned IPC Tests:**
*   *Task Execution Trigger:* Triggering `runTask` from frontend successfully invokes the correct `ipcMain.handle` method.
*   *Event Streaming (`stdout` / `stderr`):* Streaming high-volume mock log output (e.g., 1,000 lines) via IPC from Main to Renderer does not drop messages or crash the renderer.
*   *Process Termination:* Emitting `stopTask` from the UI successfully kills the underlying Node process and cleanly relays the exit code back to the Renderer.

### 2.3 End-to-End (E2E) UI Tests
*Simulating real user workflows in the Electron environment.*

**Strategy:** 
We will utilize **Playwright** with its Electron support to launch the compiled application and interact with the UI exactly as a user would. This verifies the complete application stack from the DOM down to the OS-level process execution.

**Planned E2E Tests:**
*   **Case 1: Workspace Initialization:** Load a mock folder as a workspace. Verify the sidebar populates with the correct `.yaml` task files.
*   **Case 2: Task Execution & Output:** 
    1. Select a mock task configured to echo "Hello World".
    2. Click Play.
    3. Assert the Console UI updates to contain "Hello World".
*   **Case 3: Error Handling:**
    1. Run a script that deliberately exits with code 1.
    2. Assert Console output renders the failure in a dedicated highlighted color and displays the correct exit code.
*   **Case 4: Forced Termination:**
    1. Run a script designed to hold (e.g., via `sleep`).
    2. Click the Stop button.
    3. Assert the process shuts down gracefully and the UI Stop button reverts back to Play.

## 3. Automation Strategy (CI/CD)
Given the cross-platform requirement of an Electron app managing OS-level scripts, tests must be run via GitHub Actions on `ubuntu-latest`, `windows-latest`, and `macos-latest` runners. This ensures that `child_process.spawn` behaviors, shell interpretations (Bash vs PowerShell), and path resolutions are consistent and reliable across all supported operating systems.
