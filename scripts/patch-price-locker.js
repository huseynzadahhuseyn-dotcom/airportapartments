const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "locales");

function patch(file, overlay) {
  const p = path.join(root, file);
  const j = JSON.parse(fs.readFileSync(p, "utf8"));
  Object.assign(j, overlay);
  fs.writeFileSync(p, JSON.stringify(j, null, 2) + "\n");
}

patch("az.json", {
  meta_description:
    "Apartments Near Baku Airport — mənzil qiymətləri 50 manatdan (50 AZN). Pulsuz transfer, locker storage, GYD-yə 5 dəq. WhatsApp +994506581718.",
  nav_luggage: "Locker storage",
  hero_price_chip: "Qiymətlər 50 manatdan (AZN) başlayır",
  hero_subtitle:
    "Apartments Near Baku Airport — Bakıda, Azərbaycanda qısamüddətli kirayə: studiya, ailə mənzilləri və villa, Heydər Əliyev Beynəlxalq Hava Limanına (GYD) təxminən 5 dəqiqə. Evlərin qiyməti 50 manatdan (50 AZN) başlayır (1 nəfər). Pulsuz hava limanı transferi və locker storage (bağaj saxlama). Bron: WhatsApp +994 50 658 17 18 (ən yaxşı qiymət) və ya Airbnb/Booking. Dillər: Azərbaycan, İngilis, Rus, Türk.",
  hero_badge_price: "Qiymətlər 50 manatdan başlayır",
  hero_badge_locker: "Locker storage mövcuddur",
  prices_section_title: "Qiymətlər — 50 manatdan başlayır",
  prices_section_intro:
    "<strong>Apartments Near Baku Airport</strong> — mənzil qiymətləri <strong>1 nəfər üçün gecəlik 50 manatdan (50 AZN)</strong> başlayır. GYD yaxınlığında şəffaf günlük kirayə.",
  prices_from_banner:
    "<strong>Evlərin qiyməti 50 manatdan başlayır</strong> · <strong>50 AZN / gecə</strong> · təqribi <strong>$30 USD</strong> / <strong>€28 EUR</strong>",
  prices_row_1p_rate: "50 manatdan (50 AZN)",
  prices_note:
    "Mənzil qiymətləri <strong>50 manatdan (AZN)</strong> başlayır. Yekun qiymət tarix və qonaq sayından asılıdır. Pulsuz transfer və <strong>locker storage</strong> mövcuddur. Ən yaxşı qiymət — WhatsApp.",
  svc_luggage_title: "Locker storage",
  svc_luggage_desc:
    "Bakı hava limanı yaxınlığında locker storage (bağaj saxlama) — uçuşdan əvvəl/sonra və ya şəhər turu zamanı çantalarınızı təhlükəsiz saxlayın. Mövcudluq və qiymət üçün WhatsApp.",
  wa_svc_luggage:
    "Salam 👋\n\nBakı hava limanı (GYD) yaxınlığında locker storage (bağaj saxlama) lazımdır.\n\nTarixlər / uçuş vaxtı:\nÇanta sayı:\n\nZəhmət olmasa mövcudluq və qiyməti WhatsApp-da təsdiqləyin.\n\nTəşəkkür edirəm.",
  book_preview_intro:
    "GYD-yə ~5 dəqiqə: studiya, ailə mənzili və ya villa. <strong>Evlərin qiyməti 50 manatdan başlayır</strong> (1 nəfər). <strong>Pulsuz transfer</strong> + <strong>locker storage</strong>. Ən yaxşı qiymət — WhatsApp.",
  why_benefit_7: "Mənzil qiymətləri <strong>50 manatdan (50 AZN) / gecə</strong>",
  why_benefit_8: "<strong>Locker storage</strong> (bağaj saxlama) hava limanı yaxınlığında",
  faq_a3:
    "Mənzil qiymətləri <strong>1 nəfər üçün gecəlik 50 manatdan (50 AZN)</strong> başlayır (təqribi $30 / €28). 2 nəfər, ailə mənzili və villa üçün WhatsApp-da soruşun. Locker storage da mövcuddur.",
  apartments_section_intro:
    "<strong>Apartments Near Baku Airport</strong> — GYD yaxınlığında studiya, ailə mənzili və villa (~5 dəq). <strong>Evlərin qiyməti 50 manatdan (50 AZN) başlayır</strong>. <strong>Pulsuz transfer</strong> və <strong>locker storage</strong>. WhatsApp +994 50 658 17 18. Baxın: <a href=\"#prices\">qiymətlər</a>, <a href=\"#svc-luggage\">locker storage</a>, <a href=\"#tours\">turlar</a>.",
});

