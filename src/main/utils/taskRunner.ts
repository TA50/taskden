import yaml from 'js-yaml';
import { spawn, ChildProcess } from 'child_process';
import { resolve, join } from 'path';

export interface TaskConfig {
  name: string;
  executor: string;
  command: string;
  workingDirectory?: string;
  arguments?: string[];
  environment?: Record<string, string>;
}

export function parseTaskConfig(content: string): TaskConfig {
  const doc = yaml.load(content) as any;
  if (!doc || typeof doc !== 'object') throw new Error("Invalid YAML content");
  if (!doc.name) throw new Error("Missing task name");
  if (!doc.executor) throw new Error("Missing executor");
  if (!doc.command) throw new Error("Missing command");
  return doc as TaskConfig;
}

export function prepareExecution(workspacePath: string, config: TaskConfig) {
  const execBase = config.executor;
  let args = [config.command, ...(config.arguments || [])].filter(Boolean);
  const cwd = config.workingDirectory ? resolve(workspacePath, config.workingDirectory) : workspacePath;

  // Smart interpretation: if executor is a shell, wrap it as an inline command string
  if (['bash', 'sh', 'zsh', 'pwsh'].includes(execBase) && !config.command.includes('.') && config.command !== '-c') {
    const inlineScript = [
      config.command,
      ...(config.arguments || []).map((arg) => (typeof arg === 'string' && arg.includes(' ')) ? `"${arg}"` : arg)
    ].join(' ');
    args = ['-c', inlineScript];
  }

  return { execBase, args, cwd };
}
