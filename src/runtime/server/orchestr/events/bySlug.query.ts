import { EventBySlugQuery } from '../../../shared/tokens/events';
import { defineDemoQuery } from '../../middleware/defineDemo';
import { eventRecords } from '../../utils/events/eventRecords';

export default defineDemoQuery(EventBySlugQuery, async ({ context, input, notFound, passthrough }) => {
  const event = await context.demo.findEventByHandle(input.slug);
  if (!event) return notFound();
  passthrough.set(eventRecords, [event]);
  return { id: event.id };
});
