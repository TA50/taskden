# UI Specification: TaskDen

## 1. Overview
The TaskDen UI is designed to be a lightweight, developer-centric interface that mirrors the "Workspace" paradigm found in modern IDEs. The primary focus is on quick task selection, configuration editing, and real-time execution feedback.

## 2. Layout Structure
The application follows a classic three-pane layout:

*   **Sidebar (Left):** File Explorer for the active Workspace.
*   **Main Area (Center):** Tabbed interface for the Monaco YAML editor.
*   **Utility Bar (Top):** Task selection and global execution controls.
*   **Console (Bottom):** Integrated terminal-like view for process output.

## 3. Component Details

### 3.1 Sidebar: File Explorer
*   **Purpose:** Displays the directory structure of the opened Workspace.
*   **Features:**
    *   Visual indicators for YAML files (Task files).
    *   Folder nesting and toggling.
    *   Right-click context menu for File CRUD (New, Rename, Delete).

### 3.2 Header: Control Bar
*   **Task Selector Dropdown:**
    *   Searches the Workspace for all `.yaml` or `.task.yaml` files.
    *   Allows the user to select a task to run, regardless of which file is currently open in the editor.
*   **Global Run Button:**
    *   Triggers the `spawn` process for the currently selected Task.
    *   Changes to a "Stop/Kill" icon (red) when a process is active.
*   **Workspace Toggle:** Button to open or change the root folder.

### 3.3 Main Content: Editor
*   **Integration:** Monaco Editor (via `@monaco-editor/react`).
*   **Functionality:**
    *   Syntax highlighting for YAML.
    *   Auto-save or dirty-state indicators on tabs.
    *   Validation against the Task YAML Schema.

### 3.4 Bottom Panel: Console View
*   **Features:**
    *   Real-time streaming of `stdout` and `stderr`.
    *   Color-coded output (standard for `stdout`, red/bold for `stderr`).
    *   "Clear Console" action.
    *   "Scroll to Bottom" toggle.
    *   Exit code notification (e.g., "Process finished with exit code 0").

## 4. Interaction Design

### 4.1 Running a Task
1.  User selects a Workspace folder.
2.  User chooses a Task from the **Task Selector Dropdown**.
3.  User clicks the **Run** button.
4.  The **Console** expands (if collapsed) and begins streaming output.
5.  The **Run** button transforms into a **Terminate** button.

### 4.2 Editing a Task
1.  User clicks a YAML file in the **Sidebar**.
2.  The file opens in a new tab in the **Monaco Editor**.
3.  Changes are validated against the schema.
4.  Saving the file updates the execution context immediately.

## 5. Visual Style
*   **Theme:** Dark mode by default (Slate/Zinc palette).
*   **Typography:** Monospace fonts for the Editor and Console (`Fira Code`, `JetBrains Mono`, or system default).
*   **Feedback:** Toast notifications for file system errors or process startup failures.
