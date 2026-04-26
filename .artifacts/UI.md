# UI Specification: TaskDen - VS Code Style Redesign

## 1. Overview
The TaskDen UI is a standalone desktop utility that now embraces a familiar **VS Code-inspired aesthetic and layout**, providing a highly functional, developer-centric environment. The design prioritizes information density, efficient navigation, and a professional, modern look.

## 2. Layout Structure
The application follows a classic three-pane IDE layout, extended with a dedicated Activity Bar, and features adjustable sections for flexibility.

*   **Activity Bar (Far Left):** A narrow, vertical strip for top-level view selection.
*   **Explorer Pane (Left):** Contextual sidebar (e.g., File Explorer, Search). Positioned to the right of the Activity Bar.
*   **Editor Group (Center):** The primary workspace, containing file editors, tabs, and breadcrumbs.
*   **Console Area (Bottom):** Integrated terminal-like view for process output.
*   **Status Bar (Bottom):** A persistent footer displaying application status, workspace information, and quick actions.

## 3. Component Details

### 3.1 Activity Bar
*   **Purpose:** Provides quick access to top-level views and features of the application.
*   **Design:** Fixed-width vertical strip (e.g., 48px wide), with stacked, vertically centered icons.
*   **Interactivity:**
    *   Clicking an icon activates its corresponding view in the Explorer Pane.
    *   Active icon is visually highlighted (e.g., a colored bar on the left edge or a distinct background color).
*   **Common Icons:** Explorer, Search, Run & Debug, Extensions (if applicable), Settings.
*   **Notifications:** Small, circular badges (e.g., a red dot for unread notifications, a number for pending updates) can appear on icons.

### 3.2 Explorer Pane (File Explorer)
*   **Purpose:** Hierarchical navigation and management of files and folders within the active workspace.
*   **Design:** Tree-view structure, allowing expansion and collapse of directories. High-density list items (e.g., 22-24px height).
*   **Visual Indicators:**
    *   **Icons:** Distinct icons for folders (open/closed states), and specific file types (e.g., `.yml`, `.yaml`, `.js`, `.ts`, `.json`, `.md`, `.jsx`, `.tsx`, `.css`, `.html`).
    *   **File Status:** Small, subtle indicators next to file names for version control status or task association:
        *   `M`: Modified (e.g., yellow text or small yellow dot).
        *   `A`: Added (e.g., green text or small green dot).
        *   `U`: Untracked (e.g., light blue text or dot).
        *   **Task Status:** A small colored dot next to task YAML files indicating their last run status (e.g., green for success, red for failure, grey for never run/idle).
*   **Interaction:**
    *   Single-click to open a file in the Editor Group.
    *   Double-click to open and bring into focus.
    *   Context menu (right-click) for file operations (New File, New Folder, Delete, Rename, Copy, Paste, Run Task).

### 3.3 Editor Group
*   **Purpose:** Primary area for viewing and editing task YAML files.
*   **Integration:** Monaco Editor.
*   **Functionality:**
    *   **Editor Tabs:**
        *   **Design:** Horizontal row of tabs at the top of the editor area. Each tab displays the file name and an optional icon.
        *   **Active Tab:** Visually prominent (e.g., brighter background, bottom border accent).
        *   **Unsaved Changes:** Indicated by a small circular dot (instead of 'x') on the tab, changing to an 'x' on hover.
        *   **Close Button:** 'x' icon on each tab for closing.
        *   **Interaction:** Drag-and-drop to reorder tabs. Context menu for tab actions (Close, Close Others, Close All).
    *   **Breadcrumbs:**
        *   **Design:** A compact navigation trail located directly below the editor tabs, showing the hierarchical path to the currently active file.
        *   **Style:** Separated by `>` or `/`. Each segment is clickable for navigation.
        *   **Interactivity:** Hovering over a segment reveals a dropdown for siblings/contents of that directory level.
    *   **YAML Syntax Highlighting:** Standard VS Code YAML highlighting theme.
    *   **Visual Feedback:** A thin 2px **Primary Accent Blue** pulsing execution bar appears at the top of the panel during task runs.
    *   **Spacing:** Compact 8-12px gutters within the content area.

### 3.4 Control Bar (Within Editor Group or Top Pane)
*   **Purpose:** Task selection and execution controls.
*   **Design:** Integrated seamlessly within the Editor Group's top bar or as a dedicated row.
*   **Task Selector Dropdown:** Styled to match the VS Code aesthetic, listing all identified tasks.
*   **Action Buttons:**
    *   **Run Button:** Primary button, solid **Success Green** fill with a Play icon.
    *   **Stop Button:** Secondary button, initially ghosted or outlined, with **Danger Red** accent and a Square icon. Becomes solid on active task.
    *   Dynamically toggles based on task status (e.g., Run enabled if idle, Stop enabled if running).

