import type { Holiday } from '../types'

export const SOURCE_2027 =
  'SKB Menteri Agama, Menteri Ketenagakerjaan, dan Menteri PANRB Nomor 1205 Tahun 2026, Nomor 3 Tahun 2026, Nomor 2 Tahun 2026 (15 September 2026)'

export const HOLIDAYS_2027: readonly Holiday[] = [
  { date: '2027-01-01', name: 'Tahun Baru 2027 Masehi', type: 'national' },
  { date: '2027-01-05', name: 'Isra Mikraj Nabi Muhammad saw.', type: 'national' },
  { date: '2027-02-05', name: 'Cuti Bersama Tahun Baru Imlek 2578 Kongzili', type: 'joint-leave' },
  { date: '2027-02-06', name: 'Tahun Baru Imlek 2578 Kongzili', type: 'national' },
  { date: '2027-03-08', name: 'Hari Suci Nyepi (Tahun Baru Saka 1949)', type: 'national' },
  { date: '2027-03-09', name: 'Cuti Bersama Idulfitri 1448 H', type: 'joint-leave' },
  { date: '2027-03-10', name: 'Idulfitri 1448 H', type: 'national' },
  { date: '2027-03-11', name: 'Idulfitri 1448 H', type: 'national' },
  { date: '2027-03-12', name: 'Cuti Bersama Idulfitri 1448 H', type: 'joint-leave' },
  { date: '2027-03-15', name: 'Cuti Bersama Idulfitri 1448 H', type: 'joint-leave' },
  { date: '2027-03-25', name: 'Cuti Bersama Wafat Yesus Kristus', type: 'joint-leave' },
  { date: '2027-03-26', name: 'Wafat Yesus Kristus', type: 'national' },
  { date: '2027-03-28', name: 'Kebangkitan Yesus Kristus (Paskah)', type: 'national' },
  { date: '2027-05-01', name: 'Hari Buruh Internasional', type: 'national' },
  { date: '2027-05-06', name: 'Kenaikan Yesus Kristus', type: 'national' },
  { date: '2027-05-17', name: 'Iduladha 1448 H', type: 'national' },
  { date: '2027-05-18', name: 'Cuti Bersama Iduladha 1448 H', type: 'joint-leave' },
  { date: '2027-05-19', name: 'Cuti Bersama Hari Raya Waisak 2571 BE', type: 'joint-leave' },
  { date: '2027-05-20', name: 'Hari Raya Waisak 2571 BE', type: 'national' },
  { date: '2027-06-01', name: 'Hari Lahir Pancasila', type: 'national' },
  { date: '2027-06-06', name: '1 Muharam Tahun Baru Islam 1449 H', type: 'national' },
  { date: '2027-08-15', name: 'Maulid Nabi Muhammad saw.', type: 'national' },
  { date: '2027-08-17', name: 'Proklamasi Kemerdekaan', type: 'national' },
  { date: '2027-12-24', name: 'Cuti Bersama Kelahiran Yesus Kristus', type: 'joint-leave' },
  { date: '2027-12-25', name: 'Kelahiran Yesus Kristus', type: 'national' },
  // Isra Mikraj falls twice in 2027: the Hijri year is about 11 days shorter
  // than the Gregorian one, so 27 Rajab 1449 H lands in late December as well.
  // Both entries are in the SKB as published by Setneg.
  { date: '2027-12-26', name: 'Isra Mikraj Nabi Muhammad saw.', type: 'national' },
]
