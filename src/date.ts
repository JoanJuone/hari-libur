import { SUPPORTED_YEARS } from './data/index'
import type { DateInput } from './types'

const DAY_MS = 86_400_000
const WIB_OFFSET_MS = 7 * 3_600_000
const KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/

function format(utcMs: number): string {
  return new Date(utcMs).toISOString().slice(0, 10)
}

function toUtcMs(key: string): number {
  return Date.UTC(Number(key.slice(0, 4)), Number(key.slice(5, 7)) - 1, Number(key.slice(8, 10)))
}

/**
 * Normalise an input to a `YYYY-MM-DD` calendar date in WIB (UTC+7).
 * A `Date` is read as a moment in time, so 16 Aug 17:30 UTC is 17 Aug in WIB.
 */
export function toKey(input: DateInput): string {
  if (input instanceof Date) {
    const ms = input.getTime()
    if (Number.isNaN(ms)) throw new TypeError('hari-libur: invalid Date.')
    const year = new Date(ms + WIB_OFFSET_MS).getUTCFullYear()
    // Outside 0000–9999 an ISO string no longer starts with a four-digit year.
    if (Number.isNaN(year) || year < 0 || year > 9999) throw unsupportedYear(year)
    return format(ms + WIB_OFFSET_MS)
  }
  if (typeof input !== 'string') {
    throw new TypeError('hari-libur: expected a Date or a "YYYY-MM-DD" string.')
  }
  if (!KEY_PATTERN.test(input) || format(toUtcMs(input)) !== input) {
    throw new TypeError(`hari-libur: "${input}" is not a valid "YYYY-MM-DD" date.`)
  }
  return input
}

export function unsupportedYear(year: number): RangeError {
  const label = Number.isNaN(year) ? 'that date' : String(year)
  return new RangeError(
    `hari-libur: no data for ${label}. Supported years: ${SUPPORTED_YEARS.join(', ')}.`,
  )
}

/** Throw if this package has no data for the year of `key`. */
export function assertSupported(key: string): void {
  const year = Number(key.slice(0, 4))
  if (!SUPPORTED_YEARS.includes(year)) throw unsupportedYear(year)
}

export function addDays(key: string, n: number): string {
  return format(toUtcMs(key) + n * DAY_MS)
}

/** 0 = Sunday … 6 = Saturday. */
export function dayOfWeek(key: string): number {
  return new Date(toUtcMs(key)).getUTCDay()
}
