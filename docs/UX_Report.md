# UX Verification and Report: TaskDen

## 1. UX Assessment Summary
Based on the UI constraints in `UI.md`, TaskDen relies on a conventional Workspace IDE UI (e.g., VS Code layout). This is a strong positive because the mental model is already heavily ingrained in the target demographic (Developers).

## 2. Layout & Interaction Analysis

### 2.1 File Explorer (Sidebar)
*   **Pros:** Familiar tree structure; quick access.
*   **Concerns:** Identifying *which* files are executable Tasks vs. standard project files.
*   **Recommendation:** Apply a specific, bright visual icon (e.g., a "lightning bolt" or dedicated gear) next to `.yaml` files that match the schema to differentiate them quickly from standard READMEs or code files. 

### 2.2 Global Control Header
*   **Pros:** Decoupling the "Run" button from the active editor tab prevents the user from having to constantly switch tabs just to rebuild.
*   **Concerns:** What happens if the selected task is deleted or rendered invalid while still selected in the dropdown?
*   **Recommendation:** The header dropdown should visibly gray out or show a warning icon if the currently selected task becomes invalid due to Editor changes.

### 2.3 Editor Layout & Console
*   **Pros:** Monaco brings out-of-the-box syntax highlighting which provides implicit validation to the user.
*   **Concerns:** Managing vertical screen real-estate between the Monaco editor and the Console stream.
*   **Recommendation:** Implement a draggable resizer bar between the Editor and the Console. When the Run button is hit, the Console should *automatically snap open* (if collapsed) and scroll to bottom so the user does not miss the first lines of execution.

## 3. UI State Feedback Recommendations
To ensure a premium feel (Stitch Design principles), we must implement clear feedback states:
1.  **Execution Pulse:** While a task is running, the top header or the play button should show an animated visual cue (e.g., a subtle glow or indeterminate progress bar) so the user knows work is being performed asynchronously.
2.  **Toast System:** If a background process fails to initialize entirely (e.g., "pwsh executable not found"), standard stderr is not enough. We need a transient, floating Toast notification alerting the user of the critical system failure.
3.  **Empty Workspace:** When no Workspace is loaded, the application should not just be blank panes. It should present a welcoming "Hero" empty state with a call-to-action button: "Open Folder to Begin".
