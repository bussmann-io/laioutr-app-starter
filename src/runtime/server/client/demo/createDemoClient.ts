import { createError } from 'evlog'
import { z } from 'zod/v4'
import { demoEvents } from './demoEvents'
import type { RequestLogger } from 'evlog'
import { parseEach } from '../../../shared/utils/common/parseEach'

const eventRecord = z.object({
  id: z.string(),
  handle: z.string(),
  title: z.string(),
  starts_at: z.iso.datetime(),
  ends_at: z.iso.datetime(),
  location: z.object({
    name: z.string(),
    time_zone: z.string(),
  }),
  seats_left: z.number().int(),
})

export type EventRecord = z.infer<typeof eventRecord>

export const createDemoClient = (log: RequestLogger) => {
  const fetchEvents = async () => {
    const { valid, errors } = parseEach(eventRecord, demoEvents)
    for (const error of errors) log.warn(`Skipped an event from the demo API: ${z.prettifyError(error)}`)
    return valid
  }

  return {
    listEvents: async (page?: { offset: number; limit: number }) => {
      const events = await fetchEvents()
      return {
        total: events.length,
        events: page ? events.slice(page.offset, page.offset + page.limit) : events,
      }
    },

    findEvents: async (ids: string[]) => (await fetchEvents()).filter(({ id }) => ids.includes(id)),

    findEventByHandle: async (handle: string) => (await fetchEvents()).find((event) => event.handle === handle),

    register: async (eventId: string, _email: string): Promise<'registered' | 'full'> => {
      const event = (await fetchEvents()).find(({ id }) => id === eventId)
      if (!event) {
        throw createError({
          message: 'Event not found',
          status: 404,
          why: `The demo API has no event with the id ${eventId}`,
          fix: 'Reload the page, the event may be over',
        })
      }
      return event.seats_left > 0 ? 'registered' : 'full'
    },
  }
}
