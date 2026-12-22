# E33 Inventory Checker

**v0.3.2 — pre-release / pengujian pribadi**. Aplikasi pendamping tidak resmi untuk Clair Obscur: Expedition 33, Windows x64. Membaca save lokal secara read-only dan membandingkan ID dengan katalog koleksi.

## Penggunaan portable

1. Ekstrak seluruh ZIP Windows ke satu folder. Jangan jalankan EXE langsung dari ZIP.
2. Buka `Expedition 33 Inventory Checker.exe`.
3. Aplikasi mencari save di `%LOCALAPPDATA%\Sandfall\Saved\SaveGames\<account>\`; jika tidak ditemukan, pilih file .sav secara manual.
4. Pilih akun atau slot, aktifkan pembaruan otomatis bila diinginkan.
5. Lihat kategori, lokasi, detail item, filter spoiler/missable, serta unduh laporan.

Aplikasi tidak memodifikasi file save. Salin save terlebih dahulu jika ingin menguji secara manual. Tidak ada autentikasi, server, API, atau pengiriman save ke internet.

## Pengembangan

Memerlukan Node.js 22+ dan npm. Runtime Electron dipin ke versi 45.6.1, sesuai runtime dari distribusi awal. Paket dependensi perlu diunduh saat instalasi pertama.

```sh
npm install
npm test
npm start
```

Untuk alternatif inspeksi UI tanpa Electron, buka `index.html` pada browser Chromium modern dan pilih .sav secara manual.

### Build Windows x64

Pada Windows x64:

```powershell
npm install
npm test
npm run build:windows
Compress-Archive -Path dist/E33-Windows-x64/* -DestinationPath E33-Windows-x64-v0.3.2.zip
```

Script menyalin runtime Electron yang terpasang, mengganti default_app.asar dengan app.asar yang berisi sumber aplikasi, dan mempertahankan notice runtime. Paket portable yang disediakan bersama source dibuat ulang dari runtime Windows asli yang diberikan pemilik proyek. Build npm dari awal belum dijalankan di lingkungan Windows. Tidak ada installer atau tanda tangan Authenticode. Jangan mengabaikan peringatan keamanan tanpa memeriksa sumber dan integritas file.

## Cakupan data

| Kategori | ID terpetakan | Total referensi |
|---|---:|---:|
| Pictos | 210 | 210 |
| Weapon | 116 | 117 |
| Haircut | 120 | 121 |
| Outfit | 97 | 97 |
| Journal | 49 | 49 |
| Music Record | 33 | 33 |
| Quest Item | 21 | 21 |
| Tint Upgrade | 0 | 37 |

646 ID dapat diperiksa; Baguette NG+ dan Anniversary Haircut Gustave belum mempunyai ID terverifikasi. Tint dilaporkan sebagai referensi saja. Rujukan patch game 1.5.6; lima Anniversary Haircut ditambahkan berdasar ID yang diamati pada save uji lokal + catatan patch 1.5.5. Ini tidak membuktikan seluruh data katalog, statistik, atau kondisi perolehan sudah cocok dengan setiap patch.

Persentase katalog = ID yang tercatat dengan quantity > 0 dibagi jumlah ID terpetakan. Bukan 100% pencapaian game. Barang quest dapat digunakan, kosmetik tertentu membutuhkan edisi tertentu atau pilihan cerita, dan item di luar katalog dapat berupa data internal, bahan, atau skill.

## Status publikasi GitHub

Disiapkan untuk repository **private** dan draft pre-release. Lihat [CHECKLIST_RELEASE.md](docs/CHECKLIST_RELEASE.md), [VALIDATION.md](docs/VALIDATION.md), [CHANGELOG.md](CHANGELOG.md), dan [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Belum ada lisensi untuk kode milik proyek atas keputusan pemilik. Data dari berbagai sumber pihak ketiga masih memerlukan audit hak redistribusi sebelum repository atau release dibuat publik. Tidak ada file save asli, identitas akun, progres pemilik, atau executable runtime di source repository. Uji otomatis memakai fixture sintetis.

Tidak berafiliasi dengan Sandfall Interactive atau Kepler Interactive. Nama game dan merek dagang adalah milik masing-masing pemegang hak.

## Perubahan v0.3.0
Waktu file diubah berasal dari metadata mtime dari pembacaan file stabil; jam dibaca ditampilkan terpisah. Auto follow memilih slot EXPEDITION_N terbaru, sementara pemilihan manual mengunci slot. Semua kategori didukung di indeks lokasi; 37 Tint/Shape tercantum sebagai referensi tanpa status individu. Raw shard quantity dan level ID ditampilkan dari InventoryItems, tanpa menyamakan dengan jumlah pickup. Beberapa ID memiliki nama sama atau lokasi tidak terverifikasi dan tetap ada di daftar tanpa lokasi.
