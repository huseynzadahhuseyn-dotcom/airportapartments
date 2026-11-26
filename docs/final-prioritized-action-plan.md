# Final Prioritized Action Plan

**Project:** Apartments Near Baku Airport  
**Folder:** `C:\Users\MSI\OneDrive\Desktop\website\`  
**Live:** https://apartmentsnearbakuairport.com/  
**Status:** Proposal only — **do not implement until owner approval**  
**Based on:** `docs/apartments-audit-and-plan.md` + owner business requirements (26 Nov 2026)

---

## Business rules (locked)

| # | Rule | Implementation implication |
|---|------|----------------------------|
| 1 | WhatsApp is primary booking/comms channel | WA CTAs first visually & in copy; fix listing/tour-specific prefills |
| 2 | Main number: **+994 50 658 17 18** | Keep / standardize this number site-wide (`wa.me/994506581718`, `tel:+994506581718`) |
| 3 | Telegram remains secondary | Keep TG links; never replace WA as primary |
| 4 | **Do not change** Booking.com / Airbnb URLs until owner confirms | Freeze all OTA `href` values; still keep buttons working |
| 5 | Do not claim free airport transfer for every reservation unless verified | Soften universal “free transfer / free pickup” claims → “available / on request / confirm on WhatsApp” until verified per listing |
| 6 | Prices, occupancy, availability must stay editable | Keep single edit points (`apartment-cards-data.js`, locales, `tour-pricing.js`); document how to edit |
| 7 | Improve Google Ads landing + SEO | Homepage + apartment detail as ad-ready; robots/sitemap/schema/meta/consistency |
| 8 | Keep existing working booking links & functionality | No removal of Booking/Airbnb/WA/TG buttons that currently work |
| 9 | Mobile-friendly | QA & polish; no desktop-only layouts |
| 10 | Keep all languages (EN / AZ / RU / TR) | No language removal; fix inconsistencies in all four |

---

## Priority legend

- **P0** — Do first (trust, compliance with your rules, conversion)
- **P1** — High SEO / Ads / conversion value next
- **P2** — Polish after P0–P1
- **HOLD** — Waiting on your confirmation (no code change yet)

---

## 1. Homepage changes (`index.html` + related locales/CSS/JS)

### P0

1. **Primary CTA hierarchy**  
   - Hero and apartments block: WhatsApp = primary button; Telegram = secondary; Booking/Airbnb remain on cards but do not outrank WA.  
   - Keep float chat: WhatsApp first / visually primary; Telegram secondary.

2. **Contact consistency**  
   - Display/call/WhatsApp all use **+994 50 658 17 18** (already largely true — audit & unify any stray variants).

3. **Inventory count copy**  
   - Align all homepage intros to the real grid count (**6** cards, unless you say otherwise):  
     `hero_subtitle`, `book_preview_intro`, `apartments_section_intro`, `amenities_intro` in **en/az/ru/tr**.

4. **Transfer / pickup claims (compliance)**  
   - Soften homepage claims that imply free transfer on every stay (hero title, section titles, trust chips like “Free airport transfer available”, universal card badge “Free airport pickup”) until you verify conditions.  
   - Proposed safe wording until verified:  
     - “Airport transfer available — confirm on WhatsApp”  
     - “Pickup on request”  
   - Tours may still say airport pickup is available (service product), without promising free for every apartment booking.

5. **Keep all Booking / Airbnb buttons as-is**  
   - No URL edits. No removal. Even if some URLs currently duplicate across cards — **HOLD** until you supply correct links.

### P1

6. **Apartments section as Google Ads landing focus**  
   - Clear H1/H2: apartments near Baku Airport (GYD), short stays, WhatsApp booking.  
   - Short support line: message WhatsApp for dates, guests, occupancy.  
   - Visible path: see apartment → WhatsApp (primary) → OTA (optional).

7. **Re-link “View details” on cards (optional but recommended for Ads/SEO)**  
   - Point to `apartment-detail.html?apt=<id>` without changing card design language.  
   - If you prefer cards-only landing for Ads, we can keep details off homepage and improve detail pages separately.

8. **Section order tweak (optional, needs your OK)**  
   - Keep apartments high (already #2 after hero).  
   - Consider moving contact/FAQ slightly earlier **or** leave order unchanged to reduce risk. **Default proposal: leave order; only tighten copy.**

9. **Urgency strip**  
   - Keep, but avoid unverifiable scarcity; soft “book early / message for availability”.

### P2

10. Mobile spacing: ensure float bar never covers card Booking/Airbnb/WA.  
11. Equal-height cards remain; trim overly long duplicate SEO sentences only if readability suffers on phone.  
12. Tours block: keep structure; ensure WA is primary CTA per tour card (already icon-led — strengthen label/order if needed).

### Homepage — explicitly NOT changing now

- Booking.com / Airbnb URLs  
- Tour base prices (unless you request)  
- Language switcher / languages  
- Overall brand look (colors/fonts/card template)

---

## 2. Apartment page changes (`apartment-detail.html` + card data + locales)

### P0

1. **Editable content model (document + keep)**  
   - Single place to edit per listing:  
     - Titles, descriptions, guests/occupancy → `js/apartment-cards-data.js` (and/or locale keys once localized)  
     - Images → listing `*-images.js`  
     - OTA links → same data file (**frozen until you confirm**)  
   - Availability: never hardcoded as “available tonight” — always “check on WhatsApp”.

2. **Occupancy**  
   - Keep editable guest lines (current 3 vs 6 rules).  
   - Do not invent new capacities without your OK.

3. **Transfer language on detail + card blurbs**  
   - Replace blanket “Free airport transfer…” in card/detail SEO blurbs with verified wording or “available / confirm on WhatsApp”.

4. **Preserve OTA buttons** on detail page where URLs exist; do not remove.

### P1

5. **Restore discoverability** of detail pages from homepage (View details) — improves Ads deep links and SEO.  
6. **Localize card/detail text** into AZ/RU/TR (EN remains source).  
7. **Editable “from” price field (optional)**  
   - Add optional `price` / nightly from amount in data file **only if you provide numbers**.  
   - Until then, keep “Book on Booking.com / message WhatsApp” style — still editable string.

8. **Unique meta title/description per apartment** for Ads landing quality (from listing name + GYD + WhatsApp CTA).  

### HOLD

9. Fixing duplicate Booking/Airbnb pairs (Premium/Family, Horizon/Villa) — **wait for your confirmed URL list**.

### Apartment pages — explicitly NOT changing now

- Any Booking/Airbnb `href`  
- Removing listings  
- Changing guest caps without approval  

---

## 3. WhatsApp improvements

### P0

1. **Primary channel enforcement**  
   - Hero, apartments, float bar, contact: WhatsApp first.  
   - Copy: “Book / check availability on WhatsApp”.

2. **Fix prefill engine (`js/site.js`)**  
   Current bug: `data-wa-full-key` and apartment suffix keys are ignored → every button sends the same generic `whatsapp_message`.  
   Proposed behavior:  
   - Hero / generic → base booking message + phone context  
   - Each apartment → base + apartment name / guests / “please confirm dates & availability”  
   - Each tour (Sedan/Vito/X5) → existing `wa_tour_book_*` texts  
   - Services (transfer, breakfast, etc.) → existing `wa_svc_*` where used  

3. **Number lock**  
   - All WA links: `https://wa.me/994506581718`  
   - Visible: `+994 50 658 17 18`

