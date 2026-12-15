/**
 * Static prerender: localized HTML in dist/, sitemap, root-absolute assets.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as cheerio from "cheerio";
import {
  SITE_ORIGIN,
  LANGS,
  OG_LOCALES,
  PHONE_MAIN,
  EMAIL,
  WA_LINK,
  INSTAGRAM,
  SAME_AS,
  APARTMENT_PAGES,
  DAY_USE_SLUGS,
  LAYOVER_GUIDE_SLUGS,
  absUrl,
  langHome,
  pageUrl,
  paymentMethodsUrl,
  apartmentUrl,
} from "./site-config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const OG_FALLBACK = "/images/avia-01.jpg";
/** @type {Record<string, string>} */
let imageUrlMap = {};
const IMAGE_MAP_PATH = path.join(ROOT, "scripts", "image-url-map.json");

const STANDARD_AMENITIES = [
  { "@type": "LocationFeatureSpecification", name: "Airport transfer", value: true },
  { "@type": "LocationFeatureSpecification", name: "Locker storage", value: true },
  { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
  { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
  { "@type": "LocationFeatureSpecification", name: "Kitchen", value: true },
];

function loadImageUrlMap() {
  if (!fs.existsSync(IMAGE_MAP_PATH)) return {};
  try {
    return JSON.parse(readUtf8(IMAGE_MAP_PATH));
  } catch {
    return {};
  }
}

function mapImageUrl(url, imageUrlMap) {
  if (!url || typeof url !== "string") return url;
  if (imageUrlMap[url]) return imageUrlMap[url];
  return url;
}

function resolveOgImage(bundle, imageUrlMap) {
  let ogImg = t(bundle, "og_image_default");
  if (!ogImg || ogImg === "og_image_default") ogImg = OG_FALLBACK;
  ogImg = mapImageUrl(ogImg, imageUrlMap);
  if (/^https:\/\/i\.postimg\.cc\//i.test(ogImg)) {
    ogImg = imageUrlMap[ogImg] || OG_FALLBACK;
  }
  if (!ogImg || ogImg.startsWith("http")) {
    ogImg = OG_FALLBACK;
  }
  return ogImg;
}

function hasRealReviews(bundle) {
  const r = t(bundle, "review_1");
  return Boolean(r && r !== "review_1" && stripTags(r).length > 24);
}

function amenityKeyForApt(apt) {
  const byLegacy = {
    avia: "apt_amenities_avia",
    layover: "apt_amenities_layover",
    bina: "apt_amenities_bina",
    horizon: "apt_amenities_horizon",
    "premium-villa-2-bedroom": "apt_amenities_premium_villa_2bed",
    "airport-family-apartment-2-bedroom": "apt_amenities_airport_family_2br",
  };
  return byLegacy[apt.legacyId] || "apt_amenities_avia";
}

function amenityFeaturesForListing(bundle, apt) {
  const line = t(bundle, amenityKeyForApt(apt));
  const feats = STANDARD_AMENITIES.slice(0, 2);
  if (/wi.?fi/i.test(line)) {
    feats.push({ "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true });
  }
  if (/parking/i.test(line)) {
    feats.push({ "@type": "LocationFeatureSpecification", name: "Parking", value: true });
  }
  if (/kitchen/i.test(line)) {
    feats.push({ "@type": "LocationFeatureSpecification", name: "Kitchen", value: true });
  }
  if (feats.length <= 2) return STANDARD_AMENITIES;
  return feats;
}

function applyImageUrlMapToDom($, imageUrlMap) {
  if (!imageUrlMap || !Object.keys(imageUrlMap).length) return;
  $("[src],[href],[content]").each((_, el) => {
    const $el = $(el);
    for (const attr of ["src", "href", "content"]) {
      const val = $el.attr(attr);
      if (!val || !val.includes("i.postimg.cc")) continue;
      const mapped = mapImageUrl(val, imageUrlMap);
      if (mapped !== val) $el.attr(attr, mapped);
    }
  });
}

function optimizeLocalImages($) {
  $("img[src]").each((_, el) => {
    const $img = $(el);
    const src = $img.attr("src") || "";
    if (!src.startsWith("/images/")) return;
    if ($img.hasClass("logo-img")) return;
    if ($img.attr("fetchpriority") === "high") return;
    if (!$img.attr("loading")) $img.attr("loading", "lazy");
    if (!$img.attr("width") && !$img.attr("height")) {
      if (
        /\/images\/(avia|cozy|horizon|premium|family|express|haven|listings)-/i.test(src) ||
        /\/images\/listings\//i.test(src)
      ) {
        $img.attr("width", "1200");
        $img.attr("height", "800");
      }
    }
  });
}

function applyStickyWa($, bundle) {
  const prefill = t(bundle, "sticky_wa_prefill") || t(bundle, "whatsapp_message_general");
  const href = `${WA_LINK}?text=${encodeURIComponent(prefill)}`;
  $(".sticky-wa").each((_, el) => {
    $(el).attr("href", href).attr("target", "_blank").attr("rel", "noopener noreferrer");
  });
}

function finalizePrerenderedPage($, bundle, imageUrlMap) {
  applyImageUrlMapToDom($, imageUrlMap);
  optimizeLocalImages($);
  applyStickyWa($, bundle);
}

function readUtf8(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeUtf8(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf8");
}

function loadJson(filePath) {
  return JSON.parse(readUtf8(filePath));
}

function mergeLocales(lang) {
  const en = loadJson(path.join(ROOT, "locales", "en.json"));
  if (lang === "en") return { ...en };
  let overlay = {};
  const overlayPath = path.join(ROOT, "locales", `${lang}.json`);
  if (fs.existsSync(overlayPath)) {
    overlay = loadJson(overlayPath);
  }
  const merged = { ...en };
  for (const [k, v] of Object.entries(overlay)) {
    if (v != null && v !== "") merged[k] = v;
  }
  return merged;
}

function t(bundle, key, vars) {
  if (!bundle || !key) return "";
  let raw = bundle[key];
  if (raw == null) return key;
  raw = String(raw);
  if (vars) {
    raw = raw.replace(/\{(\w+)\}/g, (_, k) =>
      vars[k] != null ? String(vars[k]) : ""
    );
  }
  return raw;
}

function stripTags(html) {
  if (!html) return "";
  return cheerio.load(`<div>${html}</div>`)("div").text().replace(/\s+/g, " ").trim();
}

function interpolate(str, vars) {
  return t({ x: str }, "x", vars).replace(/^x$/, str) || str;
}

function fixAssetPaths($, htmlDepth = 0) {
  const prefix = htmlDepth > 0 ? "" : "";
  $("link[href], script[src], a[href], img[src]").each((_, el) => {
    const $el = $(el);
    for (const attr of ["href", "src"]) {
      const val = $el.attr(attr);
      if (!val) continue;
      if (
        /^(https?:|\/\/|data:|mailto:|tel:|#|javascript:)/i.test(val) ||
        val.startsWith("http")
      ) {
        continue;
      }
      if (val.startsWith("css/") || val.startsWith("js/") || val.startsWith("locales/")) {
        $el.attr(attr, `/${val}`);
      }
    }
  });
  $('link[href^="css/"]').attr("href", (_, v) => `/${v}`);
  $('script[src^="js/"]').attr("src", (_, v) => `/${v}`);
  $('link[rel="stylesheet"][href="css/styles.css"]').attr("href", "/css/styles.css");
}

function applyI18nToDom($, bundle) {
  $("[data-i18n]").each((_, el) => {
    const $el = $(el);
    const key = $el.attr("data-i18n");
    if (!key) return;
    const val = t(bundle, key);
    if (el.tagName === "img") {
      $el.attr("alt", val);
      return;
    }
    if ($el.attr("data-i18n-html") === "true") {
      $el.html(val);
    } else {
      $el.text(val);
    }
  });

  $("[data-i18n-aria-label]").each((_, el) => {
    const key = $(el).attr("data-i18n-aria-label");
    if (key) $(el).attr("aria-label", t(bundle, key));
  });

  $("[data-i18n-title]").each((_, el) => {
    const key = $(el).attr("data-i18n-title");
    if (key) $(el).attr("title", t(bundle, key));
  });

  $("[data-i18n-placeholder]").each((_, el) => {
    const key = $(el).attr("data-i18n-placeholder");
    if (key) $(el).attr("placeholder", t(bundle, key));
  });
}

function applyMeta($, bundle, lang, canonicalPath, titleKey, metaKey, imageUrlMap = {}) {
  const html = $("html");
  html.attr("lang", lang);
  html.attr("dir", "ltr");
  html.attr("data-canonical-path", canonicalPath);

  const title = t(bundle, titleKey);
  const description = t(bundle, metaKey);

  $("#page-title").text(title);
  $("title").text(title);
  $("#meta-description").attr("content", description);

  $("#og-title").attr("content", title);
  $("#og-desc").attr("content", description);
  $("#og-url").attr("content", absUrl(canonicalPath));
  $("#og-locale").attr("content", OG_LOCALES[lang] || "en_US");
  $("#og-site-name").attr(
    "content",
    t(bundle, "logo_text_fallback") || "Apartments Near Baku Airport"
  );

  const ogImg = resolveOgImage(bundle, imageUrlMap);
  $("#og-image").attr("content", absUrl(ogImg));
  $("#tw-image").attr("content", absUrl(ogImg));
  $("#tw-title").attr("content", title);
  $("#tw-desc").attr("content", description);

  $("#seo-canonical").attr("href", absUrl(canonicalPath));
}

function applyHreflang($, alternates) {
  $("link[data-hreflang]").each((_, el) => {
    const $el = $(el);
    const lang = $el.attr("data-hreflang");
    if (!lang || !alternates[lang]) {
      $el.remove();
      return;
    }
    $el.attr("href", absUrl(alternates[lang]));
  });
  const xdef = $("#hreflang-x-default");
  if (xdef.length && alternates.en) {
    xdef.attr("href", absUrl(alternates.en));
  }
}

function buildLocalBusinessLd(bundle, imageUrlMap = {}) {
  const ogImg = resolveOgImage(bundle, imageUrlMap);
  const ld = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Apartments Near Baku Airport",
    url: absUrl("/"),
    telephone: PHONE_MAIN,
    email: EMAIL,
    image: absUrl(ogImg),
    priceRange: "₼50+",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mardakan Highway, Aviator residential complex",
      addressLocality: "Baku",
      addressCountry: "AZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.4675,
      longitude: 50.0467,
    },
    checkinTime: "14:00",
    checkoutTime: "12:00",
    numberOfRooms: 6,
    description: stripTags(t(bundle, "meta_description")),
    amenityFeature: STANDARD_AMENITIES,
    availableLanguage: ["az", "en", "ru", "tr"],
    sameAs: SAME_AS,
    potentialAction: {
      "@type": "ReserveAction",
      target: WA_LINK,
    },
  };
  return ld;
}

function buildFaqLd($, bundle) {
  const faqs = [];
  for (let i = 1; i <= 8; i++) {
    const q = t(bundle, `faq_q${i}`);
    const a = stripTags(t(bundle, `faq_a${i}`));
    if (q && a && q !== `faq_q${i}`) {
      faqs.push({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      });
    }
  }
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs,
  };
}

function buildDayUseFaqLd(bundle) {
  const faqs = [];
  for (let i = 1; i <= 5; i++) {
    const q = t(bundle, `day_use_faq_q${i}`);
    const a = stripTags(t(bundle, `day_use_faq_a${i}`));
    if (q && a && q !== `day_use_faq_q${i}`) {
      faqs.push({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      });
    }
  }
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs,
  };
}

function buildDayUseOfferLd(bundle, lang, canonicalPath) {
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: t(bundle, "day_use_h1"),
    description: stripTags(t(bundle, "day_use_meta_description")),
    url: absUrl(canonicalPath),
    priceCurrency: "USD",
    price: 20,
    availability: "https://schema.org/InStock",
    seller: {
      "@type": "LodgingBusiness",
      name: "Apartments Near Baku Airport",
      telephone: PHONE_MAIN,
      url: absUrl(langHome("en")),
    },
  };
}

function buildApartmentOfferLd(bundle, apt, lang, canonicalPath) {
  const name = t(bundle, apt.titleKey);
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name,
    description: stripTags(t(bundle, `apt_detail_desc_${apt.legacyId}`)),
    url: absUrl(canonicalPath),
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "Apartment",
      name,
      amenityFeature: amenityFeaturesForListing(bundle, apt),
    },
    seller: {
      "@type": "LodgingBusiness",
      name: "Apartments Near Baku Airport",
      telephone: PHONE_MAIN,
      url: absUrl(langHome("en")),
    },
  };
}

