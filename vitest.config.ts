import { defineVitestProject } from '@nuxt/test-utils/config'
import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      include: ['src/runtime/server/mappers/**', 'src/runtime/shared/utils/**'],
      reporter: ['text'],
      thresholds: {
        100: true,
        perFile: true,
      },
    },
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts', 'dev-ops/**/*.test.mjs'],
          exclude: [...configDefaults.exclude, 'src/runtime/app/**'],
          environment: 'node',
        },
      },
      await defineVitestProject({
        test: {
          name: 'nuxt',
          include: ['src/runtime/app/**/*.test.ts'],
          environment: 'nuxt',
          environmentOptions: { nuxt: { rootDir: './playground' } },
        },
      }),
      {
        test: {
          name: 'e2e',
          include: ['test/**/*.test.ts'],
          environment: 'node',
          globalSetup: './test/removeBuilds.ts',
        },
      },
    ],
  },
})
