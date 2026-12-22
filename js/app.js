const CATALOG = window.E33_CATALOG;
const EXCLUDED = window.E33_EXCLUDED;
const HOWTO = window.E33_HOWTO || {};
const HOWTO_UNRESOLVED = window.E33_HOWTO_UNRESOLVED || {};
const ITEM_DETAILS = window.E33_ITEM_DETAILS || {};
const LOCATION_API = window.E33_LOCATIONS_API;
const LOCATION_INDEX = LOCATION_API.buildLocationIndex({...CATALOG,locationReferenceItems:[...(window.E33_TINT_LOCATIONS||[]),...(window.E33_EXTRA_LOCATION_REFERENCES||[])]}, HOWTO);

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
let currentView = "category";
let currentLocationSlug = "";
let locationSearchTerm = "";
let locationCategoryFilter = "both";
let locationSort = "missing";
let locationOnlyMissable = false;
let locationOnlyPurchasable = false;
let hideCompleteLocations = false;
const locationStatusByCategory = Object.fromEntries(LOCATION_API.PRIMARY_CATEGORIES.map(c=>[c,"missing"]));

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
  const musicCount = [...inventory.entries()].filter(([id,qty]) => qty > 0 && id.startsWith("MusicRecord_")).length;
  const journalCount = [...inventory.entries()].filter(([id,qty]) => qty > 0 && id.startsWith("Journal_")).length;
  const excludedCount = getExcludedEntriesInSave().length;
  const unknownCount = getUnknownEntries().length;

  const cells = [
    { label: "Entri InventoryItems", value: totalEntries, note: "entri terbaca" },
    { label: "Kuantitas tersimpan", value: quantityTotal, note: "jumlah nilai quantity" },
    { label: "ID collectible cocok", value: knownOwned, note: `dari ${CATALOG.items.length} ID tervalidasi` },
    { label: "ID di luar katalog", value: unknownCount, note: `${excludedCount} ID masuk daftar dikeluarkan` },
    { label: "Music Record", value: musicCount, note: "ID dengan prefix MusicRecord_" },
    { label: "Journal", value: journalCount, note: "ID dengan prefix Journal_" }
  ];

  const percent = CATALOG.items.length ? knownOwned / CATALOG.items.length * 100 : 0;
  $("overallProgress").value = knownOwned;
  $("overallProgress").max = CATALOG.items.length;
  $("overallValue").textContent = percent.toFixed(1) + "%";
  $("overallCount").textContent = `${knownOwned} / ${CATALOG.items.length} ID terpetakan · ${CATALOG.items.length-knownOwned} tidak tercatat`;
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

function formatNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return escapeHTML(value);
  return number.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

function renderDetailSources(urls, firstLabel = "Sumber statistik") {
  if (!Array.isArray(urls) || !urls.length) return "";
  const uniqueUrls = [...new Set(urls.filter(Boolean))];
  return `<div class="detail-sources">${uniqueUrls.map((url, index) =>
    sourceAnchor(url, index === 0 ? firstLabel : `Sumber pembanding ${index}`)
  ).filter(Boolean).join("")}</div>`;
}

function renderStatChips(stats) {
  if (!Array.isArray(stats) || !stats.length) {
    return `<p class="detail-muted">Sumber tidak mencantumkan bonus statistik untuk Picto ini.</p>`;
  }
  return `<div class="detail-stat-grid">${stats.map(stat => `
    <div class="detail-stat">
      <span>${escapeHTML(stat.stat)}</span>
      <strong>${formatNumber(stat.value)}${escapeHTML(stat.unit || "")}</strong>
    </div>
  `).join("")}</div>`;
}

function renderScaling(scaling, emptyText = "Belum dicantumkan pada sumber.") {
  if (!Array.isArray(scaling) || !scaling.length) {
    return `<p class="detail-muted">${escapeHTML(emptyText)}</p>`;
  }
  return `<div class="detail-rank-list">${scaling.map(entry => `
    <span><b>${escapeHTML(entry.stat)}</b><strong>${escapeHTML(entry.rank)}</strong></span>
  `).join("")}</div>`;
}

function renderPictoDetails(details) {
  const statsNote = details.statsBasis
    ? `<p class="detail-muted">${escapeHTML(details.statsBasis)} Dataset ${escapeHTML(details.dataVersion || "tidak diketahui")}, game version ${escapeHTML(details.gameVersion || "tidak diketahui")}.</p>`
    : "";
  return `
    <details class="item-details">
      <summary>Statistik & pasif</summary>
      <div class="item-details-body">
        <div class="detail-section">
          <span class="detail-label">Bonus statistik</span>
          ${renderStatChips(details.stats)}
        </div>
        <div class="detail-inline-metric"><span>Biaya Lumina</span><strong>${formatNumber(details.luminaCost)} LP</strong></div>
        <div class="detail-effect">
          <span class="detail-label">Efek pasif / Lumina</span>
          <p>${escapeHTML(details.effect || "Deskripsi efek belum tersedia.")}</p>
          <small>Deskripsi mengikuti teks sumber bahasa Inggris.</small>
        </div>
        ${statsNote}
        ${renderDetailSources([details.source], "Sumber data Picto")}
      </div>
    </details>
  `;
}