function langSwitcherToAnchors($, lang, switcherPaths) {
  $(".lang-btn[data-set-lang]").each((_, el) => {
    const $btn = $(el);
    const targetLang = $btn.attr("data-set-lang");
    if (!targetLang) return;
    const href = switcherPaths[targetLang] || langHome(targetLang);
    const $a = $("<a></a>");
    $a.addClass($btn.attr("class") || "lang-btn");
    $a.attr("href", href);
    $a.attr("data-set-lang", targetLang);
    if (targetLang === lang) {
      $a.attr("aria-current", "page");
      $a.attr("aria-pressed", "true");
      $a.addClass("lang-btn-active");
    } else {
      $a.attr("aria-pressed", "false");
    }
    const ariaKey = $btn.attr("data-i18n-aria-label");
    if (ariaKey) $a.attr("data-i18n-aria-label", ariaKey);
    if ($btn.attr("aria-label")) $a.attr("aria-label", $btn.attr("aria-label"));
    $a.html($btn.html());
    $btn.replaceWith($a);
  });
}

function rewriteInternalLinks($, lang) {
  const homeBase = lang === "en" ? "/" : `/${lang}/`;
  const langBase = `/${lang}/`;

  $("a[href]").each((_, el) => {
    let href = $(el).attr("href");
    if (!href) return;
    if (/^(https?:|\/\/|mailto:|tel:|javascript:)/i.test(href)) return;

    if (href === "index.html" || href === "/index.html") {
      $(el).attr("href", lang === "en" ? "/" : langBase);
      return;
    }
    if (href.startsWith("index.html#")) {
      const hash = href.slice("index.html".length);
      $(el).attr("href", `${lang === "en" ? "/" : langBase}${hash}`);
      return;
    }
    if (href === "payment-methods.html") {
      $(el).attr("href", paymentMethodsUrl(lang));
      return;
    }
    if (href.startsWith("payment-methods.html")) {
      $(el).attr("href", paymentMethodsUrl(lang));
      return;
    }
    if (href === "day-use.html" || href.startsWith("day-use.html")) {
      const slug = DAY_USE_SLUGS[lang];
      if (slug) $(el).attr("href", pageUrl(lang, slug));
      return;
    }
    if (href === "layover-guide.html" || href.startsWith("layover-guide.html")) {
      const slug = LAYOVER_GUIDE_SLUGS[lang];
      if (slug) $(el).attr("href", pageUrl(lang, slug));
      return;
    }
    if (href.startsWith("apartment-detail.html")) {
      try {
        const u = new URL(href, "https://local/");
        const apt = u.searchParams.get("apt");
        const found = APARTMENT_PAGES.find(
          (p) => p.cardId === apt || p.legacyId === apt
        );
        if (found) {
          $(el).attr("href", apartmentUrl(lang, found.seoSlug));
        }
      } catch {
        /* keep */
      }
      return;
    }
    if (href.startsWith("#")) {
      $(el).attr("href", `${langBase}${href}`);
      return;
    }
    if (href.startsWith("/")) return;
    if (!href.includes(":")) {
      $(el).attr("href", `${homeBase}${href.replace(/^\.\//, "")}`);
    }
  });
}

