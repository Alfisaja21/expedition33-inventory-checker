# Expedition 33 Inventory Checker

Pemeriksa inventaris lokal untuk **Clair Obscur: Expedition 33**. Aplikasi membaca properti `InventoryItems` dari file save GVAS, lalu mencocokkan ID dengan katalog collectible yang sudah disaring. Aplikasi ini hanya membaca file. Aplikasi tidak mengubah atau menyimpan ulang save.

> File save diproses di browsermu dan tidak diunggah ke mana pun.

## Cara pakai

1. Buka `index.html` langsung di browser modern, atau jalankan melalui server lokal statis.
2. Cari file `EXPEDITION_0.sav` pada folder `SaveGames` yang dibuat game di penyimpanan lokal Windows. Struktur folder akun dapat berbeda pada setiap instalasi.

3. **Salin** file save ke folder lain terlebih dahulu. Pilih salinannya di aplikasi. Jangan pindahkan atau mengedit file asli.
4. Setelah file dipilih, aplikasi membaca `InventoryItems` di browser dan menampilkan jumlah dimiliki, belum dimiliki, ID tidak dikenal, serta item yang belum memiliki ID internal.
5. Pilih **Per Kategori** untuk tampilan inventaris seperti biasa, atau **Per Lokasi** untuk melihat ringkasan dan item Pictos/Weapon menurut field `where`. Tampilan lokasi juga dapat dibuka sebelum memilih save melalui tombol **Jelajahi lokasi**; sebelum save hanya jumlah item katalog yang ditampilkan, bukan progres kepemilikan.
6. Pada detail lokasi, gunakan tab **Belum dimiliki** dan **Sudah dimiliki**, tautan checklist, serta tombol salin/unduh. Pencarian lokasi mencocokkan nama area dan nama item. Filter “bisa dibeli” hanya perkiraan dari kata `Chroma` pada teks cara mendapatkan.
7. Tombol **Cari cara dapat** membuka sumber checklist item di tab baru. Buka bagian **Statistik & pasif** pada kartu Pictos atau Weapon untuk melihat bonus stat, efek Lumina, elemen, scaling, power maksimum, dan pasif level 4/10/20.

Aplikasi tidak memerlukan akun, server backend, atau koneksi internet untuk membaca file dan menghitung inventaris. Koneksi internet hanya diperlukan jika pengguna sendiri membuka tautan sumber eksternal. Font memakai font sistem.

## Lokasi file save

File save PC bernama `EXPEDITION_0.sav` berada di folder `SaveGames` yang dibuat game pada penyimpanan lokal Windows. Struktur subfolder dapat berbeda pada setiap instalasi. Buat salinan sebelum menggunakannya. Jangan memindahkan, mengunggah, atau membagikan save asli untuk memakai aplikasi ini.

## Kategori yang dapat diperiksa

Aplikasi mencocokkan ID secara persis terhadap properti `InventoryItems` untuk kategori berikut:

- Pictos
- Weapon
- Haircut
- Outfit
- Journal
- Music Record
- Quest Item

Total kategori pada katalog mengikuti ID collectible yang telah dipetakan. Weapon Baguette NG+ ditampilkan sebagai kartu referensi khusus karena belum memiliki ID `InventoryItems` yang terverifikasi. Enam Anniversary Haircuts juga tetap unresolved. Keduanya tidak dimasukkan ke penyebut ID yang sudah terpetakan.

## Kategori dan status yang tidak dapat diperiksa

- **Tint:** daftar upgrade ditampilkan sebagai referensi. ID kepemilikannya tidak memiliki pemetaan `InventoryItems` yang tervalidasi.
- **Boss dan kunjungan area:** tidak disimpulkan sebagai selesai atau sudah dikunjungi dari `InventoryItems`. Tampilan Per Lokasi hanya mengelompokkan status kepemilikan Pictos/Weapon menurut field `where`, bukan status kunjungan atau penyelesaian area.
- **ID tidak dikenal:** ID di save yang tidak cocok dengan katalog collectible maupun daftar definisi yang dikeluarkan. ID tersebut tidak otomatis dianggap collectible.
- **Item dikeluarkan:** definisi teknis seperti placeholder, test, hidden flag, counter, atau entri non-collectible disimpan terpisah dengan alasan dan sumber.

## Batasan data

