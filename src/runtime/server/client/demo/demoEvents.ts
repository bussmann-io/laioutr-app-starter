const location = {
  name: 'Berlin',
  time_zone: 'Europe/Berlin',
}

export const demoEvents: unknown[] = [
  {
    id: '1',
    handle: 'summer-opening',
    title: 'Summer opening',
    starts_at: '2027-05-01T17:30:00Z',
    ends_at: '2027-05-01T21:00:00Z',
    location,
    seats_left: 12,
  },
  {
    id: '2',
    handle: 'harvest-market',
    title: 'Harvest market',
    starts_at: '2027-09-18T08:00:00Z',
    ends_at: '2027-09-19T16:00:00Z',
    location,
    seats_left: 0,
  },
]