4. **Message tone**  
   - Ask for: dates, guests, apartment preference, flight time (if transfer needed).  
   - Do not auto-promise free transfer in the WA template.

### P1

5. Short “Usually reply in minutes” trust line near primary WA (already partially present — keep consistent).  
6. Ensure Telegram stays available but clearly secondary (“or Telegram”).

### WhatsApp — explicitly NOT changing

- Replacing WA with a form-only flow  
- Changing the phone number away from +994 50 658 17 18  

---

## 4. SEO improvements (organic + Google Ads landing quality)

### P0

1. Add **`robots.txt`** + **`sitemap.xml`** (home, payment-methods, apartment-detail URLs if public).  
2. Fix contradictory apartment counts in meta/intros (hurts Quality Score relevance).  
3. Soften unverified “free transfer” claims in titles/meta/H1s (Ads policy + trust).

### P1

4. **Real JSON-LD** (LodgingBusiness / Organization + FAQ from on-page FAQ only — no fake ratings).  
5. Strong **OG/Twitter image** (absolute HTTPS apartment/hero image).  
6. Per-apartment meta titles/descriptions for detail landings.  
7. Homepage meta: emphasize GYD, WhatsApp booking, languages, apartments near airport — accurate inventory count.  
8. **Hreflang decision** (pick one when implementing):  
   - **A:** crawlable `?lang=` (or paths) + real hreflang, **or**  
   - **B:** keep client-only language and remove fake identical hreflang tags  

9. Internal links: apartments ↔ tours ↔ payment ↔ WhatsApp contact clarity for crawlers and users.

