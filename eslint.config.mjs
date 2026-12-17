// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import pluginCypress from 'eslint-plugin-cypress';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'cypress/screenshots/**',
      'cypress/videos/**',
      'allure-results/**',
      'allure-report/**',
    ],
  },
  {
    files: ['cypress/**/*.ts', '**/*.cy.ts'],
    plugins: {
      cypress: pluginCypress,
    },
    rules: {
      ...pluginCypress.configs.recommended.rules,
      '@typescript-eslint/no-unused-expressions': 'off',
    },
    languageOptions: {
      globals: {
        ...pluginCypress.configs.globals.globals,
      },
    },
  },
);
