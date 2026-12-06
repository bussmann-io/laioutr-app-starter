import eslintComments from '@eslint-community/eslint-plugin-eslint-comments'
import stylistic from '@stylistic/eslint-plugin'
import jsdocPlugin from 'eslint-plugin-jsdoc'
import vueA11y from 'eslint-plugin-vuejs-accessibility'
import larrylint from 'larrylint'
import comments from './dev-ops/eslint/comments.mjs'
import pkg from './package.json' with { type: 'json' }
import config from '@laioutr/eslint-config/nuxt-module'
import cssLayers from '@laioutr/eslint-config/vue-css-layers'

const appName = pkg.name.split('/').at(-1).split('__').at(-1)

const logWith = 'Log with useLogger(event) from evlog/nitro on the server, or log on the client.'

const consoleGlobal = {
  name: 'console',
  message: `console skips evlog's wide events. ${logWith}`,
}

const consolaImport = {
  selector: "ImportDeclaration[source.value='consola']",
  message: `consola skips evlog's wide events. ${logWith}`,
}

const dataFunctions = [
  'fetchAction',
  'invalidateOrchestrQueries',
  'useAsyncData',
  'useEntityQuery',
  'useFetch',
  'useFetchAction',
  'useLazyAsyncData',
  'useLazyFetch',
  'useMutation',
  'useMutationAction',
  'useOrchestrStore',
  'useQuery',
  'useQueryAction',
  'useQueryCache',
]

const inComposable = 'Load and change data in a composable under composables/<domain>/. The component only shows it.'

const silentCatch = ':not(:has(ThrowStatement)):not(:has(CallExpression[callee.property.name=/^(warn|error)$/]))'

const serverGlobals = [
  consoleGlobal,
  {
    name: 'createError',
    message: "The auto-imported createError is h3's and has no why or fix. Import createError from evlog.",
  },
  {
    name: 'useLogger',
    message: "The auto-imported useLogger can be another logger's. Import useLogger from evlog/nitro.",
  },
]

const serverSyntax = [
  consolaImport,
  {
    selector: "ImportDeclaration[source.value='h3'] > ImportSpecifier[imported.name='createError']",
    message: "h3's createError has no why or fix. Import createError from evlog.",
  },
  {
    selector: "ImportDeclaration[source.value='#imports'] > ImportSpecifier[imported.name=/^(createError|useLogger)$/]",
    message: '#imports can resolve this to h3 or another logger. Import createError from evlog and useLogger from evlog/nitro.',
  },
  {
    selector: `CatchClause${silentCatch}, CallExpression[callee.property.name='catch'] > :function${silentCatch}`,
    message: 'This catch hides the error. Log it with useLogger(event).warn() or throw it again.',
  },
]

const checkedReaders = (readers) =>
  Object.entries(readers).map(([name, checked]) => ({
    name,
    message: `${name} trusts whatever the request sent. Use ${checked}(event, schema.parse) with a zod schema.`,
  }))

const urlInput = checkedReaders({
  getQuery: 'getValidatedQuery',
  getRouterParam: 'getValidatedRouterParams',
  getRouterParams: 'getValidatedRouterParams',
})

const routeInput = [...urlInput, ...checkedReaders({ readBody: 'readValidatedBody' })]

const webhookInput = [
  ...urlInput,
  ...['readBody', 'readValidatedBody'].map((name) => ({
    name,
    message: `${name} parses the body before its signature is checked. Read readRawBody(event), check the signature, then parse it with a zod schema.`,
  })),
]

const importBans = (bans) =>
  bans.map(({ name, message }) => ({
    selector: `ImportDeclaration[source.value=/^(h3|#imports)$/] > ImportSpecifier[imported.name='${name}']`,
    message,
  }))

const named = (files, message) => ({
  files,
  rules: {
    'no-restricted-syntax': [
      'error',
      {
        selector: 'Program',
        message,
      },
    ],
  },
})

