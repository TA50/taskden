/**
 * Mocks the Electron window.api for standalone web browser development.
 * This allows designers to iterate on the UI without running the full Electron app.
 */

const isElectron = typeof window !== 'undefined' && window.api !== undefined;

if (!isElectron) {
  console.warn('Electron window.api not detected. Injecting web-browser mocks.');

  (window as any).api = {
    selectWorkspace: async () => {
      console.log('[Mock] selectWorkspace called');
      return '/mock/workspace';
    },
    listTasks: async (path: string) => {
      console.log(`[Mock] listTasks called for path: ${path}`);
      return [
        { name: 'deploy.yaml', path: 'deploy.yaml', isDirectory: false },
        { name: 'build.yaml', path: 'build.yaml', isDirectory: false },
        { name: 'scripts', path: 'scripts', isDirectory: true, children: [
          { name: 'setup.yaml', path: 'scripts/setup.yaml', isDirectory: false },
          { name: 'teardown.yaml', path: 'scripts/teardown.yaml', isDirectory: false },
        ]},
        { name: 'test.yaml', path: 'test.yaml', isDirectory: false },
      ];
    },
    saveTask: async (path: string, filename: string, content: string) => {
      console.log(`[Mock] saveTask called: ${path}/${filename}`);
      console.log('Content:', content);
      return true;
    },
    readTask: async (path: string, filename: string) => {
      console.log(`[Mock] readTask called: ${path}/${filename}`);
      return `name: "Mock Task"
description: "This is a mocked task for browser development"
executor: "bash"
command: "-c"
arguments:
  - 'echo "Hello from Browser Mock!"'
`;
    },
    runTask: async (path: string, filename: string) => {
      console.log(`[Mock] runTask called: ${path}/${filename}`);
      // Simulate some console output
      const api = (window as any).api;
      if (api._consoleCallback) {
        api._consoleCallback({ type: 'stdout', text: 'Starting mock task...\n' });
        setTimeout(() => {
          api._consoleCallback({ type: 'stdout', text: 'Task running in browser mock mode.\n' });
        }, 500);
        setTimeout(() => {
          api._consoleCallback({ type: 'stdout', text: 'Done!\n' });
          api._consoleCallback({ type: 'exit', text: '0' });
        }, 1500);
      }
      return true;
    },
    stopTask: async () => {
      console.log('[Mock] stopTask called');
      return true;
    },
    createResource: async (path: string, name: string, isFolder: boolean) => {
      console.log(`[Mock] createResource called: ${path}/${name} (isFolder: ${isFolder})`);
      return true;
    },
    renameResource: async (path: string, oldName: string, newName: string) => {
      console.log(`[Mock] renameResource called: ${path} ${oldName} -> ${newName}`);
      return true;
    },
    deleteResource: async (path: string, name: string) => {
      console.log(`[Mock] deleteResource called: ${path}/${name}`);
      return true;
    },
    onConsoleData: (callback: (data: { type: string, text: string }) => void) => {
      console.log('[Mock] onConsoleData listener registered');
      (window as any).api._consoleCallback = callback;
    }
  };
}

export {};
