import fs from "node:fs";

const neutral = {
  en: {
    apt_detail_desc_avia:
      "Studio for up to 3 guests. Suited to short stays near GYD. Airport transfer: we'll confirm the terms on WhatsApp.",
    apt_detail_desc_layover:
      "Studio for up to 3 guests. Set up for short layovers. Airport transfer: we'll confirm the terms on WhatsApp.",
    apt_detail_desc_bina:
      "2-bedroom apartment for up to 6 guests. Airport transfer: we'll confirm the terms on WhatsApp.",
    "apt_detail_desc_premium-villa-2-bedroom":
      "2-bedroom villa for up to 6 guests. Airport transfer: we'll confirm the terms on WhatsApp.",
    "apt_detail_desc_airport-family-apartment-2-bedroom":
      "2-bedroom apartment for up to 6 guests. Airport transfer: we'll confirm the terms on WhatsApp.",
    apt_detail_desc_horizon:
      "Apartment for up to 3 guests. Airport transfer: we'll confirm the terms on WhatsApp.",
    book_highlight_transfer: "Airport transfer: we'll confirm the terms on WhatsApp",
    listing_highlight_transfer: "Airport transfer: ask on WhatsApp",
    location_ben1: "Short ride to the terminal — transfer terms confirmed on WhatsApp",
    day_use_meta_description:
      "Hourly day-use rooms 5 minutes from Baku Airport (GYD): shower, bed, Wi-Fi and luggage locker. Transit stays from $20 for 3 hours. Transfer terms confirmed on WhatsApp.",
    day_use_intro:
      "Need rest between flights? Day-use rooms near GYD include a private shower, bed and quiet space. We are about five minutes from the terminal. Airport transfer: we'll confirm the terms on WhatsApp. Luggage locker is available.",
    day_use_included_body:
      "<ul><li>Private shower and fresh towels</li><li>Comfortable bed / living space</li><li>High-speed Wi-Fi</li><li>Airport transfer — terms confirmed on WhatsApp</li><li>Luggage locker during your stay</li></ul>",
    day_use_faq_a1:
      "About <strong>5 minutes by car</strong> from Heydar Aliyev International Airport. Airport transfer: we'll confirm the terms on WhatsApp.",
    layover_guide_meta_description:
      "What to do during a 6–12 hour layover at Baku Airport (GYD): rest near the terminal, day-use rooms and luggage storage. Transfer terms confirmed on WhatsApp.",
  },
  az: {
    book_highlight_transfer: "Hava limanı transferi: şərtləri WhatsApp-da təsdiq edəcəyik",
    listing_highlight_transfer: "Transfer: WhatsApp-da soruşun",
    location_ben1: "Terminala qısa yol — transfer şərtləri WhatsApp-da",
  },
  ru: {
    book_highlight_transfer: "Трансфер из аэропорта: условия подтвердим в WhatsApp",
    listing_highlight_transfer: "Трансфер: условия в WhatsApp",
    location_ben1: "Короткий путь до терминала — условия трансфера в WhatsApp",
  },
  tr: {
    book_highlight_transfer: "Havalimanı transferi: koşulları WhatsApp'ta netleştiririz",
    listing_highlight_transfer: "Transfer: WhatsApp'ta sorun",
    location_ben1: "Terminale kısa yol — transfer koşulları WhatsApp'ta",
  },
};

for (const [lang, overlay] of Object.entries(neutral)) {
  const p = `locales/${lang}.json`;
  const j = JSON.parse(fs.readFileSync(p, "utf8"));
  Object.assign(j, overlay);
  fs.writeFileSync(p, JSON.stringify(j, null, 2) + "\n");
}
console.log("left transfer strings updated");