function processHomeHtml(lang, bundle, canonicalPath, alternates, switcherPaths, imageUrlMap) {
  const raw = readUtf8(path.join(ROOT, "index.html"));
  const $ = cheerio.load(raw, { decodeEntities: false });

  fixAssetPaths($);
  applyI18nToDom($, bundle);
  applyMeta($, bundle, lang, canonicalPath, "page_title", "meta_description", imageUrlMap);
  applyHreflang($, alternates);
  langSwitcherToAnchors($, lang, switcherPaths);
  rewriteInternalLinks($, lang);

  $("a.logo").attr("href", lang === "en" ? "/" : langHome(lang));

  $("#seo-jsonld-local").text(JSON.stringify(buildLocalBusinessLd(bundle, imageUrlMap)));
  $("#seo-jsonld-faq").text(JSON.stringify(buildFaqLd($, bundle)));
  finalizePrerenderedPage($, bundle, imageUrlMap);

  return $.html();
}

function processPaymentHtml(lang, bundle, canonicalPath, alternates, switcherPaths, imageUrlMap) {
  const raw = readUtf8(path.join(ROOT, "payment-methods.html"));
  const $ = cheerio.load(raw, { decodeEntities: false });

  fixAssetPaths($);
  applyI18nToDom($, bundle);
  applyMeta(
    $,
    bundle,
    lang,
    canonicalPath,
    "page_title_payment_methods",
    "meta_description_payment_methods",
    imageUrlMap
  );
  applyHreflang($, alternates);
  langSwitcherToAnchors($, lang, switcherPaths);
  rewriteInternalLinks($, lang);

  $("a.logo").attr("href", lang === "en" ? "/" : langHome(lang));

  $("#seo-jsonld-local").text(JSON.stringify(buildLocalBusinessLd(bundle, imageUrlMap)));
  $("#seo-jsonld-faq").text(JSON.stringify(buildFaqLd($, bundle)));
  finalizePrerenderedPage($, bundle, imageUrlMap);

  return $.html();
}

