import { createPassthroughToken } from '#imports';
import type { EventRecord } from '../../client/demo/createDemoClient';

export const eventRecords = createPassthroughToken<EventRecord[]>('my-laioutr-app/event-records');
