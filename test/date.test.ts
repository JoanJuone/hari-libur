import { describe, expect, test } from 'vitest'
import { addDays, assertSupported, dayOfWeek, toKey } from '../src/date'

describe('toKey', () => {
  test('passes a valid string through', () => {
    expect(toKey('2026-08-17')).toBe('2026-08-17')
  })

  test('reads a Date as a moment in WIB', () => {
    expect(toKey(new Date('2026-08-16T17:30:00Z'))).toBe('2026-08-17') // 00:30 WIB
    expect(toKey(new Date('2026-08-17T16:59:59Z'))).toBe('2026-08-17') // 23:59 WIB
    expect(toKey(new Date('2026-08-17T17:00:00Z'))).toBe('2026-08-18') // 00:00 WIB
  })

  test('rejects malformed or impossible dates', () => {
    for (const bad of ['2026-2-3', '2026-02-30', '17/08/2026', '', '2026-13-01', '2026-08-17T00:00:00Z']) {
      expect(() => toKey(bad)).toThrow(TypeError)
    }
    expect(() => toKey(new Date(NaN))).toThrow(TypeError)
    expect(() => toKey(20260817 as unknown as string)).toThrow(TypeError)
    expect(() => toKey(null as unknown as string)).toThrow(TypeError)
  })
})

describe('assertSupported', () => {
  test('accepts supported years', () => {
    expect(() => assertSupported('2026-01-01')).not.toThrow()
    expect(() => assertSupported('2027-12-31')).not.toThrow()
  })

  test('names the supported years when it throws', () => {
    expect(() => assertSupported('2025-12-31')).toThrow(RangeError)
    expect(() => assertSupported('2028-01-01')).toThrow(
      'hari-libur: no data for 2028. Supported years: 2026, 2027.',
    )
  })
})

describe('day arithmetic', () => {
  test('addDays crosses month and year ends', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28')
    expect(addDays('2026-08-17', 0)).toBe('2026-08-17')
  })

  test('dayOfWeek uses 0 for Sunday', () => {
    expect(dayOfWeek('2026-08-17')).toBe(1)
    expect(dayOfWeek('2026-08-16')).toBe(0)
    expect(dayOfWeek('2026-08-15')).toBe(6)
  })
})
