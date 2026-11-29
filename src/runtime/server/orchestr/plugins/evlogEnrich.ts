import { createGeoEnricher, createRequestSizeEnricher, createUserAgentEnricher } from 'evlog/enrichers';
import { defineNitroPlugin } from '#imports';

export default defineNitroPlugin((nitroApp) => {
  const enrichers = [createUserAgentEnricher(), createGeoEnricher(), createRequestSizeEnricher()];

  nitroApp.hooks.hook('evlog:enrich', (ctx) => {
    for (const enricher of enrichers) enricher(ctx);
  });
});