function renderWeaponDetails(details) {
  const passives = Array.isArray(details.passives) && details.passives.length
    ? `<div class="detail-passive-list">${details.passives.map(passive => `
        <div class="detail-passive">
          <span>Level ${escapeHTML(passive.level)}</span>
          <p>${escapeHTML(passive.effect)}</p>
        </div>
      `).join("")}</div>`
    : `<p class="detail-muted">${escapeHTML(details.passiveNote || "Pasif belum dicantumkan pada sumber.")}</p>`;
  const note = details.dataNote ? `<p class="detail-note">${escapeHTML(details.dataNote)}</p>` : "";
  return `
    <details class="item-details">
      <summary>Statistik & pasif</summary>
      <div class="item-details-body">
        <div class="detail-metric-grid">
          <div class="detail-metric"><span>Power maksimum (Level 33)</span><strong>${formatNumber(details.maxPower)}</strong></div>
          <div class="detail-metric"><span>Elemen</span><strong>${escapeHTML(details.element || "Tidak diketahui")}</strong></div>
          <div class="detail-metric"><span>Level pada guide</span><strong>${details.sourceLevel == null ? "Tidak dicantumkan" : `Level ${escapeHTML(details.sourceLevel)}`}</strong></div>
        </div>
        <div class="detail-section">
          <span class="detail-label">Scaling pada level di guide</span>
          ${renderScaling(details.scalingAtSourceLevel)}
        </div>
        <div class="detail-section">
          <span class="detail-label">Scaling maksimum (Level 33)</span>
          ${renderScaling(details.scalingAtLevel33, "Belum tersedia pada tabel scaling maksimum yang digunakan.")}
        </div>
        <div class="detail-section">
          <span class="detail-label">Pasif senjata</span>
          ${passives}
        </div>
        ${note}
        <p class="detail-muted">${escapeHTML(details.passiveLanguage || "Deskripsi pasif diringkas dalam Bahasa Indonesia.")} Guide item diperbarui ${escapeHTML(ITEM_DETAILS.meta?.weapons?.guideUpdatedAt || "tanpa tanggal")}; scaling maksimum dirujuk ke Game8.</p>
        ${renderDetailSources(details.sources, "Sumber statistik dan pasif")}
      </div>
    </details>
  `;
}

function renderCombatDetails(item) {
  if (item.category === "pictos") {
    const details = ITEM_DETAILS.pictos?.[item.id];
    return details ? renderPictoDetails(details) : "";
  }
  if (item.category === "weapon") {
    const details = ITEM_DETAILS.weapons?.[item.id];
    return details ? renderWeaponDetails(details) : "";
  }
  return "";
}

function renderSpecialWeaponCard(categoryId) {
  if (categoryId !== "weapon" || activeTab !== "missing" || onlyMissable) return "";
  const query = searchTerm.trim().toLocaleLowerCase("id");
  if (query && !["baguette", "new game", "new game plus", "ng+"].some(term => term.includes(query) || query.includes(term))) return "";
  const baguette = ITEM_DETAILS.specialWeapons?.Baguette;
  if (!baguette) return "";
  const variants = baguette.variants.map(variant => `
    <div class="baguette-variant">
      <div class="baguette-variant-head">
        <strong>${escapeHTML(variant.character)}</strong>
        <span>Power ${formatNumber(variant.maxPower)}</span>
      </div>
      ${renderScaling(variant.scalingAtLevel33, variant.scalingNote || "Scaling tidak tersedia.")}
    </div>
  `).join("");
  const passives = `<div class="detail-passive-list">${baguette.passives.map(passive => `
    <div class="detail-passive"><span>Level ${escapeHTML(passive.level)}</span><p>${escapeHTML(passive.effect)}</p></div>
  `).join("")}</div>`;
  const unresolvedHow = HOWTO_UNRESOLVED["Baguette (New Game Plus)"];
  const sources = [...(baguette.sources || []), unresolvedHow?.source, unresolvedHow?.secondary_source].filter(Boolean);
  return `
    <article class="item-card is-special">
      <div class="item-card-head">
        <div><h4>${escapeHTML(baguette.name)}</h4><span class="item-id">Tidak memiliki ID InventoryItems terverifikasi</span></div>
        <span class="item-status unresolved">Senjata NG+</span>
      </div>
      <p class="detail-note">Senjata spesial ini ditampilkan sebagai referensi dan tidak dihitung dalam total 116 Weapon yang dapat diperiksa dari save.</p>
      <div class="detail-section">
        <span class="detail-label">Power maksimum dan scaling Level 33</span>
        <div class="baguette-variants">${variants}</div>
      </div>
      <div class="detail-section">
        <span class="detail-label">Pasif senjata</span>
        ${passives}
      </div>
      <div class="detail-section">
        <span class="detail-label">Cara mendapatkan</span>
        <p class="detail-prose">${escapeHTML(baguette.acquisitionNote)}</p>
      </div>
      <p class="detail-note">${escapeHTML(baguette.powerDiscrepancy)}</p>
      ${renderDetailSources(sources, "Sumber Baguette NG+")}
    </article>
  `;
}

