import js from '@eslint/js';
import globals from 'globals';
import pluginReact from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import pluginReactRefresh from 'eslint-plugin-react-refresh';
import pluginImport from 'eslint-plugin-import';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist/', 'node_modules/', 'build/']),
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    extends: [
      js.configs.recommended,
      pluginReact.configs.flat['jsx-runtime'],
      pluginReactHooks.configs.flat.recommended,
      pluginReactRefresh.configs.vite,
      pluginImport.flatConfigs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
      'import/core-modules': ['eslint/config'],
    },
    rules: {
      semi: 'error',
      'no-unused-vars': 'error',
      'no-undef': 'error',
      'prefer-const': 'warn',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react/jsx-uses-vars': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/refs': 'off',
      'react-refresh/only-export-components': 'warn',
      'import/no-unresolved': 'error',
      'import/extensions': ['error', 'ignorePackages'],
    },
  },
]);
