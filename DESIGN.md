---
name: TaskDen Core
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffb3ad'
  on-tertiary: '#68000a'
  tertiary-container: '#ff5451'
  on-tertiary-container: '#5c0008'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ad'
  on-tertiary-fixed: '#410004'
  on-tertiary-fixed-variant: '#930013'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  code-md:
    fontFamily: monospace
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-caps:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 12px
  margin-safe: 16px
---

## Brand & Style

This design system is built for the high-performance developer, prioritizing utility and technical precision over decorative elements. The brand personality is efficient, rigorous, and elite, mirroring the environment of a professional desktop IDE optimized for a mobile form factor. 

The aesthetic follows a **Minimalist-Industrial** approach. It leverages high information density and a structured hierarchy to ensure that complex workflows remain manageable on smaller screens. The visual language evokes a sense of "the machine under the hood," using a strictly dark-mode palette to reduce eye strain during long coding sessions and emphasizing "execution-ready" states through vibrant, functional accents.

## Colors

The color palette is rooted in a "Midnight-Zinc" spectrum to provide a sophisticated, low-fatigue backdrop. The primary accent is a vibrant **Electric Purple**, used for active states and primary navigation highlights. 

A strict semantic color logic governs the execution experience:
- **Success (Run):** A vivid emerald green, used exclusively for play buttons, successful build logs, and active status indicators.
- **Danger (Stop):** A sharp scarlet red, reserved for termination commands, errors, and destructive actions.
- **Warning:** A bright amber for linting issues or non-critical system alerts.

Neutral tones are layered to create a sense of depth, moving from a deep canvas black to lighter slates for interactive surfaces.

## Typography

This design system utilizes a dual-font strategy to balance technical character with legibility. **Space Grotesk** is used for high-level headings and structural titles, providing a geometric, futuristic feel that aligns with engineering tools. **Inter** serves as the primary UI font, chosen for its exceptional clarity at small sizes, which is critical for high-density mobile interfaces.

For the code editor and terminal output, a clean, system-default **monospace stack** (e.g., Fira Code, JetBrains Mono) is mandatory. Line heights are kept tight but breathable to maximize the lines of code visible on screen. Use `label-caps` for metadata, such as file paths or configuration keys, to create a distinct visual break from content.

## Layout & Spacing

The layout philosophy is based on a **high-density hierarchical grid**. Unlike consumer apps that favor large margins and whitespace, this design system utilizes a compact 4px base unit to pack more information into the viewport.

Key structural elements:
- **Sidebars & Panels:** Use a fixed-width drawer system for file explorers and task lists.
- **Tree Structures:** Use 12px indentations for nested folders and task dependencies.
- **Content-Area:** A fluid container that prioritizes the horizontal width for code reading, using minimal 12px gutters.

The rhythm is intentionally tight. Elements are grouped by functionality with narrow 8px gaps, while major logical sections (e.g., Editor vs. Console) are separated by 1px dividers or subtle tonal shifts.

## Elevation & Depth

To maintain a focused, "flat-tech" aesthetic, this design system avoids traditional drop shadows. Depth is instead conveyed through **Tonal Layering** and **Subtle Outlines**:

1.  **Level 0 (Canvas):** The darkest background color, representing the base of the application.
2.  **Level 1 (Panels):** Slightly lighter slate for file trees and sidebars, separated from the canvas by a 1px border.
3.  **Level 2 (Active Editor):** The lightest background tier for the main workspace, ensuring focus remains on the active task.
4.  **Level 3 (Overlays/Modals):** Uses a sharp 1px border in a secondary neutral tone with a slight backdrop blur (10px-15px) to simulate focus without heavy shadows.

Interactive elements use a 1px "ghost border" that brightens on hover or focus to provide immediate visual feedback.

## Shapes

The shape language is strictly functional. A **Soft (4px)** radius is applied to most UI components, including buttons, inputs, and cards. This slight rounding prevents the interface from feeling overly aggressive while maintaining the modular, grid-like appearance of a professional developer tool.

Status indicators and "active" tabs use a `rounded-none` or `0px` bottom radius to anchor themselves to their respective containers, emphasizing a docked, integrated look. File type icons and execution badges should use the same 4px radius to ensure a cohesive visual rhythm across the file tree.

## Components

### Buttons & Controls
- **Action Buttons:** Small, high-contrast buttons. The "Run" button should use the Success Green as a solid fill. The "Stop" button uses the Danger Red as a ghost border that becomes solid only on press.
- **Segmented Control:** Used for switching between "Console," "Terminal," and "Debug" views. Use a subtle background fill for the active state with no shadow.

### Inputs & Editor
- **Monospace Input:** Text fields for environment variables or script editing must use the monospaced font stack and a Level 0 background to appear "sunken" into the UI.
- **Code Editor:** Features line numbering on the left, a subtle vertical line at the 80-character mark, and syntax highlighting based on the accent palette.

### Navigation & List Items
- **File Tree:** High-density list items (28px height) with clear, color-coded icons for file extensions (.js, .py, .yml). Active files are indicated by an Electric Purple left-border (2px).
- **Status Bar:** A persistent, 24px-high bar at the bottom of the screen showing branch name, line/column count, and sync status, using `label-caps` typography.

### Progress & Feedback
- **Execution Bar:** A thin, 2px progress bar that appears at the very top of the active panel during task runs, using a pulsing Primary Purple animation.
