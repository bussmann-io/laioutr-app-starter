import type { EventBase } from '../../../shared/tokens/events';
import type { EventRecord } from '../../client/demo/createDemoClient';
import type { EntityComponentType } from '@laioutr-core/core-types/orchestr';

export const toEventBase = (record: EventRecord): EntityComponentType<typeof EventBase> => ({
  name: record.title,
  slug: record.handle,
  venue: record.location.name,
  startsAt: new Date(record.starts_at),
  endsAt: new Date(record.ends_at),
  timeZone: record.location.time_zone,
});