patch("ru.json", {
  meta_description:
    "Apartments Near Baku Airport — цены от 50 манат (50 AZN)/ночь. Бесплатный трансфер, locker storage, 5 мин до GYD. WhatsApp +994506581718.",
  nav_luggage: "Locker storage",
  hero_price_chip: "Цены от 50 манат (AZN) / ночь",
  hero_subtitle:
    "Apartments Near Baku Airport — посуточная аренда в Баку, Азербайджан: студии, семейные апартаменты и вилла примерно в 5 минутах от аэропорта Гейдара Алиева (GYD). Цены на квартиры начинаются от 50 манат (50 AZN) за ночь за 1 человека. Бесплатный трансфер и locker storage (камера хранения багажа). WhatsApp +994 50 658 17 18 (лучшая цена) или Airbnb/Booking. Языки: азербайджанский, английский, русский, турецкий.",
  hero_badge_price: "Цены от 50 манат",
  hero_badge_locker: "Есть locker storage",
  prices_section_title: "Цены — от 50 манат (AZN)",
  prices_section_intro:
    "У <strong>Apartments Near Baku Airport</strong> цены на квартиры <strong>начинаются от 50 манат (50 AZN) за ночь</strong> за одного гостя.",
  prices_from_banner:
    "<strong>Цены на квартиры от 50 манат</strong> · <strong>50 AZN / ночь</strong> · примерно <strong>$30 USD</strong> / <strong>€28 EUR</strong>",
  prices_row_1p_rate: "От 50 манат (50 AZN)",
  prices_note:
    "Цены начинаются от <strong>50 манат (AZN)</strong>. Итог зависит от дат и гостей. Бесплатный трансфер и <strong>locker storage</strong> доступны. Лучшая цена — WhatsApp.",
  svc_luggage_title: "Locker storage",
  svc_luggage_desc:
    "Locker storage (камера хранения багажа) у аэропорта Баку — оставьте сумки до/после рейса или на время экскурсии. Наличие и цену уточняйте в WhatsApp.",
  wa_svc_luggage:
    "Здравствуйте 👋\n\nНужен locker storage (хранение багажа) у аэропорта Баку (GYD).\n\nДаты / время рейса:\nЧисло сумок:\n\nПодтвердите наличие и цену в WhatsApp.\n\nСпасибо.",
  book_preview_intro:
    "Студия, семейная квартира или вилла ~5 мин от GYD. <strong>Цены от 50 манат</strong> (1 человек). <strong>Бесплатный трансфер</strong> + <strong>locker storage</strong>. Лучшая цена — WhatsApp.",
  why_benefit_7: "Цены на квартиры <strong>от 50 манат (50 AZN) / ночь</strong>",
  why_benefit_8: "<strong>Locker storage</strong> (хранение багажа) у аэропорта",
  faq_a3:
    "Цены на квартиры <strong>начинаются от 50 манат (50 AZN) за ночь за 1 человека</strong> (примерно $30 / €28). Для 2 гостей, семьи и виллы — спросите в WhatsApp. Также доступен locker storage.",
  apartments_section_intro:
    "<strong>Apartments Near Baku Airport</strong> — студии, семейные квартиры и вилла у GYD (~5 мин). <strong>Цены от 50 манат (50 AZN) за ночь</strong>. <strong>Бесплатный трансфер</strong> и <strong>locker storage</strong>. WhatsApp +994 50 658 17 18. См. <a href=\"#prices\">цены</a>, <a href=\"#svc-luggage\">locker storage</a>, <a href=\"#tours\">туры</a>.",
});