### P2

10. Alt text consistency for apartment/tour covers.  
11. Prefer durable image hosting for LCP/cover images (Ads landing speed).  
12. Optional: dedicated lightweight Ads landing variant later — **not required in first build** if homepage apartments section is tightened.

### SEO — HOLD / ask first

- Exact “free transfer” phrasing for Ads headlines once you define conditions  
- Final Booking/Airbnb uniqueness (affects trust signals, not crawl blockers)

---

## 5. Technical changes

### P0

| Change | Files (likely) | Notes |
|--------|----------------|-------|
| WhatsApp prefill fix | `js/site.js` | Honor full-key + suffix |
| Locale count + claim softens | `locales/*.json` | All 4 languages |
| Homepage/hero claim softens | `index.html` via i18n keys | No OTA URL edits |
| `robots.txt`, `sitemap.xml` | site root | Live currently 404 |
| Contact number audit | HTML/JS | Standardize to +994 50 658 17 18 |

### P1

| Change | Files (likely) | Notes |
|--------|----------------|-------|
| JSON-LD + OG | `js/seo-config.js`, `index.html`, detail page | No fabricated reviews |
| Detail links from cards | `js/apartment-cards-data.js` | `details` URLs only — not OTA |
| Card/detail i18n | locales + card renderer | Keep EN/AZ/RU/TR |
| Mobile CSS polish | `css/styles.css` | Float bar, tap targets, overflow |
| Editability README snippet | `docs/` | How to edit price/occupancy/availability copy |

### P2

| Change | Files (likely) | Notes |
|--------|----------------|-------|
| `vercel.json` headers | `vercel.json` | Security/cache only |
| Image pipeline hardening | image JS / `public` | Optional |
| Analytics click events | only if you approve a tool | WA / OTA clicks |

### Technical — explicitly NOT doing until you say so

- Changing any Booking.com or Airbnb URLs  
- Removing OTA buttons  
- Removing languages  
- Full visual redesign  
- New booking engine  

---

## 6. Recommended execution order (after approval)

| Step | Priority | Work package | Depends on you? |
|------|----------|--------------|-----------------|
| 1 | P0 | WhatsApp prefill + primary CTA hierarchy + number lock | No |
| 2 | P0 | Soften unverified free-transfer claims (all languages) | Confirm preferred safe wording if you have it |
| 3 | P0 | Fix apartment-count copy (all languages) | Confirm count is still **6** |
| 4 | P0 | robots.txt + sitemap.xml | No |
| 5 | P1 | Schema + OG + meta cleanup | No |
| 6 | P1 | Re-enable apartment detail links + per-listing meta | No |
| 7 | P1 | Localize apartment card text; finish TR leftovers | No |
| 8 | P1/P2 | Mobile QA polish | No |
| 9 | HOLD | Replace duplicate/missing OTA URLs | **Yes — your confirmed link list** |
| 10 | HOLD | Restore “free pickup/transfer” claims if/when verified per listing | **Yes — conditions** |

---

## 7. Owner inputs still needed (before or during implementation)

Please reply with:

1. Confirm advertised inventory count: **6**?  
2. Preferred transfer wording until verified:  
   - (A) “Airport transfer available — confirm on WhatsApp”  
   - (B) “Pickup on request”  
   - (C) Your exact phrase  
3. When ready: correct Booking + Airbnb URL per apartment (or “none”).  
4. Optional: nightly “from” prices to show on cards (or keep message-only).  
5. Approve or reject: restore **View details** on homepage cards.  
6. Hreflang: Option A (crawlable langs) vs B (remove fake hreflang).

---

## 8. Success criteria

- WhatsApp is the obvious primary path on mobile and desktop  
- Number +994 50 658 17 18 consistent  
- Telegram still present, secondary  
- No Booking/Airbnb URL changed until you confirm  
- No blanket “free transfer for every reservation” claim unless verified  
- Prices/occupancy/availability messaging remain editable in data/locales  
- EN/AZ/RU/TR all remain  
- robots/sitemap live; meta/schema accurate enough for Ads + SEO  
- Mobile: primary CTAs usable; no broken booking buttons  

---

## 9. Approval gate

**No implementation starts until you approve this plan** (and answer the owner inputs you can).

Related docs:

- `docs/apartments-audit-and-plan.md` — discovery audit  
- `docs/cursor-master-prompt.md` — earlier execution brief (this final plan supersedes priority order where they conflict, especially **OTA freeze** and **transfer claims**)

---

*End of final prioritized action plan.*
