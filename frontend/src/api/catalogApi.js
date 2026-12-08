/**
 * CATALOG API — terhubung ke endpoint publik backend `/api/v1/catalog/*`.
 *   GET /api/v1/catalog?series=&storage=&search=
 *   GET /api/v1/catalog/:slug
 */

import axiosClient from "./axiosClient";
import { placeholderFor } from "../utils/imageHelpers";

const APPLE_CDN = (slug) =>
  `https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/${slug}?wid=964&hei=1134&fmt=png-alpha`;

/** Foto fallback resmi Apple CDN (URL terverifikasi dari data katalog). */
const resolveAppleFallback = (name = "") => {
  const n = String(name).toLowerCase();
  if (n.includes("16 pro max"))
    return APPLE_CDN("iphone-15-pro-max-naturaltitanium-select");
  if (n.includes("16 pro"))
    return APPLE_CDN("iphone-15-pro-bluetitanium-select");
  if (n.includes("16")) return APPLE_CDN("iphone-15-blue-select-202309");
  if (n.includes("15 pro max"))
    return APPLE_CDN("iphone-15-pro-max-bluetitanium-select");
  if (n.includes("15 pro"))
    return APPLE_CDN("iphone-15-pro-whitetitanium-select");
  if (n.includes("15")) return APPLE_CDN("iphone-15-pink-select-202309");
  if (n.includes("14 pro max"))
    return APPLE_CDN("iphone-14-pro-max-deeppurple-select");
  if (n.includes("14 pro")) return APPLE_CDN("iphone-14-pro-spaceblack-select");
  if (n.includes("14")) return APPLE_CDN("iphone-14-blue-select-202209");
  if (n.includes("13 pro")) return APPLE_CDN("iphone-13-midnight-select-2021");
  if (n.includes("13")) return APPLE_CDN("iphone-13-pink-select-2021");
  return placeholderFor(name);
};

const pickPrimaryImage = (dbImageUrl, name) => {
  // Seed backend memakai path /uploads/units/iphone-*.jpg yang belum ada file fisiknya;
  // pakai foto Apple CDN bila belum ada foto custom yang di-upload admin.
  if (!dbImageUrl || dbImageUrl.includes("/uploads/units/")) {
    return resolveAppleFallback(name);
  }
  return dbImageUrl;
};

/** Kumpulan foto galeri terverifikasi Apple CDN per seri/model. */
const MODEL_GALLERY_MAP = {
  "16 pro max": [
    APPLE_CDN("iphone-15-pro-max-naturaltitanium-select"),
    APPLE_CDN("iphone-15-pro-max-bluetitanium-select"),
    APPLE_CDN("iphone-15-pro-max-blacktitanium-select"),
  ],
  "16 pro": [
    APPLE_CDN("iphone-15-pro-naturaltitanium-select"),
    APPLE_CDN("iphone-15-pro-bluetitanium-select"),
    APPLE_CDN("iphone-15-pro-whitetitanium-select"),
  ],
  "15 pro max": [
    APPLE_CDN("iphone-15-pro-max-naturaltitanium-select"),
    APPLE_CDN("iphone-15-pro-max-bluetitanium-select"),
    APPLE_CDN("iphone-15-pro-max-blacktitanium-select"),
  ],
  "15 pro": [
    APPLE_CDN("iphone-15-pro-bluetitanium-select"),
    APPLE_CDN("iphone-15-pro-naturaltitanium-select"),
    APPLE_CDN("iphone-15-pro-whitetitanium-select"),
  ],
  "15": [
    APPLE_CDN("iphone-15-pink-select-202309"),
    APPLE_CDN("iphone-15-blue-select-202309"),
    APPLE_CDN("iphone-15-black-select-202309"),
  ],
  "14 pro max": [
    APPLE_CDN("iphone-14-pro-max-deeppurple-select"),
    APPLE_CDN("iphone-14-pro-max-spaceblack-select"),
    APPLE_CDN("iphone-14-pro-max-silver-select"),
  ],
  "14 pro": [
    APPLE_CDN("iphone-14-pro-spaceblack-select"),
    APPLE_CDN("iphone-14-pro-max-deeppurple-select"),
    APPLE_CDN("iphone-14-pro-max-silver-select"),
  ],
  "14": [
    APPLE_CDN("iphone-14-blue-select-202209"),
    APPLE_CDN("iphone-14-midnight-select-202209"),
    APPLE_CDN("iphone-14-purple-select-202209"),
  ],
  "13": [
    APPLE_CDN("iphone-13-midnight-select-2021"),
    APPLE_CDN("iphone-13-pink-select-2021"),
    APPLE_CDN("iphone-13-starlight-select-2021"),
  ],
};

