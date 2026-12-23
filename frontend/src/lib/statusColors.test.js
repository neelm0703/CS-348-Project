import { expect, test } from 'vitest'
import { statusColor } from './statusColors.js'

test('statuses use their named colours', () => {
  expect(statusColor('Applied')).toEqual({ text: '#5F656B', tint: '#ECEEF0' })
  expect(statusColor('Rejected')).toEqual({ text: '#963A30', tint: '#F5E3E0' })
})

test('an unknown name falls back to the Applied grey', () => {
  expect(statusColor('Onsite')).toEqual({ text: '#5F656B', tint: '#ECEEF0' })
})