### 3.5 Console Area
*   **Purpose:** Displays real-time output, terminals, and debug information.
*   **Features:**
    *   **Segmented Control / Tab Bar:** At the top of the console area, allowing switches between "Output", "Terminal", "Debug", "Problems".
    *   **Real-time Streaming:** Monospaced output in the `Background (Deep)` theme color.
    *   **Color-coded Output:** Semantic colors for success (`Success Green`), error (`Error Red`), warning (`Warning Yellow`), and informational (`Info Blue`) messages, aligned with VS Code's terminal color scheme.
    *   **Control Actions:** Clear Console icon, Scroll to Bottom toggle button.

### 3.6 Status Bar
*   **Purpose:** Displays critical application status, workspace details, and quick actions.
*   **Design:** A persistent, narrow bar at the very bottom of the window (e.g., 22-24px high).
*   **Content:** Current workspace folder, Git branch info (if applicable), error/warning counts, line/column number in active editor, task status indicators.

## 4. Visual Style

### 4.1 Theme & Palette (VS Code Dark+ inspired)
The interface uses a strictly **Dark Mode** theme, focusing on high contrast, readability, and a professional developer environment feel.

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Background (Deep)** | `#1E1E1E` | Base background for Console, Status Bar, Editor. Very dark, almost black. |
| **Background (Panel)** | `#252526` | Background for Explorer Pane, Activity Bar. Slightly lighter than deep background for visual layering. |
| **Background (Hover)** | `#2A2D2E` | Background for hover states on list items, buttons. |
| **Border/Separator** | `#444444` | Subtle bluish-grey lines for separating panes, panels, and components. |
| **Primary Accent (VS Code Blue)** | `#007ACC` | Active selections, focus indicators, primary highlights, active tab bottom border. |
| **Text Default** | `#D4D4D4` | General UI text, default code text. |
| **Text Secondary** | `#858585` | Less prominent text, descriptions, inactive states. |
| **Text Comment** | `#6A9955` | Code comments. |
| **Text Keyword** | `#C586C0` | Code keywords (e.g., `function`, `const`, `if`). |
| **Text String** | `#CE9178` | String literals in code. |
| **Text Function** | `#DCDCAA` | Function names/declarations. |
| **Error Red** | `#F44747` | Error messages, critical warnings, failed task status. |
| **Warning Yellow** | `#CD9731` | Warning messages, modified file indicators. |
| **Success Green** | `#89D185` | Successful operations, completed tasks. |
| **Info Blue** | `#75BEFF` | Informational messages. |

### 4.2 Typography
A carefully selected font stack to ensure crisp readability and clear distinction for code.

*   **UI Text:** `Inter` (or `Segoe UI`, `Roboto`) - 13px regular for most UI elements, 12px for secondary text/metadata.
*   **Headings/Titles:** `Inter` (or `Segoe UI`, `Roboto`) - 14-16px semi-bold for section titles.
*   **Code/Terminal:** `Fira Code`, `JetBrains Mono`, `Consolas`, `'monospace'` - 14px regular for Monaco Editor and Console output. Ligatures enabled for Fira Code/JetBrains Mono.
*   **Metadata/Labels:** `Inter` (11px, Bold, Uppercase) for compact labels.

### 4.3 Spacing & Density
*   **Base Unit:** A consistent 4px (or 2px for finer control) grid system is used throughout.
*   **Padding:**
    *   Vertical: 4px, 8px, 12px.
    *   Horizontal: 8px, 12px, 16px.
*   **Compactness:** Reduced line heights and tighter element spacing compared to typical web UIs to maximize information density.

### 4.4 Elevation & Depth
Depth is primarily conveyed through **Tonal Layering** (different background shades) and **Subtle 1px Borders** rather than heavy shadows.

*   **Panel separation:** 1px `Border/Separator` lines.
*   **Active elements:** Subtle inner or outer borders in `Primary Accent Blue`.
*   **Overlays/Modals:** A slightly lighter `Background (Surface)` (not explicitly in palette but conceptually around `#3C3C3C`), with a subtle 1px border and very light shadow for focus.

### 4.5 Shapes
*   **Radius:** Minimal `2px` or `0px` radius for most UI elements, consistent with a sharp, professional IDE look. Buttons and input fields may have `2px` for a slight softness without losing crispness.
*   **Docking:** Active tabs and elements seamlessly integrate with their containers using `0px` bottom radius.

## 5. Interaction Design
(Maintains existing TaskDen interaction principles but visually enhanced by the new theme.)
*   **Tooltips:** Standard, dark-themed tooltips on hover for icons and truncated text.
*   **Focus States:** Clear `Primary Accent Blue` outlines or background changes on focused interactive elements (buttons, input fields, active list items).
*   **Feedback:** Toast notifications for success/error messages, styled according to the new palette.

## 6. Pending Features
*   **Quick Open (Ctrl+P/Cmd+P):** A VS Code-style quick open dialog for files and tasks.
*   **Integrated Git Support:** Visual indicators and actions for Git within the Explorer Pane.
*   **Customization:** User-configurable themes and font choices.
