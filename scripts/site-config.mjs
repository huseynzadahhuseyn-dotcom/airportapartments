/** Shared site URL, locale, apartment SEO slugs, and helpers for prerender + deploy. */

export const SITE_ORIGIN = "https://apartmentsnearbakuairport.com";

export const LANGS = ["en", "az", "ru", "tr"];

export const OG_LOCALES = {
  en: "en_US",
  az: "az_AZ",
  ru: "ru_RU",
  tr: "tr_TR",
};

export const PHONE_MAIN = "+994506581718";
export const PHONE_SECONDARY = "+994555939420";
export const EMAIL = "info@apartmentsnearbakuairport.com";
export const WA_LINK = "https://wa.me/994506581718";
export const INSTAGRAM = "https://www.instagram.com/apartmentsbakuairport/";

export const SAME_AS = [
  "https://www.facebook.com/profile.php?id=61586049942919",
  INSTAGRAM,
  "https://www.linkedin.com/company/apartments-near-baku-airport/",
  "https://t.me/apartamentnearbaku",
  "https://bakulandia.com",
  "https://share.google/IENqEkjrl5wL8qabZ",
  "https://yandex.az/maps/user/wr06t0p9nxy6bbbh03yvcr8t60",
  "https://www.booking.com/hotel/az/airport-haven-cozy-and-convenient.html",
  "https://www.airbnb.com/h/aviaapartmentz",
];

/** @type {Array<{
 *   cardId: string;
 *   seoSlug: string;
 *   legacyId: string;
 *   priceFrom: number;
 *   guestsMax: number;
 *   bedrooms: number;
 *   titleKey: string;
 *   descriptionKey: string;
 *   guestsKey: string;
 *   bookingUrl: string;
 *   airbnbUrl: string;
 * }>} */
export const APARTMENT_PAGES = [
  {
    cardId: "airport-studio-gyd",
    seoSlug: "airport-studio-baku-airport",
    legacyId: "avia",
    priceFrom: 60,
    guestsMax: 3,
    bedrooms: 0,
    titleKey: "listing_name_avia",
    descriptionKey: "apt_card_blurb_avia",
    guestsKey: "apt_card_guests_avia",
    bookingUrl: "https://www.booking.com/hotel/az/airport-haven-cozy-and-convenient.html",
    airbnbUrl: "https://www.airbnb.com/h/aviaapartmentz",
  },
  {
    cardId: "layover-studio-gyd",
    seoSlug: "layover-studio-baku-airport",
    legacyId: "layover",
    priceFrom: 80,
    guestsMax: 3,
    bedrooms: 0,
    titleKey: "listing_name_layover",
    descriptionKey: "apt_card_blurb_layover",
    guestsKey: "apt_card_guests_layover",
    bookingUrl: "https://www.booking.com/hotel/az/5-minute-from-airport.html",
    airbnbUrl: "",
  },
  {
    cardId: "premium-apartment-gyd",
    seoSlug: "premium-apartment-baku-airport",
    legacyId: "bina",
    priceFrom: 80,
    guestsMax: 6,
    bedrooms: 2,
    titleKey: "listing_name_bina",
    descriptionKey: "apt_card_blurb_bina",
    guestsKey: "apt_card_guests_bina",
    bookingUrl: "https://www.booking.com/hotel/az/house-near-baku-airport-and-bos.html",
    airbnbUrl: "https://www.airbnb.com/h/binaairport",
  },
  {
    cardId: "family-apartment-gyd",
    seoSlug: "family-apartment-2-bedroom-baku-airport",
    legacyId: "airport-family-apartment-2-bedroom",
    priceFrom: 99,
    guestsMax: 6,
    bedrooms: 2,
    titleKey: "listing_name_airport_family_2br",
    descriptionKey: "apt_card_blurb_airport_family_2br",
    guestsKey: "apt_card_guests_airport_family_2br",
    bookingUrl: "https://www.booking.com/hotel/az/house-near-baku-airport-and-bos.html",
    airbnbUrl: "https://www.airbnb.com/h/binaairport",
  },
  {
    cardId: "horizon-apartment-gyd",
    seoSlug: "modern-apartment-baku-airport",
    legacyId: "horizon",
    priceFrom: 80,
    guestsMax: 3,
    bedrooms: 1,
    titleKey: "listing_name_horizon",
    descriptionKey: "apt_card_blurb_horizon",
    guestsKey: "apt_card_guests_horizon",
    bookingUrl:
      "https://www.booking.com/hotel/az/house-near-airport-and-baku-expo-center.html",
    airbnbUrl: "",
  },
  {
    cardId: "villa-2br-gyd",
    seoSlug: "2-bedroom-villa-baku-airport",
    legacyId: "premium-villa-2-bedroom",
    priceFrom: 120,
    guestsMax: 6,
    bedrooms: 2,
    titleKey: "listing_name_premium_villa_2bed",
    descriptionKey: "apt_card_blurb_premium_villa_2bed",
    guestsKey: "apt_card_guests_premium_villa_2bed",
    bookingUrl:
      "https://www.booking.com/hotel/az/house-near-airport-and-baku-expo-center.html",
    airbnbUrl: "https://www.airbnb.com/rooms/1240319336186131182",
  },
];

export const DAY_USE_SLUGS = {
  en: "day-use-layover-room-baku-airport",
  ru: "pochasovaya-arenda-aeroport-baku",
  az: "saatliq-menzil-baki-aeroportu",
  tr: "baku-havalimani-saatlik-oda",
};

export const LAYOVER_GUIDE_SLUGS = {
  en: "layover-in-baku-guide",
  ru: "layouver-v-baku-gid",
  az: "baki-tranzit-rehberi",
  tr: "baku-aktarma-rehberi",
};

const EXPO_BOOKING =
  "https://www.booking.com/hotel/az/house-near-airport-and-baku-expo-center.html";

/** cardId | legacyId → seoSlug */
export const APT_REDIRECT_SLUGS = Object.fromEntries(
  APARTMENT_PAGES.flatMap((p) => [
    [p.cardId, p.seoSlug],
    [p.legacyId, p.seoSlug],
  ])
);

export { EXPO_BOOKING };

export function absUrl(path) {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${p}`;
}

/** Homepage path. English is the site root (no /en/ duplicate). */
export function langHome(lang) {
  if (lang === "en") return "/";
  return `/${lang}/`;
}

/** Path for a localized page slug (trailing slash). English has no /en/ prefix. */
export function pageUrl(lang, slug) {
  if (!slug) return langHome(lang);
  if (lang === "en") return `/${slug}/`;
  return `/${lang}/${slug}/`;
}

export function paymentMethodsUrl(lang) {
  return pageUrl(lang, "payment-methods");
}

export function apartmentUrl(lang, seoSlug) {
  if (lang === "en") return `/apartments/${seoSlug}/`;
  return `/${lang}/apartments/${seoSlug}/`;
}