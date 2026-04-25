# Security and Safety Audit Report: TaskDen

## 1. System Threat Landscape
TaskDen is a local-only tool designed to execute local scripts. By definition, it acts as an execution vector for arbitrary code based on YAML instructions. The threat model is localized; the main risks involve unintentional execution, privilege escalation due to user negligence, and XSS vulnerabilities within the UI itself.

## 2. Identified Risks & Vulnerabilities

### 2.1 Remote Code Execution (RCE) / Arbitrary Code Execution via `child_process.spawn`
*   **Current State:**
    *   The `spawn` call in `src/main/utils/taskRunner.ts` uses `shell: false`, which provides baseline protection against shell injection for non-shell executors.
    *   **Vulnerability:** When the executor is a shell (`bash`, `sh`, `zsh`, `pwsh`), the code constructs an inline script string using the `-c` flag and concatenates the command and arguments: `[config.command, ...arguments.map(...)].join(' ')`. While arguments containing spaces are naively wrapped in double quotes, this escaping is insufficient. A malicious task file could inject shell metacharacters (e.g., `"; rm -rf /; "`, `$()`, or unescaped inner quotes) into the arguments, leading to arbitrary code execution beyond the intended command.
*   **Mitigation Strategy:**
    1.  Use robust shell-escaping libraries or, ideally, avoid manually constructing shell strings. If a shell is required, consider writing the command and arguments to a temporary script file and executing that, or rigorously escaping all shell special characters.
    2.  Maintain `shell: false` for all standard execution paths to rely on the OS's safe argument passing.

### 2.2 IPC Parameter Validation and Path Traversal
*   **Current State:** The renderer process communicates with the main process via an IPC bridge (`src/preload/index.ts`).
    *   **Vulnerability:** The IPC handlers in `src/main/index.ts` (e.g., `read-task`, `save-task`, `run-task`, `create-resource`, `delete-resource`) accept `workspacePath` and `filename`/`name` arguments directly from the renderer. They use `path.join` or `path.resolve` without any bounds checking. A compromised renderer process (e.g., via an XSS attack in the log console) could request file operations outside the workspace, such as `ipcRenderer.invoke('read-task', '/', 'etc/shadow')`. This grants full file system access.
    *   **Vulnerability:** The `workingDirectory` within a YAML task is resolved using `resolve(workspacePath, config.workingDirectory)`. There is no check to ensure the resulting execution context remains inside the workspace, leading to potential directory traversal.
*   **Mitigation Strategy:**
    *   Strictly validate all paths in the main process IPC handlers. Before performing any file system operation, resolve the requested absolute path and verify it begins with the authorized `workspacePath` directory (e.g., `resolvedPath.startsWith(workspacePath + path.sep)`).
    *   Validate the `workingDirectory` field before execution to ensure it resolves within the expected boundaries.

### 2.3 Cross-Site Scripting (XSS) and Content Security Policy (CSP)
*   **Current State:**
    *   A robust Content Security Policy (CSP) is defined in `src/renderer/index.html`: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' ...`. This effectively mitigates inline script execution and external script loading.
    *   Terminal output (`stdout` and `stderr`) is streamed via `console-data` IPC events and displayed in the UI.
*   **Vulnerability:** While the CSP blocks `<script>` execution, XSS or UI redressing could still be possible if the React UI uses unsafe methods (e.g., `dangerouslySetInnerHTML`) to render terminal output containing HTML payloads. The `style-src 'unsafe-inline'` directive also presents a minor risk for CSS injection if styles can be dynamically altered by output.
*   **Mitigation Strategy:**
    *   Maintain the strict `script-src 'self'` CSP.
    *   Ensure the console component treats all incoming IPC text data as pure strings. Never render terminal output as HTML.

### 2.4 Electron Framework Security Settings
*   **Current State:**
    *   `nodeIntegration: false` and `contextIsolation: true` are correctly implemented in `src/main/index.ts`'s `webPreferences`.
    *   The context bridge is correctly scoped in `src/preload/index.ts`.
    *   **Vulnerability:** The browser window is created with `sandbox: false`. This reduces the isolation of the renderer process, giving it more system access than a standard Chromium sandbox.
*   **Mitigation Strategy:**
    *   Enable `sandbox: true` in the `webPreferences` to fully isolate the renderer process, adding an extra layer of defense in depth against a compromised renderer.

## 3. Conclusion
While the foundational Electron security settings (`contextIsolation`, CSP) are well-implemented, critical vulnerabilities exist in IPC path validation and shell argument escaping. The lack of bounds checking on IPC file operations essentially grants a compromised renderer complete file system access. Addressing these path traversal vectors and fixing the shell injection vulnerability in `taskRunner.ts` are high-priority requirements before releasing TaskDen.