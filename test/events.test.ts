import { fileURLToPath } from 'node:url';
import { $fetch, fetch, setup } from '@nuxt/test-utils/e2e';
import { describe, expect, it } from 'vitest';

describe('the events example', async () => {
  await setup({ rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)) });

  it('lists the events with links to their pages', async () => {
    const html = await $fetch<string>('/');
    expect(html).toContain('Summer opening');
    expect(html).toContain('href="/events/summer-opening"');
  });

  it('shows one event in the time zone of its venue', async () => {
    const html = await $fetch<string>('/events/summer-opening');
    expect(html).toContain('May 1, 2027, 7:30');
  });

  it('loads the code of the event page only on that page', async () => {
    const scriptsOf = async (path: string) => {
      const html = await $fetch<string>(path);
      const urls = new Set([...html.matchAll(/\/_nuxt\/[\w-]+\.js/g)].map(([url]) => url));
      return (await Promise.all([...urls].map((url) => $fetch<string>(url, { responseType: 'text' })))).join('\n');
    };
    expect(await scriptsOf('/events/summer-opening')).toContain('class:"event-detail"');
    expect(await scriptsOf('/')).not.toContain('class:"event-detail"');
  });

  it('answers 404 for an event that does not exist', async () => {
    const response = await fetch('/events/unknown');
    expect(response.status).toBe(404);
  });
});