function processDayUseHtml(
  lang,
  bundle,
  canonicalPath,
  alternates,
  switcherPaths,
  imageUrlMap
) {
  const raw = readUtf8(path.join(ROOT, "templates", "day-use.html"));
  const $ = cheerio.load(raw, { decodeEntities: false });

  $("html").attr("data-seo-page", "day-use");

  fixAssetPaths($);
  applyI18nToDom($, bundle);
  applyMeta($, bundle, lang, canonicalPath, "day_use_page_title", "day_use_meta_description", imageUrlMap);
  applyHreflang($, alternates);
  langSwitcherToAnchors($, lang, switcherPaths);
  rewriteInternalLinks($, lang);

  $("a.logo").attr("href", lang === "en" ? "/" : langHome(lang));

  const prefill = t(bundle, "day_use_wa_prefill");
  $("#day-use-wa")
    .attr("href", `${WA_LINK}?text=${encodeURIComponent(prefill)}`)
    .attr("target", "_blank")
    .attr("rel", "noopener noreferrer");

  const laySlug = LAYOVER_GUIDE_SLUGS[lang];
  if (laySlug) {
    $("#day-use-layover-guide-link").attr("href", pageUrl(lang, laySlug));
  }

  $("#seo-jsonld-offer").text(
    JSON.stringify(buildDayUseOfferLd(bundle, lang, canonicalPath))
  );
  $("#seo-jsonld-faq").text(JSON.stringify(buildDayUseFaqLd(bundle)));
  finalizePrerenderedPage($, bundle, imageUrlMap);

  return $.html();
}

