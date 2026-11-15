import { describe, expect, test } from 'vitest'
import {
  addWorkingDays,
  countWorkingDays,
  getHoliday,
  getHolidays,
  isHoliday,
  isWorkingDay,
  SOURCES,
  SUPPORTED_YEARS,
} from '../src/index'

describe('getHolidays', () => {
  test('returns the year sorted by date', () => {
    const list = getHolidays(2026)
    expect(list).toHaveLength(25)
    expect(list[0]?.date).toBe('2026-01-01')
    expect(list.map((h) => h.date)).toEqual([...list.map((h) => h.date)].sort())
  })

  test('can leave out joint leave', () => {
    expect(getHolidays(2026, { jointLeave: false })).toHaveLength(17)
    expect(getHolidays(2027, { jointLeave: false })).toHaveLength(18)
  })

  test('throws for a year without data', () => {
    expect(() => getHolidays(2025)).toThrow(RangeError)
  })

  test('returns copies the caller can change safely', () => {
    const first = getHolidays(2026)[0]
    if (first) first.name = 'changed'
    expect(getHolidays(2026)[0]?.name).toBe('Tahun Baru 2026 Masehi')
  })
})

describe('getHoliday and isHoliday', () => {
  test('finds a holiday by string or Date', () => {
    expect(getHoliday('2026-08-17')?.name).toBe('Proklamasi Kemerdekaan')
    expect(getHoliday(new Date('2026-08-16T17:30:00Z'))?.name).toBe('Proklamasi Kemerdekaan')
    expect(getHoliday('2026-08-18')).toBeUndefined()
  })

  test('isHoliday counts joint leave unless told otherwise', () => {
    expect(isHoliday('2026-08-17')).toBe(true)
    expect(isHoliday('2026-03-20')).toBe(true)
    expect(isHoliday('2026-03-20', { jointLeave: false })).toBe(false)
    expect(isHoliday('2026-08-18')).toBe(false)
  })

  test('a weekend that is not a holiday is not a holiday', () => {
    expect(isHoliday('2026-08-15')).toBe(false)
  })

  test('throws outside the supported years', () => {
    expect(() => isHoliday('2028-01-01')).toThrow(RangeError)
    expect(() => getHoliday('2025-12-25')).toThrow(RangeError)
  })
})

describe('isWorkingDay', () => {
  test('weekends and holidays are off', () => {
    expect(isWorkingDay('2026-08-14')).toBe(true)
    expect(isWorkingDay('2026-08-15')).toBe(false)
    expect(isWorkingDay('2026-08-17')).toBe(false)
  })

  test('supports a six-day week', () => {
    expect(isWorkingDay('2026-08-15', { weekend: [0] })).toBe(true)
    expect(isWorkingDay('2026-08-16', { weekend: [0] })).toBe(false)
  })

  test('joint leave can be worked', () => {
    expect(isWorkingDay('2026-03-20')).toBe(false)
    expect(isWorkingDay('2026-03-20', { jointLeave: false })).toBe(true)
  })
})

describe('countWorkingDays', () => {
  test('counts both ends', () => {
    expect(countWorkingDays('2026-08-10', '2026-08-14')).toBe(5)
    expect(countWorkingDays('2026-08-14', '2026-08-14')).toBe(1)
  })

  test('Lebaran 2026', () => {
    // Mon 16 – Fri 27 March. Off: 18, 19, 20, 23, 24 and the weekend.
    expect(countWorkingDays('2026-03-16', '2026-03-27')).toBe(5)
    expect(countWorkingDays('2026-03-16', '2026-03-27', { jointLeave: false })).toBe(9)
  })

  test('a holiday on a weekend is not subtracted twice', () => {
    expect(countWorkingDays('2026-03-21', '2026-03-22')).toBe(0)
    expect(countWorkingDays('2026-03-20', '2026-03-25', { jointLeave: false })).toBe(4)
  })

  test('crosses from 2026 into 2027', () => {
    expect(countWorkingDays('2026-12-28', '2027-01-04')).toBe(5)
  })

  test('throws when the range leaves the supported years', () => {
    expect(() => countWorkingDays('2027-12-30', '2028-01-03')).toThrow(RangeError)
    expect(() => countWorkingDays('2025-12-30', '2026-01-03')).toThrow(RangeError)
  })

  test('throws when start is after end', () => {
    expect(() => countWorkingDays('2026-03-02', '2026-03-01')).toThrow(RangeError)
  })
})

describe('addWorkingDays', () => {
  test('skips holidays, joint leave and weekends', () => {
    expect(addWorkingDays('2026-03-17', 1)).toBe('2026-03-25')
    expect(addWorkingDays('2026-08-14', 1)).toBe('2026-08-18')
  })

  test('moves backwards with a negative count', () => {
    expect(addWorkingDays('2026-03-25', -1)).toBe('2026-03-17')
  })

  test('zero returns the date itself, even on a day off', () => {
    expect(addWorkingDays('2026-03-17', 0)).toBe('2026-03-17')
    expect(addWorkingDays('2026-08-17', 0)).toBe('2026-08-17')
  })

  test('starting on a day off counts from the next working day', () => {
    expect(addWorkingDays('2026-08-15', 1)).toBe('2026-08-18')
  })

  test('accepts a Date', () => {
    expect(addWorkingDays(new Date('2026-08-13T17:30:00Z'), 1)).toBe('2026-08-18')
  })

  test('rejects a non-integer count', () => {
    expect(() => addWorkingDays('2026-03-17', 1.5)).toThrow(TypeError)
    expect(() => addWorkingDays('2026-03-17', Number.NaN)).toThrow(TypeError)
  })

  test('throws when it would leave the supported years', () => {
    expect(() => addWorkingDays('2027-12-30', 5)).toThrow(RangeError)
    expect(() => addWorkingDays('2026-01-02', -5)).toThrow(RangeError)
  })

  test('rejects an empty working week instead of looping forever', () => {
    expect(() => addWorkingDays('2026-03-17', 1, { weekend: [0, 1, 2, 3, 4, 5, 6] })).toThrow(RangeError)
  })
})

describe('input hardening', () => {
  test('isHoliday always returns a boolean', () => {
    const loose = { jointLeave: 'false' } as unknown as { jointLeave: boolean }
    expect(typeof isHoliday('2026-03-20', loose)).toBe('boolean')
  })

  test('getHolidays rejects a year that is not an integer', () => {
    expect(() => getHolidays('2026' as unknown as number)).toThrow(TypeError)
    expect(() => getHolidays(2026.5)).toThrow(TypeError)
  })

  test('weekend must be an array', () => {
    const notArray = { weekend: new Set([0, 6]) } as unknown as { weekend: number[] }
    expect(() => isWorkingDay('2026-08-15', notArray)).toThrow(TypeError)
    expect(() => isWorkingDay('2026-08-15', { weekend: 6 as unknown as number[] })).toThrow(TypeError)
    expect(() => isWorkingDay('2026-08-15', { weekend: [7] })).toThrow(TypeError)
  })

  test('exported constants cannot be changed by the caller', () => {
    expect(Object.isFrozen(SUPPORTED_YEARS)).toBe(true)
    expect(Object.isFrozen(SOURCES)).toBe(true)
  })

  test('a Date far outside the data names its real year', () => {
    expect(() => isHoliday(new Date(Date.UTC(20260, 0, 1)))).toThrow('no data for 20260')
    expect(() => isHoliday(new Date(8.64e15))).toThrow(/hari-libur/)
  })
})
