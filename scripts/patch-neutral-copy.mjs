import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as cheerio from "cheerio";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const copy = {
  en: {
    page_title: "Apartments Near Baku Airport from 50 AZN",
    meta_description:
      "Apartments Near Baku Airport — from 50 AZN/night, about 5 minutes from GYD. Airport transfer terms confirmed on WhatsApp. Locker storage. +994506581718.",
    hero_title: "Apartments Near Baku Airport – From 50 AZN/Night",
    hero_subtitle:
      "Short-term studios, family apartments and a villa about 5 minutes from Heydar Aliyev International Airport (GYD). Nightly rates start from 50 AZN for 1 person — ask for the exact apartment on WhatsApp. Airport transfer: we'll confirm the terms on WhatsApp. Locker storage is available. Book on WhatsApp +994 50 658 17 18 (best price) or on Airbnb/Booking.",
    hero_feat_transfer: "Airport transfer — terms on WhatsApp",
    hero_badge_transfer: "Airport transfer: ask on WhatsApp",
    hero_badge_pickup: "Airport transfer: ask on WhatsApp",
    hero_trust_transfer: "Airport transfer: ask on WhatsApp",
    transfer_policy: "Airport transfer: we'll confirm the terms on WhatsApp.",
    apt_card_badge_pickup: "Airport transfer: ask on WhatsApp",
    apt_badge_free_transfer: "Airport transfer: ask on WhatsApp",
    direct_book_perk2: "Airport transfer — terms confirmed on WhatsApp",
    about_li3: "Airport transfer arranged on WhatsApp",
    why_section_sub_1:
      "Stay about <strong>5 minutes from Baku Airport (GYD)</strong> in private short-term rentals—studios, family apartments and a villa. Rates <strong>from 50 AZN per night</strong>. <strong>Airport transfer: we'll confirm the terms on WhatsApp</strong>.",
    why_benefit_5: "<strong>Airport transfer — terms confirmed on WhatsApp</strong>",
    apartments_section_intro:
      "<strong>Apartments Near Baku Airport</strong> — studios, family apartments and a villa about <strong>5 minutes</strong> from GYD. Each card shows photos and guest count. <strong>Nightly price: ask on WhatsApp</strong> (site-wide rates from 50 AZN where confirmed). <strong>Airport transfer: we'll confirm the terms on WhatsApp</strong>. Locker storage is available. <a href=\"#tours\">Baku tours</a>.",
    book_preview_intro:
      "Choose a studio, family apartment or villa about 5 minutes from GYD. <strong>Ask the nightly price on WhatsApp</strong>. <strong>Airport transfer: we'll confirm the terms on WhatsApp</strong>. Locker storage is available. <strong>Book direct via WhatsApp (best price)</strong> or on Airbnb/Booking.",
    book_section_intro:
      "Each card shows photos and how many guests it sleeps. Nightly prices are not listed per apartment — <strong>ask on WhatsApp</strong>. Booking.com and Airbnb buttons open that listing.",
    book_cta_note: "Photos and guest count are on each card. Ask the nightly price on WhatsApp.",
    prices_note:
      "Where a nightly rate is published it starts from <strong>50 AZN</strong>. The price for a specific apartment depends on dates and guests — <strong>ask on WhatsApp</strong>. Airport transfer: we'll confirm the terms on WhatsApp.",
    svc_airport_transfer_title: "Airport transfer",
    svc_airport_transfer_desc:
      "Airport transfer: we'll confirm the terms on WhatsApp. Share your flight number and arrival time. Larger vehicles may be available depending on the fleet.",
    wa_svc_transfer:
      "Hello 👋\n\nI need airport transfer near Baku Airport (GYD).\n\nFlight number / arrival time:\nPick-up or drop-off:\nNumber of passengers:\n\nPlease confirm the terms on WhatsApp.\n\nThank you.",
    wa_inquiry_transfer:
      "Hello 👋\n\nI need airport transfer near Baku Airport (GYD).\n\nFlight number / arrival time:\nPick-up or drop-off:\nNumber of passengers:\n\nPlease confirm the terms on WhatsApp.\n\nThank you.",
    faq_section_intro:
      "Answers about apartments near Baku Airport, transfer, prices from 50 AZN, check-in and Baku tours.",
    faq_q2: "How does airport transfer work?",
    faq_a2:
      "<strong>Airport transfer: we'll confirm the terms on WhatsApp.</strong> Send your flight number and arrival time.",
    faq_a5:
      "Yes—many guests arrive late at GYD. Message us in advance so we can confirm transfer terms and late check-in.",
    apt_card_ask_price: "Ask nightly price on WhatsApp",
    apt_card_blurb_avia: "Studio for up to 3 guests. Suited to short stays near GYD.",
    apt_card_blurb_layover: "Studio for up to 3 guests. Set up for short layovers.",
    apt_card_blurb_bina: "2-bedroom apartment for up to 6 guests.",
    apt_card_blurb_airport_family_2br: "2-bedroom apartment for up to 6 guests.",
    apt_card_blurb_horizon: "Apartment for up to 3 guests.",
    apt_card_blurb_premium_villa_2bed: "2-bedroom villa for up to 6 guests.",
    footer_lang_note: "Languages: AZ · EN · RU · TR",
    reviews_hero_link: "Google 5.0 · 32 reviews",
    svc_luggage_title: "Luggage locker",
    hero_badge_locker: "Luggage locker available",
  },
  az: {
    page_title: "Bakı hava limanı yaxınlığında mənzillər — 50 AZN-dən",
    meta_description:
      "Apartments Near Baku Airport — gecəlik 50 AZN-dən, GYD-yə təxminən 5 dəqiqə. Transfer şərtlərini WhatsApp-da təsdiq edirik. Baqaj saxlama. +994506581718.",
    hero_title: "Bakı hava limanı yaxınlığında mənzillər – gecəlik 50 AZN-dən",
    hero_subtitle:
      "Heydər Əliyev Beynəlxalq Hava Limanına (GYD) təxminən 5 dəqiqəlik studiya, ailə mənzili və villa. Gecəlik qiymət 1 nəfər üçün 50 AZN-dən başlayır — konkret mənzili WhatsApp-da soruşun. Hava limanı transferi: şərtləri WhatsApp-da təsdiq edəcəyik. Baqaj saxlama var. WhatsApp +994 50 658 17 18 (ən yaxşı qiymət) və ya Airbnb/Booking.",
    hero_feat_transfer: "Hava limanı transferi — şərtlər WhatsApp-da",
    hero_badge_transfer: "Transfer: WhatsApp-da soruşun",
    hero_badge_pickup: "Transfer: WhatsApp-da soruşun",
    hero_trust_transfer: "Transfer: WhatsApp-da soruşun",
    transfer_policy: "Hava limanı transferi: şərtləri WhatsApp-da təsdiq edəcəyik.",
    apt_card_badge_pickup: "Transfer: WhatsApp-da soruşun",
    apt_badge_free_transfer: "Transfer: WhatsApp-da soruşun",
    direct_book_perk2: "Transfer şərtləri WhatsApp-da təsdiqlənir",
    about_li3: "Transfer WhatsApp vasitəsilə razılaşdırılır",
    why_section_sub_1:
      "<strong>GYD-yə təxminən 5 dəqiqə</strong>. Studiya, ailə mənzili və villa. Qiymətlər <strong>gecəlik 50 AZN-dən</strong>. <strong>Hava limanı transferi: şərtləri WhatsApp-da təsdiq edəcəyik</strong>.",
    why_benefit_5: "<strong>Transfer — şərtlər WhatsApp-da</strong>",
    apartments_section_intro:
      "<strong>Apartments Near Baku Airport</strong> — GYD-yə <strong>5 dəqiqə</strong>. Hər kartda foto və qonaq sayı var. <strong>Gecəlik qiymət: WhatsApp-da soruşun</strong>. <strong>Transfer: şərtləri WhatsApp-da təsdiq edirik</strong>. Baqaj saxlama var.",
    book_preview_intro:
      "GYD-yə 5 dəqiqəlik studiya, ailə mənzili və ya villa seçin. <strong>Gecəlik qiyməti WhatsApp-da soruşun</strong>. <strong>Transfer şərtlərini WhatsApp-da təsdiq edirik</strong>.",
    book_section_intro:
      "Hər kartda foto və qonaq sayı göstərilir. Mənzil üzrə gecəlik qiymət yazılmayıb — <strong>WhatsApp-da soruşun</strong>.",
    book_cta_note: "Kartda foto və qonaq sayı var. Gecəlik qiyməti WhatsApp-da soruşun.",
    prices_note:
      "Dərc olunan gecəlik tarif <strong>50 AZN-dən</strong> başlayır. Konkret mənzilin qiyməti tarix və qonaq sayından asılıdır — <strong>WhatsApp-da soruşun</strong>. Transfer şərtlərini orada təsdiq edirik.",
    svc_airport_transfer_title: "Hava limanı transferi",
    svc_airport_transfer_desc:
      "Hava limanı transferi: şərtləri WhatsApp-da təsdiq edəcəyik. Reys nömrəsi və gəliş vaxtını yazın.",
    faq_section_intro: "GYD yaxınlığı, transfer, 50 AZN-dən qiymət, giriş və turlar.",
    faq_q2: "Hava limanı transferi necədir?",
    faq_a2:
      "<strong>Hava limanı transferi: şərtləri WhatsApp-da təsdiq edəcəyik.</strong> Reys nömrəsi və gəliş vaxtını göndərin.",
    faq_a5:
      "Bəli, bir çox qonaq gec gəlir. Əvvəlcədən yazın ki, transfer şərtlərini və gec girişi təsdiq edək.",
    apt_card_ask_price: "Gecəlik qiyməti WhatsApp-da soruşun",
    apt_card_blurb_avia: "3 nəfərə qədər studiya. Qısa qalmaq üçün.",
    apt_card_blurb_layover: "3 nəfərə qədər studiya. Qısa tranzit üçün.",
    apt_card_blurb_bina: "6 nəfərə qədər 2 yataq otaqlı mənzil.",
    apt_card_blurb_airport_family_2br: "6 nəfərə qədər 2 yataq otaqlı mənzil.",
    apt_card_blurb_horizon: "3 nəfərə qədər mənzil.",
    apt_card_blurb_premium_villa_2bed: "6 nəfərə qədər 2 yataq otaqlı villa.",
    footer_lang_note: "Dillər: AZ · EN · RU · TR",
    reviews_hero_link: "Google 5.0 · 32 rəy",
    svc_luggage_title: "Baqaj saxlama",
    hero_badge_locker: "Baqaj saxlama var",
  },
  ru: {
    page_title: "Квартиры у аэропорта Баку от 50 AZN",
    meta_description:
      "Apartments Near Baku Airport — от 50 AZN/ночь, около 5 минут до GYD. Условия трансфера подтвердим в WhatsApp. Камера хранения. +994506581718.",
    hero_title: "Квартиры возле аэропорта Баку – от 50 AZN/ночь",
    hero_subtitle:
      "Студии, семейные квартиры и вилла примерно в 5 минутах от аэропорта Гейдара Алиева (GYD). Цена за ночь от 50 AZN за 1 человека — точную квартиру уточняйте в WhatsApp. Трансфер из аэропорта: условия подтвердим в WhatsApp. Есть камера хранения. WhatsApp +994 50 658 17 18 (лучшая цена) или Airbnb/Booking.",
    hero_feat_transfer: "Трансфер из аэропорта — условия в WhatsApp",
    hero_badge_transfer: "Трансфер: условия в WhatsApp",
    hero_badge_pickup: "Трансфер: условия в WhatsApp",
    hero_trust_transfer: "Трансфер: условия в WhatsApp",
    transfer_policy: "Трансфер из аэропорта: условия подтвердим в WhatsApp.",
    apt_card_badge_pickup: "Трансфер: условия в WhatsApp",
    apt_badge_free_transfer: "Трансфер: условия в WhatsApp",
    direct_book_perk2: "Условия трансфера подтвердим в WhatsApp",
    about_li3: "Трансфер согласуем в WhatsApp",
    why_section_sub_1:
      "Около <strong>5 минут до аэропорта Баку (GYD)</strong>. Студии, семейные квартиры и вилла. Цены <strong>от 50 AZN за ночь</strong>. <strong>Трансфер из аэропорта: условия подтвердим в WhatsApp</strong>.",
    why_benefit_5: "<strong>Трансфер — условия подтвердим в WhatsApp</strong>",
    apartments_section_intro:
      "<strong>Apartments Near Baku Airport</strong> — около <strong>5 минут</strong> до GYD. В карточке фото и число гостей. <strong>Цена за ночь — в WhatsApp</strong>. <strong>Трансфер из аэропорта: условия подтвердим в WhatsApp</strong>. Есть камера хранения.",
    book_preview_intro:
      "Студия, семейная квартира или вилла в 5 минутах от GYD. <strong>Цену за ночь спросите в WhatsApp</strong>. <strong>Трансфер: условия подтвердим в WhatsApp</strong>.",
    book_section_intro:
      "В каждой карточке — фото и число гостей. Цена «от» по квартирам не указана: <strong>спросите в WhatsApp</strong>.",
    book_cta_note: "На карточке фото и число гостей. Цену за ночь спросите в WhatsApp.",
    prices_note:
      "Опубликованный тариф начинается <strong>от 50 AZN</strong>. Цена конкретной квартиры зависит от дат и гостей — <strong>спросите в WhatsApp</strong>. Условия трансфера подтвердим там же.",
    svc_airport_transfer_title: "Трансфер из аэропорта",
    svc_airport_transfer_desc:
      "Трансфер из аэропорта: условия подтвердим в WhatsApp. Напишите номер рейса и время прилёта.",
    apt_btn_book_booking: "Забронировать на Booking.com",
    apt_btn_book_airbnb: "Забронировать на Airbnb",
    faq_section_intro: "Квартиры у GYD, трансфер, цены от 50 AZN, заезд и туры.",
    faq_q2: "Как устроен трансфер из аэропорта?",
    faq_a2:
      "<strong>Трансфер из аэропорта: условия подтвердим в WhatsApp.</strong> Пришлите номер рейса и время прилёта.",
    faq_a5:
      "Да, многие гости прилетают поздно. Напишите заранее — подтвердим условия трансфера и поздний заезд.",
    apt_card_ask_price: "Узнать цену за ночь в WhatsApp",
    apt_card_blurb_avia: "Студия до 3 гостей. Для короткой поездки.",
    apt_card_blurb_layover: "Студия до 3 гостей. Для короткой пересадки.",
    apt_card_blurb_bina: "Квартира с 2 спальнями до 6 гостей.",
    apt_card_blurb_airport_family_2br: "Квартира с 2 спальнями до 6 гостей.",
    apt_card_blurb_horizon: "Квартира до 3 гостей.",
    apt_card_blurb_premium_villa_2bed: "Вилла с 2 спальнями до 6 гостей.",
    footer_lang_note: "Языки: AZ · EN · RU · TR",
    reviews_hero_link: "Google 5.0 · 32 отзыва",
    svc_luggage_title: "Камера хранения",
    hero_badge_locker: "Есть камера хранения",
  },
  tr: {
    page_title: "Bakü Havalimanı yakınında daireler — 50 AZN'den",
    meta_description:
      "Apartments Near Baku Airport — gecelik 50 AZN'den, GYD'ye yaklaşık 5 dakika. Transfer koşullarını WhatsApp'ta netleştiririz. Bagaj dolabı. +994506581718.",
    hero_title: "Bakü havalimanı yakınında daireler – gecelik 50 AZN'den",
    hero_subtitle:
      "Haydar Aliyev Havalimanı'na (GYD) yaklaşık 5 dakika: stüdyo, aile daireleri ve villa. Gecelik fiyat 1 kişi için 50 AZN'den başlar — daireyi WhatsApp'tan sorun. Havalimanı transferi: koşulları WhatsApp'ta netleştiririz. Bagaj dolabı var. WhatsApp +994 50 658 17 18 (en iyi fiyat) veya Airbnb/Booking.",
    hero_feat_transfer: "Havalimanı transferi — koşullar WhatsApp'ta",
    hero_badge_transfer: "Transfer: WhatsApp'ta sorun",
    hero_badge_pickup: "Transfer: WhatsApp'ta sorun",
    hero_trust_transfer: "Transfer: WhatsApp'ta sorun",
    transfer_policy: "Havalimanı transferi: koşulları WhatsApp'ta netleştiririz.",
    apt_card_badge_pickup: "Transfer: WhatsApp'ta sorun",
    apt_badge_free_transfer: "Transfer: WhatsApp'ta sorun",
    direct_book_perk2: "Transfer koşulları WhatsApp'ta netleşir",
    about_li3: "Transfer WhatsApp üzerinden ayarlanır",
    why_section_sub_1:
      "<strong>GYD'ye yaklaşık 5 dakika</strong>. Stüdyo, aile dairesi ve villa. Fiyatlar <strong>gecelik 50 AZN'den</strong>. <strong>Havalimanı transferi: koşulları WhatsApp'ta netleştiririz</strong>.",
    why_benefit_5: "<strong>Transfer — koşullar WhatsApp'ta</strong>",
    apartments_section_intro:
      "<strong>Apartments Near Baku Airport</strong> — GYD'ye <strong>5 dakika</strong>. Kartta fotoğraf ve misafir sayısı var. <strong>Gecelik fiyat: WhatsApp</strong>. <strong>Transfer koşullarını WhatsApp'ta netleştiririz</strong>. Bagaj dolabı var.",
    book_preview_intro:
      "GYD'ye 5 dakika. <strong>Gecelik fiyatı WhatsApp'tan sorun</strong>. <strong>Transfer koşullarını WhatsApp'ta netleştiririz</strong>.",
    book_section_intro:
      "Her kartta fotoğraf ve misafir sayısı var. Daire bazında gecelik fiyat yazılmaz — <strong>WhatsApp'tan sorun</strong>.",
    book_cta_note: "Kartta fotoğraf ve misafir sayısı var. Gecelik fiyatı WhatsApp'tan sorun.",
    prices_note:
      "Yayınlanan gecelik tarife <strong>50 AZN'den</strong> başlar. Dairenin fiyatı tarih ve misafire göre değişir — <strong>WhatsApp'tan sorun</strong>. Transfer koşullarını orada netleştiririz.",
    svc_airport_transfer_title: "Havalimanı transferi",
    svc_airport_transfer_desc:
      "Havalimanı transferi: koşulları WhatsApp'ta netleştiririz. Uçuş numarası ve varış saatini yazın.",
    apt_btn_book_booking: "Booking.com'da rezerve et",
    apt_btn_book_airbnb: "Airbnb'de rezerve et",
    faq_section_intro: "GYD yakını, transfer, 50 AZN'den fiyat, giriş ve turlar.",
    faq_q2: "Havalimanı transferi nasıl işler?",
    faq_a2:
      "<strong>Havalimanı transferi: koşulları WhatsApp'ta netleştiririz.</strong> Uçuş numarası ve varış saatini gönderin.",
    faq_a5:
      "Evet, birçok misafir geç iner. Önceden yazın; transfer koşullarını ve geç girişi netleştirelim.",
    apt_card_ask_price: "Gecelik fiyatı WhatsApp'tan sorun",
    apt_card_blurb_avia: "3 misafire kadar stüdyo. Kısa konaklama için.",
    apt_card_blurb_layover: "3 misafire kadar stüdyo. Kısa aktarma için.",
    apt_card_blurb_bina: "6 misafire kadar 2 yatak odalı daire.",
    apt_card_blurb_airport_family_2br: "6 misafire kadar 2 yatak odalı daire.",
    apt_card_blurb_horizon: "3 misafire kadar daire.",
    apt_card_blurb_premium_villa_2bed: "6 misafire kadar 2 yatak odalı villa.",
    footer_lang_note: "Diller: AZ · EN · RU · TR",
    reviews_hero_link: "Google 5.0 · 32 yorum",
    svc_luggage_title: "Bagaj dolabı",
    hero_badge_locker: "Bagaj dolabı var",
  },
};

