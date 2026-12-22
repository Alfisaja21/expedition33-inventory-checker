/* Read-only GVAS InventoryItems parser. Supports the observed NameProperty -> IntProperty map layout. */
const MAX_SAVE_BYTES = 50 * 1024 * 1024;
const MAX_MAP_ENTRIES = 5000;

function findAscii(bytes, needle, start = 0) {
  const n = new TextEncoder().encode(needle);
  outer: for (let i = Math.max(0, start); i <= bytes.length - n.length; i++) {
    for (let j = 0; j < n.length; j++) if (bytes[i+j] !== n[j]) continue outer;
    return i;
  }
  return -1;
}

function readFString(view, bytes, offset, limit = bytes.length) {
  if (offset < 0 || offset + 4 > limit) return null;
  const len = view.getInt32(offset, true);
  if (!len || len > 1024 || len < -512) return null;
  const width = len > 0 ? 1 : 2;
  const end = offset + 4 + Math.abs(len) * width;
  if (end > limit || bytes[end-1] !== 0 || (width === 2 && bytes[end-2] !== 0)) return null;
  let value = '';
  for (let i = offset + 4; i < end - width; i += width) {
    const cp = bytes[i] + (width === 2 ? bytes[i+1] * 256 : 0);
    if (cp < 32 || cp > 126) return null;
    value += String.fromCharCode(cp);
  }
  return {value, next: end};
}

function readInventoryMap(view, bytes, marker) {
  const field = readFString(view, bytes, marker - 4);
  if (field?.value !== 'InventoryItems') return null;
  const type = readFString(view, bytes, field.next);
  if (type?.value !== 'MapProperty' || type.next + 4 > bytes.length) return null;
  // UE property tag observed in the supplied save: two nested property types and zero child counts.
  if (view.getInt32(type.next, true) !== 2) return null;
  const keyType = readFString(view, bytes, type.next + 4);
  if (keyType?.value !== 'NameProperty' || keyType.next + 4 > bytes.length || view.getInt32(keyType.next, true) !== 0) return null;
  const valueType = readFString(view, bytes, keyType.next + 4);
  if (valueType?.value !== 'IntProperty' || valueType.next + 9 > bytes.length || view.getInt32(valueType.next, true) !== 0) return null;
  const size = view.getInt32(valueType.next + 4, true);
  const payload = valueType.next + 9;
  if (bytes[payload-1] !== 0 || size < 8 || size > bytes.length - payload) return null;
  const end = payload + size;
  // No removed keys in the supported serialized map layout.
  if (view.getInt32(payload, true) !== 0) return null;
  const count = view.getInt32(payload + 4, true);
  if (count < 0 || count > MAX_MAP_ENTRIES || count > Math.floor((size-8)/9)) return null;
  let pos = payload + 8;
  const entries = [], seen = new Set();
  for (let i=0;i<count;i++) {
    const key = readFString(view, bytes, pos, end);
    if (!key || !/^[\x20-\x7e]{1,160}$/.test(key.value) || seen.has(key.value) || key.next + 4 > end) return null;
    const quantity = view.getInt32(key.next, true);
    if (quantity < 0 || quantity > 1000000) return null;
    entries.push({id:key.value, quantity}); seen.add(key.value); pos = key.next + 4;
  }
  if (pos !== end) return null;
  return {entries,count,format:'GVAS/InventoryItems NameProperty:IntProperty'};
}

function parseSave(buffer) {
  if (!buffer || !Number.isInteger(buffer.byteLength) || buffer.byteLength < 8 || buffer.byteLength > MAX_SAVE_BYTES)
    throw new Error('Ukuran save tidak valid (maksimum 50 MiB).');
  const bytes = new Uint8Array(buffer);
  if (String.fromCharCode(...bytes.subarray(0,4)) !== 'GVAS')
    throw new Error('Signature GVAS tidak ditemukan. Pilih file .sav Expedition 33 yang benar.');
  const view = new DataView(buffer);
  let result = null, marker = -1, inspected = 0;
  while ((marker = findAscii(bytes, 'InventoryItems', marker + 1)) !== -1) {
    if (++inspected > 128) throw new Error('Terlalu banyak marker InventoryItems; pembacaan dihentikan.');
    const candidate = readInventoryMap(view, bytes, marker);
    if (!candidate) continue;
    if (result) throw new Error('Lebih dari satu map InventoryItems yang valid; hasil ambigu.');
    result = candidate;
  }
  if (!result) throw new Error('Layout InventoryItems tidak didukung, rusak, atau belum selesai ditulis.');
  return result;
}

async function loadSave(file) {
  setStatusMessage('Membaca save secara lokal…');
  try {
    if (!file || !/\.sav$/i.test(file.name) || !file.size || file.size > MAX_SAVE_BYTES)
      throw new Error('Pilih file .sav lokal yang valid, maksimum 50 MiB.');
    const result = parseSave(await file.arrayBuffer());
    inventory = new Map(result.entries.map(x => [x.id,x.quantity]));
    totalEntries = result.count; currentFileName = file.name; currentFileSize = file.size;
    const known = result.entries.filter(x => KNOWN_IDS.has(x.id)).length;
    const excluded = result.entries.filter(x => EXCLUDED_IDS.has(x.id)).length;
    setStatusMessage(`Berhasil membaca ${result.count} entri. ${known} cocok dengan katalog, ${excluded} dikecualikan, ${result.count-known-excluded} di luar katalog.`, 'good');
    renderAll();
    return result;
  } catch (error) {
    setStatusMessage(error.message || 'Gagal membaca save.', 'error');
    throw error;
  }
}
if (typeof module === 'object' && module.exports) module.exports = {parseSave,MAX_SAVE_BYTES};
