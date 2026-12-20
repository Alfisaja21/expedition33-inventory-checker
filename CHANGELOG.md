# Changelog

## 2026-12-20

- Added a **Per Lokasi** collection view with runtime location indexing from existing `where` fields; the existing **Per Kategori** view remains the default.
- Added location sorting, search across location/item names, category/missable/Chroma-text filters, and an optional hide-completed toggle.
- Added location detail routes using plain hashes (`#lokasi` and `#lokasi-<slug>`), per-category owned/missing tabs, and shared item-card rendering.
- Added location checklist links only when a matching area checklist URL exists in the existing how-to `source`; otherwise the detail falls back to the full Pictos and Weapon lists.
- Added local copy/download text exports for a location and a summary of unfinished locations.
- Added the **Tanpa data lokasi** section; categories without `where` remain explicitly unlocated.
- Added support for optional `also_where` alternatives without adding inferred values.
- Added `js/locations.js` as a pure Node-testable module. `js/parser.js` and all save-reading logic remain unchanged.
- Snapshot check found 43 unique locations, 326 located Pictos/Weapon items, 315 items without location data, and 29 matching area checklist links.

## 2026-12-16

- Added `data/weapon_howto.js` with acquisition notes for all 116 mapped Weapon IDs.
- Added `data/item_details.js` with stat and passive data for 210 Pictos and 116 Weapons.
- Picto cards now show source stat bonuses, Lumina cost, and Lumina effect.
- Weapon cards now show maximum power, element, scaling at the source level, Level 33 scaling, and passive unlocks at weapon levels 4, 10, and 20.
- Added a special Baguette NG+ reference card with character variants. It remains outside the inventory denominator because no verified `InventoryItems` ID is available.
- Added Indonesian paraphrases for Weapon passive descriptions.
- Corrected four Weapon display labels while preserving their internal IDs: `Chaliso`, `Dualim`, `Troubadum`, and `VD_Verso_2`.
- Added the DwarfDog Picto Tracker MIT notice and updated source documentation.
- Recorded source discrepancies for Esquim and Baguette power values, and missing Level 33 scaling for Cannaro.
