import fs from "node:fs";

const ids = {
  avia: "apt_card_blurb_avia",
  bina: "apt_card_blurb_bina",
  layover: "apt_card_blurb_layover",
  "premium-villa-2-bedroom": "apt_card_blurb_premium_villa_2bed",
  "airport-family-apartment-2-bedroom": "apt_card_blurb_airport_family_2br",
  horizon: "apt_card_blurb_horizon",
};

for (const lang of ["en", "az", "ru", "tr"]) {
  const p = `locales/${lang}.json`;
  const j = JSON.parse(fs.readFileSync(p, "utf8"));
  for (const [id, cardKey] of Object.entries(ids)) {
    j[`apt_detail_desc_${id}`] = j[cardKey];
  }
  let blob = JSON.stringify(j);
  const pairs = [
    ["бесплатный трансфер", "условия трансфера в WhatsApp"],
    ["бесплатная подача", "трансфер по условиям WhatsApp"],
    ["complimentary", ""],
    ["pulsuz transfer", "transfer şərtləri WhatsApp-da"],
    ["Pulsuz transfer", "Transfer şərtləri WhatsApp-da"],
    ["ücretsiz transfer", "transfer koşulları WhatsApp-da"],
    ["Ücretsiz transfer", "Transfer koşulları WhatsApp-da"],
  ];
  for (const [a, b] of pairs) blob = blob.split(a).join(b);
  fs.writeFileSync(p, JSON.stringify(JSON.parse(blob), null, 2) + "\n");
}
console.log("synced");