function processLayoverGuideHtml(
  lang,
  bundle,
  canonicalPath,
  alternates,
  switcherPaths,
  imageUrlMap
) {
  const raw = readUtf8(path.join(ROOT, "templates", "layover-guide.html"));
  const $ = cheerio.load(raw, { decodeEntities: false });

  $("html").attr("data-seo-page", "layover-guide");

  fixAssetPaths($);
  applyI18nToDom($, bundle);
  applyMeta(
    $,
    bundle,
    lang,
    canonicalPath,
    "layover_guide_page_title",
    "layover_guide_meta_description",
    imageUrlMap
  );
  applyHreflang($, alternates);
  langSwitcherToAnchors($, lang, switcherPaths);
  rewriteInternalLinks($, lang);

  $("a.logo").attr("href", lang === "en" ? "/" : langHome(lang));

  const daySlug = DAY_USE_SLUGS[lang];
  if (daySlug) {
    $("#layover-guide-day-use-link").attr("href", pageUrl(lang, daySlug));
  }

  $("#seo-jsonld-faq").text(JSON.stringify(buildLayoverGuideFaqLd(bundle)));
  finalizePrerenderedPage($, bundle, imageUrlMap);

  return $.html();
}

function buildLayoverGuideFaqLd(bundle) {
  const faqs = [];
  for (let i = 1; i <= 4; i++) {
    const q = t(bundle, `layover_guide_faq_q${i}`);
    const a = stripTags(t(bundle, `layover_guide_faq_a${i}`));
    if (q && a && q !== `layover_guide_faq_q${i}`) {
      faqs.push({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      });
    }
  }
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs,
  };
}

function waUrlForApartment(bundle, aptTitle) {
  const base = t(bundle, "whatsapp_message_apartment") || t(bundle, "whatsapp_message");
  const text = base.includes("Preferred apartment")
    ? base.replace(
        /Preferred apartment \(if any\):/,
        `Preferred apartment (if any): ${aptTitle}`
      )
    : `${base}\n\nApartment: ${aptTitle}`;
  return `${WA_LINK}?text=${encodeURIComponent(text)}`;
}

