import { describe, expect, it } from 'vitest';
import { useConsentStore, useNuxtApp } from '#imports';

describe('the nuxt test environment', () => {
  it('boots the playground, so frontend-core composables resolve', () => {
    expect(useNuxtApp().$config.public).toBeDefined();
    expect(useConsentStore()).toBeDefined();
  });
});
