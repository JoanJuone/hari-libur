import { HOLIDAYS, SOURCES, SUPPORTED_YEARS } from './data/index'
import { addDays, assertSupported, dayOfWeek, toKey, unsupportedYear } from './date'
import type { DateInput, Holiday, HolidayType, Options } from './types'

export { SOURCES, SUPPORTED_YEARS }
export type { DateInput, Holiday, HolidayType, Options }

const DEFAULT_WEEKEND: readonly number[] = [0, 6]

function supportedKey(date: DateInput): string {
  const key = toKey(date)
  assertSupported(key)
  return key
}

function resolveWeekend(options?: Options): readonly number[] {
  const weekend = options?.weekend ?? DEFAULT_WEEKEND
  if (!Array.isArray(weekend)) {
    throw new TypeError('hari-libur: `weekend` must be an array.')
  }
  const days = new Set<number>()
  for (const day of weekend) {
    if (!Number.isInteger(day) || day < 0 || day > 6) {
      throw new TypeError('hari-libur: `weekend` must contain integers from 0 (Sunday) to 6 (Saturday).')
    }
    days.add(day)
  }
  if (days.size === 7) {
    throw new RangeError('hari-libur: `weekend` cannot cover all seven days.')
  }
  return weekend
}

function isOff(key: string, weekend: readonly number[], jointLeave: boolean): boolean {
  if (weekend.includes(dayOfWeek(key))) return true
  const holiday = HOLIDAYS.get(key)
  return holiday !== undefined && (jointLeave || holiday.type === 'national')
}

/**
 * All holidays of a year, sorted by date.
 * Pass `{ jointLeave: false }` to leave out cuti bersama.
 */
export function getHolidays(year: number, options?: Pick<Options, 'jointLeave'>): Holiday[] {
  if (!Number.isInteger(year)) {
    throw new TypeError('hari-libur: `year` must be an integer.')
  }
  if (!SUPPORTED_YEARS.includes(year)) throw unsupportedYear(year)
  const jointLeave = options?.jointLeave !== false
  const prefix = `${year}-`
  const result: Holiday[] = []
  for (const holiday of HOLIDAYS.values()) {
    if (!holiday.date.startsWith(prefix)) continue
    if (!jointLeave && holiday.type === 'joint-leave') continue
    result.push({ ...holiday })
  }
  return result.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
}

/** The holiday or joint-leave day on `date`, or `undefined` if there is none. */
export function getHoliday(date: DateInput): Holiday | undefined {
  const holiday = HOLIDAYS.get(supportedKey(date))
  return holiday ? { ...holiday } : undefined
}

/**
 * Whether `date` is a national holiday or (by default) a joint-leave day.
 * Weekends are not holidays; use `isWorkingDay` for that.
 */
export function isHoliday(date: DateInput, options?: Pick<Options, 'jointLeave'>): boolean {
  const holiday = HOLIDAYS.get(supportedKey(date))
  if (!holiday) return false
  return options?.jointLeave !== false || holiday.type === 'national'
}

/** Whether `date` is neither a weekend day nor a holiday. */
export function isWorkingDay(date: DateInput, options?: Options): boolean {
  const key = supportedKey(date)
  return !isOff(key, resolveWeekend(options), options?.jointLeave ?? true)
}

/** Number of working days from `start` to `end`, both included. */
export function countWorkingDays(start: DateInput, end: DateInput, options?: Options): number {
  const from = supportedKey(start)
  const to = supportedKey(end)
  if (from > to) {
    throw new RangeError('hari-libur: `start` must not be after `end`.')
  }
  const weekend = resolveWeekend(options)
  const jointLeave = options?.jointLeave ?? true
  let count = 0
  for (let key = from; key <= to; key = addDays(key, 1)) {
    assertSupported(key)
    if (!isOff(key, weekend, jointLeave)) count++
  }
  return count
}

/**
 * The date `days` working days after `date` (before it, if negative).
 * `date` itself is never counted, and `0` returns `date` unchanged.
 */
export function addWorkingDays(date: DateInput, days: number, options?: Options): string {
  if (!Number.isInteger(days)) {
    throw new TypeError('hari-libur: `days` must be an integer.')
  }
  let key = supportedKey(date)
  const weekend = resolveWeekend(options)
  const jointLeave = options?.jointLeave ?? true
  const step = days < 0 ? -1 : 1
  let remaining = Math.abs(days)
  while (remaining > 0) {
    key = addDays(key, step)
    assertSupported(key)
    if (!isOff(key, weekend, jointLeave)) remaining--
  }
  return key
}