function processApartmentHtml(
  lang,
  bundle,
  apt,
  canonicalPath,
  alternates,
  switcherPaths,
  imageUrlMap
) {
  const raw = readUtf8(path.join(ROOT, "apartment-detail.html"));
  const $ = cheerio.load(raw, { decodeEntities: false });

  const aptTitle = t(bundle, apt.titleKey);
  const pageTitle = t(bundle, "apartment_page_title", { name: aptTitle });
  const metaDesc = t(bundle, "apt_detail_desc_" + apt.legacyId);

  $("html")
    .attr("data-seo-page", "apartment")
    .attr("data-apt-card-id", apt.cardId)
    .attr("data-apt-legacy-id", apt.legacyId);

  fixAssetPaths($);
  applyI18nToDom($, bundle);

  $("#page-title").text(pageTitle);
  $("title").text(pageTitle);
  $("#meta-description").attr("content", stripTags(metaDesc).slice(0, 320));
  applyMeta($, bundle, lang, canonicalPath, "page_title_apartment", "meta_description_apartment", imageUrlMap);
  $("#page-title").text(pageTitle);
  $("#meta-description").attr("content", stripTags(metaDesc).slice(0, 320));
  $("#og-title").attr("content", pageTitle);
  $("#og-desc").attr("content", stripTags(metaDesc).slice(0, 320));
  $("#tw-title").attr("content", pageTitle);
  $("#tw-desc").attr("content", stripTags(metaDesc).slice(0, 320));

  applyHreflang($, alternates);
  langSwitcherToAnchors($, lang, switcherPaths);
  rewriteInternalLinks($, lang);

  $("#apt-detail-error").remove();
  $("#apt-detail-content").removeAttr("hidden");

  $("#apt-detail-title").text(aptTitle).removeAttr("data-i18n");
  $("#apt-detail-desc")
    .text(stripTags(t(bundle, "apt_detail_desc_" + apt.legacyId)))
    .removeAttr("data-i18n");

  const priceHtml = `<span class="apt-price-cur">${t(bundle, "price_from")}</span> <span class="apt-price-num">${apt.priceFrom}</span> <span class="apt-price-cur">${t(bundle, "currency_azn")}</span> <span class="apt-price-per">${t(bundle, "price_per_night")}</span>`;
  $("#apt-detail-price").html(priceHtml);

  const waHref = waUrlForApartment(bundle, aptTitle);
  $("#apt-detail-wa")
    .attr("href", waHref)
    .attr("target", "_blank")
    .attr("rel", "noopener noreferrer")
    .text(t(bundle, "book_whatsapp_short"));

  const $otaHost = $("#apt-detail-ota-host");
  $otaHost.empty();
  const hasBooking = !!apt.bookingUrl;
  const hasAirbnb = !!apt.airbnbUrl;
  if (hasBooking || hasAirbnb) {
    const otaClass =
      "apt-detail-ota apt-card-actions--ota" +
      (hasBooking !== hasAirbnb ? " apt-card-actions--ota--single" : "");
    const $ota = $(`<div class="${otaClass}"></div>`);
    if (hasBooking) {
      $ota.append(
        `<a class="btn btn-ota btn-booking" href="${apt.bookingUrl}" target="_blank" rel="noopener noreferrer">${t(bundle, "book_on_booking_com")}</a>`
      );
    }
    if (hasAirbnb) {
      $ota.append(
        `<a class="btn btn-ota btn-airbnb-ota" href="${apt.airbnbUrl}" target="_blank" rel="noopener noreferrer">${t(bundle, "brand_airbnb")}</a>`
      );
    }
    $otaHost.append($ota);
  }

  $("a.logo").attr("href", lang === "en" ? "/" : langHome(lang));

  $("#seo-jsonld-local").text(
    JSON.stringify(buildApartmentOfferLd(bundle, apt, lang, canonicalPath))
  );
  const crumbName = t(bundle, apt.titleKey);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Apartments Near Baku Airport",
        item: absUrl(langHome(lang)),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: crumbName,
        item: absUrl(canonicalPath),
      },
    ],
  };
  $("#seo-jsonld-local").after(
    `<script type="application/ld+json" id="seo-jsonld-breadcrumb">${JSON.stringify(breadcrumb)}</script>`
  );
  $("#seo-jsonld-faq").remove();
  finalizePrerenderedPage($, bundle, imageUrlMap);

  return $.html();
}

