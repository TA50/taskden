# UI Specification: TaskDen

## 1. Overview
The TaskDen UI is a lightweight, developer-centric interface mirroring the "Workspace" paradigm of modern IDEs. It follows a **Minimalist-Industrial** approach, prioritizing high information density and technical precision to ensure complex workflows remain manageable.

## 2. Layout Structure
The application follows a classic three-pane layout with adjustable sections, built on a **high-density hierarchical grid** using a 4px base unit.

*   **Sidebar (Left):** File Explorer for the active Workspace. Uses a Level 1 (Panel) background.
*   **Main Area (Center):** Contains the Control Bar and the Monaco YAML editor. Uses a Level 2 (Active Editor) background.
*   **Console (Bottom):** Integrated terminal-like view for process output. Uses Level 0 (Canvas) background.
*   **Status Bar (Bottom):** A persistent 24px-high footer displaying application status and workspace path.

## 3. Component Details

### 3.1 Sidebar: File Explorer
*   **Purpose:** Displays a flattened list of recognized task files (YAML files) and folders.
*   **Design:** High-density list items (28px height) with 12px indentations for nesting.
*   **Visual Indicators:** 
    *   Color-coded icons for file extensions (.yml, .yaml).
    *   Active task files are indicated by a 2px **Electric Purple** left-border.
*   **Hover Actions:** 1px "ghost border" brightens on hover. Icons appear for New Task, New File, New Folder, Rename, and Delete.

### 3.2 Header: Control Bar
*   **Task Selector Dropdown:** Lists all identified tasks.
*   **Action Buttons:**
    *   **Run Button:** Solid **Success Green** fill with a Play icon.
    *   **Stop Button:** Ghost border in **Danger Red**, becoming solid on press. Square icon.
    *   Dynamically toggles based on task status.

### 3.3 Main Content: Editor
*   **Integration:** Monaco Editor.
*   **Functionality:**
    *   **Tabbed Interface:** Minimalist tabs with no shadows; active tab anchored to the container.
    *   **YAML Syntax Highlighting:** Uses the system accent palette.
    *   **Visual Feedback:** A thin 2px **Primary Purple** pulsing execution bar appears at the top of the panel during task runs.
    *   **Spacing:** 12px gutters within the content area.

### 3.4 Bottom Panel: Console View
*   **Features:**
    *   **Segmented Control:** Used for switching between "Console", "Terminal", and "Debug" views.
    *   **Real-time Streaming:** Monospaced output in a Level 0 background.
    *   **Color-coded Output:** Semantic colors for success, error, and system messages.
    *   **Control Actions:** Clear Console and Scroll to Bottom toggle.

## 4. Visual Style

### 4.1 Theme & Palette
The interface uses a strictly **Dark Mode** "Midnight-Zinc" spectrum to reduce eye strain.

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Primary (Electric Purple)** | `#8B5CF6` | Active states, primary highlights |
| **Success (Emerald Green)** | `#10B981` | Run buttons, successful logs |
| **Danger (Scarlet Red)** | `#EF4444` | Stop buttons, errors, destructive actions |
| **Canvas (Level 0)** | `#0b1326` | Base background, Console, sunken inputs |
| **Panels (Level 1)** | `#171f33` | Sidebar, secondary panels |
| **Editor (Level 2)** | `#1d243a` | Main workspace area |
| **Surface (Level 3)** | `#2d3449` | Overlays, modals |

### 4.2 Typography
A dual-font strategy balances technical character with legibility.

*   **Headings:** **Space Grotesk**. Geometric and futuristic for structural titles.
*   **UI Text:** **Inter**. High clarity for dense information.
*   **Code/Terminal:** **Monospace Stack** (Fira Code, JetBrains Mono, or system default).
*   **Metadata:** `label-caps` (Inter, 10px, Bold, Uppercase) for paths and keys.

### 4.3 Elevation & Depth
Depth is conveyed through **Tonal Layering** and **Subtle Outlines** instead of shadows:
*   1px dividers or tonal shifts separate logical sections.
*   Overlays use a 1px border with a 10px-15px backdrop blur.
*   Interactive elements use 1px "ghost borders" that brighten on interaction.

### 4.4 Shapes
*   **Radius:** A strictly functional **4px (Soft)** radius is applied to buttons, inputs, and cards.
*   **Docking:** Active tabs and status indicators use `0px` bottom radius to appear integrated with their containers.

## 5. Interaction Design
(Unchanged from previous specification, ensuring alignment with the new visual cues like the pulsing execution bar and color-coded buttons.)

## 6. Pending Features
*   **Quick Selection (Fuzzy Search):** Command palette for rapid task navigation.
*   **Theme Support:** Potential for additional high-contrast or specialized developer themes.
