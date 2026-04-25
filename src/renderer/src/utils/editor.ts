import { configureMonacoYaml } from 'monaco-yaml';
import * as monaco from 'monaco-editor';
import schema from './schema.json';

export function setupYamlValidation() {
  configureMonacoYaml(monaco, {
    enableSchemaRequest: true,
    schemas: [
      {
        fileMatch: ['*.yaml', '*.yml'],
        uri: 'https://wardenstack.com/taskden/schema.json',
        schema: schema,
      },
    ],
  });
}
