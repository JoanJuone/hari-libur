/** `national` = hari libur nasional, `joint-leave` = cuti bersama. */
export type HolidayType = 'national' | 'joint-leave'

export interface Holiday {
  /** Calendar date in WIB, formatted `YYYY-MM-DD`. */
  date: string
  /** Official name in Indonesian, as written in the SKB. */
  name: string
  type: HolidayType
}

/** A `Date` (read as a moment in WIB) or a `YYYY-MM-DD` string. */
export type DateInput = Date | string

export interface Options {
  /** Treat cuti bersama as days off. Default `true`. */
  jointLeave?: boolean
  /** Days of the week that are not worked, 0 = Sunday. Default `[0, 6]`. */
  weekend?: readonly number[]
}
