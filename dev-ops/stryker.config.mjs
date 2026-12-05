export default {
  testRunner: 'vitest',
  plugins: ['@stryker-mutator/vitest-runner'],
  mutate: ['src/runtime/**/*.ts', '!src/**/*.test.ts', '!src/**/*.d.ts'],
  ignorePatterns: ['dist', '!.nuxt', '!playground/.nuxt'],
  allowEmpty: true,
  incremental: true,
  reporters: ['clear-text', 'progress', 'html'],
  thresholds: {
    high: 80,
    low: 60,
    break: null,
  },
}
