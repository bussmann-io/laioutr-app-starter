import { expect, it } from 'vitest'
import { toEventBase } from './toEventBase'

it('turns a demo API record into the event that sections get', () => {
  const record = {
    id: '1',
    handle: 'summer-opening',
    title: 'Summer opening',
    starts_at: '2027-05-01T17:30:00Z',
    ends_at: '2027-05-01T21:00:00Z',
    location: {
      name: 'Berlin',
      time_zone: 'Europe/Berlin',
    },
    seats_left: 12,
  }

  expect(toEventBase(record)).toEqual({
    name: 'Summer opening',
    slug: 'summer-opening',
    venue: 'Berlin',
    startsAt: new Date('2027-05-01T17:30:00Z'),
    endsAt: new Date('2027-05-01T21:00:00Z'),
    timeZone: 'Europe/Berlin',
  })
})
