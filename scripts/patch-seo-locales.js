/**
 * Patch EN SEO copy keys, then overlay AZ/RU/TR translations for critical keys.
 * Run: node scripts/patch-seo-locales.js
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "locales");

function read(name) {
  return JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
}
function write(name, obj) {
  fs.writeFileSync(path.join(root, name), JSON.stringify(obj, null, 2) + "\n");
}

const oldPolicy =
  "Airport transfer is available at an additional cost. Complimentary airport transfer may be available for eligible bookings. Please contact us via WhatsApp to confirm.";
const newPolicyShort =
  "Free airport pickup / transfer included—share your flight details on WhatsApp.";

const en = read("en.json");
for (const k of Object.keys(en)) {
  if (typeof en[k] === "string" && en[k].includes(oldPolicy)) {
    en[k] = en[k].split(oldPolicy).join(newPolicyShort);
  }
}

Object.assign(en, {
  tours_premium_eyebrow: "Baku tours · Private & personalized · Near GYD",
  tours_feat_pickup: "GYD airport or hotel pickup available",
  tours_feat_driver_lang: "Guides in Azerbaijani, English, Russian & Turkish",
  tours_stops_heading: "Popular places on private Baku tours",
  tours_stop_1: "Old City (Icherisheher)",
  tours_stop_2: "Ateshgah Fire Temple",
  tours_stop_3: "Gala open-air museum",
  tours_stop_4: "Mardakan",
  tours_stop_5: "Absheron Peninsula highlights",
  book_section_title: "Apartments near Baku Airport — book your stay",
  book_preview_intro:
    "Choose a studio, family apartment or villa about 5 minutes from GYD. <strong>From 50 AZN/night</strong> for 1 person. <strong>Free airport transfer</strong>. <strong>Book direct via WhatsApp (best price)</strong> or on Airbnb/Booking.",
  book_highlight_airport: "5 minutes from Baku Airport (GYD)",
  book_highlight_transfer: "Free airport pickup / transfer",
  book_highlight_checkin: "Late-night arrivals welcome — message us",
  book_highlight_direct: "Book direct via WhatsApp (best price)",
  svc_airport_transfer_title: "Free airport transfer",
  svc_airport_transfer_desc:
    "Free airport pickup and drop-off around your flight times. Share flight number and arrival on WhatsApp. Vehicles for up to 25 passengers are available as a service category subject to vehicle availability.",
  wa_svc_transfer:
    "Hello 👋\n\nI need free airport transfer near Baku Airport (GYD).\n\nFlight number / arrival time:\nPick-up or drop-off:\nNumber of passengers:\n\nPlease confirm pickup details on WhatsApp.\n\nThank you.",
  reviews_title: "Guest reviews",
  reviews_trusted: "Real guest feedback will appear here",
  reviews_placeholder_note:
    "Review placeholders only — replace each card with a real guest review when ready. Do not publish invented quotes.",
  review_slot_1_title: "Guest review slot 1",
  review_slot_2_title: "Guest review slot 2",
  review_slot_3_title: "Guest review slot 3",
  review_1: "[Add your real guest review text here]",
  review_1_meta: "[Guest name · source]",
  review_2: "[Add your real guest review text here]",
  review_2_meta: "[Guest name · source]",
  review_3: "[Add your real guest review text here]",
  review_3_meta: "[Guest name · source]",
  review_4: "[Add your real guest review text here]",
  review_4_meta: "[Guest name · source]",
  review_5: "[Add your real guest review text here]",
  review_5_meta: "[Guest name · source]",
  location_title: "Location near Heydar Aliyev Airport",
  location_lead:
    "Our apartments sit about <strong>5 minutes</strong> from <strong>Heydar Aliyev International Airport (GYD)</strong> in Baku, Azerbaijan—ideal for a Baku airport transit stay or overnight stay before an early flight.",
  location_ben1: "Short ride to the terminal with free airport transfer",
  location_ben2: "Quiet short-term rental base away from downtown traffic",
  location_ben3: "Easy start for Absheron and Baku tours the next day",
  contact_title: "Contact & reservations",
  contact_p1:
    "Message WhatsApp +994 50 658 17 18 for the best direct price, free transfer timing, and apartment availability. Telegram: t.me/apartamentnearbaku. Email: info@apartmentsnearbakuairport.com. Languages: Azerbaijani, English, Russian, Turkish.",
  faq_section_title: "Frequently asked questions",
  faq_section_intro:
    "Answers about apartments near Baku Airport, free transfer, prices from 50 AZN, check-in and Baku tours.",
  faq_q1: "How far are the apartments from Baku Airport?",
  faq_a1:
    "About <strong>5 minutes by car</strong> to Heydar Aliyev International Airport (GYD) under normal traffic.",
  faq_q2: "Is the airport transfer free?",
  faq_a2:
    "Yes. <strong>Free airport pickup / transfer</strong> is included. Send your flight number and arrival time on WhatsApp so we can meet you.",
  faq_q3: "What is the price per night?",
  faq_a3:
    "Rates start <strong>from 50 AZN per night for 1 person</strong> (approx. from $30 USD / €28 EUR). For 2 people, family apartments and the villa, ask for the price on WhatsApp.",
  faq_q4: "What is the check-in time?",
  faq_a4:
    "Flexible check-in is possible around flight schedules. Tell us your landing time on WhatsApp and we will confirm the exact window for your apartment.",
  faq_q5: "Do you accept late-night arrivals?",
  faq_a5:
    "Yes—many guests arrive late at GYD. Message us in advance so we arrange free pickup and a smooth late check-in.",
  faq_q6: "Is parking available?",
  faq_a6:
    "Parking is available for most stays—ask for the exact spot when you book your short-term rental near Baku Airport.",
  faq_q7: "Are Baku tours available?",
  faq_a7:
    'Yes. Book private Baku tours with <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia</a> (Old City, Ateshgah, Gala, Mardakan, Absheron). You can also see vehicle options on this page.',
  faq_q8: "How do I book—WhatsApp or Airbnb/Booking?",
  faq_a8:
    "<strong>Book direct via WhatsApp (best price)</strong> at +994 50 658 17 18, or reserve the same apartments on Airbnb/Booking if you prefer those platforms.",
  listing_highlight_transfer: "Free airport transfer",
  apt_badge_free_transfer: "Free airport transfer",
});

write("en.json", en);

const azOverlay = {
  meta_description:
    "Bakı hava limanı yaxınlığında mənzillər 50 AZN-dən. Pulsuz transfer, GYD-yə 5 dəq. Birbaşa WhatsApp (ən yaxşı qiymət) və ya Airbnb/Booking.",
  page_title: "Bakı hava limanı mənzilləri 50 AZN-dən | Pulsuz transfer",
  hero_price_chip: "Gecəlik 50 AZN-dən",
  hero_title:
    "Bakı hava limanı yaxınlığında mənzillər – gecəlik 50 AZN-dən, pulsuz transfer",
  hero_subtitle:
    "Heydər Əliyev Beynəlxalq Hava Limanına (GYD) təxminən 5 dəqiqəlik məsafədə studiya, ailə mənzilləri və villa. Pulsuz hava limanı transferi. Ən yaxşı qiymət üçün birbaşa WhatsApp, və ya Airbnb/Booking. Dillər: Azərbaycan, İngilis, Rus, Türk.",
  hero_badge_pickup: "Pulsuz hava limanı qarşılama / transfer",
  hero_badge_price: "Gecəlik 50 AZN-dən",
  hero_badge_airport: "Bakı hava limanına 5 dəq",
  hero_badge_response: "WhatsApp-da tez cavab",
  transfer_policy:
    "Pulsuz hava limanı qarşılama / transfer qonaqlığa daxildir. Reys nömrəsi və gəliş vaxtını WhatsApp-da yazın.",
  prices_section_title: "Qiymətlər",
  prices_section_intro:
    "<strong>Bakı hava limanı yanında mənzil</strong> üçün şəffaf qiymətlər. Başlanğıc qiymət 1 nəfər üçün studiya/qısa müddətli kirayədir.",
  prices_from_banner:
    "<strong>Gecəlik 50 AZN-dən</strong> · təqribi <strong>$30 USD</strong> / <strong>€28 EUR</strong> (məzənnə dəyişə bilər)",
  prices_table_a11y: "Bakı hava limanı mənzil qiymət cədvəli",
  prices_col_option: "Seçim",
  prices_col_rate: "Gecəlik qiymət",
  prices_row_1p: "1 nəfər (studiya / mənzil)",
  prices_row_1p_rate: "50 AZN-dən",
  prices_row_2p: "2 nəfər",
  prices_row_family: "Ailə mənzili",
  prices_row_villa: "Bakı hava limanı yaxınlığında villa",
  prices_row_ask: "Qiyməti WhatsApp-da soruşun",
  prices_note:
    "Yekun qiymət tarix, qonaq sayı və mənzildən asılıdır. <strong>Birbaşa WhatsApp (ən yaxşı qiymət)</strong> və ya Airbnb/Booking. Pulsuz transfer daxildir.",
  prices_cta_whatsapp: "Qiyməti WhatsApp-da soruş",
  tours_section_title: "Bakı turları və ekskursiyalar",
  tours_section_intro:
    'Hava limanı qonaqlığınızı özəl <strong>Bakı turları</strong> ilə birləşdirin: İçərişəhər, Atəşgah, Qala muzeyi, Mərdəkan, Abşeron. Tam bron: <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia ilə özəl Bakı turlarını bron edin</a>.',
  tours_bakulandia_intro:
    'GYD-yə gəldikdən sonra şəhər və ya Abşeron turu istəyirsiniz? <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia ilə özəl Bakı turlarını bron edin</a>.',
  tours_view_bakulandia: "Turlara bax",
  why_section_title: "Niyə Bakı hava limanı yaxınlığında mənzil",
  book_section_title: "Bakı hava limanı yaxınlığında mənzillər — bron",
  book_preview_intro:
    "GYD-yə ~5 dəqiqə: studiya, ailə mənzili və ya villa. <strong>1 nəfər 50 AZN-dən</strong>. <strong>Pulsuz transfer</strong>. <strong>Birbaşa WhatsApp (ən yaxşı qiymət)</strong> və ya Airbnb/Booking.",
  book_highlight_transfer: "Pulsuz hava limanı transferi",
  faq_q1: "Mənzillər hava limanından nə qədər uzaqdır?",
  faq_a1:
    "Normal hərəkətdə Heydər Əliyev Beynəlxalq Hava Limanına (GYD) avtomobillə təxminən <strong>5 dəqiqə</strong>.",
  faq_q2: "Transfer pulsuzdur?",
  faq_a2:
    "Bəli. <strong>Pulsuz hava limanı qarşılama / transfer</strong> daxildir. Reys və gəliş vaxtını WhatsApp-da yazın.",
  faq_q3: "Gecəlik qiymət nə qədərdir?",
  faq_a3:
    "<strong>1 nəfər üçün 50 AZN-dən</strong> (təqribi $30 / €28). 2 nəfər, ailə mənzili və villa üçün WhatsApp-da soruşun.",
  faq_q4: "Giriş (check-in) vaxtı nədir?",
  faq_a4:
    "Uçuş cədvəlinə uyğun çevik giriş mümkündür — WhatsApp-da gəliş vaxtını yazın.",
  faq_q5: "Gecə gəliş qəbul edirsiniz?",
  faq_a5:
    "Bəli. Əvvəlcədən yazın ki, pulsuz qarşılama və gec giriş təşkil edək.",
  faq_q6: "Parking var?",
  faq_a6:
    "Əksər qonaqlıqlarda parking mümkündür — bron zamanı dəqiq yeri soruşun.",
  faq_q7: "Bakı turları varmı?",
  faq_a7:
    'Bəli. <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia</a> ilə özəl turlar (İçərişəhər, Atəşgah, Qala, Mərdəkan, Abşeron).',
  faq_q8: "Necə bron edim — WhatsApp və ya Airbnb/Booking?",
  faq_a8:
    "<strong>Ən yaxşı qiymət üçün birbaşa WhatsApp</strong> (+994 50 658 17 18) və ya Airbnb/Booking.",
  reviews_placeholder_note:
    "Yalnız yer tutucu — hər karta real qonaq rəyi əlavə edin. Uydurma rəy yazmayın.",
  review_1: "[Real qonaq rəyini bura yazın]",
  review_1_meta: "[Ad · mənbə]",
  review_2: "[Real qonaq rəyini bura yazın]",
  review_2_meta: "[Ad · mənbə]",
  review_3: "[Real qonaq rəyini bura yazın]",
  review_3_meta: "[Ad · mənbə]",
  location_title: "Heydər Əliyev hava limanı yaxınlığında yerləşmə",
  contact_p1:
    "Ən yaxşı qiymət və pulsuz transfer üçün WhatsApp: +994 50 658 17 18. Telegram: t.me/apartamentnearbaku. E-poçt: info@apartmentsnearbakuairport.com. Dillər: Azərbaycan, İngilis, Rus, Türk.",
};

const ruOverlay = {
  meta_description:
    "Квартиры возле аэропорта Баку от 50 AZN/ночь. Бесплатный трансфер, 5 мин до GYD. Прямое бронирование в WhatsApp (лучшая цена) или Airbnb/Booking.",
  page_title: "Квартиры у аэропорта Баку от 50 AZN | Бесплатный трансфер",
  hero_price_chip: "От 50 AZN / ночь",
  hero_title:
    "Квартиры возле аэропорта Баку – от 50 AZN/ночь, бесплатный трансфер",
  hero_subtitle:
    "Посуточные квартиры, студии, семейные апартаменты и вилла примерно в 5 минутах от аэропорта имени Гейдара Алиева (GYD). Бесплатный трансфер. Лучшая цена — напрямую в WhatsApp; также Airbnb/Booking. Языки: азербайджанский, английский, русский, турецкий.",
  hero_badge_pickup: "Бесплатная встреча / трансфер из аэропорта",
  hero_badge_price: "От 50 AZN / ночь",
  hero_badge_airport: "5 мин до аэропорта Баку (GYD)",
  hero_badge_response: "Быстрый ответ в WhatsApp",
  transfer_policy:
    "Бесплатная встреча / трансфер из аэропорта включены. Пришлите номер рейса и время прилёта в WhatsApp.",
  prices_section_title: "Цены",
  prices_section_intro:
    "Прозрачные тарифы на <strong>жильё рядом с аэропортом Гейдара Алиева</strong>. Стартовая цена — для 1 гостя в студии/посуточной квартире.",
  prices_from_banner:
    "<strong>От 50 AZN / ночь</strong> · примерно от <strong>$30 USD</strong> / <strong>€28 EUR</strong> (курс меняется)",
  prices_table_a11y: "Таблица цен квартир у аэропорта Баку",
  prices_col_option: "Вариант",
  prices_col_rate: "Цена за ночь",
  prices_row_1p: "1 человек (студия / квартира)",
  prices_row_1p_rate: "От 50 AZN",
  prices_row_2p: "2 человека",
  prices_row_family: "Семейная квартира",
  prices_row_villa: "Вилла у аэропорта Баку",
  prices_row_ask: "Уточните цену в WhatsApp",
  prices_note:
    "Итог зависит от дат, гостей и объекта. <strong>Прямое бронирование в WhatsApp (лучшая цена)</strong> или Airbnb/Booking. Бесплатный трансфер включён.",
  prices_cta_whatsapp: "Узнать цену в WhatsApp",
  tours_section_title: "Туры и экскурсии по Баку",
  tours_section_intro:
    'Добавьте к остановке у аэропорта частные <strong>туры по Баку</strong>: Старый город (Ичеришехер), Атешгях, музей Гала, Мардакян, Абшерон. Бронирование: <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">частные туры по Баку с Bakulandia</a>.',
  tours_bakulandia_intro:
    'Нужна экскурсия после прилёта в GYD? <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Забронируйте частные туры по Баку с Bakulandia</a>.',
  tours_view_bakulandia: "Смотреть туры",
  why_section_title: "Почему квартиры возле аэропорта Баку",
  book_section_title: "Квартиры возле аэропорта Баку — бронь",
  book_preview_intro:
    "Студия, семейная квартира или вилла ~5 минут от GYD. <strong>От 50 AZN/ночь</strong> за 1 человека. <strong>Бесплатный трансфер</strong>. <strong>WhatsApp (лучшая цена)</strong> или Airbnb/Booking.",
  book_highlight_transfer: "Бесплатный трансфер из аэропорта",
  faq_q1: "Как далеко квартиры от аэропорта Баку?",
  faq_a1:
    "Около <strong>5 минут на машине</strong> до аэропорта имени Гейдара Алиева (GYD).",
  faq_q2: "Трансфер бесплатный?",
  faq_a2:
    "Да. <strong>Бесплатная встреча / трансфер</strong> включены. Пришлите рейс и время в WhatsApp.",
  faq_q3: "Какая цена за ночь?",
  faq_a3:
    "От <strong>50 AZN за ночь для 1 человека</strong> (примерно $30 / €28). Для 2 гостей, семьи и виллы — спросите в WhatsApp.",
  faq_q4: "Какое время заезда?",
  faq_a4:
    "Гибкий заезд под рейс — напишите время прилёта в WhatsApp.",
  faq_q5: "Принимаете поздние прилёты?",
  faq_a5:
    "Да. Напишите заранее — организуем бесплатную встречу и поздний заезд.",
  faq_q6: "Есть парковка?",
  faq_a6:
    "Парковка доступна для большинства броней — уточните место при бронировании.",
  faq_q7: "Есть туры по Баку?",
  faq_a7:
    'Да. Частные туры с <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia</a> (Старый город, Атешгях, Гала, Мардакян, Абшерон).',
  faq_q8: "Как бронировать — WhatsApp или Airbnb/Booking?",
  faq_a8:
    "<strong>Лучшая цена — напрямую в WhatsApp</strong> +994 50 658 17 18, либо Airbnb/Booking.",
  reviews_placeholder_note:
    "Только заготовки — вставьте реальные отзывы гостей. Не публикуйте выдуманные цитаты.",
  review_1: "[Вставьте реальный отзыв гостя]",
  review_1_meta: "[Имя · источник]",
  review_2: "[Вставьте реальный отзыв гостя]",
  review_2_meta: "[Имя · источник]",
  review_3: "[Вставьте реальный отзыв гостя]",
  review_3_meta: "[Имя · источник]",
  location_title: "Расположение у аэропорта Гейдара Алиева",
  contact_p1:
    "WhatsApp +994 50 658 17 18 — лучшая прямая цена и бесплатный трансфер. Telegram: t.me/apartamentnearbaku. Email: info@apartmentsnearbakuairport.com. Языки: азербайджанский, английский, русский, турецкий.",
};

const trOverlay = {
  meta_description:
    "Bakü havalimanı yakınında daireler gecelik 50 AZN'den. Ücretsiz transfer, GYD'ye 5 dk. WhatsApp ile doğrudan (en iyi fiyat) veya Airbnb/Booking.",
  page_title: "Bakü havalimanı daireleri 50 AZN'den | Ücretsiz transfer",
  hero_price_chip: "Gecelik 50 AZN'den",
  hero_title:
    "Bakü havalimanı yakınında daireler – gecelik 50 AZN'den, ücretsiz transfer",
  hero_subtitle:
    "Haydar Aliyev Uluslararası Havalimanı'na (GYD) yaklaşık 5 dakika: stüdyo, aile daireleri ve villa. Ücretsiz havalimanı transferi. En iyi fiyat için WhatsApp; veya Airbnb/Booking. Diller: Azerbaycan, İngilizce, Rusça, Türkçe.",
  hero_badge_pickup: "Ücretsiz havalimanı karşılama / transfer",
  hero_badge_price: "Gecelik 50 AZN'den",
  hero_badge_airport: "Bakü havalimanına 5 dk",
  hero_badge_response: "Hızlı WhatsApp yanıtı",
  transfer_policy:
    "Ücretsiz havalimanı karşılama / transfer konaklamaya dahildir. Uçuş no ve varış saatini WhatsApp'tan yazın.",
  prices_section_title: "Fiyatlar",
  prices_section_intro:
    "<strong>Bakü havalimanı yakınında daire</strong> için şeffaf fiyatlar. Başlangıç fiyatı 1 kişi için stüdyo/günlük kiralıktır.",
  prices_from_banner:
    "<strong>Gecelik 50 AZN'den</strong> · yaklaşık <strong>$30 USD</strong> / <strong>€28 EUR</strong> (kur değişebilir)",
  prices_table_a11y: "Bakü havalimanı daire fiyat tablosu",
  prices_col_option: "Seçenek",
  prices_col_rate: "Gecelik ücret",
  prices_row_1p: "1 kişi (stüdyo / daire)",
  prices_row_1p_rate: "50 AZN'den",
  prices_row_2p: "2 kişi",
  prices_row_family: "Aile dairesi",
  prices_row_villa: "Bakü havalimanı yakınında villa",
  prices_row_ask: "Fiyatı WhatsApp'tan sorun",
  prices_note:
    "Nihai fiyat tarih, misafir ve daireye göre değişir. <strong>WhatsApp ile doğrudan (en iyi fiyat)</strong> veya Airbnb/Booking. Ücretsiz transfer dahil.",
  prices_cta_whatsapp: "Fiyatı WhatsApp'tan sorun",
  tours_section_title: "Bakü turları ve geziler",
  tours_section_intro:
    'Havalimanı konaklamanıza özel <strong>Bakü turları</strong> ekleyin: İçerişehir, Ateşgah, Gala müzesi, Merdekan, Abşeron. Rezervasyon: <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia ile özel Bakü turlarını rezervasyon yapın</a>.',
  tours_bakulandia_intro:
    'GYD varışından sonra şehir veya Abşeron turu ister misiniz? <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia ile özel Bakü turlarını rezervasyon yapın</a>.',
  tours_view_bakulandia: "Turları gör",
  why_section_title: "Neden Bakü havalimanı yakınında daire",
  book_section_title: "Bakü havalimanı yakınında daireler — rezervasyon",
  book_preview_intro:
    "GYD'ye ~5 dk: stüdyo, aile dairesi veya villa. <strong>1 kişi 50 AZN'den</strong>. <strong>Ücretsiz transfer</strong>. <strong>WhatsApp (en iyi fiyat)</strong> veya Airbnb/Booking.",
  book_highlight_transfer: "Ücretsiz havalimanı transferi",
  faq_q1: "Daireler Bakü havalimanına ne kadar uzak?",
  faq_a1:
    "Normal trafikte Haydar Aliyev Uluslararası Havalimanı'na (GYD) arabayla yaklaşık <strong>5 dakika</strong>.",
  faq_q2: "Transfer ücretsiz mi?",
  faq_a2:
    "Evet. <strong>Ücretsiz havalimanı karşılama / transfer</strong> dahildir. Uçuş ve varış saatini WhatsApp'tan yazın.",
  faq_q3: "Gecelik fiyat nedir?",
  faq_a3:
    "<strong>1 kişi için gecelik 50 AZN'den</strong> (yaklaşık $30 / €28). 2 kişi, aile dairesi ve villa için WhatsApp'tan sorun.",
  faq_q4: "Giriş (check-in) saati nedir?",
  faq_a4:
    "Uçuşunuza göre esnek giriş mümkün — varış saatini WhatsApp'tan yazın.",
  faq_q5: "Gece varış kabul ediyor musunuz?",
  faq_a5:
    "Evet. Önceden yazın; ücretsiz karşılama ve geç giriş ayarlayalım.",
  faq_q6: "Otopark var mı?",
  faq_a6:
    "Çoğu konaklamada otopark mümkündür — rezervasyonda tam yeri sorun.",
  faq_q7: "Bakü turları var mı?",
  faq_a7:
    'Evet. <a href="https://bakulandia.com" target="_blank" rel="noopener noreferrer">Bakulandia</a> ile özel turlar (İçerişehir, Ateşgah, Gala, Merdekan, Abşeron).',
  faq_q8: "Nasıl rezervasyon — WhatsApp mı Airbnb/Booking mi?",
  faq_a8:
    "<strong>En iyi fiyat için doğrudan WhatsApp</strong> +994 50 658 17 18 veya Airbnb/Booking.",
  reviews_placeholder_note:
    "Yalnızca yer tutucu — her karta gerçek misafir yorumu ekleyin. Uydurma yorum yazmayın.",
  review_1: "[Gerçek misafir yorumunu buraya yazın]",
  review_1_meta: "[Ad · kaynak]",
  review_2: "[Gerçek misafir yorumunu buraya yazın]",
  review_2_meta: "[Ad · kaynak]",
  review_3: "[Gerçek misafir yorumunu buraya yazın]",
  review_3_meta: "[Ad · kaynak]",
  location_title: "Haydar Aliyev Havalimanı yakınında konum",
  contact_p1:
    "En iyi fiyat ve ücretsiz transfer için WhatsApp: +994 50 658 17 18. Telegram: t.me/apartamentnearbaku. E-posta: info@apartmentsnearbakuairport.com. Diller: Azerbaycan, İngilizce, Rusça, Türkçe.",
};

function applyOverlay(file, overlay) {
  const j = read(file);
  Object.assign(j, overlay);
  // Replace old paid-transfer policy strings leftover in blurbs if still English policy text
  for (const k of Object.keys(j)) {
    if (typeof j[k] === "string" && j[k].includes(oldPolicy)) {
      j[k] = j[k].split(oldPolicy).join(newPolicyShort);
    }
  }
  write(file, j);
}

applyOverlay("az.json", azOverlay);
applyOverlay("ru.json", ruOverlay);
applyOverlay("tr.json", trOverlay);

console.log("Patched en/az/ru/tr SEO locales");