function renderItemCard(item, options = {}) {
  const statusKnown = options.statusKnown !== false;
  const owned = Boolean(options.owned);
  const showHowTo = options.showHowTo === true || !owned || !statusKnown;
  const howto = item.howto || HOWTO[item.id] || {};
  const badges = [];

  if (howto.missable === true) badges.push(`<span class="item-badge">Bisa terlewat</span>`);
  if (item.confidence && item.confidence !== "pasti") badges.push(`<span class="item-badge">${escapeHTML(item.confidence)}</span>`);
  if (item.alternative) badges.push(`<span class="item-badge">Lokasi alternatif</span>`);

  let status = `<span class="item-status unknown">Status belum tersedia</span>`;
  if (statusKnown) {
    status = owned
      ? `<span class="item-status owned">Sudah dimiliki</span>`
      : `<span class="item-status missing">Belum dimiliki</span>`;
  }

  const source = (!owned || showHowTo || !statusKnown)
    ? sourceAnchor(item.source, "Cari cara dapat")
    : "";
  const note = showHowTo ? renderHowTo(item) : "";
  const combatDetails = renderCombatDetails(item);
  const alsoWhere = Array.isArray(item.alsoWhere)
    ? item.alsoWhere
    : (Array.isArray(howto.also_where) ? howto.also_where : []);
  const locationChips = alsoWhere.length
    ? `<div class="item-location-chips"><span class="item-location-chip">Juga bisa di: ${escapeHTML(alsoWhere.join(", "))}</span></div>`
    : "";

  return `
    <article class="item-card ${statusKnown ? (owned ? "is-owned" : "is-missing") : ""}">
      <div class="item-card-head">
        <div><h4>${escapeHTML(item.name)}</h4><code class="item-id">${escapeHTML(item.referenceOnly?"ID save belum terverifikasi":item.id)}</code></div>
        ${status}
      </div>
      ${badges.length ? `<div class="item-badges">${badges.join("")}</div>` : ""}
      ${locationChips}
      ${combatDetails}
      ${source ? `<div class="item-card-actions">${source}</div>` : ""}
      ${note}
    </article>
  `;
}

function renderItemList(categoryId) {
  const list = $("itemList");
  const rows = activeTab === "owned" ? getVisibleOwnedItems(categoryId) : getVisibleMissingItems(categoryId);
  const specialWeapon = renderSpecialWeaponCard(categoryId);
  if (!rows.length) {
    const message = activeTab === "owned"
      ? "Belum ada item yang cocok dengan pencarian ini."
      : (onlyMissable ? "Tidak ada item belum dimiliki yang diketahui bisa terlewat." : "Tidak ada item belum dimiliki yang cocok dengan pencarian ini.");
    list.innerHTML = `<div class="empty-list">${message}</div>${specialWeapon}`;
    return;
  }

  list.innerHTML = rows.map(item => renderItemCard(item, {
    statusKnown: true,
    owned: itemIsOwned(item),
    showHowTo: !itemIsOwned(item)
  })).join("") + specialWeapon;
}

function renderTintPanel() {
  const panel=$("tintPanel");
  const rows=window.E33_TINT_LOCATIONS||[];
  const labels={HealingTint_Shard:"Healing",EnergyTint_Shard:"Energy",ReviveTint_Shard:"Revive",PartyHealShard:"Chroma Elixir"};
  const cards=Object.entries(labels).map(([id,label])=>`<div class="tint-item"><strong>${label}</strong><span>Kuantitas shard dalam save: ${locationHasSave()?(inventory.has(id)?inventory.get(id):"tidak ditemukan"):"—"}</span></div>`).join("");
  const tiers=["Health","Energy","Revive"].map(kind=>{
    const match=[...inventory].filter(([id,q])=>id.startsWith("Consumable_"+kind+"_Level")&&q>0);
    return `<div class="tint-item"><strong>Tier ${kind}</strong><span>${match.length?match.map(([id,q])=>escapeHTML(id+" × "+q)).join(", "):"Tidak ditemukan"}</span></div>`;
  }).join("");
  panel.innerHTML=`<h4>Tint: data save & 37 lokasi upgrade</h4><p>Nilai mentah dari InventoryItems. Ini bukan jumlah pickup individual; jumlah awal, batas maksimum dan bentuk upgrade dapat berbeda. Status lokasi belum dapat dipastikan.</p><div class="tint-list">${cards}${tiers}</div><h4>Daftar lokasi</h4><div class="tint-list">${rows.map(item=>{const h=HOWTO[item.id]||{};return `<div class="tint-item"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(h.where||"Lokasi belum terverifikasi")} · ${escapeHTML(h.how||"")} · ${sourceAnchor(item.source,"Referensi")} · status belum diketahui</span></div>`}).join("")}</div>`;
}