/** Susun galeri multi-foto untuk varian pada halaman detail. */
const buildDetailGallery = (dbImageUrl, name, colorName = "") => {
  const n = String(name || "").toLowerCase();
  const c = String(colorName || "").toLowerCase();
  const matchedKey = Object.keys(MODEL_GALLERY_MAP).find((key) =>
    n.includes(key)
  );
  const seriesPhotos = matchedKey
    ? MODEL_GALLERY_MAP[matchedKey]
    : [resolveAppleFallback(name)];

  const colorMatched = seriesPhotos.filter((url) => {
    const u = url.toLowerCase();
    if (c.includes("natural") && u.includes("natural")) return true;
    if (c.includes("blue") && u.includes("blue")) return true;
    if (c.includes("black") && (u.includes("black") || u.includes("midnight")))
      return true;
    if (
      c.includes("white") &&
      (u.includes("white") || u.includes("starlight") || u.includes("silver"))
    )
      return true;
    if (c.includes("pink") && u.includes("pink")) return true;
    if (c.includes("purple") && u.includes("purple")) return true;
    if (c.includes("midnight") && u.includes("midnight")) return true;
    if (c.includes("gold") && u.includes("gold")) return true;
    return false;
  });

  const customUrl =
    dbImageUrl && !dbImageUrl.includes("/uploads/units/") ? dbImageUrl : null;
  const uniqueUrls = [
    ...new Set([customUrl, ...colorMatched, ...seriesPhotos].filter(Boolean)),
  ];
  const fallback = placeholderFor(name);

  return uniqueUrls.map((imageUrl, idx) => ({
    imageUrl,
    fallback,
    isPrimary: idx === 0,
  }));
};

/** Spesifikasi ringkas untuk tampilan kartu & halaman detail. */
const resolveModelSpecs = (name = "") => {
  const n = String(name).toLowerCase();
  const isMax = n.includes("max");
  const screenSize = isMax
    ? "6.7 inci Super Retina XDR"
    : "6.1 inci Super Retina XDR";

  if (n.includes("16 pro")) {
    return {
      processor: "A18 Pro",
      screenSize: isMax
        ? "6.9 inci Super Retina XDR"
        : "6.3 inci Super Retina XDR",
      cameraSpecs: "48MP Fusion + 48MP Ultra Wide + 5x Telephoto",
      releaseYear: 2024,
    };
  }
  if (n.includes("16")) {
    return {
      processor: "A18",
      screenSize,
      cameraSpecs: "48MP Fusion + 12MP Ultra Wide",
      releaseYear: 2024,
    };
  }
  if (n.includes("15 pro")) {
    return {
      processor: "A17 Pro",
      screenSize,
      cameraSpecs: "48MP Main + 12MP Ultra Wide + Telephoto",
      releaseYear: 2023,
    };
  }
  if (n.includes("15")) {
    return {
      processor: "A16 Bionic",
      screenSize,
      cameraSpecs: "48MP Main + 12MP Ultra Wide",
      releaseYear: 2023,
    };
  }
  if (n.includes("14 pro")) {
    return {
      processor: "A16 Bionic",
      screenSize,
      cameraSpecs: "48MP Main + 12MP Ultra Wide + 3x Telephoto",
      releaseYear: 2022,
    };
  }
  if (n.includes("14")) {
    return {
      processor: "A15 Bionic",
      screenSize,
      cameraSpecs: "Dual 12MP Main + Ultra Wide",
      releaseYear: 2022,
    };
  }
  if (n.includes("13 pro")) {
    return {
      processor: "A15 Bionic",
      screenSize,
      cameraSpecs: "Triple 12MP Pro Camera System",
      releaseYear: 2021,
    };
  }
  if (n.includes("13")) {
    return {
      processor: "A15 Bionic",
      screenSize,
      cameraSpecs: "Dual 12MP Wide + Ultra Wide",
      releaseYear: 2021,
    };
  }
  return {
    processor: "Apple Silicon",
    screenSize,
    cameraSpecs: "Pro Camera System",
    releaseYear: 2024,
  };
};

const adaptCatalogItem = (m) => {
  const dailyRate = Number(m.pricePerDay) || 0;
  const colors = Array.isArray(m.colors) ? m.colors : [];
  const availableColors = Array.isArray(m.availableColors)
    ? m.availableColors
    : [];
  const primaryColor = availableColors[0] || colors[0] || "Standard";
  const specs = resolveModelSpecs(m.name);
  const fallbackImage = placeholderFor(m.name);
  const primaryImage = pickPrimaryImage(m.imageUrl, m.name);

  return {
    id: m.id,
    modelId: m.id,
    slug: m.slug,
    modelName: m.name,
    name: m.name,
    series: m.series,
    badge: m.series,
    storageCapacity: m.storage,
    storage: m.storage,
    colorName: primaryColor,
    colors,
    availableColors,
    dailyRate,
    weeklyRate: Math.round(dailyRate * 6),
    monthlyRate: Math.round(dailyRate * 24),
    securityDepositAmount: 0,
    ...specs,
    description: m.description || "",
    primaryImage,
    fallbackImage,
    imageUrl: primaryImage,
    images: [
      { imageUrl: primaryImage, fallback: fallbackImage, isPrimary: true },
    ],
    totalUnits: m.totalUnits ?? 0,
    availableUnits: m.availableUnitsCount ?? 0,
    isAvailable: Boolean(m.isAvailable),
    isPublished: true,
    createdAt: m.createdAt,
  };
};

