import { describe, it, expect } from 'vitest';
import { parseTaskConfig, prepareExecution } from './taskRunner';
import { resolve } from 'path';

describe('taskRunner', () => {
  describe('parseTaskConfig', () => {
    it('should parse valid YAML', () => {
      const yaml = `
name: "Test Task"
executor: "bash"
command: "echo"
arguments: ["hello"]
`;
      const config = parseTaskConfig(yaml);
      expect(config.name).toBe("Test Task");
      expect(config.executor).toBe("bash");
      expect(config.command).toBe("echo");
      expect(config.arguments).toEqual(["hello"]);
    });

    it('should throw error for missing name', () => {
      const yaml = `
executor: "bash"
command: "echo"
`;
      expect(() => parseTaskConfig(yaml)).toThrow('Missing required attribute: "name"');
    });

    it('should throw error for invalid YAML', () => {
      const yaml = `
name: [
`;
      expect(() => parseTaskConfig(yaml)).toThrow();
    });
  });

  describe('prepareExecution', () => {
    it('should resolve working directory relative to workspace', () => {
      const workspace = "/tmp/workspace";
      const config = {
        name: "Test",
        executor: "node",
        command: "app.js",
        workingDirectory: "./src"
      };
      const { cwd } = prepareExecution(workspace, config);
      expect(cwd).toBe(resolve(workspace, "./src"));
    });

    it('should handle smart shell interpretation', () => {
      const workspace = "/tmp/workspace";
      const config = {
        name: "Test",
        executor: "bash",
        command: "ls",
        arguments: ["-la"]
      };
      const { execBase, args } = prepareExecution(workspace, config);
      expect(execBase).toBe("bash");
      expect(args).toEqual(["-c", "ls -la"]);
    });
  });
});
