import { describe, it, expect } from 'vitest';
import { validateYaml } from './validation';

describe('validation', () => {
  it('should return success for valid yaml', () => {
    const yaml = `
name: "Valid Task"
executor: "bash"
command: "ls"
`;
    const result = validateYaml(yaml);
    expect(result.success).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should return errors for missing required fields', () => {
    const yaml = `
name: "Missing Executor"
command: "ls"
`;
    const result = validateYaml(yaml);
    expect(result.success).toBe(false);
    expect(result.errors).toContain('Missing required attribute: "executor"');
  });

  it('should return error for invalid executor', () => {
    const yaml = `
name: "Invalid Executor"
executor: "non-existent"
command: "ls"
`;
    const result = validateYaml(yaml);
    expect(result.success).toBe(false);
    expect(result.errors[0]).toContain('Invalid executor');
  });

  it('should return error for malformed yaml', () => {
    const yaml = `
name: "Malformed
  executor: bash
`;
    const result = validateYaml(yaml);
    expect(result.success).toBe(false);
    expect(result.errors[0]).toContain('YAML Syntax Error');
  });

  it('should validate arguments is an array', () => {
    const yaml = `
name: "Invalid Args"
executor: "bash"
command: "ls"
arguments: "not-an-array"
`;
    const result = validateYaml(yaml);
    expect(result.success).toBe(false);
    expect(result.errors).toContain('Attribute "arguments" must be an array of strings');
  });

  it('should validate environment is an object', () => {
    const yaml = `
name: "Invalid Env"
executor: "bash"
command: "ls"
environment: "not-an-object"
`;
    const result = validateYaml(yaml);
    expect(result.success).toBe(false);
    expect(result.errors).toContain('Attribute "environment" must be an object');
  });
});
