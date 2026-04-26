import yaml from 'js-yaml';
import { spawn, ChildProcess } from 'child_process';
import { resolve, join } from 'path';
import { validateYaml } from './validation';

export interface TaskConfig {
  name: string;
  executor: string;
  command: string;
  workingDirectory?: string;
  arguments?: string[];
  environment?: Record<string, string>;
}

export function parseTaskConfig(content: string): TaskConfig {
  const validation = validateYaml(content);
  if (!validation.success) {
    throw new Error(validation.errors.join('\n'));
  }
  return yaml.load(content) as TaskConfig;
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
