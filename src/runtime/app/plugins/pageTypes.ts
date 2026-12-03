import { defineNuxtPlugin } from '#imports';
import { pageTypeTokenRegistry } from '@laioutr-core/core-types/frontend';
import { EventDetailPage } from '../../shared/page-types/eventDetail.pagetype';

export default defineNuxtPlugin(() => {
  for (const pageType of [EventDetailPage]) pageTypeTokenRegistry.getMetadata(pageType);
});