function auditHint(id) {
  if (/^(Merchant_|GradientUnlock_|Quest_)/.test(id)) return "Kemungkinan flag progres atau unlock";
  if (/^(Consumable_|UpgradeMaterial_|ChromaPack_)/.test(id)) return "Kemungkinan resource atau material";
  if (/Shard$|^PartyHeal/.test(id)) return "Kemungkinan resource Tint";
  if (/Foot$/.test(id)) return "Kemungkinan unlock skill Monoco";
  return "Perlu verifikasi";
}

function renderAudit() {
  const unknown = getUnknownEntries();
  const excludedInSave = getExcludedEntriesInSave();
  $("unknownCount").textContent = unknown.length;
  $("unknownList").innerHTML = unknown.length
    ? unknown.map(item => `<div class="audit-row"><code>${escapeHTML(item.id)}<small>${escapeHTML(auditHint(item.id))}</small></code><span>× ${item.quantity}</span></div>`).join("")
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

function locationHasSave() {
  return totalEntries !== null;
}

function highlightLocationMatch(value, query) {
  const text = String(value ?? "");
  const safeText = escapeHTML(text);
  const needle = String(query || "").trim();
  if (!needle) return safeText;
  const safeNeedle = escapeHTML(needle).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!safeNeedle) return safeText;
  try {
    return safeText.replace(new RegExp(`(${safeNeedle})`, "ig"), "<mark>$1</mark>");
  } catch {
    return safeText;
  }
}

function renderUnlocatedGroups() {
  const groups = LOCATION_API.getUnlocatedGroups(LOCATION_INDEX, inventory, locationHasSave());
  const visibleGroups = groups.filter(group => group.total > 0 && (locationCategoryFilter==="both" || group.category===locationCategoryFilter));
  $("unlocatedGrid").innerHTML = visibleGroups.map(group => {
    const displayLabel = group.category === "journal" ? "Journal Entry" : group.label;
    const count = locationHasSave()
      ? `${group.owned} dimiliki / ${group.total} total`
      : `${group.total} item · pilih file save untuk melihat kepemilikan`;
    const list = true
      ? `<ul class="unlocated-item-list">${group.items.map(item => `<li>${escapeHTML(item.name)} · ${escapeHTML(item.id)}${locationHasSave()?(itemIsOwned(item)?" · tercatat":" · tidak tercatat"):""}</li>`).join("")}</ul>`
      : "";
    return `
      <article class="unlocated-card">
        <h5>${escapeHTML(displayLabel)}</h5>
        <p>${escapeHTML(count)}</p>
        <p>Lokasi item berikut belum dapat dipastikan; nama tetap ditampilkan.</p>
        ${sourceAnchor(group.source, `Daftar lengkap ${displayLabel}`)}
        ${list}
      </article>
    `;
  }).join("") || `<p class="location-empty">Semua item katalog memiliki data lokasi.</p>`;
}

