# Product Manager Feature Audit & Use Cases: TaskDen

## 1. Overview
This audit details the expected features of the TaskDen locally-hosted runner utility, cross-referenced with concrete use cases. The goal is to ensure business objectives align with functional deliverables.

**Note:** This audit reflects updates made following the Product Alignment Meeting (refer to `docs/meeting-notes/product-alignment-meeting.md`). An active implementation now exists in the `src/` directory, and the Business Requirements Document (`docs/BRD.md`) has been updated to reflect the current state of the project.

## 2. Feature Definitions & Use Cases

### Feature 1: Workspace Initialization & Management
*   **Description:** The application must allow a user to open a local root directory that sets the boundary for the session's file explorer and task execution contexts.
*   **Use Case 1 (Onboarding):** A developer opens their monorepo folder in TaskDen. The File Explorer populates with the directory tree, allowing the user to visually navigate their project structure without leaving the app.
*   **Use Case 2 (Context Switching):** A developer decides to work on a different project. They click the "Workspace Toggle" to select a new root folder. The UI clears the old context and reloads the new directory structure seamlessly.

### Feature 2: Task CRUD Operations & YAML Editing
*   **Description:** Users must be able to create, read, update, and delete configuration files (`.yaml` or `.task.yaml`) via the UI. Monaco Editor will provide syntax highlighting and validation.
*   **Use Case 1 (Task Creation):** The user right-clicks the sidebar, selects "New Task", and enters settings to run `npm run build`. The Monaco editor highlights syntax errors if they mistype YAML structures, preventing broken configurations.
*   **Use Case 2 (Task Modification):** The user alters the `environment` variables in an existing Task file. Upon saving, the changes are immediately available for the next execution without having to restart the application.

### Feature 3: Global Task Selection and Execution
*   **Description:** A top-level dropdown and generic "Run" button decoupled from the active editor tab.
*   **Use Case 1 (Quick Execution):** A user is currently editing a `README.md` file but needs to rebuild the application. They select their generic `build.yaml` task from the top dropdown and hit "Run" without navigating away from the documentation file.

### Feature 4: Process Management and Stream Capturing
*   **Description:** The system uses child processing to execute tasks asynchronously, streaming output to an integrated console while providing mechanisms to terminate active tasks.
*   **Use Case 1 (Debugging Output):** A user runs a test script. The bottom console streams `stdout` normally, but print errors in red text as `stderr`. The user scrolls up through the console to read the failure reason, then clears the console for a fresh run.
*   **Use Case 2 (Task Termination):** A user accidentally triggers an infinite loop script. They click the global red "Stop/Kill" button (which transformed from "Run"). The system force-kills the background process, and the console outputs a termination exit code.

## 3. Post-Audit Notes
All core features map correctly to our "Local execution GUI" vision. We must prioritize the latency of the Console streaming so that fast-running scripts do not clip output.