patch("tr.json", {
  meta_description:
    "Apartments Near Baku Airport — daire fiyatları 50 manat (50 AZN)'den. Ücretsiz transfer, locker storage, GYD'ye 5 dk. WhatsApp +994506581718.",
  nav_luggage: "Locker storage",
  hero_price_chip: "Fiyatlar 50 manat (AZN)'den başlar",
  hero_subtitle:
    "Apartments Near Baku Airport — Bakü, Azerbaycan'da kısa süreli kiralık: stüdyo, aile daireleri ve villa, Haydar Aliyev Havalimanı'na (GYD) yaklaşık 5 dakika. Daire fiyatları gecelik 50 manat (50 AZN)'den başlar (1 kişi). Ücretsiz havalimanı transferi ve locker storage (bagaj dolabı). WhatsApp +994 50 658 17 18 (en iyi fiyat) veya Airbnb/Booking. Diller: Azerbaycan, İngilizce, Rusça, Türkçe.",
  hero_badge_price: "Fiyatlar 50 manat'tan",
  hero_badge_locker: "Locker storage mevcut",
  prices_section_title: "Fiyatlar — 50 manat (AZN)'den",
  prices_section_intro:
    "<strong>Apartments Near Baku Airport</strong> — daire fiyatları <strong>1 kişi için gecelik 50 manat (50 AZN)'den</strong> başlar.",
  prices_from_banner:
    "<strong>Daire fiyatları 50 manat'tan başlar</strong> · <strong>50 AZN / gece</strong> · yaklaşık <strong>$30 USD</strong> / <strong>€28 EUR</strong>",
  prices_row_1p_rate: "50 manat'tan (50 AZN)",
  prices_note:
    "Daire fiyatları <strong>50 manat (AZN)'den</strong> başlar. Nihai fiyat tarih ve misafire göre değişir. Ücretsiz transfer ve <strong>locker storage</strong> mevcut. En iyi fiyat — WhatsApp.",
  svc_luggage_title: "Locker storage",
  svc_luggage_desc:
    "Bakü havalimanı yakınında locker storage (bagaj dolabı) — uçuş öncesi/sonrası veya tur sırasında çantalarınızı güvenle bırakın. Müsaitlik ve fiyat için WhatsApp.",
  wa_svc_luggage:
    "Merhaba 👋\n\nBakü Havalimanı (GYD) yakınında locker storage (bagaj dolabı) istiyorum.\n\nTarihler / uçuş saati:\nÇanta sayısı:\n\nLütfen müsaitlik ve ücreti WhatsApp'tan teyit edin.\n\nTeşekkürler.",
  book_preview_intro:
    "GYD'ye ~5 dk: stüdyo, aile dairesi veya villa. <strong>Fiyatlar 50 manat'tan başlar</strong> (1 kişi). <strong>Ücretsiz transfer</strong> + <strong>locker storage</strong>. En iyi fiyat — WhatsApp.",
  why_benefit_7: "Daire fiyatları <strong>50 manat (50 AZN) / gece</strong>'den",
  why_benefit_8: "<strong>Locker storage</strong> (bagaj dolabı) havalimanı yakınında",
  faq_a3:
    "Daire fiyatları <strong>1 kişi için gecelik 50 manat (50 AZN)'den</strong> başlar (yaklaşık $30 / €28). 2 kişi, aile dairesi ve villa için WhatsApp'tan sorun. Locker storage de mevcuttur.",
  apartments_section_intro:
    "<strong>Apartments Near Baku Airport</strong> — GYD yakını stüdyo, aile dairesi ve villa (~5 dk). <strong>Fiyatlar 50 manat (50 AZN)'den başlar</strong>. <strong>Ücretsiz transfer</strong> ve <strong>locker storage</strong>. WhatsApp +994 50 658 17 18. Bakın: <a href=\"#prices\">fiyatlar</a>, <a href=\"#svc-luggage\">locker storage</a>, <a href=\"#tours\">turlar</a>.",
});

console.log("AZ/RU/TR price + locker patched");
