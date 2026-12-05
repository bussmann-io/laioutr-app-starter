import { fileURLToPath } from 'node:url';
import { $fetch, fetch, setup } from '@nuxt/test-utils/e2e';
import { describe, expect, it } from 'vitest';

describe('ssr', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
    setupTimeout: 300_000,
  });

  it('renders the index page', async () => {
    // Get response to a server-rendered page with `$fetch`.
    const html = await $fetch('/');
    // The fixture renders `<LfcApp />`, so frontend-core's generator tag proves the module booted with it.
    expect(html).toContain('<meta name="generator" content="Laioutr">');
  });

  describe('the events example', () => {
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

    it('serves its sample image from the public folder', async () => {
      const response = await fetch('/app-my-app/events/sample.svg');
      expect(response.status).toBe(200);
      expect(response.headers.get('content-type')).toContain('image/svg+xml');
    });
  });
});