function buildLlmsTxt() {
  const lines = [
    "# Apartments Near Baku Airport",
    "",
    "> Short-term apartments ~5 minutes from Heydar Aliyev International Airport (GYD), Baku, Azerbaijan.",
    "",
    "## Business",
    "- Name: Apartments Near Baku Airport",
    "- Address: Mardakan Highway, Aviator residential complex, Baku, Azerbaijan",
    "- Phone / WhatsApp: +994506581718",
    "- Email: info@apartmentsnearbakuairport.com",
    "- Website: https://apartmentsnearbakuairport.com/",
    "- Check-in: 14:00 · Check-out: 12:00 · 6 apartment units",
    "",
    "## Services",
    "- Nightly apartment rentals near GYD",
    "- Hourly day-use / layover rooms from $20 (3 hours)",
    "- Free airport pickup when pre-booked on WhatsApp",
    "- Luggage locker storage",
    "- Airport transfers and Baku city tours",
    "",
    "## Key pages",
    "- Home: https://apartmentsnearbakuairport.com/en/",
    "- Day use: https://apartmentsnearbakuairport.com/en/day-use-layover-room-baku-airport/",
    "- Layover guide: https://apartmentsnearbakuairport.com/en/layover-in-baku-guide/",
    "- Payment: https://apartmentsnearbakuairport.com/en/payment-methods/",
    "",
    "## Booking",
    "WhatsApp https://wa.me/994506581718 or email info@apartmentsnearbakuairport.com",
    "",
    "## Languages",
    "English, Azerbaijani, Russian, Turkish — /en/ /az/ /ru/ /tr/",
    "",
    "## Profiles",
    ...SAME_AS.map((u) => `- ${u}`),
  ];
  return lines.join("\n") + "\n";
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    ensureDir(dest);
    for (const name of fs.readdirSync(src)) {
      copyRecursive(path.join(src, name), path.join(dest, name));
    }
    return;
  }
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function mergeImageDirs() {
  const pub = path.join(ROOT, "public", "images");
  const rootImg = path.join(ROOT, "images");
  const distImg = path.join(DIST, "images");
  copyRecursive(rootImg, distImg);
  if (fs.existsSync(pub)) {
    ensureDir(distImg);
    for (const name of fs.readdirSync(pub)) {
      const src = path.join(pub, name);
      const dest = path.join(distImg, name);
      if (!fs.existsSync(dest)) {
        copyRecursive(src, dest);
      }
    }
  }
}

function buildSitemap(urlEntries) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  for (const entry of urlEntries) {
    lines.push("  <url>");
    lines.push(`    <loc>${entry.loc}</loc>`);
    if (entry.lastmod) lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    for (const alt of entry.alternates || []) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${alt.href}" />`
      );
    }
    lines.push("  </url>");
  }

  lines.push("</urlset>");
  return lines.join("\n");
}

