# Security and Safety Audit Report: TaskDen

## 1. System Threat Landscape
TaskDen is a local-only tool designed to execute local scripts. By definition, it acts as an execution vector for arbitrary code based on YAML instructions. The threat model is localized; the main risks involve unintentional execution, privilege escalation due to user negligence, and XSS vulnerabilities within the UI itself.

## 2. Identified Risks & Vulnerabilities

### 2.1 Remote Code Execution (RCE) / Arbitrary Code Execution
*   **Risk:** An attacker tricks a user into cloning a repository containing a malicious TaskDen YAML file. If the tool auto-executes or obfuscates the command, the user's local machine is compromised.
*   **Mitigation Strategy:**
    1.  **No Automatic Execution:** TaskDen must *never* run a task automatically upon opening a workspace or loading a file. Explicit user initiation (clicking Run) is strictly mandatory.
    2.  **Explicit Definitions:** Task configurations are fully transparent in the clear-text editor. We must ensure the UI faithfully represents the *actual* parsed string being sent to the OS `spawn` command to prevent hidden arguments.

### 2.2 Cross-Site Scripting (XSS) in Console Output
*   **Risk:** `stdout` and `stderr` streams come from external processes and are rendered into the React UI. A malicious script could print `<script>alert('pwned')</script>` intended to hijack the Renderer process.
*   **Mitigation Strategy:** 
    *   Strict DOM sanitization. All terminal output must be treated as unsafe text and rendered via text-nodes, explicitly avoiding arbitrary `innerHTML` injection.
    *   Enforce a strict Content Security Policy (CSP) blocking inline scripts and external origins in the Renderer HTML file.

### 2.3 Electron Framework Vulnerabilities
*   **Risk:** Overly permissive Electron settings can allow the Chromium frontend full, unrestrained access to the physical Node API, bypassing internal protections.
*   **Mitigation Strategy (CRITICAL):**
    *   `nodeIntegration: false` strictly enforced in the renderer process.
    *   `contextIsolation: true` mandatory. All interactions with Node must go through a tightly controlled, whitelisted `preload.js` bridge.
    *   `enableRemoteModule: false` to prevent remote execution bypasses.

### 2.4 Directory Traversal
*   **Risk:** A YAML file declares a working directory like `../../../../Windows/System32` resolving outside the intended workspace scope.
*   **Mitigation Strategy:** While the target audience has access to their own file system, the system should log an explicit warning if the `workingDirectory` resolves outside the root Workspace path to prevent unintended collateral damage.

## 3. Conclusion
As an offline development tool, the external attack surface is very small. The highest security priorities are implementing strict Electron IPC isolation, preventing XSS in the log console, and relying entirely on user-initiated actions for execution commands.