1. Katalog bisa tertinggal dari patch game berikutnya. Snapshot DataTable yang menjadi dasar pemetaan bertanggal 18 Desember 2025. Referensi checklist kategori mencatat pemeriksaan terhadap patch 1.5.6 pada 10 Desember 2026.
2. Tint dan penyelesaian boss tidak dapat diverifikasi melalui `InventoryItems` dengan pemetaan yang tersedia. Progres Per Lokasi hanya dihitung dari kepemilikan item yang memiliki `where`, bukan dari status kunjungan area.
3. Tujuh item belum memiliki ID internal yang dapat dipastikan: Baguette NG+ dan enam Anniversary Haircuts.
4. Kategori Weapon dan Haircut memiliki item checklist yang ID-nya belum terpetakan. Total pada kartu progres hanya menghitung ID yang sudah tervalidasi.
5. Daftar item yang dikeluarkan adalah keputusan cakupan katalog saat snapshot dibuat. Pengecualian dari denominator bukan klaim bahwa suatu definisi mustahil muncul dalam semua konteks game.
6. Catatan cara mendapatkan Pictos dan Weapon ada di `data/pictos_howto.js` dan `data/weapon_howto.js`. Statistik dan pasif kedua kategori ada di `data/item_details.js`. Efek pasif Weapon diringkas dalam Bahasa Indonesia; efek Lumina Picto mengikuti dataset berlisensi MIT dalam bahasa Inggris. Enam Anniversary Haircuts dan Baguette NG+ tetap di luar denominator karena ID save belum terverifikasi.
7. Indeks lokasi dibangun saat runtime oleh `js/locations.js` dari `E33_CATALOG.items` dan `E33_HOWTO[id].where`. Saat snapshot ini diperiksa terdapat 43 nama lokasi dan 326 item berlokasi (210 Pictos + 116 Weapon). Kategori Haircut, Outfit, Journal, Music Record, dan Quest Item memiliki 315 item tanpa data lokasi; item tersebut ditampilkan terpisah, bukan diberi lokasi perkiraan.
8. Tautan **Checklist area** hanya ditampilkan bila `E33_HOWTO[id].source` menyediakan halaman checklist area yang sesuai. Jika tidak, detail lokasi tetap menyediakan tautan daftar lengkap Pictos dan Weapon. Field opsional `also_where` didukung untuk lokasi alternatif, tetapi tidak diisi atau ditebak oleh aplikasi. File howto tambahan harus menggabungkan entri ke `window.E33_HOWTO` dengan pola `Object.assign` yang sama dan dimuat di `index.html` sebelum `js/locations.js` serta `js/app.js`.

## Menjalankan secara lokal

Cara paling sederhana adalah membuka `index.html` langsung. Semua script dan data dimuat melalui path relatif menggunakan elemen `<script src>`, bukan `fetch()`.

Alternatifnya, dari direktori repo:

```bash
python -m http.server 8000
```

Kemudian buka `http://localhost:8000`.

## Mengaktifkan GitHub Pages

1. Buat repository publik di GitHub.
2. Salin seluruh isi repo ini ke root branch `main`.
3. Buka **Settings → Pages**.
4. Pilih **GitHub Actions** sebagai deployment source.
5. Push commit ke branch `main`. Workflow `.github/workflows/pages.yml` akan menerbitkan isi root repo tanpa langkah build.
6. Buka URL Pages yang diberikan GitHub.

Tidak ada framework, bundler, atau build step.

## Memperbarui data

1. Periksa sumber yang dicantumkan di [DATA-SOURCES.md](DATA-SOURCES.md).
2. Perbarui `data/catalog.js` dengan skema `window.E33_CATALOG` dan `data/excluded.js` dengan skema `window.E33_EXCLUDED`.
3. Pastikan setiap item collectible memiliki ID, kategori, dan `source` yang menuju checklist kategori yang benar. Simpan sumber pemetaan teknis pada `mapping_source`.
4. Masukkan item yang ID-nya belum terbukti ke `unresolved_items`. Jangan membuat ID pengganti.
5. Jangan memasukkan snapshot inventory, nama file save pribadi, nama akun, pengenal akun platform, atau progres pemain ke file publik.
6. Perbarui tanggal snapshot dan catatan lisensi di `DATA-SOURCES.md`.
7. Uji dengan save lokal. Jangan menambahkan file save atau hasil audit pribadi ke repository.
8. Untuk data Picto dari DwarfDog, pertahankan atribusi dan file lisensi `licenses/DwarfDog-Picto-Tracker-MIT.txt` saat mendistribusikan proyek.

## Privasi

- File diproses di browser pengguna melalui File API.
- Tidak ada upload, `fetch`, analytics, tracker, CDN logika, atau backend.
- Aplikasi tidak menulis, memodifikasi, maupun mengekspor ulang file save.
- Salin/unduh hanya berlaku untuk daftar teks item yang belum dimiliki, bukan untuk file save.
- Jangan commit file `.sav`, laporan inventaris pribadi, atau hasil pengujian yang berisi data save.

## Lisensi dan status proyek

Kode aplikasi dilisensikan di bawah MIT. Lisensi kode tidak memberikan hak atas merek dagang, aset, musik, karakter, atau konten game. Data katalog merupakan ringkasan fakta item dan ID dengan atribusi sumber; lisensi masing-masing sumber pihak ketiga perlu diperiksa pada repositori atau situs asal sebelum redistribusi lebih lanjut.

**Proyek penggemar tidak resmi. Tidak berafiliasi dengan Sandfall Interactive atau Kepler Interactive. Clair Obscur: Expedition 33 adalah merek dagang pemiliknya.**
