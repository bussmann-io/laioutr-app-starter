import eslintComments from '@eslint-community/eslint-plugin-eslint-comments';
import jsdocPlugin from 'eslint-plugin-jsdoc';
import larrylint from 'larrylint';
import comments from './dev-ops/eslint/comments.mjs';
import config from '@laioutr/eslint-config/nuxt-module';

const logWith = 'Log with useLogger(event) from evlog/nitro on the server, or log on the client.';

const consoleGlobal = { name: 'console', message: `console skips evlog's wide events. ${logWith}` };

const consolaImport = {
  selector: "ImportDeclaration[source.value='consola']",
  message: `consola skips evlog's wide events. ${logWith}`,
};

export default [
  ...config,
  ...(await larrylint()),
  {
    plugins: { comments, jsdoc: jsdocPlugin, '@eslint-community/eslint-comments': eslintComments },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      'comments/max-lines': 'error',
      'comments/no-banners': 'error',
      'jsdoc/informative-docs': 'error',
      '@eslint-community/eslint-comments/require-description': 'error',
    },
  },
  {
    files: ['src/**/*.{ts,vue}'],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname, extraFileExtensions: ['.vue'] },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
    },
  },
  {
    files: ['src/runtime/**/*.{ts,vue}'],
    rules: {
      'no-restricted-globals': ['error', consoleGlobal],
      'no-restricted-syntax': ['error', consolaImport],
    },
  },
  {
    files: ['src/runtime/server/**/*.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        consoleGlobal,
        {
          name: 'createError',
          message: "The auto-imported createError is h3's and has no why or fix. Import createError from evlog.",
        },
        {
          name: 'useLogger',
          message: "The auto-imported useLogger can be another logger's. Import useLogger from evlog/nitro.",
        },
      ],
      'no-restricted-syntax': [
        'error',
        consolaImport,
        {
          selector: "ImportDeclaration[source.value='h3'] > ImportSpecifier[imported.name='createError']",
          message: "h3's createError has no why or fix. Import createError from evlog.",
        },
        {
          selector: "ImportDeclaration[source.value='#imports'] > ImportSpecifier[imported.name=/^(createError|useLogger)$/]",
          message: '#imports can resolve this to h3 or another logger. Import createError from evlog and useLogger from evlog/nitro.',
        },
      ],
    },
  },
];
