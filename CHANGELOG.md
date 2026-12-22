# Changelog

## 0.3.2
- Penyelarasan versi distribusi Windows x64 (0.3.2), metadata package.json, footer UI, dan dokumentasi rilis.

## 0.3.0
- Jam modifikasi save terpisah dari jam pembacaan, opsi ikuti slot terbaru.
- Indeks lokasi untuk semua kategori, termasuk 37 referensi Tint/Shape dan dua referensi ID belum pasti.
- Data jumlah shard dan tier mentah dari save. Filter dan statistik lokasi tidak menghitung referensi sebagai item belum dimiliki.

## 0.2.0 (2026-12-22, pre-release)

- Memetakan lima ID Anniversary Haircut (Maelle, Lune, Sciel, Verso, Monoco) yang ditemukan dalam pengujian save lokal. Gustave dan Baguette NG+ tetap unresolved.
- Total katalog terpetakan 641 → 646; unresolved 7 → 2.
- Mengganti pemindaian kandidat map heuristik dengan validasi layout GVAS NameProperty:IntProperty yang diamati, termasuk panjang payload, batas ukuran, jumlah entri, duplikasi, dan kasus ambigu.
- Menangani map kosong, save tidak sah dan file terpotong; mempertahankan inventaris terakhir saat pembacaan gagal.
- Ringkasan progres seluruh katalog dan laporan TXT semua kategori.
- Label audit kemungkinan jenis ID di luar katalog; tidak menyatakan dugaan tersebut sebagai validasi.
- Memperbaiki notifikasi item baru agar hanya ID katalog dengan kuantitas positif dihitung.
- Dokumentasi build, sumber, batas pengujian, workflow CI, dan 11 uji unit.
- Mempertahankan desain arsip ekspedisi, mode spoiler, lokasi, dan integrasi Electron.

## 0.1.0
- Versi distribusi yang diberikan pemilik proyek.
