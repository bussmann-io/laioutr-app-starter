import { definePageTypeToken } from '@laioutr-core/core-types/frontend'
import { EventBySlugQuery } from '../tokens/events'

export const EventDetailPage = definePageTypeToken('my-app/event-detail', {
  kind: 'dynamic',
  studio: {
    label: 'Event detail page',
    group: 'Events',
    icon: 'calendar',
  },
  requiredQueries: [
    {
      alias: 'event',
      entityType: 'Event',
      pageSubject: true,
      default: {
        label: 'Event of the page',
        urlAlias: '_',
        token: EventBySlugQuery,
        inputRules: { slug: { var: 'route.params.slug' } },
      },
    },
  ],
  pathConstraints: {
    requiredParams: ['slug'],
    default: '/events/:slug',
  },
  resolveFor: [{ referenceType: 'Event' }],
})
