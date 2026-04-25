# Master Execution Plan: TaskDen

**Version:** 1.0.0
**Project Lead:** Conductor
**Strategic Blueprint:** Planner

## 1. Project Overview
TaskDen is a desktop utility for executing local scripts via YAML configurations. This plan outlines the sequential milestones required to build a secure, performant, and visually polished prototype.

## 2. Phase 1: Foundation & Security Baseline
*   **Goal:** Establish the project structure and harden the Electron environment.
*   **Tasks:**
    *   Initialize `electron-vite` project with React and TypeScript.
    *   Configure `main/index.ts` with strict security: `contextIsolation: true`, `nodeIntegration: false`.
    *   Implement `preload/index.ts` bridge with initial "Hello World" IPC.
    *   Set up CSS environment (Vanilla CSS as per mandates).
*   **Handoff:** Secure Electron window and functional IPC bridge.

## 2. Phase 2: Workspace & Core Layout
*   **Goal:** Build the primary UI shell and file system interactivity.
*   **Tasks:**
    *   Implement Three-Pane Layout (Sidebar, Main, Bottom) with draggable resizers.
    *   Create **Zustand Store** to manage: `activeWorkspace`, `fileTree`, `openTabs`.
    *   Develop **Sidebar (File Explorer)**:
        *   Directory traversal via Node FS.
        *   Task file detection (matching `.task.yaml` or `.yaml`).
        *   Visual icons for Task files vs. others.
    *   Implement "Open Workspace" dialog in the Main process.
*   **Handoff:** A navigable workspace explorer with basic layout controls.

## 3. Phase 3: Editor & YAML Integration
*   **Goal:** Enable task configuration management with syntax highlighting.
*   **Tasks:**
    *   Integrate `@monaco-editor/react`.
    *   Implement tabbed editing system (switching between multiple YAML files).
    *   Add YAML schema validation in the Editor.
    *   Enable Auto-save or "Save" button with IPC persistence to the local file system.
*   **Handoff:** A robust YAML editor capable of modifying local task files.

## 4. Phase 4: Execution Engine & Console
*   **Goal:** The "Heart" of the app—running tasks and capturing output.
*   **Tasks:**
    *   **Main Process:** Implement `child_process.spawn` manager.
    *   **IPC Bridge:** Create `run-task` and `kill-task` events.
    *   **IPC Bridge:** Create `stdout/stderr` stream event to pipe data to the renderer.
    *   **Console UI (Bottom Panel):**
        *   Real-time text streaming.
        *   Color-coding for `stderr` (red).
        *   "Scroll to bottom" toggle and "Clear" button.
    *   **Header UI:** Implement "Task Selector Dropdown" and "Run/Terminate" toggle button.
*   **Handoff:** Functional execution of local scripts with live feedback.

## 5. Phase 5: Refinement & Validation
*   **Goal:** UX polish and comprehensive testing.
*   **Tasks:**
    *   Add "Execution Pulse" animation in the Header.
    *   Implement Toast notifications for process failures.
    *   Write **Unit Tests** for YAML parsing and path resolution.
    *   Write **Integration Tests** for the IPC bridge.
    *   Execute **E2E Tests** (Playwright) on Linux, Windows, and macOS.
*   **Handoff:** A production-ready prototype verified against all BRD/UI specs.

## 3. Critical Constraints & Mandates
1.  **Safety:** Never run a task automatically. Always require a user click.
2.  **Sanitization:** Sanitize all Console output to prevent XSS.
3.  **Pathing:** Resolve all `workingDirectory` paths relative to the Workspace root.
4.  **Aesthetics:** Ensure high visual impact (monospaced fonts, dark mode, consistent spacing).

---
**Plan finalized and ready for Conductor delegation.**
