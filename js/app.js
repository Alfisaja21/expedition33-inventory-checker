const CATALOG = window.E33_CATALOG;
const EXCLUDED = window.E33_EXCLUDED;
const HOWTO = window.E33_HOWTO || {};

const KNOWN_IDS = new Set(CATALOG.items.map(item => item.id).filter(Boolean));
const EXCLUDED_IDS = new Set(EXCLUDED.map(item => item.id).filter(Boolean));
const CATEGORY_BY_ID = new Map(CATALOG.categories.map(category => [category.id, category]));

let inventory = new Map();
let totalEntries = null;
let currentFileName = "";
let currentFileSize = 0;
let selectedCategory = "pictos";
let activeTab = "missing";
let searchTerm = "";
let onlyMissable = false;
let hideSpoilers = true;

function $(id) {
  return document.getElementById(id);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function safeSource(url) {
  return typeof url === "string" && /^https:\/\//i.test(url) ? url : "";
}

function sourceAnchor(url, label = "Cari cara dapat") {
  const safe = safeSource(url);
  if (!safe) return "";
  return `<a class="source-link" href="${escapeHTML(safe)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`;
}

function itemIsOwned(item) {
  return (inventory.get(item.id) || 0) > 0;
}

function categoryItems(categoryId) {
  return CATALOG.items.filter(item => item.category === categoryId);
}

function categoryStats(categoryId) {
  const category = CATEGORY_BY_ID.get(categoryId);
  if (!category || !category.checkable) return { total: category?.total || 0, owned: null, missing: null };
  const rows = categoryItems(categoryId);
  const owned = rows.filter(itemIsOwned).length;
  return { total: rows.length, owned, missing: rows.length - owned };
}

function getUnknownEntries() {
  return [...inventory.entries()]
    .filter(([id]) => !KNOWN_IDS.has(id) && !EXCLUDED_IDS.has(id))
    .map(([id, quantity]) => ({ id, quantity }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

function getExcludedEntriesInSave() {
  return [...inventory.entries()]
    .filter(([id]) => EXCLUDED_IDS.has(id))
    .map(([id, quantity]) => ({ id, quantity }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

function renderTotals() {
  const knownOwned = CATALOG.items.filter(itemIsOwned).length;
  const quantityTotal = [...inventory.values()].reduce((sum, quantity) => sum + quantity, 0);
  const musicCount = [...inventory.keys()].filter(id => id.startsWith("MusicRecord_")).length;
  const journalCount = [...inventory.keys()].filter(id => id.startsWith("Journal_")).length;
  const excludedCount = getExcludedEntriesInSave().length;
  const unknownCount = getUnknownEntries().length;

  const cells = [
    { label: "Entri InventoryItems", value: totalEntries, note: "entri terbaca" },
    { label: "Kuantitas tersimpan", value: quantityTotal, note: "jumlah nilai quantity" },
    { label: "ID collectible cocok", value: knownOwned, note: `dari ${CATALOG.items.length} ID tervalidasi` },
    { label: "ID belum dipetakan", value: unknownCount, note: `${excludedCount} ID masuk daftar dikeluarkan` },
    { label: "Music Record", value: musicCount, note: "ID dengan prefix MusicRecord_" },
    { label: "Journal", value: journalCount, note: "ID dengan prefix Journal_" }
  ];

  $("totalsStrip").innerHTML = cells.map(cell => `
    <div class="total-cell">
      <span>${escapeHTML(cell.label)}</span>
      <strong>${escapeHTML(cell.value)}</strong>
      <small>${escapeHTML(cell.note)}</small>
    </div>
  `).join("");
}

function renderCategoryCards() {
  const grid = $("categoryGrid");
  grid.innerHTML = "";

  CATALOG.categories.forEach((category, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    card.dataset.category = category.id;
    card.setAttribute("aria-pressed", String(selectedCategory === category.id));

    if (!category.checkable) {
      card.innerHTML = `
        <span class="category-card-top"><span class="category-card-name">${escapeHTML(category.label)}</span><span class="category-card-index">${String(index + 1).padStart(2, "0")}</span></span>
        <span class="category-numbers">— <span>/ ${category.total}</span></span>
        <span class="category-note">Tidak bisa dicek dari InventoryItems</span>
      `;
    } else {
      const stats = categoryStats(category.id);
      const percent = stats.total ? Math.round(stats.owned / stats.total * 100) : 0;
      const note = category.unresolved
        ? `${category.unresolved} ID belum ditemukan`
        : `${stats.missing} belum dimiliki`;
      card.innerHTML = `
        <span class="category-card-top"><span class="category-card-name">${escapeHTML(category.label)}</span><span class="category-card-index">${String(index + 1).padStart(2, "0")}</span></span>
        <span class="category-numbers">${stats.owned} <span>/ ${stats.total}</span></span>
        <span class="paint-track" aria-hidden="true"><span style="width:${percent}%"></span></span>
        <span class="category-note">${percent}% ID ditemukan · ${escapeHTML(note)}</span>
      `;
    }
    card.addEventListener("click", () => selectCategory(category.id));
    grid.appendChild(card);
  });
}

function renderCategoryTabs() {
  const tabs = $("categoryTabs");
  tabs.innerHTML = CATALOG.categories.map(category => `
    <button class="category-tab" type="button" data-category="${escapeHTML(category.id)}" aria-pressed="${selectedCategory === category.id}">${escapeHTML(category.label)}</button>
  `).join("");
}

function selectCategory(categoryId) {
  if (!CATEGORY_BY_ID.has(categoryId)) return;
  selectedCategory = categoryId;
  activeTab = "missing";
  searchTerm = "";
  onlyMissable = false;
  $("searchInput").value = "";
  $("missableOnly").checked = false;
  renderAll();
  $("collection-title").scrollIntoView({ block: "start" });
}

function renderSelectedCategory() {
  const category = CATEGORY_BY_ID.get(selectedCategory) || CATALOG.categories[0];
  const isTint = !category.checkable;
  $("selectedCategoryLabel").textContent = category.id.replaceAll("_", " ").toUpperCase();
  $("selectedCategoryTitle").textContent = category.label;
  $("hideSpoilersBtn").setAttribute("aria-pressed", String(hideSpoilers));
  $("hideSpoilersBtn").textContent = `Sembunyikan spoiler: ${hideSpoilers ? "aktif" : "nonaktif"}`;

  if (isTint) {
    $("selectedCategoryCount").textContent = `${category.total} upgrade pada checklist · kepemilikan tidak dapat dibaca dari InventoryItems`;
    $("listToolbar").hidden = true;
    $("itemList").hidden = true;
    $("tintPanel").hidden = false;
    renderTintPanel();
    $("copyMissingBtn").disabled = true;
    $("downloadMissingBtn").disabled = true;
    return;
  }

  const stats = categoryStats(category.id);
  const unresolved = CATALOG.unresolved_items.filter(item => item.category === category.id).length;
  $("selectedCategoryCount").textContent = `${stats.owned} dimiliki · ${stats.missing} belum dimiliki · ${stats.total} ID tervalidasi${unresolved ? ` · ${unresolved} ID belum ditemukan` : ""}`;
  $("listToolbar").hidden = false;
  $("itemList").hidden = false;
  $("tintPanel").hidden = true;
  $("missingTab").classList.toggle("is-active", activeTab === "missing");
  $("ownedTab").classList.toggle("is-active", activeTab === "owned");
  $("missingTab").setAttribute("aria-pressed", String(activeTab === "missing"));
  $("ownedTab").setAttribute("aria-pressed", String(activeTab === "owned"));
  $("missingTabCount").textContent = stats.missing;
  $("ownedTabCount").textContent = stats.owned;
  $("missableOnly").checked = onlyMissable;
  $("missableOnly").disabled = activeTab !== "missing";
  renderItemList(category.id);

  const visibleMissing = getVisibleMissingItems(category.id);
  $("copyMissingBtn").disabled = visibleMissing.length === 0;
  $("downloadMissingBtn").disabled = visibleMissing.length === 0;
}

function getVisibleMissingItems(categoryId) {
  const q = searchTerm.trim().toLocaleLowerCase("id");
  return categoryItems(categoryId).filter(item => {
    if (itemIsOwned(item)) return false;
    if (onlyMissable && !(HOWTO[item.id] && HOWTO[item.id].missable === true)) return false;
    if (!q) return true;
    return `${item.name} ${item.id}`.toLocaleLowerCase("id").includes(q);
  }).sort((a, b) => a.name.localeCompare(b.name, "id"));
}

function getVisibleOwnedItems(categoryId) {
  const q = searchTerm.trim().toLocaleLowerCase("id");
  return categoryItems(categoryId).filter(item => {
    if (!itemIsOwned(item)) return false;
    if (!q) return true;
    return `${item.name} ${item.id}`.toLocaleLowerCase("id").includes(q);
  }).sort((a, b) => a.name.localeCompare(b.name, "id"));
}

function renderHowTo(item) {
  const howto = HOWTO[item.id];
  if (!howto) return `<p class="howto-empty">Belum ada info. Lihat sumber.</p>`;

  const spoilerHidden = hideSpoilers && howto.spoiler === true;
  let body = "";
  if (spoilerHidden) {
    body = `<div class="howto-body"><p>Catatan ini berisi spoiler dan sedang disembunyikan.</p><p>Matikan tombol “Sembunyikan spoiler” untuk membacanya.</p></div>`;
  } else {
    const parts = [];
    if (howto.how) parts.push(`<p><strong>Cara:</strong> ${escapeHTML(howto.how)}</p>`);
    if (howto.where) parts.push(`<p><strong>Lokasi:</strong> ${escapeHTML(howto.where)}</p>`);
    if (howto.missable_note) parts.push(`<p><strong>Catatan:</strong> ${escapeHTML(howto.missable_note)}</p>`);
    if (howto.confidence) parts.push(`<p><strong>Kepastian:</strong> ${escapeHTML(howto.confidence)}</p>`);
    const howtoSource = sourceAnchor(howto.source, "Sumber catatan");
    body = `<div class="howto-body">${parts.join("") || "<p>Belum ada rincian cara mendapatkan.</p>"}${howtoSource ? `<div>${howtoSource}</div>` : ""}</div>`;
  }

  return `<details class="howto-details"><summary>Catatan cara mendapatkan</summary>${body}</details>`;
}

function renderItemList(categoryId) {
  const list = $("itemList");
  const rows = activeTab === "owned" ? getVisibleOwnedItems(categoryId) : getVisibleMissingItems(categoryId);
  if (!rows.length) {
    const message = activeTab === "owned"
      ? "Belum ada item yang cocok dengan pencarian ini."
      : (onlyMissable ? "Tidak ada item belum dimiliki yang diketahui bisa terlewat." : "Tidak ada item belum dimiliki yang cocok dengan pencarian ini.");
    list.innerHTML = `<div class="empty-list">${message}</div>`;
    return;
  }

  list.innerHTML = rows.map(item => {
    const owned = itemIsOwned(item);
    const howto = HOWTO[item.id];
    const badges = [];
    if (howto && howto.missable === true) badges.push(`<span class="item-badge">Bisa terlewat</span>`);
    if (item.confidence && item.confidence !== "pasti") badges.push(`<span class="item-badge">${escapeHTML(item.confidence)}</span>`);
    const action = owned
      ? `<span class="item-status owned">Sudah dimiliki</span>`
      : `<span class="item-status missing">Belum dimiliki</span>`;
    const source = owned ? "" : sourceAnchor(item.source, "Cari cara dapat");
    const note = owned ? "" : renderHowTo(item);
    return `
      <article class="item-card ${owned ? "is-owned" : "is-missing"}">
        <div class="item-card-head">
          <div><h4>${escapeHTML(item.name)}</h4><code class="item-id">${escapeHTML(item.id)}</code></div>
          ${action}
        </div>
        ${badges.length ? `<div class="item-badges">${badges.join("")}</div>` : ""}
        ${!owned ? `<div class="item-card-actions">${source}</div>${note}` : ""}
      </article>
    `;
  }).join("");
}

function renderTintPanel() {
  const panel = $("tintPanel");
  const q = searchTerm.trim().toLocaleLowerCase("id");
  const rows = CATALOG.tint_items.filter(item => !q || item.name.toLocaleLowerCase("id").includes(q));
  panel.innerHTML = `
    <h4>Tint: daftar referensi</h4>
    <p>Daftar ini berisi pickup upgrade. Status kepemilikannya tidak tersedia dari InventoryItems, jadi aplikasi tidak memberi tanda dimiliki atau belum dimiliki.</p>
    <div class="tint-list">${rows.map(item => `
      <div class="tint-item"><strong>${escapeHTML(item.name)}</strong><span>ID: TIDAK DITEMUKAN · ${sourceAnchor(item.source, "Checklist")}</span></div>
    `).join("") || `<div class="empty-list">Tidak ada Tint yang cocok.</div>`}</div>
  `;
}

function renderAudit() {
  const unknown = getUnknownEntries();
  const excludedInSave = getExcludedEntriesInSave();
  $("unknownCount").textContent = unknown.length;
  $("unknownList").innerHTML = unknown.length
    ? unknown.map(item => `<div class="audit-row"><code>${escapeHTML(item.id)}</code><span>× ${item.quantity}</span></div>`).join("")
    : `<p class="audit-empty">Tidak ada ID tidak dikenal pada file yang dipilih.</p>`;

  const unresolved = CATALOG.unresolved_items;
  $("unresolvedCount").textContent = unresolved.length;
  $("unresolvedList").innerHTML = unresolved.map(item => `
    <div class="audit-row">
      <code>${escapeHTML(item.name)}<br>ID: TIDAK DITEMUKAN</code>
      <span>${escapeHTML(CATEGORY_BY_ID.get(item.category)?.label || item.category)}</span>
    </div>
  `).join("");

  $("excludedCount").textContent = `${EXCLUDED.length} entri · ${excludedInSave.length} ditemukan di save`;
  renderExcludedList();
}

function renderExcludedList() {
  const q = $("excludedSearch").value.trim().toLocaleLowerCase("id");
  const cat = $("excludedCategory").value;
  const rows = EXCLUDED.filter(item => {
    if (cat !== "all" && item.category !== cat) return false;
    if (!q) return true;
    return `${item.id} ${item.name} ${item.reason} ${item.reason_code}`.toLocaleLowerCase("id").includes(q);
  }).sort((a, b) => a.id.localeCompare(b.id));
  $("excludedList").innerHTML = rows.length ? rows.map(item => `
    <div class="excluded-row">
      <code>${escapeHTML(item.id)}<small>${escapeHTML(item.reason_code || item.category)}</small></code>
      <p>${escapeHTML(item.reason || "Tidak masuk whitelist collectible tervalidasi.")}${sourceAnchor(item.source, "Sumber") ? `<br>${sourceAnchor(item.source, "Sumber")}` : ""}</p>
    </div>
  `).join("") : `<p class="audit-empty">Tidak ada definisi yang cocok.</p>`;
}

function renderAll() {
  const ready = totalEntries !== null;
  $("workspace").hidden = !ready;
  $("beforeUpload").hidden = ready;
  if (!ready) return;

  renderTotals();
  renderCategoryCards();
  renderCategoryTabs();
  renderSelectedCategory();
  renderAudit();
  $("catalogStamp").textContent = `Katalog ${CATALOG.metadata.reference_game_patch || "referensi"} · snapshot ${CATALOG.metadata.catalog_source_snapshot || "tanggal tidak tersedia"}`;
}

function missingListText() {
  const category = CATEGORY_BY_ID.get(selectedCategory);
  if (!category || !category.checkable) return "";
  const rows = getVisibleMissingItems(selectedCategory);
  return [
    `Belum dimiliki · ${category.label}`,
    ...rows.map(item => `${item.name}\t${item.id}\t${item.source || ""}`)
  ].join("\n");
}

async function copyMissingList() {
  const text = missingListText();
  if (!text) return;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporary = document.createElement("textarea");
      temporary.value = text;
      temporary.setAttribute("readonly", "");
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.appendChild(temporary);
      temporary.select();
      document.execCommand("copy");
      temporary.remove();
    }
    setStatusMessage("Daftar item belum dimiliki berhasil disalin.", "good");
  } catch {
    setStatusMessage("Browser tidak mengizinkan penyalinan otomatis. Pilih dan salin teks secara manual.", "warn");
  }
}

function downloadMissingList() {
  const text = missingListText();
  if (!text) return;
  const category = selectedCategory.replace(/[^a-z0-9_-]/gi, "_");
  downloadLocalFile(`expedition33_${category}_belum_dimiliki.txt`, text, "text/plain;charset=utf-8");
}

function downloadLocalFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function setStatusMessage(message, state = "") {
  const status = $("status");
  status.className = `status-line ${state}`.trim();
  status.innerHTML = `<span class="status-mark" aria-hidden="true"></span><span>${escapeHTML(message)}</span>`;
}

async function handleSelectedFile(file) {
  if (!file) return;
  inventory = new Map();
  totalEntries = null;
  currentFileName = "";
  currentFileSize = 0;
  renderAll();
  setStatusMessage("Membaca file secara lokal…");
  await loadSave(file);
  renderAll();
}

function bindEvents() {
  $("chooseBtn").addEventListener("click", () => $("saveInput").click());
  $("saveInput").addEventListener("change", event => {
    const file = event.target.files && event.target.files[0];
    if (file) void handleSelectedFile(file);
    event.target.value = "";
  });

  const dropzone = $("dropzone");
  dropzone.addEventListener("dragover", event => {
    event.preventDefault();
    dropzone.classList.add("is-dragover");
  });
  dropzone.addEventListener("dragleave", event => {
    if (!dropzone.contains(event.relatedTarget)) dropzone.classList.remove("is-dragover");
  });
  dropzone.addEventListener("drop", event => {
    event.preventDefault();
    dropzone.classList.remove("is-dragover");
    const file = [...(event.dataTransfer?.files || [])].find(candidate => candidate.name.toLowerCase().endsWith(".sav"));
    if (file) void handleSelectedFile(file);
    else setStatusMessage("Pilih file dengan ekstensi .sav.", "warn");
  });

  $("categoryTabs").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (button) selectCategory(button.dataset.category);
  });
  $("missingTab").addEventListener("click", () => { activeTab = "missing"; renderSelectedCategory(); });
  $("ownedTab").addEventListener("click", () => { activeTab = "owned"; renderSelectedCategory(); });
  $("searchInput").addEventListener("input", event => { searchTerm = event.target.value; renderSelectedCategory(); });
  $("missableOnly").addEventListener("change", event => { onlyMissable = event.target.checked; renderSelectedCategory(); });
  $("hideSpoilersBtn").addEventListener("click", () => { hideSpoilers = !hideSpoilers; renderSelectedCategory(); });
  $("copyMissingBtn").addEventListener("click", () => void copyMissingList());
  $("downloadMissingBtn").addEventListener("click", downloadMissingList);
  $("excludedSearch").addEventListener("input", renderExcludedList);
  $("excludedCategory").addEventListener("change", renderExcludedList);
}

bindEvents();
renderAll();
