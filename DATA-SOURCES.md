# Data sources, snapshot, dan catatan lisensi

Dokumen ini mencatat sumber yang dipakai untuk pemetaan ID, nama item, kategori, validasi collectible, dan pengecualian. `source` pada setiap item di `data/catalog.js` mengarah ke checklist kategori yang menjadi rujukan cara memperoleh. `mapping_source` mencatat sumber teknis untuk ID atau definisi.

## Tanggal snapshot

- Snapshot DataTable dan mapping teknis: **2025-12-18 16:23:17 UTC**.
- Referensi checklist kategori: dicatat telah diperiksa terhadap patch **1.5.6** pada **2026-12-10**.
- Catatan pembaruan: snapshot DataTable mendahului Anniversary Update 1.5.5. Karena itu enam Anniversary Haircuts belum memiliki save key yang terkonfirmasi.
- Katalog publik tidak memuat file save, daftar inventory pribadi, jumlah item yang dimiliki pemain, nama akun, atau pengenal akun platform.

## Sumber teknis dan mapping

| Area | Sumber | Kegunaan |
|---|---|---|
| Pictos DataTable | [DT_PictosDefinitions.json](https://raw.githubusercontent.com/Infarctus/CO-E33_Save_editor/reactjs/originalGameMapping/DT_PictosDefinitions.json) | Definisi Picto mentah; bukan whitelist collectible dengan sendirinya. |
| Pictos save-key map | [Parser.cpp](https://raw.githubusercontent.com/MahmoudHamdy02/e33tracker/main/src/Parser.cpp) | Pemetaan key save yang digunakan untuk mencocokkan collectible. |
| Weapon DataTable | [DT_jRPG_Items_Composite.json](https://raw.githubusercontent.com/Infarctus/CO-E33_Save_editor/reactjs/originalGameMapping/DT_jRPG_Items_Composite.json) | Definisi senjata mentah. |
| Item string table | [ST_Items.json](https://raw.githubusercontent.com/Infarctus/CO-E33_Save_editor/reactjs/originalGameMapping/ST_Items.json) | String/nama item. |
| Weapon save-key map | [Parser.cpp](https://raw.githubusercontent.com/MahmoudHamdy02/e33tracker/main/src/Parser.cpp) | Mapping key senjata. |
| Customization DataTable | [DT_CharacterCustomizationItems.json](https://raw.githubusercontent.com/Infarctus/CO-E33_Save_editor/reactjs/originalGameMapping/DT_CharacterCustomizationItems.json) | Definisi outfit dan haircut. |
| Journal DataTable | [DT_Items_Journals.json](https://raw.githubusercontent.com/Infarctus/CO-E33_Save_editor/reactjs/originalGameMapping/DT_Items_Journals.json) | Definisi journal. |
| Music DataTable | [DT_MusicRecords.json](https://raw.githubusercontent.com/Infarctus/CO-E33_Save_editor/reactjs/originalGameMapping/DT_MusicRecords.json) | Definisi music record. |
| Quest item DataTable | [DT_QuestItems.json](https://raw.githubusercontent.com/Infarctus/CO-E33_Save_editor/reactjs/originalGameMapping/DT_QuestItems.json) | Definisi quest item mentah; beberapa entri bukan key item collectible. |

## Checklist kategori

| Kategori | Sumber checklist |
|---|---|
| Pictos | [Game Checklists – All Pictos](https://game-checklists.com/expedition33/all-pictos.html) |
| Weapon | [Game Checklists – All Weapons](https://game-checklists.com/expedition33/all-weapons.html) |
| Haircut | [Game Checklists – All Haircuts](https://game-checklists.com/expedition33/all-haircuts.html) |
| Outfit | [Game Checklists – All Outfits](https://game-checklists.com/expedition33/all-outfits.html) |
| Journal | [Game Checklists – Expedition Journals](https://game-checklists.com/expedition33/all-expedition-journals.html) |
| Music Record | [Game Checklists – Music Records](https://game-checklists.com/expedition33/all-music-records.html) |
| Tint | [Game Checklists – Tint Upgrades](https://game-checklists.com/expedition33/all-tints.html) |
| Quest Item | [Gamer Guides – Key Items](https://www.gamerguides.com/clair-obscur-expedition-33/database/items/key-items-1) |

## Referensi pembanding dan patch

| Sumber | Kegunaan |
|---|---|
| [PlatChecker – Clair Obscur: Expedition 33](https://platchecker.com/clair-obscur-expedition-33/?category=music-records) | Referensi silang untuk kategori dan keterbatasan save key. |
| [UseClear – Expedition 33 Checklist](https://www.useclear.com/list/clair-obscur-expedition-33-checklist/) | Perbandingan dengan target checklist yang lebih lama. Bukan satu-satunya dasar penetapan denominator. |
| [Steam – Official Announcements](https://steamcommunity.com/app/1903340/announcements/) | Pengumuman resmi dan konteks pembaruan Anniversary. |


## Data lokasi item (`where`)

Tampilan **Per Lokasi** tidak menambah database lokasi baru. Indeks dibangun di browser oleh `js/locations.js` dari nilai `where` yang sudah ada pada `window.E33_HOWTO[id]` dan item pada `window.E33_CATALOG.items`.

| Data | Asal | Cara penggunaan |
|---|---|---|
| Nama lokasi Pictos | `data/pictos_howto.js`, field `where` | Nilai lokasi digunakan persis seperti tercatat. Field `source` pada entri Pictos menunjuk ke [Game Checklists – All Pictos](https://game-checklists.com/expedition33/all-pictos.html). |
| Nama lokasi Weapon | `data/weapon_howto.js`, field `where` | Nilai lokasi digunakan persis seperti tercatat. Field `source` per entri dapat menunjuk ke halaman checklist area atau [Game Checklists – All Weapons](https://game-checklists.com/expedition33/all-weapons.html). |
| Checklist area | Field `source` pada entri howto Pictos/Weapon | URL area hanya dipakai jika sumber berisi halaman checklist area Game Checklists yang sesuai dengan nama lokasi. URL item lain dan halaman agregat `all-*` tidak dianggap sebagai checklist area. |
| Daftar lengkap kategori | `source` pada `data/catalog.js` → `categories` | Jika halaman checklist area khusus tidak tersedia, detail lokasi menampilkan fallback daftar lengkap Pictos dan Weapon. |

### Hasil pemeriksaan snapshot

- **43 nama lokasi berbeda** ditemukan dari field `where`, bukan 30.
- **326 item berlokasi**: 210 Pictos dan 116 Weapon. Tidak ada Pictos/Weapon pada snapshot ini yang kehilangan field `where`.
- **29 lokasi** memiliki tautan checklist area khusus yang sesuai dari field `source`.
- Lokasi tanpa halaman checklist area khusus menggunakan tautan daftar lengkap kategori. Termasuk area yang sumbernya hanya halaman agregat atau tautan satu item; tautan tersebut tidak dipromosikan menjadi checklist area. Lokasi fallback pada snapshot: Abbest Cave, Camp, Coastal Cave, Dark Gestral Arena, Esquie's Nest, Floating Cemetery, Hidden Gestral Arena, Isle of the Eyes, Red Woods, Sacred River, Stone Quarry, Stone Wave Cliffs Cave, Sunless Cliffs, dan The Chosen Path.
- **315 item tanpa data lokasi** berada pada kategori Haircut (115), Outfit (97), Journal (49), Music Record (33), dan Quest Item (21). Tampilan memberi label “Belum ada data lokasi untuk kategori ini” dan tidak menyimpulkan lokasi dari `how`, nama, atau ID.
- Nilai `where` dipakai persis dan tidak dipecah menjadi sub-area. Contohnya, `The Continent` tetap satu lokasi meskipun item di dalamnya mungkin berada pada sub-area yang berbeda.
- `also_where` didukung sebagai array lokasi alternatif pada entri howto. Tidak ada nilai `also_where` yang ditambahkan atau ditebak dalam snapshot ini.

`js/locations.js` berisi fungsi murni untuk membangun indeks, menghitung status dari Map inventory, mengurutkan/memfilter lokasi, membuat slug hash, dan menyusun teks salin/unduh. File dapat diuji dengan Node melalui CommonJS dan tidak melakukan akses DOM atau jaringan.

## Statistik dan pasif Pictos serta Weapon

| Data | Sumber | Keterangan |
|---|---|---|
| Statistik, efek Lumina, dan biaya Lumina untuk 210 Pictos | [DwarfDog CO33-Picto-Tracker](https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js) | Dataset versi **2026.02.25**, game version **1.5.0**. Lisensi MIT; salinan notice ada di `licenses/DwarfDog-Picto-Tracker-MIT.txt`. Dataset menyatakan 194 nama terjemahan terkonfirmasi dan 16 terjemahan turunan. Level pengukuran stat tidak disertakan, sehingga UI tidak mengklaim nilai tersebut sebagai Level 1 atau Level 33. |
| Power maksimum, elemen, scaling pada level yang dicatat, dan pasif Weapon level 4/10/20 | [GameFAQs – Items Guide](https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items) | Guide item versi 1.01 diperbarui **2026-12-01**. Deskripsi pasif diringkas ulang dalam Bahasa Indonesia, bukan disalin verbatim. |
| Scaling maksimum Weapon | [Game8 – All Weapons](https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747) | Tabel scaling maksimum digunakan sebagai scaling Level 33. Tabel ini mencakup 115 senjata; Cannaro belum tercantum di tabel yang digunakan. |
| Pasif Choralim | [GameFAQs – Weapons Guide](https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/81883/weapons) | Dipakai karena Choralim tidak tercantum pada guide item 2026-12-01. Power dan scaling maksimum Choralim diambil dari Game8. |
| Power, scaling karakter, dan pasif Baguette NG+ | [Game8 – Baguette Guide](https://game8.co/games/Clair-Obscur-Expedition-33/archives/520971) | Baguette ditampilkan sebagai kartu khusus di luar 116 ID Weapon yang dapat diperiksa. Game8 dan GameFAQs melaporkan angka Max Power yang berbeda; UI menampilkan catatan perbedaan sumber. |

### Catatan pemetaan dan ketidakpastian

- `data/item_details.js` berisi statistik dan pasif untuk **210 Pictos** serta **116 Weapon** yang ID-nya sudah ada di master.
- Enam Picto tidak memiliki bonus statistik yang dicantumkan dataset sumber; efek Lumina dan biaya tetap ditampilkan.
- Lima Weapon awal tidak memiliki pasif peningkatan yang dicantumkan pada sumber: Noahram, Verleso, Lunerim, Maellum, dan Scieleson.
- Cannaro memiliki power, elemen, scaling pada level yang dicatat, dan pasif; scaling maksimum Level 33 belum tersedia pada tabel Game8 yang dipakai.
- Dari 114 Weapon yang tercantum pada kedua tabel GameFAQs dan Game8, 113 nilai Max Power cocok. Esquim berbeda: GameFAQs 3.916 dan Game8 3.616. Aplikasi menampilkan angka GameFAQs dan memberi catatan perbedaan.
- Baguette NG+ memiliki enam varian karakter. Tidak ada ID `InventoryItems` yang terverifikasi, sehingga varian ditampilkan sebagai referensi dan tidak dihitung dalam progres.
- Empat label Weapon pada katalog dikoreksi agar sesuai dengan mapping save parser: `Chaliso` → Chalium, `Dualim` → Dualiso, `Troubadum` → Troubadim, dan `VD_Verso_2` → Esquiso. ID internal tidak berubah.
- Nilai statistik Picto mengikuti dataset sumber dan level pengukurannya tidak dinyatakan. Jangan membacanya sebagai nilai level maksimum tanpa verifikasi di game.
- Ringkasan pasif Weapon merupakan parafrasa Bahasa Indonesia. Nama status dan istilah mekanik dipertahankan agar mudah dicocokkan dengan game.

## Aturan pemilihan data

- Denominator kategori yang dapat diperiksa hanya berisi ID yang didukung mapping player save-key dan/atau checklist collectible yang sesuai.
- Item yang belum memiliki ID terkonfirmasi disimpan di `unresolved_items`, tidak diberi ID rekaan dan tidak dihitung dalam denominator ID-mapped.
- Tint disimpan sebagai daftar referensi terpisah karena tidak tersedia mapping 37 key `InventoryItems` yang tervalidasi.
- Definisi mentah yang tidak masuk cakupan collectible disimpan di `data/excluded.js` dengan alasan dan sumber. Dikeluarkan dari denominator tidak berarti definisi itu terbukti mustahil muncul dalam semua konteks game.
- Untuk link **Cari cara dapat**, field `source` pada `data/catalog.js` memakai URL checklist kategori. Field `mapping_source` menyimpan sumber teknis mapping.
- Tidak ada walkthrough prose, gambar, screenshot, logo, musik, atau aset game yang disalin ke repo.

## Catatan lisensi

- [LICENSE](LICENSE) melisensikan **kode aplikasi** repo ini di bawah MIT.
- Dataset Picto dari DwarfDog digunakan sesuai lisensi MIT. Salinan copyright dan izin disertakan di `licenses/DwarfDog-Picto-Tracker-MIT.txt`. Statistik dan efek Picto berasal dari dataset tersebut.
- Data Weapon berupa fakta statistik dan ringkasan mekanik yang diparafrasekan dari guide pihak ketiga. Tautan sumber disimpan di `data/item_details.js`; periksa ketentuan situs upstream sebelum penggunaan ulang lebih lanjut.
- Katalog lokal hanya menyimpan fakta ringkas seperti ID, nama item, kategori, alasan pengecualian, dan URL atribusi. Tidak ada klaim bahwa lisensi MIT mencakup data pihak ketiga atau konten game.
- Clair Obscur: Expedition 33, karakter, merek, dan seluruh hak kekayaan intelektual terkait tetap milik pemegang hak masing-masing.