function renderLocationIndex() {
  const hasSave = locationHasSave();
  const results = LOCATION_API.filterLocationIndex(LOCATION_INDEX.locations, {
    query: locationSearchTerm,
    category: locationCategoryFilter,
    sort: locationSort,
    onlyMissable: locationOnlyMissable,
    onlyPurchasable: locationOnlyPurchasable,
    hideComplete: hideCompleteLocations,
    hasSave,
    inventory
  });

  if ($("locationSearchInput").value !== locationSearchTerm) $("locationSearchInput").value = locationSearchTerm;
  if ($("locationCategoryFilter").value !== locationCategoryFilter) $("locationCategoryFilter").value = locationCategoryFilter;
  if ($("locationSort").value !== locationSort) $("locationSort").value = locationSort;
  if ($("locationMissableOnly").checked !== locationOnlyMissable) $("locationMissableOnly").checked = locationOnlyMissable;
  if ($("locationPurchasableOnly").checked !== locationOnlyPurchasable) $("locationPurchasableOnly").checked = locationOnlyPurchasable;
  if ($("hideCompleteLocations").checked !== hideCompleteLocations) $("hideCompleteLocations").checked = hideCompleteLocations;
  $("hideCompleteLocations").disabled = !hasSave;

  $("locationIndexCount").textContent = hasSave
    ? `${results.length} dari ${LOCATION_INDEX.locationCount} lokasi · berdasarkan status file save yang dipilih`
    : `${results.length} dari ${LOCATION_INDEX.locationCount} lokasi · jumlah item katalog saja. Pilih file save untuk melihat yang belum dimiliki.`;

  const unfinished = hasSave
    ? LOCATION_INDEX.locations.filter(location => {const stat=LOCATION_API.getLocationStats(location,inventory,true); return stat.missing>0 || stat.unknown>0;})
    : [];
  $("copyAllLocationSummaryBtn").disabled = !hasSave || unfinished.length === 0;

  const query = locationSearchTerm.trim();
  $("locationIndexList").innerHTML = results.length ? results.map(result => {
    const { location, stats } = result;
    const complete = hasSave && stats.missing === 0 && stats.unknown === 0;
    const countText = hasSave
      ? `${stats.missing} belum tercatat / ${stats.known} terpetakan${stats.unknown ? " · "+stats.unknown+" referensi belum terverifikasi" : ""}`
      : `${stats.total} item tercatat`;
    const progress = hasSave && stats.progress !== null
      ? `<div class="location-card-progress" role="progressbar" aria-label="Progres ${escapeHTML(location.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(stats.progress * 100)}"><span style="width:${Math.round(stats.progress * 100)}%"></span></div>`
      : "";
    const badges = Object.entries(stats.categories).map(([category,v])=>`<span>${escapeHTML(CATEGORY_BY_ID.get(category)?.label||category)}: ${hasSave ? v.missing+" belum tercatat"+(v.unknown?" · "+v.unknown+" referensi":"") : v.total}</span>`).join("");
    const matchItems = query && !result.locationMatches
      ? `<ul class="location-match-list">${result.matchedItems.slice(0, 5).map(item => `<li>${highlightLocationMatch(item.name, query)} <small>· ${escapeHTML(CATEGORY_BY_ID.get(item.category)?.label||item.category)}</small></li>`).join("")}${result.matchedItemCount > 5 ? `<li>dan ${result.matchedItemCount - 5} item lain…</li>` : ""}</ul>`
      : (query ? `<p class="location-match-list">Nama lokasi cocok dengan pencarian.</p>` : "");
    return `
      <a class="location-card ${complete ? "is-complete" : ""}" href="#lokasi-${escapeHTML(location.slug)}">
        <div class="location-card-head">
          <h4>${highlightLocationMatch(location.name, query)}</h4>
          ${complete ? `<span class="location-stamp" aria-label="Lokasi tuntas">TUNTAS</span>` : ""}
        </div>
        <p class="location-card-count">${escapeHTML(countText)}</p>
        ${progress}
        <div class="location-card-badges">${badges}</div>
        ${matchItems}
      </a>
    `;
  }).join("") : `<div class="location-empty">Tidak ada lokasi atau item yang cocok dengan filter ini.</div>`;

  renderUnlocatedGroups();
}

function renderLocationCategoryGroup(location, category, hasSave) {
  const allItems = location.items.filter(item => item.category === category);
  const references=allItems.filter(item=>item.referenceOnly);
  const items=allItems.filter(item=>!item.referenceOnly);
  if (!allItems.length) return "";

  const label = CATEGORY_BY_ID.get(category)?.label || category;
  if(category==="tint")return `<section class="location-category-group"><h5>Tint / Shape (${allItems.length})</h5><p>Status pickup individu belum dapat diverifikasi dari save.</p>${allItems.map(item=>renderItemCard(item,{statusKnown:false,showHowTo:true})).join("")}</section>`;
  const status = locationStatusByCategory[category] || "missing";
  const ownedCount = hasSave ? items.filter(item => itemIsOwned(item)).length : null;
  const missingCount = hasSave ? items.length - ownedCount : null;
  const rows = !hasSave
    ? items
    : items.filter(item => status === "owned" ? itemIsOwned(item) : !itemIsOwned(item));
  const tabs = hasSave ? `
    <div class="location-status-tabs" role="group" aria-label="Status ${label} di ${escapeHTML(location.name)}">
      <button class="location-status-tab" type="button" data-location-status="${category}:missing" aria-pressed="${status === "missing"}">Belum dimiliki (${missingCount})</button>
      <button class="location-status-tab" type="button" data-location-status="${category}:owned" aria-pressed="${status === "owned"}">Sudah dimiliki (${ownedCount})</button>
    </div>
  ` : "";
  const totalLabel = hasSave
    ? `${ownedCount} dimiliki · ${missingCount} belum dimiliki · ${items.length} total`
    : `${items.length} item · status belum tersedia`;

  return `
    <section class="location-category-group">
      <div class="location-category-heading">
        <h5>${label}</h5>
        <span class="location-category-total">${escapeHTML(totalLabel)}</span>
      </div>
      ${tabs}
      ${references.length ? `<p>${references.length} item referensi tanpa ID save terverifikasi</p>${references.map(item=>renderItemCard(item,{statusKnown:false,showHowTo:true})).join("")}` : ""}
      <div class="location-category-items">
        ${rows.length ? rows.map(item => renderItemCard(item, {
          statusKnown: hasSave,
          owned: hasSave && itemIsOwned(item),
          showHowTo: true
        })).join("") : `<div class="empty-list">Tidak ada ${status === "owned" ? "item yang sudah dimiliki" : "item yang belum dimiliki"} pada kategori ini.</div>`}
      </div>
    </section>
  `;
}

