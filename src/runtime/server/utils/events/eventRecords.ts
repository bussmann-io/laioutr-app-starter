import { createPassthroughToken } from '#imports';
import type { EventRecord } from '../../client/demo/createDemoClient';

export const eventRecords = createPassthroughToken<EventRecord[]>('@laioutr-org/my-org__my-app/event-records');
