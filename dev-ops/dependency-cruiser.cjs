const domain = '^src/runtime/(?:app/(?:sections|blocks|components|composables)|server/(?:orchestr|mappers|utils)|shared/utils)/([^/]+)/'
const domainPrivate = '^src/runtime/(?:app/components|server/(?:mappers|utils)|shared/utils)/'

module.exports = {
  forbidden: [
    {
      name: 'no-cross-domain',
      comment: "This file belongs to another domain. Use that domain's tokens or composables, or move the code to common/.",
      severity: 'error',
      from: { path: domain },
      to: {
        path: domainPrivate,
        pathNot: `${domainPrivate}(?:$1|common)/`,
      },
    },
    {
      name: 'page-type-not-listed',
      comment: 'Add this page type to the list in app/plugins/pageTypes.ts. Without it, links to its pages are empty.',
      severity: 'error',
      from: { path: '^src/runtime/app/plugins/' },
      module: {
        path: '^src/runtime/shared/page-types/',
        numberOfDependentsLessThan: 1,
      },
    },
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-dev-dependencies-in-runtime',
      severity: 'error',
      from: {
        path: '^src/',
        pathNot: '\\.test\\.ts$',
      },
      to: {
        dependencyTypes: ['npm-dev'],
        dependencyTypesNot: ['type-only', 'npm-peer'],
        pathNot: '^node_modules/(@nuxt/schema|nuxt)/',
      },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(^|/)\\.nuxt/' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
    },
  },
}
