import type { Holiday } from '../types'
import { HOLIDAYS_2026, SOURCE_2026 } from './2026'
import { HOLIDAYS_2027, SOURCE_2027 } from './2027'

/** Years this version of the package has data for. */
export const SUPPORTED_YEARS: readonly number[] = Object.freeze([2026, 2027])

/** The joint ministerial decree (SKB) each year's data was transcribed from. */
export const SOURCES: Readonly<Record<number, string>> = Object.freeze({
  2026: SOURCE_2026,
  2027: SOURCE_2027,
})

/** Every holiday and joint-leave day, keyed by `YYYY-MM-DD`. */
export const HOLIDAYS: ReadonlyMap<string, Holiday> = new Map(
  [...HOLIDAYS_2026, ...HOLIDAYS_2027].map((h) => [h.date, h]),
)
