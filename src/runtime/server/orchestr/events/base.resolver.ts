import { EventBase } from '../../../shared/tokens/events'
import { toEventBase } from '../../mappers/events/toEventBase'
import { defineDemoComponentResolver } from '../../middleware/defineDemo'
import { eventRecords } from '../../utils/events/eventRecords'

export default defineDemoComponentResolver({
  entityType: 'Event',
  label: 'Event',
  provides: [EventBase],
  resolve: async ({ entityIds, context, passthrough, $entity }) => {
    const passedOn = (passthrough.get(eventRecords) ?? []).filter(({ id }) => entityIds.includes(id))
    const missingIds = entityIds.filter((entityId) => !passedOn.some(({ id }) => id === entityId))
    const fetched = missingIds.length > 0 ? await context.demo.findEvents(missingIds) : []

    return {
      entities: [...passedOn, ...fetched].map((record) =>
        $entity({
          id: record.id,
          base: () => toEventBase(record),
        })
      ),
      notFound: missingIds.filter((missingId) => !fetched.some(({ id }) => id === missingId)),
    }
  },
})
