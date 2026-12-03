import { z } from 'zod/v4';
import { defineActionToken, defineEntityComponentToken, defineQueryToken } from '@laioutr-core/core-types/orchestr';

export const EventBase = defineEntityComponentToken('base', {
  entityType: 'Event',
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    venue: z.string(),
    startsAt: z.date(),
    endsAt: z.date(),
    timeZone: z.string(),
  }),
});

export const EventListQuery = defineQueryToken('my-laioutr-app/events/list', {
  entity: 'Event',
  type: 'multi',
  label: 'All events',
  input: z.object({}),
});

export const EventBySlugQuery = defineQueryToken('my-laioutr-app/events/by-slug', {
  entity: 'Event',
  type: 'single',
  label: 'Event by slug',
  input: z.object({ slug: z.string() }),
});

export const EventRegisterAction = defineActionToken('my-laioutr-app/events/register', {
  input: z.object({ eventId: z.string(), email: z.email() }),
  output: z.object({ status: z.enum(['registered', 'full']) }),
});
