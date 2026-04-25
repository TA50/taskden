# UX Report: Visual Refinements for TaskDen UI Consistency

## 1. Overview
This report outlines necessary visual refinements to ensure 100% consistency with the UI Specification (`docs/UI.md`) and the project's dark mode theme, typography, and interaction guidelines. This assessment is based on the textual UI specification and the current component file structure within `src/renderer/src/components/`.

## 2. General Visual Style Guidelines to Enforce

### 2.1 Dark Mode Theme Consistency
*   **Current State:** `docs/UI.md` specifies a dark mode as the default and only supported theme.
*   **Refinement Required:** All UI elements and components must consistently adhere to the defined dark mode palette. This includes backgrounds, text colors, borders, hover states, and active states.
*   **Action:**
    *   Verify global CSS variables or a theme provider are correctly configured for a dark theme in `index.css` or a similar global styling file.
    *   Ensure all components (`Sidebar`, `ControlBar`, `Editor`, `Console`, `ToastContainer`, etc.) are styled to leverage this dark theme, avoiding any elements that appear "light" or inconsistent.

### 2.2 Typography
*   **Current State:** `docs/UI.md` specifies monospace fonts for code and console output.
*   **Refinement Required:**
    *   The Monaco Editor must be configured to use a monospace font.
    *   The Console View must apply monospace styling to its displayed output.
*   **Action:**
    *   Confirm Monaco Editor initialization (`Editor/EditorView.tsx` or related utility) includes a monospace font family in its options.
    *   Ensure `Console/ConsoleView.tsx` applies `font-family: monospace;` (or similar) to its text output.

## 3. Component-Specific Visual Refinements

### 3.1 Layout and Resizability
*   **Current State:** The three-pane layout is expected to have a resizable Sidebar and Console. `Layout/Resizer.tsx` exists.
*   **Refinement Required:** Verify that the resizing functionality is visually smooth and intuitive, providing clear visual feedback (e.g., a subtle grab handle or cursor change) when hovering over resize areas.
*   **Action:** Confirm `Layout/Resizer.tsx` is correctly integrated into `Layout/MainLayout.tsx` to enable intuitive resizing of the `Sidebar` and `ConsoleView` areas.

### 3.2 Sidebar (File Explorer) - (`Sidebar/Sidebar.tsx`)
*   **Current State:** Expected to display files/folders, distinguish YAML tasks, and show hover actions.
*   **Refinement Required:**
    *   **Icons:** Implement distinct, dark-mode-appropriate icons for folders, generic files, and specifically highlighted YAML task files.
    *   **Hover Actions:** Ensure icons for "New Task", "New File", "New Folder", "Rename", and "Delete" appear subtly on hover and are visually aligned (e.g., same size, consistent styling).
    *   **Active Task Highlight:** Visually emphasize the currently selected task file in the list with a distinct background or border color that stands out within the dark theme.
*   **Action:** Review and refine the styling and icon integration within `Sidebar/Sidebar.tsx` to meet these visual requirements.

### 3.3 Control Bar - (`Layout/ControlBar.tsx`)
*   **Current State:** Contains Task Selector Dropdown and Run/Stop Button.
*   **Refinement Required:**
    *   **Task Selector Dropdown:** Style the dropdown component to be visually consistent with the dark theme, offering clear readability for task names and a distinct indicator for the selected task.
    *   **Run/Stop Button:**
        *   **Iconography:** Use clear "Play" and "Stop" icons that are easily distinguishable.
        *   **State Changes:** Implement clear visual cues for button states: "Run" (idle), "Stop" (running), and "Disabled" (no task selected). For example, a muted appearance for disabled, and a vibrant color for "Stop" when running.
*   **Action:** Update CSS and component logic in `Layout/ControlBar.tsx` for consistent dark theme appearance and clear state indicators for the dropdown and button.

### 3.4 Editor (Monaco Editor) - (`Editor/EditorView.tsx`)
*   **Current State:** Expected to host Monaco Editor with YAML features.
*   **Refinement Required:**
    *   **Tabbed Interface:** Style the tabs for multiple open files to be consistent with the dark theme, with a clear and visually appealing active tab indicator.
    *   **`execution-pulse` Visual Feedback:** Implement a subtle, non-distracting visual animation (e.g., a gentle glow or border pulse) around the editor area when a task is actively running. This should be visually distinct from other editor states.
    *   **Empty Editor State:** Provide a clear, dark-mode-friendly message (e.g., "Open a task from the sidebar or create a new one") when no file is open in the editor.
*   **Action:**
    *   Implement consistent tab styling within `Editor/EditorView.tsx`.
    *   Add CSS animations/transitions for the `execution-pulse` and integrate its activation logic.
    *   Develop the UI for the empty editor state.

### 3.5 Console View - (`Console/ConsoleView.tsx`)
*   **Current State:** Expected to show real-time output with control actions and tabbed utilities.
*   **Refinement Required:**
    *   **Color-coded Output:** Assign distinct, readable colors within the dark theme for `stdout` (normal output), `stderr` (error messages), and informational messages (e.g., process exit status).
    *   **Control Actions:** Style the "Clear Console" and "Scroll to Bottom Toggle" buttons to be visually consistent with the dark theme. The toggle button should clearly indicate its active/inactive state (e.g., different background, icon change).
    *   **Tabbed Utility Panel:** Ensure the "Console", "Terminal", and "Debug" tabs are styled consistently with the overall dark theme, with a clear visual indicator for the active tab, even if "Terminal" and "Debug" are placeholders for now.
*   **Action:** Refine CSS and component logic in `Console/ConsoleView.tsx` for output coloring, button styling, and tab appearance.

### 3.6 Status Bar (Implicit, likely in `Layout/MainLayout.tsx` or `App.tsx`)
*   **Current State:** A footer for application status and workspace path is specified but no dedicated component.
*   **Refinement Required:** Design and implement a subtle, dark-mode-consistent status bar at the bottom of the main layout. It should clearly display application status (e.g., "Idle", "Running task: [task_name]") and the current Workspace path.
*   **Action:** Add a status bar component or section within `Layout/MainLayout.tsx` (or `App.tsx`) and apply appropriate dark theme styling.

### 3.7 Toast Notifications - (`UI/ToastContainer.tsx`)
*   **Current State:** `docs/UI.md` specifies toast notifications for ephemeral feedback. `UI/ToastContainer.tsx` exists.
*   **Refinement Required:** Ensure toast notifications are styled to be clearly visible against the dark background, are appropriately sized, and disappear gracefully. Use consistent typography and iconography for different notification types (e.g., success, error, info).
*   **Action:** Review and refine the styling of notifications managed by `UI/ToastContainer.tsx`.

## 4. Conclusion
This report identifies key areas for visual refinement to bring the TaskDen UI into full consistency with the `docs/UI.md` specification and the overarching dark mode theme. Addressing these points will significantly enhance the user experience by providing a cohesive, intuitive, and visually polished interface.
