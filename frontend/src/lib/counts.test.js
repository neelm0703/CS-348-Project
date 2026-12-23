import { expect, test } from 'vitest'
import { countByStatus } from './counts.js'

const statuses = [
  { status_id: 1, name: 'Applied' },
  { status_id: 2, name: 'OA' },
  { status_id: 4, name: 'Offer' },
]

test('counts applications per status, in status order, including zeros', () => {
  const applications = [{ status_id: 4 }, { status_id: 1 }, { status_id: 4 }]
  expect(countByStatus(statuses, applications)).toEqual([
    { status_id: 1, name: 'Applied', count: 1 },
    { status_id: 2, name: 'OA', count: 0 },
    { status_id: 4, name: 'Offer', count: 2 },
  ])
})

test('no applications gives every status a zero', () => {
  expect(countByStatus(statuses, []).map((s) => s.count)).toEqual([0, 0, 0])
})

test('ignores applications whose status is not in the list', () => {
  expect(countByStatus(statuses, [{ status_id: 99 }]).map((s) => s.count)).toEqual([0, 0, 0])
})
