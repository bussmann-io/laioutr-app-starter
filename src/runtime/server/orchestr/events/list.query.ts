import { EventListQuery } from '../../../shared/tokens/events'
import { defineDemoQuery } from '../../middleware/defineDemo'
import { eventRecords } from '../../utils/events/eventRecords'

export default defineDemoQuery(EventListQuery, async ({ context, pagination, passthrough }) => {
  const { events, total } = await context.demo.listEvents(pagination)
  passthrough.set(eventRecords, events)
  return {
    ids: events.map(({ id }) => id),
    total,
  }
})
