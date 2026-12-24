# Ikut mengembangkan

Terima kasih sudah mau membantu. Perbaikan data, laporan galat, dan usulan fitur semuanya diterima.

## Menyiapkan

```bash
git clone https://github.com/JoanJuone/hari-libur.git
cd hari-libur
npm install
npm test
```

Perintah lain:

- `npm run typecheck` memeriksa tipe.
- `npm run build` membuat berkas di `dist/`.

## Mengubah data libur

Data ada di `src/data/<tahun>.ts`, satu berkas per tahun.

1. Setiap perubahan harus menyertakan tautan ke sumber resmi: SKB 3 Menteri, perubahannya, atau Keputusan Presiden. Artikel berita saja tidak cukup.
2. Tulis nama libur seperti di sumbernya. Untuk cuti bersama, awali dengan `Cuti Bersama`.
3. Sesuaikan jumlah di `test/data.test.ts`.
4. Catat perubahan di `CHANGELOG.md`.

## Menambah tahun baru

1. Buat `src/data/<tahun>.ts` mengikuti berkas tahun sebelumnya, termasuk konstanta `SOURCE_<tahun>`.
2. Daftarkan di `src/data/index.ts`: `SUPPORTED_YEARS`, `SOURCES`, dan `HOLIDAYS`.
3. Tambahkan tes jumlah libur nasional dan cuti bersama untuk tahun itu.
4. Perbarui tabel sumber data di `README.md`.

## Mengubah kode

- Tulis tesnya dulu, lalu kodenya.
- Jangan menambah dependensi runtime.
- Tanggal selalu tanggal kalender WIB; lihat `src/date.ts`.

## Pesan commit

Pakai awalan `feat:`, `fix:`, `data:`, `docs:`, atau `chore:`.

---

**English:** data changes must cite an official source (the SKB, its amendment, or a presidential decree). Write the test first, add no runtime dependencies, and keep every date a WIB calendar date.
