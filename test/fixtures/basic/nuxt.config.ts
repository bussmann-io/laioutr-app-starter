import { readFileSync } from 'node:fs';
import MyModule from '../../../src/module';

const laioutrrc = JSON.parse(readFileSync(new URL('../../../playground/fixtures/laioutrrc.json', import.meta.url), 'utf8'));
laioutrrc.laioutr.projectSecretKey = 'test';

export default defineNuxtConfig({
  modules: [MyModule, '@laioutr-core/frontend-core'],
  laioutr: { laioutrrc },
});