function distFile(urlPath) {
  const rel = String(urlPath || "/")
    .replace(/^\//, "")
    .replace(/\/$/, "");
  if (!rel) return path.join(DIST, "index.html");
  return path.join(DIST, rel, "index.html");
}

function alternateSet(pathFn) {
  const alts = {};
  for (const lang of LANGS) {
    alts[lang] = pathFn(lang);
  }
  return alts;
}

function main() {
  console.log("Prerender → dist/");
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  ensureDir(DIST);

  imageUrlMap = loadImageUrlMap();

  const locales = {};
  for (const lang of LANGS) {
    locales[lang] = mergeLocales(lang);
  }

  const lastmod = new Date().toISOString().slice(0, 10);
  const sitemapUrls = [];

  // Home pages
  const homeAlts = alternateSet((lang) => langHome(lang));
  const homeSwitcher = Object.fromEntries(LANGS.map((l) => [l, langHome(l)]));

  for (const lang of LANGS) {
    const canonicalPath = langHome(lang);
    const html = processHomeHtml(
      lang,
      locales[lang],
      canonicalPath,
      homeAlts,
      homeSwitcher,
      imageUrlMap
    );
    writeUtf8(distFile(canonicalPath), html);
  }

  const homeAltLinks = LANGS.map((lang) => ({
    lang,
    href: absUrl(langHome(lang)),
  })).concat([{ lang: "x-default", href: absUrl("/") }]);

  for (const lang of LANGS) {
    if (lang === "en") {
      sitemapUrls.push({
        loc: absUrl("/"),
        lastmod,
        alternates: homeAltLinks,
      });
      continue;
    }
    sitemapUrls.push({
      loc: absUrl(langHome(lang)),
      lastmod,
      alternates: homeAltLinks,
    });
  }

  // Payment methods
  const payAlts = alternateSet((lang) => paymentMethodsUrl(lang));
  for (const lang of LANGS) {
    const canonical = paymentMethodsUrl(lang);
    const switcherPaths = {};
    for (const l of LANGS) switcherPaths[l] = paymentMethodsUrl(l);
    const html = processPaymentHtml(
      lang,
      locales[lang],
      canonical,
      payAlts,
      switcherPaths,
      imageUrlMap
    );
    writeUtf8(distFile(canonical), html);
    sitemapUrls.push({
      loc: absUrl(canonical),
      lastmod,
      alternates: LANGS.map((l) => ({
        lang: l,
        href: absUrl(paymentMethodsUrl(l)),
      })),
    });
  }

  // Apartments
  for (const apt of APARTMENT_PAGES) {
    const aptAlts = alternateSet((lang) => apartmentUrl(lang, apt.seoSlug));
    for (const lang of LANGS) {
      const canonical = apartmentUrl(lang, apt.seoSlug);
      const switcherPaths = {};
      for (const l of LANGS) {
        switcherPaths[l] = apartmentUrl(l, apt.seoSlug);
      }
      const html = processApartmentHtml(
        lang,
        locales[lang],
        apt,
        canonical,
        aptAlts,
        switcherPaths,
        imageUrlMap
      );
      writeUtf8(distFile(canonical), html);
      sitemapUrls.push({
        loc: absUrl(canonical),
        lastmod,
        alternates: LANGS.map((l) => ({
          lang: l,
          href: absUrl(apartmentUrl(l, apt.seoSlug)),
        })).concat([{ lang: "x-default", href: absUrl(apartmentUrl("en", apt.seoSlug)) }]),
      });
    }
  }

  // Day-use landing pages
  const dayAlts = alternateSet((lang) => pageUrl(lang, DAY_USE_SLUGS[lang]));
  for (const lang of LANGS) {
    const slug = DAY_USE_SLUGS[lang];
    if (!slug) continue;
    const canonical = pageUrl(lang, slug);
    const switcherPaths = {};
    for (const l of LANGS) {
      switcherPaths[l] = pageUrl(l, DAY_USE_SLUGS[l]);
    }
    const html = processDayUseHtml(
      lang,
      locales[lang],
      canonical,
      dayAlts,
      switcherPaths,
      imageUrlMap
    );
    writeUtf8(distFile(canonical), html);
  }

  const layAlts = alternateSet((lang) => pageUrl(lang, LAYOVER_GUIDE_SLUGS[lang]));
  for (const lang of LANGS) {
    const slug = LAYOVER_GUIDE_SLUGS[lang];
    if (!slug) continue;
    const canonical = pageUrl(lang, slug);
    const switcherPaths = {};
    for (const l of LANGS) {
      switcherPaths[l] = pageUrl(l, LAYOVER_GUIDE_SLUGS[l]);
    }
    const html = processLayoverGuideHtml(
      lang,
      locales[lang],
      canonical,
      layAlts,
      switcherPaths,
      imageUrlMap
    );
    writeUtf8(distFile(canonical), html);
  }

  // SEO landing slugs (sitemap)
  for (const lang of LANGS) {
    const daySlug = DAY_USE_SLUGS[lang];
    const laySlug = LAYOVER_GUIDE_SLUGS[lang];
    if (daySlug) {
      sitemapUrls.push({
        loc: absUrl(pageUrl(lang, daySlug)),
        lastmod,
        alternates: LANGS.map((l) => ({
          lang: l,
          href: absUrl(pageUrl(l, DAY_USE_SLUGS[l])),
        })),
      });
    }
    if (laySlug) {
      sitemapUrls.push({
        loc: absUrl(pageUrl(lang, laySlug)),
        lastmod,
        alternates: LANGS.map((l) => ({
          lang: l,
          href: absUrl(pageUrl(l, LAYOVER_GUIDE_SLUGS[l])),
        })),
      });
    }
  }

  copyRecursive(path.join(ROOT, "css"), path.join(DIST, "css"));
  copyRecursive(path.join(ROOT, "js"), path.join(DIST, "js"));
  copyRecursive(path.join(ROOT, "locales"), path.join(DIST, "locales"));
  mergeImageDirs();
  if (fs.existsSync(path.join(ROOT, "robots.txt"))) {
    fs.copyFileSync(path.join(ROOT, "robots.txt"), path.join(DIST, "robots.txt"));
  }
  const publicDir = path.join(ROOT, "public");
  if (fs.existsSync(publicDir)) {
    copyRecursive(publicDir, DIST);
  }
  writeUtf8(path.join(DIST, "llms.txt"), buildLlmsTxt());

  writeUtf8(path.join(DIST, "sitemap.xml"), buildSitemap(sitemapUrls));

  console.log("Done. Wrote dist/ with", LANGS.length, "languages.");
}

main();