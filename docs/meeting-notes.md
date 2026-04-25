# TaskDen Planning Meeting Notes

**Date:** Saturday, April 25, 2026
**Role:** Planner (Orchestrator)
**Status:** Design Phase Completed -> Transitioning to Execution

## 1. Meeting Objectives
*   Ensure full coverage of Business Requirements (BRD) and UI Specifications.
*   Synthesize expert audits (PM, UX, Security, Testing, Architecture) into an actionable consensus.
*   Identify and resolve any cross-functional discrepancies before handoff to the Conductor.

## 2. Review of Expert Contributions

### 2.1 Product Management (Alignment with BRD)
*   **Consensus:** The proposed feature set (Workspace management, YAML editing, Global Task execution, Process streaming) directly fulfills the goal of centralizing CLI workflows.
*   **Key Insight:** Prioritize "Console Streaming Latency" to prevent UI lag during high-frequency output scenarios.

### 2.2 UX/UI Design
*   **Consensus:** The "VS Code-like" three-pane layout is optimal for the developer demographic.
*   **Decisions:**
    *   **Task Identification:** Implementation must include specific visual icons for `.task.yaml` files to distinguish them from standard YAML.
    *   **Feedback Loops:** A global "Execution Pulse" and a robust Toast notification system for startup failures (e.g., missing executables) are mandatory.
    *   **Interaction:** The Console must automatically expand and scroll-to-bottom upon Task initiation.

### 2.3 Security & Safety
*   **Consensus:** The local-only nature minimizes external surface area, but internal IPC security is paramount.
*   **Mandates:**
    *   **No Auto-Run:** Tasks must *never* execute without explicit user intent.
    *   **Electron Hardening:** `contextIsolation: true` and `nodeIntegration: false` are non-negotiable.
    *   **XSS Prevention:** Console output must be treated as unsafe text; no `innerHTML` or unsanitized rendering.

### 2.4 Technical Architecture
*   **Consensus:** The Dual-Process architecture (Main vs. Renderer) with an IPC bridge is the correct path for stability and performance.
*   **State Management:** **Zustand** will be used for the frontend store (active workspace, file tree, open tabs, process states).
*   **Execution Engine:** Node's `child_process.spawn` is confirmed as the engine, enabling real-time stream piping to the React frontend.

### 2.5 Testing Strategy
*   **Consensus:** A multi-layered approach is required.
*   **Layers:** Unit (YAML parsing), Integration (IPC Bridge), and E2E (Playwright for Electron) covering user workflows.
*   **Cross-Platform:** Automation must run on Windows, macOS, and Linux runners to verify shell-specific execution behaviors (Bash vs. PowerShell).

## 3. Discrepancies & Resolutions
*   **Conflict:** UX proposed draggable resizers vs. standard fixed layout.
*   **Resolution:** Draggable resizers are accepted as a "Rich Aesthetic" requirement to manage Editor/Console real estate effectively.
*   **Conflict:** Potential directory traversal in `workingDirectory`.
*   **Resolution:** The Main process will validate paths and issue a warning in the console if the target directory is outside the Workspace root, though execution will not be blocked (developer tool flexibility).

## 4. Final Verdict: Ready for Implementation
The "TaskDen" project is fundamentally sound. The design documents and audits provide a 100% coverage map of the requirements.

## 5. Next Steps for Conductor
1.  **Project Scaffolding:** Initialize Electron + React (Vite) + TypeScript.
2.  **Security Baseline:** Configure the Electron `BrowserWindow` and `preload.js` with mandated security flags.
3.  **UI Core:** Implement the Three-Pane layout with draggable resizers.
4.  **Task Engine:** Build the IPC bridge for file-system access and `child_process.spawn` management.

---
**Approved by:** TaskDen Planning Committee (Planner, PM, UX, Security, Team Lead, Test Engineer)
