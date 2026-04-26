import yaml from 'js-yaml';

export interface ValidationResult {
  success: boolean;
  errors: string[];
}

export function validateYaml(content: string): ValidationResult {
  const errors: string[] = [];
  try {
    const doc = yaml.load(content);
    
    if (!doc || typeof doc !== 'object') {
      return { success: false, errors: ['YAML must be a valid object'] };
    }

    const requiredFields = ['name', 'executor', 'command'];
    const typedDoc = doc as Record<string, any>;

    for (const field of requiredFields) {
      if (!typedDoc[field]) {
        errors.push(`Missing required attribute: "${field}"`);
      } else if (typeof typedDoc[field] !== 'string' || typedDoc[field].trim() === '') {
        errors.push(`Attribute "${field}" must be a non-empty string`);
      }
    }

    // Optional: Validate executor against a known list if desired
    const validExecutors = ["bash", "sh", "zsh", "pwsh", "powershell", "node", "python", "docker"];
    if (typedDoc.executor && !validExecutors.includes(typedDoc.executor)) {
      errors.push(`Invalid executor: "${typedDoc.executor}". Supported executors: ${validExecutors.join(', ')}`);
    }

    if (typedDoc.arguments && !Array.isArray(typedDoc.arguments)) {
      errors.push('Attribute "arguments" must be an array of strings');
    }

    if (typedDoc.environment && (typeof typedDoc.environment !== 'object' || Array.isArray(typedDoc.environment))) {
      errors.push('Attribute "environment" must be an object');
    }

    return {
      success: errors.length === 0,
      errors
    };
  } catch (err: any) {
    let message = err.message;
    if (err.mark) {
      message = `YAML Syntax Error at line ${err.mark.line + 1}, column ${err.mark.column + 1}: ${err.reason}`;
    }
    return {
      success: false,
      errors: [message]
    };
  }
}
