import { readFileSync } from 'node:fs';

const laioutrrc = JSON.parse(readFileSync(new URL('../../../playground/fixtures/laioutrrc.json', import.meta.url), 'utf8'));
laioutrrc.laioutr.projectSecretKey = 'test';

export default defineNuxtConfig({
  modules: [process.env.E2E_MODULE ?? '../../../src/module', '@laioutr-core/frontend-core'],
  laioutr: { laioutrrc },
  test: false,
});
