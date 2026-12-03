import { fileURLToPath } from 'node:url';
import { $fetch, fetch, setup } from '@nuxt/test-utils/e2e';
import { describe, expect, it } from 'vitest';

describe('the events example', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
    buildDir: fileURLToPath(new URL('./fixtures/basic/.nuxt/test/events', import.meta.url)),
  });

  it('lists the events with links to their pages', async () => {
    const html = await $fetch<string>('/');
    expect(html).toContain('Summer opening');
    expect(html).toContain('href="/events/summer-opening"');
  });

  it('shows one event in the time zone of its venue', async () => {
    const html = await $fetch<string>('/events/summer-opening');
    expect(html).toContain('May 1, 2027, 7:30');
  });

  it('answers 404 for an event that does not exist', async () => {
    const response = await fetch('/events/unknown');
    expect(response.status).toBe(404);
  });
});
