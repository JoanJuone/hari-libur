# hari-libur

[![CI](https://github.com/JoanJuone/hari-libur/actions/workflows/ci.yml/badge.svg)](https://github.com/JoanJuone/hari-libur/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@joanjuone/hari-libur.svg)](https://www.npmjs.com/package/@joanjuone/hari-libur)
[![license](https://img.shields.io/npm/l/@joanjuone/hari-libur.svg)](LICENSE)

Hari libur nasional dan cuti bersama Indonesia untuk JavaScript dan TypeScript, lengkap dengan hitungan hari kerja. Tanpa dependensi.

[English below](#english).

## Kenapa

Menghitung jatuh tempo, SLA, atau tanggal gajian butuh daftar tanggal merah yang benar, termasuk cuti bersama. Pustaka ini memuat data yang disalin dari SKB 3 Menteri dan menyediakan fungsi di atasnya:

- cek apakah suatu tanggal libur atau hari kerja,
- hitung jumlah hari kerja di antara dua tanggal,
- cari tanggal N hari kerja ke depan atau ke belakang.

Data yang tersedia: **2026 dan 2027**.

## Pasang

```bash
npm install @joanjuone/hari-libur
```

Butuh Node.js 18 atau lebih baru. Bisa dipakai lewat `import` maupun `require`.

## Pakai

```ts
import {
  getHolidays,
  getHoliday,
  isHoliday,
  isWorkingDay,
  countWorkingDays,
  addWorkingDays,
} from '@joanjuone/hari-libur'

isHoliday('2026-08-17') // true
getHoliday('2026-08-17')
// { date: '2026-08-17', name: 'Proklamasi Kemerdekaan', type: 'national' }

isHoliday('2026-03-20') // true  (cuti bersama Idulfitri)
isHoliday('2026-03-20', { jointLeave: false }) // false

isWorkingDay('2026-08-15') // false (Sabtu)
isWorkingDay('2026-08-15', { weekend: [0] }) // true  (enam hari kerja)

// Senin 16 Maret sampai Jumat 27 Maret 2026, pekan Lebaran
countWorkingDays('2026-03-16', '2026-03-27') // 5

// satu hari kerja setelah Selasa 17 Maret 2026
addWorkingDays('2026-03-17', 1) // '2026-03-25'

getHolidays(2026).length // 25
getHolidays(2026, { jointLeave: false }).length // 17
```

## API

Setiap fungsi menerima tanggal sebagai string `YYYY-MM-DD` atau objek `Date`.

| Fungsi | Hasil |
| --- | --- |
| `getHolidays(year, options?)` | Daftar libur satu tahun, urut tanggal |
| `getHoliday(date)` | Libur pada tanggal itu, atau `undefined` |
| `isHoliday(date, options?)` | `true` jika libur nasional atau cuti bersama |
| `isWorkingDay(date, options?)` | `true` jika bukan akhir pekan dan bukan libur |
| `countWorkingDays(start, end, options?)` | Jumlah hari kerja, kedua ujung dihitung |
| `addWorkingDays(date, days, options?)` | Tanggal `YYYY-MM-DD`; `days` boleh negatif |

Juga diekspor: `SUPPORTED_YEARS`, `SOURCES`, dan tipe `Holiday`, `HolidayType`, `DateInput`, `Options`.

### Pilihan

| Pilihan | Bawaan | Arti |
| --- | --- | --- |
| `jointLeave` | `true` | Cuti bersama dianggap libur. Isi `false` jika di tempat Anda cuti bersama tetap masuk kerja. |
| `weekend` | `[0, 6]` | Hari yang tidak bekerja, `0` = Minggu. Isi `[0]` untuk enam hari kerja. |

`isHoliday` tidak menganggap Sabtu dan Minggu sebagai libur. Untuk itu pakai `isWorkingDay`.

### Zona waktu

Semua tanggal adalah tanggal kalender WIB (UTC+7).

- String `YYYY-MM-DD` dipakai apa adanya.
- Objek `Date` dibaca sebagai satu saat, lalu diubah ke tanggal WIB. `new Date('2026-08-16T17:30:00Z')` adalah pukul 00.30 WIB tanggal 17 Agustus, jadi dianggap 17 Agustus.

Hasilnya sama di server mana pun, apa pun zona waktunya.

> **Perhatian untuk WITA, WIT, dan zona di timur WIB.** `Date` yang dibuat dari tanggal lokal, misalnya `new Date(2026, 7, 17)` atau hasil pemilih tanggal, adalah tengah malam waktu setempat. Di Makassar itu masih pukul 23.00 WIB tanggal 16, sehingga terbaca sebagai 16 Agustus. Untuk tanggal kalender, kirim string `YYYY-MM-DD`. Pakai `Date` hanya untuk menanyakan "saat ini".

### Galat

| Keadaan | Galat |
| --- | --- |
| Tahun di luar data (mis. 2025 atau 2028) | `RangeError` |
| Rentang atau langkah yang keluar dari tahun yang tersedia | `RangeError` |
| `start` setelah `end` | `RangeError` |
| String bukan `YYYY-MM-DD`, atau tanggal yang tidak ada (`2026-02-30`) | `TypeError` |
| `days` atau `year` bukan bilangan bulat | `TypeError` |
| `weekend` bukan larik angka 0 sampai 6 | `TypeError` |
| `weekend` mencakup ketujuh hari | `RangeError` |

Pustaka ini sengaja melempar galat untuk tahun yang datanya belum ada. Menjawab "bukan libur" untuk tahun yang tidak diketahui akan menghasilkan hitungan yang salah tanpa terlihat.

## Sumber data

| Tahun | Dasar | Libur nasional | Cuti bersama |
| --- | --- | --- | --- |
| 2026 | [SKB No. 1497/2025, 2/2025, 5/2025](https://www.setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2026) | 17 | 8 |
| 2027 | [SKB No. 1205/2026, 3/2026, 2/2026](https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027) | 18 | 8 |

Catatan:

- Pemerintah dapat mengubah libur dan cuti bersama di tengah tahun. Perubahan dirilis sebagai versi tambalan; perbarui paket ini secara berkala.
- Tanggal hari raya Islam dalam SKB mengikuti perhitungan. Penetapan akhirnya lewat sidang isbat dan bisa bergeser.
- Isra Mikraj tercantum dua kali pada 2027 (5 Januari dan 26 Desember) karena tahun Hijriah lebih pendek daripada tahun Masehi.
- Libur daerah dan libur pemilu tidak termasuk.

Menemukan tanggal yang salah? [Buka isu](https://github.com/JoanJuone/hari-libur/issues/new/choose) dengan tautan ke sumber resminya.

## Ikut mengembangkan

Lihat [CONTRIBUTING.md](CONTRIBUTING.md).

## Lisensi

[MIT](LICENSE)

---

## English

Indonesian national holidays and joint-leave days (*cuti bersama*) for JavaScript and TypeScript, with working-day arithmetic. Zero dependencies.

Data is transcribed from the yearly joint ministerial decree (SKB 3 Menteri). Available years: **2026 and 2027**.

```bash
npm install @joanjuone/hari-libur
```

```ts
import { isHoliday, isWorkingDay, countWorkingDays, addWorkingDays } from '@joanjuone/hari-libur'

isHoliday('2026-08-17') // true, Independence Day
isWorkingDay('2026-08-15') // false, Saturday
countWorkingDays('2026-03-16', '2026-03-27') // 5, the Eid week
addWorkingDays('2026-03-17', 1) // '2026-03-25'
```

| Function | Returns |
| --- | --- |
| `getHolidays(year, options?)` | The year's holidays, sorted by date |
| `getHoliday(date)` | The holiday on that date, or `undefined` |
| `isHoliday(date, options?)` | `true` for a national holiday or joint-leave day |
| `isWorkingDay(date, options?)` | `true` if it is neither a weekend day nor a holiday |
| `countWorkingDays(start, end, options?)` | Working days, both ends included |
| `addWorkingDays(date, days, options?)` | A `YYYY-MM-DD` date; `days` may be negative |

Options:

- `jointLeave` (default `true`): count joint-leave days as days off.
- `weekend` (default `[0, 6]`): days of the week that are not worked, `0` being Sunday.

Things to know:

- Dates are calendar dates in WIB (UTC+7). A `Date` object is converted to its WIB date, so results do not depend on the server's time zone.
- East of WIB (WITA, WIT), a local-midnight `Date` such as `new Date(2026, 7, 17)` is still the 16th in WIB. Pass `YYYY-MM-DD` strings for calendar dates and keep `Date` for "now".
- A year without data throws `RangeError` instead of reporting "not a holiday".
- Holiday names are in Indonesian, as written in the decree.
- The government can revise the list during the year. Revisions ship as patch releases.
- Regional holidays and election days are not included.

## License

[MIT](LICENSE)
