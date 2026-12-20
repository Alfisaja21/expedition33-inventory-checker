(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.E33_LOCATIONS_API = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";

  const PRIMARY_CATEGORIES = ["weapon", "pictos"];

  function normalizeSearch(value) {
    return String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("id")
      .trim();
  }

  function slugify(value) {
    return String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("en")
      .replace(/['’]/g, "-")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function compactAreaKey(value) {
    return slugify(value)
      .replace(/-/g, "")
      .replace(/acti{1,3}$/i, match => match.toLowerCase() === "acti" ? "act1" : "act3");
  }

  function areaChecklistScore(source, locationName) {
    if (typeof source !== "string") return 0;
    const match = source.match(/^https:\/\/game-checklists\.com\/expedition33\/([^/?#]+)$/i);
    if (!match) return 0;

    const filename = match[1].toLowerCase();
    if (!filename.endsWith("-checklist.html") || filename.startsWith("all-")) return 0;

    const pageKey = compactAreaKey(filename.slice(0, -"-checklist.html".length));
    const locationKey = compactAreaKey(locationName);
    if (!locationKey) return 0;
    if (pageKey === locationKey) return 2;
    return pageKey.startsWith(locationKey) ? 1 : 0;
  }

  function isAreaChecklistSource(source, locationName) {
    return areaChecklistScore(source, locationName) > 0;
  }

  function getQuantity(inventory, id) {
    if (!inventory) return 0;
    if (typeof inventory.get === "function") return Number(inventory.get(id) || 0);
    return Number(inventory[id] || 0);
  }

  function uniquePush(list, value) {
    if (value && !list.includes(value)) list.push(value);
  }

  function buildLocationIndex(catalog, howtoById) {
    const items = Array.isArray(catalog?.items) ? catalog.items : [];
    const howto = howtoById || {};
    const locationsByName = new Map();
    const categoryListUrls = Object.fromEntries(
      (catalog?.categories || []).map(category => [category.id, category.source || ""])
    );
    const locatedIds = new Set();
    const unlocatedItems = [];

    function addToLocation(item, entry, locationName, alternative) {
      const name = String(locationName || "").trim();
      if (!name) return;
      if (!locationsByName.has(name)) {
        locationsByName.set(name, {
          name,
          slug: slugify(name),
          items: [],
          sourceCandidates: []
        });
      }
      const location = locationsByName.get(name);
      if (location.items.some(existing => existing.id === item.id)) return;

      const record = {
        ...item,
        howto: entry || null,
        alternative: Boolean(alternative),
        primaryWhere: String(entry?.where || "").trim(),
        alsoWhere: Array.isArray(entry?.also_where) ? entry.also_where.filter(value => typeof value === "string" && value.trim()) : []
      };
      location.items.push(record);
      if (entry?.source) uniquePush(location.sourceCandidates, entry.source);
    }

    for (const item of items) {
      const entry = howto[item.id] || null;
      const primaryWhere = typeof entry?.where === "string" ? entry.where.trim() : "";
      if (primaryWhere) {
        locatedIds.add(item.id);
        addToLocation(item, entry, primaryWhere, false);
      } else {
        unlocatedItems.push({ ...item, howto: entry });
      }

      const alsoWhere = Array.isArray(entry?.also_where) ? entry.also_where : [];
      for (const alternate of alsoWhere) {
        if (typeof alternate !== "string" || !alternate.trim()) continue;
        addToLocation(item, entry, alternate.trim(), true);
      }
    }

    const locations = [...locationsByName.values()].map(location => {
      const orderedItems = location.items.sort((a, b) => {
        const aOrder = PRIMARY_CATEGORIES.indexOf(a.category);
        const bOrder = PRIMARY_CATEGORIES.indexOf(b.category);
        const safeA = aOrder < 0 ? PRIMARY_CATEGORIES.length : aOrder;
        const safeB = bOrder < 0 ? PRIMARY_CATEGORIES.length : bOrder;
        return safeA - safeB || a.name.localeCompare(b.name, "id");
      });
      const checklistUrl = location.sourceCandidates
        .map(source => ({ source, score: areaChecklistScore(source, location.name) }))
        .filter(entry => entry.score > 0)
        .sort((a, b) => b.score - a.score)[0]?.source || "";
      return {
        name: location.name,
        slug: location.slug,
        items: orderedItems,
        checklistUrl,
        sourceCandidates: [...location.sourceCandidates]
      };
    }).sort((a, b) => a.name.localeCompare(b.name, "id"));

    const seenSlugs = new Set();
    for (const location of locations) {
      if (!location.slug || seenSlugs.has(location.slug)) {
        throw new Error(`Slug lokasi kosong atau duplikat: ${location.name}`);
      }
      seenSlugs.add(location.slug);
    }

    return {
      locations,
      unlocatedItems,
      categoryListUrls,
      categories: catalog?.categories || [],
      locatedItemCount: locatedIds.size,
      locationCount: locations.length,
      unlocatedCount: unlocatedItems.length
    };
  }

  function getLocationStats(location, inventory, hasSave = inventory !== null && inventory !== undefined) {
    if (!hasSave) {
      return {
        total: location.items.length,
        owned: null,
        missing: null,
        weaponTotal: location.items.filter(item => item.category === "weapon").length,
        pictoTotal: location.items.filter(item => item.category === "pictos").length,
        weaponMissing: null,
        pictoMissing: null,
        progress: null
      };
    }

    const ownedItems = location.items.filter(item => getQuantity(inventory, item.id) > 0);
    const missingItems = location.items.filter(item => getQuantity(inventory, item.id) <= 0);
    const weaponMissing = missingItems.filter(item => item.category === "weapon").length;
    const pictoMissing = missingItems.filter(item => item.category === "pictos").length;
    const total = location.items.length;
    const owned = ownedItems.length;
    return {
      total,
      owned,
      missing: total - owned,
      weaponTotal: location.items.filter(item => item.category === "weapon").length,
      pictoTotal: location.items.filter(item => item.category === "pictos").length,
      weaponMissing,
      pictoMissing,
      progress: total ? owned / total : 1
    };
  }

  function filterLocationIndex(locations, options = {}) {
    const query = normalizeSearch(options.query || "");
    const category = options.category || "both";
    const onlyMissable = Boolean(options.onlyMissable);
    const onlyPurchasable = Boolean(options.onlyPurchasable);
    const hasSave = Boolean(options.hasSave);
    const inventory = options.inventory || null;
    const hideComplete = Boolean(options.hideComplete);

    const results = [];
    for (const location of locations || []) {
      const eligibleItems = location.items.filter(item => {
        if (category !== "both" && item.category !== category) return false;
        const howto = item.howto || {};
        if (onlyMissable && howto.missable !== true) return false;
        if (onlyPurchasable && !/chroma/i.test(String(howto.how || ""))) return false;
        return true;
      });

      const locationMatches = !query || normalizeSearch(location.name).includes(query);
      const itemMatches = query
        ? eligibleItems.filter(item => normalizeSearch(`${item.name} ${item.id}`).includes(query))
        : eligibleItems;
      if (query && !locationMatches && !itemMatches.length) continue;
      if (!query && !eligibleItems.length) continue;

      const stats = getLocationStats(location, inventory, hasSave);
      if (hasSave && hideComplete && stats.missing === 0) continue;

      results.push({
        location,
        stats,
        matchedItems: locationMatches ? eligibleItems : itemMatches,
        locationMatches,
        matchedItemCount: locationMatches ? eligibleItems.length : itemMatches.length
      });
    }

    const sort = options.sort || "missing";
    results.sort((a, b) => {
      if (sort === "name") return a.location.name.localeCompare(b.location.name, "id");
      if (!hasSave) {
        if (sort === "closest") return a.stats.total - b.stats.total || a.location.name.localeCompare(b.location.name, "id");
        return b.stats.total - a.stats.total || a.location.name.localeCompare(b.location.name, "id");
      }
      if (sort === "closest") {
        const aMissing = a.stats.missing > 0 ? a.stats.missing : Number.POSITIVE_INFINITY;
        const bMissing = b.stats.missing > 0 ? b.stats.missing : Number.POSITIVE_INFINITY;
        return aMissing - bMissing || a.location.name.localeCompare(b.location.name, "id");
      }
      if (sort === "progress") {
        return b.stats.progress - a.stats.progress || a.stats.missing - b.stats.missing || a.location.name.localeCompare(b.location.name, "id");
      }
      return b.stats.missing - a.stats.missing || b.stats.total - a.stats.total || a.location.name.localeCompare(b.location.name, "id");
    });
    return results;
  }

  function findLocationBySlug(locations, slug) {
    return (locations || []).find(location => location.slug === slug) || null;
  }

  function getUnlocatedGroups(index, inventory, hasSave = inventory !== null && inventory !== undefined) {
    const categoryMeta = new Map((index?.categories || []).map(category => [category.id, category]));
    const groups = new Map();
    for (const item of index?.unlocatedItems || []) {
      if (!groups.has(item.category)) groups.set(item.category, []);
      groups.get(item.category).push(item);
    }
    return [...groups.entries()].map(([category, items]) => {
      const meta = categoryMeta.get(category);
      const owned = hasSave ? items.filter(item => getQuantity(inventory, item.id) > 0).length : null;
      return {
        category,
        label: meta?.label || category,
        source: index.categoryListUrls?.[category] || "",
        items: items.slice().sort((a, b) => a.name.localeCompare(b.name, "id")),
        total: items.length,
        owned,
        missing: hasSave ? items.length - owned : null
      };
    });
  }

  function serializeLocationList(location, inventory, hasSave = inventory !== null && inventory !== undefined, hideSpoilers = true) {
    if (!hasSave || !location) return "";
    const stats = getLocationStats(location, inventory, true);
    const missingItems = location.items.filter(item => getQuantity(inventory, item.id) <= 0);
    const lines = [
      `DAFTAR LOKASI — ${location.name}`,
      `${stats.missing} belum dimiliki dari ${stats.total} item berlokasi`,
      ""
    ];

    for (const category of PRIMARY_CATEGORIES) {
      const categoryItems = missingItems.filter(item => item.category === category);
      if (!categoryItems.length) continue;
      lines.push(category === "weapon" ? "WEAPON" : "PICTOS");
      for (const item of categoryItems) {
        lines.push(`- ${item.name} [${item.id}]${item.alternative ? " (lokasi alternatif)" : ""}`);
        const howto = item.howto || {};
        if (hideSpoilers && howto.spoiler === true) {
          lines.push("  Cara: catatan spoiler disembunyikan di pengaturan spoiler.");
        } else {
          lines.push(`  Cara: ${howto.how || "Belum ada rincian cara mendapatkan."}`);
          if (howto.missable_note) lines.push(`  Catatan: ${howto.missable_note}`);
        }
        const source = howto.source || item.source || "";
        lines.push(`  Sumber: ${source || "Tidak tersedia"}`);
      }
      lines.push("");
    }
    return lines.join("\n").trim();
  }

  function serializeLocationSummary(locations, inventory, hasSave = inventory !== null && inventory !== undefined) {
    if (!hasSave) return "";
    const unfinished = (locations || [])
      .map(location => ({ location, stats: getLocationStats(location, inventory, true) }))
      .filter(entry => entry.stats.missing > 0)
      .sort((a, b) => b.stats.missing - a.stats.missing || a.location.name.localeCompare(b.location.name, "id"));
    const lines = [
      "RINGKASAN LOKASI — EXPEDITION 33",
      `${unfinished.length} lokasi masih memiliki item belum dimiliki`,
      ""
    ];
    for (const { location, stats } of unfinished) {
      lines.push(`- ${location.name}: ${stats.missing} belum dimiliki / ${stats.total}`);
    }
    return lines.join("\n").trim();
  }

  return {
    PRIMARY_CATEGORIES,
    normalizeSearch,
    slugify,
    isAreaChecklistSource,
    buildLocationIndex,
    getLocationStats,
    filterLocationIndex,
    findLocationBySlug,
    getUnlocatedGroups,
    serializeLocationList,
    serializeLocationSummary
  };
});
