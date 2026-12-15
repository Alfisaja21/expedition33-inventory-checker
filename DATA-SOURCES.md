# Data sources, snapshot, dan catatan lisensi

Dokumen ini mencatat sumber yang dipakai untuk pemetaan ID, nama item, kategori, validasi collectible, dan pengecualian. `source` pada setiap item di `data/catalog.js` mengarah ke checklist kategori yang menjadi rujukan cara memperoleh. `mapping_source` mencatat sumber teknis untuk ID atau definisi.

## Tanggal snapshot

- Snapshot DataTable dan mapping teknis: **2025-12-18 16:23:17 UTC**.
- Referensi checklist kategori: dicatat telah diperiksa terhadap patch **1.5.6** pada **2026-12-10**.
- Catatan pembaruan: snapshot DataTable mendahului Anniversary Update 1.5.5. Karena itu enam Anniversary Haircuts belum memiliki save key yang terkonfirmasi.
- Katalog publik tidak memuat file save, daftar inventory pribadi, jumlah item yang dimiliki pemain, nama akun, atau SteamID.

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

## Aturan pemilihan data

- Denominator kategori yang dapat diperiksa hanya berisi ID yang didukung mapping player save-key dan/atau checklist collectible yang sesuai.
- Item yang belum memiliki ID terkonfirmasi disimpan di `unresolved_items`, tidak diberi ID rekaan dan tidak dihitung dalam denominator ID-mapped.
- Tint disimpan sebagai daftar referensi terpisah karena tidak tersedia mapping 37 key `InventoryItems` yang tervalidasi.
- Definisi mentah yang tidak masuk cakupan collectible disimpan di `data/excluded.js` dengan alasan dan sumber. Dikeluarkan dari denominator tidak berarti definisi itu terbukti mustahil muncul dalam semua konteks game.
- Untuk link **Cari cara dapat**, field `source` pada `data/catalog.js` memakai URL checklist kategori. Field `mapping_source` menyimpan sumber teknis mapping.
- Tidak ada walkthrough prose, gambar, screenshot, logo, musik, atau aset game yang disalin ke repo.

## Catatan lisensi

- [LICENSE](LICENSE) melisensikan **kode aplikasi** repo ini di bawah MIT.
- File sumber yang ditautkan berasal dari repositori dan situs pihak ketiga. Metadata katalog yang tersedia tidak menyertakan bukti lisensi eksplisit untuk setiap sumber. Periksa file `LICENSE` atau ketentuan situs upstream sebelum menggunakan ulang atau mendistribusikan ulang materi mereka.
- Katalog lokal hanya menyimpan fakta ringkas seperti ID, nama item, kategori, alasan pengecualian, dan URL atribusi. Tidak ada klaim bahwa lisensi MIT mencakup data pihak ketiga atau konten game.
- Clair Obscur: Expedition 33, karakter, merek, dan seluruh hak kekayaan intelektual terkait tetap milik pemegang hak masing-masing.