for (const [lang, overlay] of Object.entries(copy)) {
  const file = path.join(root, "locales", `${lang}.json`);
  const json = JSON.parse(fs.readFileSync(file, "utf8"));
  Object.assign(json, overlay);
  for (const key of Object.keys(json)) {
    if (typeof json[key] === "string" && json[key].includes("{{PRICE}}")) {
      json[key] = json[key].replaceAll("{{PRICE}}", "").replace(/\s{2,}/g, " ").trim();
    }
  }
  fs.writeFileSync(file, JSON.stringify(json, null, 2) + "\n");
}

const htmlPath = path.join(root, "index.html");
const $ = cheerio.load(fs.readFileSync(htmlPath, "utf8"), { decodeEntities: false });
const main = $("#main");
const hero = main.children(".hero").first();
if (!$("#reviews-hero-link").length) {
  hero.find(".hero-content").append(
    '<p class="hero-reviews-link"><a id="reviews-hero-link" href="#reviews" data-i18n="reviews_hero_link"></a></p>'
  );
}
const order = [
  "#apartments",
  "#why-us",
  "#reviews",
  "#location",
  "#services",
  "#tours",
  "#payment-methods",
  "#faq",
  "#contact",
  "#gallery",
  "#amenities",
];
$("#prices").remove();
const nodes = [];
for (const sel of order) {
  const el = main.children(sel);
  if (el.length) nodes.push(el);
}
for (const el of nodes) main.append(el);

$("#tours .tour-card-wrap").each((i, el) => {
  if (i === 0) return;
  $(el).find(".tour-hero-gallery, .tour-lb-anchors").remove();
});

const footerNote = $(".footer-lang-note");
if (footerNote.length && !$(".footer-langs").length) {
  footerNote.before(
    '<nav class="footer-langs" aria-label="Languages"><a href="/az/">AZ</a> <a href="/">EN</a> <a href="/ru/">RU</a> <a href="/tr/">TR</a></nav>'
  );
}

fs.writeFileSync(htmlPath, $.html());
console.log("locales + homepage structure updated");