function renderLocationDetail() {
  const location = LOCATION_API.findLocationBySlug(LOCATION_INDEX.locations, currentLocationSlug);
  if (!location) {
    currentLocationSlug = "";
    $("locationIndexView").hidden = false;
    $("locationDetailView").hidden = true;
    renderLocationIndex();
    return;
  }

  const hasSave = locationHasSave();
  const stats = LOCATION_API.getLocationStats(location, inventory, hasSave);
  $("locationIndexView").hidden = true;
  $("locationDetailView").hidden = false;
  $("locationDetailTitle").textContent = location.name;
  $("locationDetailSummary").textContent = hasSave
    ? `${stats.missing} belum tercatat · ${stats.owned} tercatat · ${stats.unknown} referensi tanpa status · ${stats.total} item di lokasi ini`
    : `${stats.total} item tercatat · pilih file save untuk melihat status kepemilikan`;
  $("locationDetailNoSave").hidden = hasSave;

  const areaLink = location.checklistUrl
    ? sourceAnchor(location.checklistUrl, "Checklist area")
    : `<span class="location-no-checklist">Checklist area khusus belum tersedia</span>`;
  const fullPicto = sourceAnchor(LOCATION_INDEX.categoryListUrls.pictos, "Daftar lengkap Pictos");
  const fullWeapon = sourceAnchor(LOCATION_INDEX.categoryListUrls.weapon, "Daftar lengkap Weapon");
  $("locationDetailLinks").innerHTML = [areaLink, fullPicto, fullWeapon].filter(Boolean).join("");

  $("copyLocationListBtn").disabled = !hasSave || stats.missing === 0 && stats.unknown === 0;
  $("downloadLocationListBtn").disabled = !hasSave || stats.missing === 0 && stats.unknown === 0;
  $("locationDetailGroups").innerHTML = LOCATION_API.PRIMARY_CATEGORIES.map(category=>renderLocationCategoryGroup(location,category,hasSave)).join("");
}

function renderLocationBrowser() {
  $("locationBrowser").hidden = false;
  if (currentLocationSlug) renderLocationDetail();
  else {
    $("locationIndexView").hidden = false;
    $("locationDetailView").hidden = true;
    renderLocationIndex();
  }
}

function renderCollectionView() {
  const hasSave = locationHasSave();
  const inLocations = currentView === "locations";
  $("collectionSection").hidden = !hasSave && !inLocations;
  $("categoryViewBtn").classList.toggle("is-active", !inLocations);
  $("locationViewBtn").classList.toggle("is-active", inLocations);
  $("categoryViewBtn").setAttribute("aria-pressed", String(!inLocations));
  $("locationViewBtn").setAttribute("aria-pressed", String(inLocations));
  $("categoryTabs").hidden = inLocations;
  $("locationBrowser").hidden = !inLocations;
  $("listToolbar").hidden = inLocations;
  $("itemList").hidden = inLocations;
  $("tintPanel").hidden = true;
  $("copyMissingBtn").hidden = inLocations;
  $("downloadMissingBtn").hidden = inLocations;
  $("hideSpoilersBtn").hidden = false;

  if (inLocations) {
    $("collection-title").textContent = "Telusuri koleksi berdasarkan lokasi";
    $("selectedCategoryLabel").textContent = "INDEKS LOKASI";
    $("selectedCategoryTitle").textContent = currentLocationSlug
      ? (LOCATION_API.findLocationBySlug(LOCATION_INDEX.locations, currentLocationSlug)?.name || "Lokasi tidak ditemukan")
      : "Lokasi koleksi";
    $("selectedCategoryCount").textContent = hasSave
      ? `${LOCATION_INDEX.locationCount} lokasi · progres dihitung dari file save yang dipilih`
      : `${LOCATION_INDEX.locationCount} lokasi · data katalog saja, tanpa progres kepemilikan`;
    renderLocationBrowser();
  } else {
    $("collection-title").textContent = "Pilih satu kategori";
    $("selectedCategoryLabel").textContent = "DAFTAR KOLEKSI";
    renderSelectedCategory();
  }
}

