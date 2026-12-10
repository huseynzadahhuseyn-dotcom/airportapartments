const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "locales");

function patch(file, overlay) {
  const p = path.join(root, file);
  const j = JSON.parse(fs.readFileSync(p, "utf8"));
  Object.assign(j, overlay);
  fs.writeFileSync(p, JSON.stringify(j, null, 2) + "\n");
}

patch("en.json", {
  reviews_title: "Guest reviews",
  reviews_trusted: "Google rating 5.0 · 32 reviews",
  satisfaction_score: "5.0",
  satisfaction_label: "Google · 32 reviews",
  reviews_see_all_google: "See all Google reviews",
  reviews_placeholder_note: "",
  review_slot_1_title: "",
  review_slot_2_title: "",
  review_slot_3_title: "",
  review_1:
    "Close to the airport, spacious apartments, very clean. Special thanks to manager Ruslan Gasanov for help with check-in and arranging a timely airport trip with luggage for my wife!",
  review_1_meta: "andrey spolscky · Google",
  review_2:
    "We booked apartments in Baku and loved everything. Huseyn is a very decent, responsible person—he solved all our questions and helped with everything. The apartment is good, has everything you need, and they offer very tasty breakfasts and lunches. When we are in Baku again, we will definitely stay with you. Wishing you success!",
  review_2_meta: "Evgeniy · Google",
  review_3:
    "A very friendly host—he met us at the airport like an old friend! He has several apartments and let us choose the one we liked most. The apartment is in a nice courtyard with a restaurant downstairs and tasty food. Everything you need, and very convenient for connecting flights. Thank you for the hospitality!",
  review_3_meta: "Olya Millen · Google",
});

patch("ru.json", {
  reviews_title: "Отзывы гостей",
  reviews_trusted: "Рейтинг Google 5.0 · 32 отзыва",
  satisfaction_score: "5.0",
  satisfaction_label: "Google · 32 отзыва",
  reviews_see_all_google: "Все отзывы в Google",
  reviews_placeholder_note: "",
  review_slot_1_title: "",
  review_slot_2_title: "",
  review_slot_3_title: "",
  review_1:
    "Рядом с аэропортом, просторные квартиры, чисто. Отдельное большое спасибо менеджеру Руслану Гасанову за помощь с заселением и организацией своевременной поездки в аэропорт и внутри аэропорта с багажом для моей супруги!",
  review_1_meta: "andrey spolscky · Google",
  review_2:
    "Бронировали апартаменты в Баку, очень всё понравилось. Хусейн очень порядочный, ответственный человек, решил все наши вопросы, помог во всём, квартира хорошая, есть всё необходимое, предлагают завтраки, обеды, очень вкусные, будем в Баку обязательно остановимся у вас. Процветания вам.",
  review_2_meta: "Евгений · Google",
  review_3:
    "Очень дружелюбный хозяин, встретил в аэропорту как старый друг! У него несколько квартир, позволил выбрать какая больше понравится! Квартира в хорошем дворике, внизу ресторан с вкусной едой. Все есть, что нужно и очень удобно остановиться для стыковочных рейсов! Спасибо за гостеприимство!",
  review_3_meta: "Оля Миллен · Google",
});

patch("az.json", {
  reviews_title: "Qonaq rəyləri",
  reviews_trusted: "Google reytinqi 5.0 · 32 rəy",
  satisfaction_score: "5.0",
  satisfaction_label: "Google · 32 rəy",
  reviews_see_all_google: "Bütün Google rəylərinə bax",
  reviews_placeholder_note: "",
  review_slot_1_title: "",
  review_slot_2_title: "",
  review_slot_3_title: "",
  review_1:
    "Hava limanına yaxın, geniş mənzillər, təmiz. Menecer Ruslan Həsənova ayrı təşəkkür — yerləşmədə kömək etdi və həyat yoldaşım üçün baqajla vaxtında hava limanı transferini təşkil etdi!",
  review_1_meta: "andrey spolscky · Google",
  review_2:
    "Bakıda mənzil bron etdik, hər şey çox xoşumuza gəldi. Hüseyn çox düzgün və məsuliyyətli insan idi, bütün suallarımızı həll etdi, hər şeydə kömək etdi. Mənzil yaxşıdır, lazım olan hər şey var, səhər yeməyi və nahar təklif edirlər, çox dadlıdır. Bakıya gələndə mütləq yenə sizinlə qalacağıq. Uğurlar!",
  review_2_meta: "Yevgeni · Google",
  review_3:
    "Çox mehriban sahibkar — bizi hava limanında köhnə dost kimi qarşıladı! Bir neçə mənzili var, bəyəndiyimizi seçməyə icazə verdi. Mənzil gözəl həyətdədir, aşağıda dadlı yeməyi olan restoran var. Lazım olan hər şey var və tranzit reyslər üçün çox əlverişlidir. Qonaqpərvərliyə görə təşəkkür!",
  review_3_meta: "Olya Millen · Google",
});

patch("tr.json", {
  reviews_title: "Misafir yorumları",
  reviews_trusted: "Google puanı 5.0 · 32 yorum",
  satisfaction_score: "5.0",
  satisfaction_label: "Google · 32 yorum",
  reviews_see_all_google: "Tüm Google yorumlarını gör",
  reviews_placeholder_note: "",
  review_slot_1_title: "",
  review_slot_2_title: "",
  review_slot_3_title: "",
  review_1:
    "Havalimanına yakın, ferah daireler, çok temiz. Check-in ve eşim için bagajlı havalimanı transferinde yardımcı olan yönetici Ruslan Gasanov’a ayrıca teşekkürler!",
  review_1_meta: "andrey spolscky · Google",
  review_2:
    "Bakü’de daire rezervasyonu yaptık, her şey çok güzeldi. Huseyn çok dürüst ve sorumlu biri; tüm sorularımızı çözdü, her konuda yardımcı oldu. Daire iyi, ihtiyaç duyulan her şey var; kahvaltı ve öğle yemeği de çok lezzetli. Bakü’ye tekrar gelirsek mutlaka sizde kalacağız. Başarılar!",
  review_2_meta: "Evgeniy · Google",
  review_3:
    "Çok samimi bir ev sahibi — bizi havalimanında eski bir dost gibi karşıladı! Birkaç dairesi var ve beğendiğimizi seçmemize izin verdi. Daire güzel bir avluda, altta lezzetli yemekleri olan bir restoran var. Gerekli her şey mevcut ve aktarmalı uçuşlar için çok uygun. Misafirperverlik için teşekkürler!",
  review_3_meta: "Olya Millen · Google",
});

console.log("Google reviews patched into locales");