const adaptCatalogDetail = (d) => {
  const dailyRate = Number(d.pricePerDay) || 0;
  const units = Array.isArray(d.units) ? d.units : [];
  const allColors =
    Array.isArray(d.allColors) && d.allColors.length > 0
      ? d.allColors
      : ["Standard"];
  const specs = resolveModelSpecs(d.name);
  const fallbackImage = placeholderFor(d.name);
  const primaryImage = pickPrimaryImage(d.imageUrl, d.name);

  const variants = allColors.map((colorName, idx) => {
    const colorUnits = units.filter((u) => u.color === colorName);
    const availableCount =
      units.length > 0
        ? colorUnits.filter((u) => u.status === "AVAILABLE").length
        : (d.availableUnitsCount ?? 0);

    const images = buildDetailGallery(d.imageUrl, d.name, colorName);

    return {
      id: `${d.id}-${idx}`,
      modelId: d.id,
      slug: d.slug,
      modelName: d.name,
      storageCapacity: d.storage,
      colorName,
      dailyRate,
      weeklyRate: Math.round(dailyRate * 6),
      monthlyRate: Math.round(dailyRate * 24),
      availableUnits: availableCount,
      primaryImage: images[0]?.imageUrl || primaryImage,
      fallbackImage,
      images,
      units: colorUnits,
    };
  });

  return {
    id: d.id,
    modelName: d.name,
    name: d.name,
    slug: d.slug,
    series: d.series,
    badge: d.series,
    storage: d.storage,
    pricePerDay: dailyRate,
    ...specs,
    description: d.description || "",
    imageUrl: primaryImage,
    fallbackImage,
    totalUnits: d.totalUnits ?? 0,
    availableUnitsCount: d.availableUnitsCount ?? 0,
    rentedUnitsCount: d.rentedUnitsCount ?? 0,
    isAvailable: Boolean(d.isAvailable),
    units,
    variants,
  };
};

export const catalogApi = {
  /** GET /api/v1/catalog — daftar katalog iPhone dengan filter & urutan. */
  list: async (filters = {}) => {
    const params = {};
    if (filters.series) params.series = filters.series;
    if (filters.storage) params.storage = filters.storage;
    if (filters.search) params.search = filters.search;

    const res = await axiosClient.get("/catalog", { params });
    let hiddenIds = [];
    try {
      const raw = JSON.parse(localStorage.getItem("irent_hidden_models") || "[]");
      if (Array.isArray(raw)) hiddenIds = raw;
    } catch {
      hiddenIds = [];
    }
    let items = (res.data || [])
      .filter((m) => !hiddenIds.includes(m.id))
      .map(adaptCatalogItem);

    // Filter tambahan di sisi klien yang tidak disediakan query backend
    if (filters.modelSlug) {
      const target = filters.modelSlug.toLowerCase();
      items = items.filter(
        (item) =>
          item.slug.toLowerCase() === target ||
          item.slug.toLowerCase().startsWith(target),
      );
    }

    if (filters.color) {
      const targetColor = filters.color.toLowerCase();
      items = items.filter((item) =>
        item.colors.some((c) => c.toLowerCase().includes(targetColor)),
      );
    }

    // Sorting
    if (filters.sort === "price-asc") {
      items.sort((a, b) => a.dailyRate - b.dailyRate);
    } else if (filters.sort === "price-desc") {
      items.sort((a, b) => b.dailyRate - a.dailyRate);
    } else if (filters.sort === "newest") {
      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const page = Number(filters.page) || 1;
    const limit = Number(filters.limit) || 12;
    const start = (page - 1) * limit;
    const data = items.slice(start, start + limit);

    return {
      success: true,
      message: res.message || "Katalog berhasil dimuat",
      data,
      meta: {
        page,
        limit,
        total: items.length,
        totalPages: Math.ceil(items.length / limit),
      },
    };
  },

  /** GET /api/v1/catalog/:slug — detail model + ketersediaan warna & unit. */
  detail: async (slug) => {
    const res = await axiosClient.get(`/catalog/${encodeURIComponent(slug)}`);
    return {
      success: true,
      message: res.message,
      data: adaptCatalogDetail(res.data),
    };
  },
};
