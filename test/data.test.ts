import { describe, expect, test } from 'vitest'
import { HOLIDAYS, SOURCES, SUPPORTED_YEARS } from '../src/data/index'

function count(year: number, type: string): number {
  let n = 0
  for (const h of HOLIDAYS.values()) {
    if (h.date.startsWith(`${year}-`) && h.type === type) n++
  }
  return n
}

describe('holiday data', () => {
  test('2026 has 17 national and 8 joint-leave days', () => {
    expect(count(2026, 'national')).toBe(17)
    expect(count(2026, 'joint-leave')).toBe(8)
  })

  test('2027 has 18 national and 8 joint-leave days', () => {
    expect(count(2027, 'national')).toBe(18)
    expect(count(2027, 'joint-leave')).toBe(8)
  })

  test('every key is a real calendar date matching its entry', () => {
    for (const [key, h] of HOLIDAYS) {
      expect(h.date).toBe(key)
      expect(key).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      const [y, m, d] = key.split('-').map(Number) as [number, number, number]
      const roundTrip = new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10)
      expect(roundTrip).toBe(key)
      expect(h.name.length).toBeGreaterThan(0)
    }
  })

  test('supported years and sources line up', () => {
    expect(SUPPORTED_YEARS).toEqual([2026, 2027])
    for (const y of SUPPORTED_YEARS) expect(SOURCES[y]).toMatch(/SKB/)
  })

  test('spot checks', () => {
    expect(HOLIDAYS.get('2026-08-17')?.name).toBe('Proklamasi Kemerdekaan')
    expect(HOLIDAYS.get('2026-03-20')?.type).toBe('joint-leave')
    expect(HOLIDAYS.get('2027-12-26')?.type).toBe('national')
    expect(HOLIDAYS.get('2026-08-18')).toBeUndefined()
  })
})