function renderAll() {
  const ready = locationHasSave();
  $("workspace").hidden = !ready;
  $("auditWorkspace").hidden = !ready;
  $("beforeUpload").hidden = ready;
  if (ready) {
    renderTotals();
    renderCategoryCards();
    renderCategoryTabs();
    renderAudit();
    $("catalogStamp").textContent = `Katalog ${CATALOG.metadata.reference_game_patch || "referensi"} · snapshot ${CATALOG.metadata.catalog_source_snapshot || "tanggal tidak tersedia"}`;
  }
  renderCollectionView();
}

function parseLocationHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash === "lokasi") return { view: "locations", slug: "" };
  if (hash.startsWith("lokasi-")) {
    const slug = hash.slice("lokasi-".length);
    if (/^[a-z0-9-]+$/.test(slug)) return { view: "locations", slug };
    return { view: "locations", slug: "" };
  }
  return { view: "category", slug: "" };
}

let lastLocationSlug = "";

function syncLocationRoute(shouldFocus = false) {
  const route = parseLocationHash();
  currentView = route.view;
  currentLocationSlug = route.slug;
  if (currentLocationSlug && !LOCATION_API.findLocationBySlug(LOCATION_INDEX.locations, currentLocationSlug)) {
    currentLocationSlug = "";
    // Hash lokasi yang tidak dikenal dirapikan kembali ke indeks.
    if (window.history && window.history.replaceState) window.history.replaceState(null, "", "#lokasi");
  }
  const cameFromDetail = Boolean(lastLocationSlug) && !currentLocationSlug;
  const returnSlug = lastLocationSlug;
  lastLocationSlug = currentLocationSlug;
  renderCollectionView();
  if (shouldFocus && currentView === "locations") {
    if (currentLocationSlug) {
      const title = $("locationDetailTitle");
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: "start" });
      return;
    }
    // Kembali dari detail: fokus ke kartu lokasi yang tadi dibuka, bukan ke judul bagian.
    const card = cameFromDetail
      ? [...document.querySelectorAll("#locationIndexList a.location-card")]
          .find(anchor => anchor.getAttribute("href") === `#lokasi-${returnSlug}`)
      : null;
    const target = card || $("collection-title");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: card ? "center" : "start" });
  }
}

function openLocationIndex() {
  if (window.location.hash !== "#lokasi") window.location.hash = "lokasi";
  else syncLocationRoute(true);
}

function showCategoryView() {
  if (window.location.hash) {
    try {
      window.history.replaceState(null, "", window.location.href.split("#")[0]);
    } catch {
      window.location.hash = "";
    }
  }
  currentView = "category";
  currentLocationSlug = "";
  renderCollectionView();
  if (locationHasSave()) $("collection-title").focus({ preventScroll: true });
  else $("previewLocationsBtn").focus({ preventScroll: true });
}

function locationListText() {
  const location = LOCATION_API.findLocationBySlug(LOCATION_INDEX.locations, currentLocationSlug);
  return LOCATION_API.serializeLocationList(location, inventory, locationHasSave(), hideSpoilers);
}

async function copyText(text, successMessage) {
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
      const copied = document.execCommand("copy");
      temporary.remove();
      if (!copied) throw new Error("copy-failed");
    }
    setStatusMessage(successMessage, "good");
  } catch {
    setStatusMessage("Browser tidak mengizinkan penyalinan otomatis. Pilih dan salin teks secara manual.", "warn");
  }
}

async function copyLocationList() {
  await copyText(locationListText(), "Daftar item lokasi berhasil disalin.");
}

function downloadLocationList() {
  const text = locationListText();
  if (!text) return;
  const slug = currentLocationSlug || "lokasi";
  downloadLocalFile(`expedition33_lokasi_${slug}.txt`, text, "text/plain;charset=utf-8");
}

async function copyAllLocationSummary() {
  const text = LOCATION_API.serializeLocationSummary(LOCATION_INDEX.locations, inventory, locationHasSave());
  await copyText(text, "Ringkasan semua lokasi yang belum tuntas berhasil disalin.");
}