export default [
  ...config,
  ...(await larrylint()),
  ...cssLayers,
  {
    plugins: {
      comments,
      jsdoc: jsdocPlugin,
      '@eslint-community/eslint-comments': eslintComments,
    },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      'comments/max-lines': 'error',
      'comments/no-banners': 'error',
      'jsdoc/informative-docs': 'error',
      '@eslint-community/eslint-comments/require-description': 'error',
      'no-warning-comments': [
        'error',
        {
          terms: ['fallow-ignore'],
          location: 'anywhere',
        },
      ],
    },
  },
  {
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/list-style': [
        'error',
        {
          overrides: {
            '()': 'off',
            '[]': 'off',
            '{}': 'off',
            '<>': 'off',
            ObjectExpression: {
              singleLine: {
                spacing: 'always',
                maxItems: 1,
              },
            },
          },
        },
      ],
      'vue/object-curly-newline': ['error', { ObjectExpression: { minProperties: 2 } }],
    },
  },
  {
    files: ['**/*.vue'],
    plugins: { 'vuejs-accessibility': vueA11y },
    rules: vueA11y.configs.recommended.rules,
  },
  {
    files: ['src/**/*.{ts,vue}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: ['.vue'],
      },
    },
    rules: {
      '@typescript-eslint/no-deprecated': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
    },
  },
  {
    files: ['src/runtime/**/*.{ts,vue}'],
    rules: {
      'no-restricted-globals': ['error', consoleGlobal],
      'no-restricted-syntax': ['error', consolaImport],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
    },
  },
  {
    files: ['src/runtime/app/**/*.vue'],
    rules: {
      'vue/enforce-style-attribute': ['error', { allow: ['plain'] }],
      'vue/no-bare-strings-in-template': [
        'error',
        {
          attributes: {
            '/.+/': [
              'title',
              'aria-label',
              'aria-placeholder',
              'aria-roledescription',
              'aria-valuetext',
              'heading',
              'subline',
              'description',
              'caption',
              'label',
              'placeholder',
            ],
            img: ['alt'],
          },
        },
      ],
      'no-restricted-globals': [
        'error',
        consoleGlobal,
        ...['fetch', '$fetch', ...dataFunctions].map((name) => ({
          name,
          message: inComposable,
        })),
      ],
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '#imports',
              importNames: dataFunctions,
              allowTypeImports: true,
              message: inComposable,
            },
          ],
          patterns: [
            {
              allowTypeImports: true,
              regex: '^(?!#ui-kit/).*/[A-Z]\\w+(Sheet|Drawer|Dialog|Modal|Overlay)\\.vue$',
              message: 'This opens on a click. Load it with defineAsyncComponent(() => import()), so pages do not ship it up front.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/runtime/app/**/*.ts'],
    ignores: ['src/runtime/app/**/*.test.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        consolaImport,
        {
          selector:
            ':matches(Program, Program > ExportNamedDeclaration) > VariableDeclaration > VariableDeclarator > CallExpression[callee.name=/^(ref|shallowRef|reactive|shallowReactive)$/]',
          message:
            'On the server, every visitor shares a ref created outside a function. Create it inside the composable, or use useState().',
        },
      ],
    },
  },
  {
    files: ['src/runtime/app/{sections,blocks}/**/*.vue'],
    rules: {
      'vue/max-lines-per-block': [
        'error',
        {
          template: 60,
          skipBlankLines: true,
        },
      ],
      'vue/no-restricted-block': [
        'error',
        {
          element: 'style',
          message: 'Sections and blocks have no styles of their own. Move the markup and its styles to a component.',
        },
      ],
      'no-restricted-syntax': [
        'error',
        consolaImport,
        {
          selector: "Property[key.name='name'] > Literal[value=/^(background|customBackground|margin|padding)$/]",
          message: 'This field exists in shared-fields/. Import it, so it looks and works the same everywhere.',
        },
        {
          selector:
            "Property[key.name='name'] > Literal[value=/^(sectionBackground|backgroundColor|blockMargin|blockPadding|innerBlockPadding)$/]",
          message: 'Laioutr calls these fields background, margin and padding. Import them from shared-fields/.',
        },
      ],
    },
  },
  {
    files: ['src/runtime/shared/**/*.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        consolaImport,
        {
          selector: `CallExpression[callee.name=/^define(Query|Link|Action|PageType)Token$/] > Literal:first-child:not([value=/^${appName}\\x2F/])`,
          message: `Start this name with ${appName}/. Studio stores it, and another app may use the same name.`,
        },
      ],
    },
  },
  {
    files: ['src/runtime/server/**/*.ts'],
    rules: {
      'no-restricted-globals': ['error', ...serverGlobals],
      'no-restricted-syntax': ['error', ...serverSyntax],
    },
  },
  {
    files: ['src/runtime/server/nitro/**/*.ts'],
    rules: {
      'no-restricted-globals': ['error', ...serverGlobals, ...routeInput],
      'no-restricted-syntax': ['error', ...serverSyntax, ...importBans(routeInput)],
    },
  },
  {
    files: ['src/runtime/server/nitro/routes/webhooks/**/*.ts'],
    rules: {
      'no-restricted-globals': ['error', ...serverGlobals, ...webhookInput],
      'no-restricted-syntax': ['error', ...serverSyntax, ...importBans(webhookInput)],
    },
  },
  named(['src/**/+([!.])-*.ts', 'src/**/[A-Z]*.ts'], 'TypeScript files are named in camelCase, such as bySlug.query.ts. Rename this file.'),
  named(['src/**/*-*.vue', 'src/**/[a-z]*.vue'], 'Components are named in PascalCase, such as EventCard.vue. Rename this file.'),
  named(['src/**/*[A-Z]*/**/*.{ts,vue}'], 'Folders are named in kebab-case, such as page-types. Rename the folder of this file.'),
  {
    ...named(
      ['**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts}'],
      'Vitest never runs this file. Name it like the file it tests, such as toEventBase.test.ts, and put it next to that file.'
    ),
    ignores: ['src/**/*.test.ts', 'test/**/*.test.ts', 'dev-ops/**/*.test.mjs'],
  },
]