function allProgressReport() {
  const lines = ["E33 Inventory Checker — laporan koleksi lokal", "Status berdasarkan ID dengan quantity > 0; bukan persentase game atau achievement.", ""];
  for (const cat of CATALOG.categories.filter(c => c.checkable)) {
    const stats = categoryStats(cat.id);
    lines.push(`${cat.label}: ${stats.owned}/${stats.total} terpetakan`);
    for (const item of categoryItems(cat.id).filter(item => !itemIsOwned(item))) {
      lines.push(`[ ] ${item.name}`);
    }
    lines.push("");
  }
  lines.push("ID belum terverifikasi: " + CATALOG.unresolved_items.length, "Tint: status upgrade tidak dapat dipastikan dari InventoryItems.");
  return lines.join("\n");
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
  await copyText(missingListText(), "Daftar item belum dimiliki berhasil disalin.");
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
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setStatusMessage(message, state = "") {
  const status = $("status");
  status.className = `status-line ${state}`.trim();
  status.innerHTML = `<span class="status-mark" aria-hidden="true"></span><span>${escapeHTML(message)}</span>`;
}

if (window.e33Desktop) {
  window.E33_loadSaveBuffer = async (buffer, label) => {
    const previous = [inventory, totalEntries, currentFileName, currentFileSize];
    const position = [window.scrollX, window.scrollY];
    try {
      await loadSave(new File([buffer], label, { type: "application/octet-stream" }));
      if (!locationHasSave() || $("status").classList.contains("error")) throw new Error("Save belum lengkap.");
      return [...inventory.entries()].filter(([id,qty]) => qty > 0 && KNOWN_IDS.has(id)).map(([id]) => id);
    } catch (error) {
      [inventory, totalEntries, currentFileName, currentFileSize] = previous;
      renderAll();
      setStatusMessage("Save belum siap. Data valid terakhir dipertahankan.", "warn");
      throw error;
    } finally {
      window.scrollTo({ left: position[0], top: position[1], behavior: "instant" });
    }
  };
}

let manualReadSequence = 0;
async function handleSelectedFile(file) {
  if (window.e33Desktop && file) {
    window.dispatchEvent(new CustomEvent("e33-local", { detail: file }));
    return;
  }
  if (!file) return;
  const token = ++manualReadSequence;
  setStatusMessage("Membaca file secara lokal…");
  try {
    if (!/\.sav$/i.test(file.name) || !file.size || file.size > MAX_SAVE_BYTES) throw new Error("Pilih file .sav lokal yang valid, maksimum 50 MiB.");
    const buffer = await file.arrayBuffer();
    if (token !== manualReadSequence) return;
    await loadSave(new File([buffer], "Inventory.sav"));
  } catch (error) {
    if (token === manualReadSequence) setStatusMessage((error.message || "Gagal membaca save.") + " Data terakhir dipertahankan.", "error");
  }
}

function bindEvents() {
  $("exportProgressBtn").addEventListener("click", () => {
    if (locationHasSave()) downloadLocalFile("e33_laporan_koleksi.txt", allProgressReport(), "text/plain;charset=utf-8");
  });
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
  $("copyMissingBtn").addEventListener("click", () => void copyMissingList());
  $("downloadMissingBtn").addEventListener("click", downloadMissingList);
  $("excludedSearch").addEventListener("input", renderExcludedList);
  $("excludedCategory").addEventListener("change", renderExcludedList);

  $("categoryViewBtn").addEventListener("click", showCategoryView);
  $("locationViewBtn").addEventListener("click", openLocationIndex);
  $("previewLocationsBtn").addEventListener("click", openLocationIndex);
  $("locationBackBtn").addEventListener("click", () => {
    if (window.location.hash !== "#lokasi") window.location.hash = "lokasi";
    else syncLocationRoute(true);
  });
  $("locationSearchInput").addEventListener("input", event => {
    locationSearchTerm = event.target.value;
    renderLocationIndex();
  });
  $("locationCategoryFilter").addEventListener("change", event => {
    locationCategoryFilter = event.target.value;
    renderLocationIndex();
  });
  $("locationSort").addEventListener("change", event => {
    locationSort = event.target.value;
    renderLocationIndex();
  });
  $("locationMissableOnly").addEventListener("change", event => {
    locationOnlyMissable = event.target.checked;
    renderLocationIndex();
  });
  $("locationPurchasableOnly").addEventListener("change", event => {
    locationOnlyPurchasable = event.target.checked;
    renderLocationIndex();
  });
  $("hideCompleteLocations").addEventListener("change", event => {
    hideCompleteLocations = event.target.checked;
    renderLocationIndex();
  });
  $("locationDetailGroups").addEventListener("click", event => {
    const button = event.target.closest("[data-location-status]");
    if (!button) return;
    const [category, status] = button.dataset.locationStatus.split(":");
    if (!Object.hasOwn(locationStatusByCategory, category) || !["missing", "owned"].includes(status)) return;
    locationStatusByCategory[category] = status;
    renderLocationDetail();
  });
  $("copyLocationListBtn").addEventListener("click", () => void copyLocationList());
  $("downloadLocationListBtn").addEventListener("click", downloadLocationList);
  $("copyAllLocationSummaryBtn").addEventListener("click", () => void copyAllLocationSummary());
  $("hideSpoilersBtn").addEventListener("click", () => {
    hideSpoilers = !hideSpoilers;
    if (currentView === "locations") renderLocationBrowser();
    else renderSelectedCategory();
    $("hideSpoilersBtn").setAttribute("aria-pressed", String(hideSpoilers));
    $("hideSpoilersBtn").textContent = `Sembunyikan spoiler: ${hideSpoilers ? "aktif" : "nonaktif"}`;
  });

  window.addEventListener("hashchange", () => syncLocationRoute(true));
}

bindEvents();
syncLocationRoute(false);
renderAll();
