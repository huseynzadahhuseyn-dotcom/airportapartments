# Apartments Near Baku Airport — Audit & Improvement Plan

**Site:** https://apartmentsnearbakuairport.com/  
**Local project:** `C:\Users\MSI\OneDrive\Desktop\website\`  
**Audit date:** 26 November 2026  
**Scope:** Current code + live homepage/SEO endpoints. No redesign started.  
**Rule:** Unverified business claims are marked. Do not invent rates, ownership, or inventory beyond what code/live HTML shows.

---

## 1. Executive summary

The site is a **static multi-page marketing site** (HTML + vanilla JS + i18n JSON) for airport-area apartments and a private Baku city tour. Conversion paths center on **WhatsApp**, **Telegram**, **Booking.com**, and **Airbnb**.

**Strengths (verified):**
- Clear GYD / airport-proximity positioning in titles and apartment messaging
- Six apartment cards on the homepage with photo galleries, badges, and OTA buttons
- Multi-language UI (EN / AZ / RU / TR) with sticky language switcher
- Strong primary CTAs (WhatsApp + Telegram) in hero, apartment block, tours, and floating bar
- Tours section with Sedan / Mercedes Vito / BMW X5 and visible starting prices in code
- Dedicated payment-methods page + homepage payment strip

**Highest-impact gaps (verified):**
1. **Inventory count copy is inconsistent** across locales (3 / 5 / 6) while the grid renders **6** cards  
2. **Duplicate Booking/Airbnb URLs** across different apartment cards  
3. **WhatsApp tour/apartment-specific prefill keys are ignored** — every WA CTA uses the same generic `whatsapp_message`  
4. **No `robots.txt` / `sitemap.xml`** on live (404) or in repo  
5. **JSON-LD / OG image / hreflang** are weak or non-crawlable (client-only language, empty schema placeholders)  
6. **Homepage cards hide detail pages** (`details: ""`) — `apartment-detail.html` is effectively orphaned from the grid  
7. **Remote image hosting** (postimg / Unsplash strategy) creates reliability and SEO risk  

---

## 2. Current architecture (verified)

| Area | Status |
|------|--------|
| Pages | `index.html`, `apartment-detail.html`, `payment-methods.html` |
| Styles | Single large `css/styles.css` |
| i18n | `locales/{en,az,ru,tr}.json` + `js/i18n.js` (`localStorage` key `site_lang`) |
| Apartment cards (active) | `js/apartment-cards-data.js` → `js/apartment-cards.js` → `#apartments-grid` |
| Legacy listing data | `js/apartments-data.js`, `js/apartment-listings-config.js` (fallback path) |
| Tours pricing | `js/tour-pricing.js` (Sedan $50 / Vito $70 / X5 $180 USD 1p; AZ shows AZN @ 1.7) |
| Deploy config | `vercel.json` present but empty of redirects/headers |
| Live SEO files | `robots.txt` **404**, `sitemap.xml` **404** |

### Homepage section order (`index.html`)

1. Hero  
2. `#apartments` (book stay)  
3. Urgency strip  
4. `#payment-methods` (inline)  
5. `#tours`  
6. `#gallery`  
7. `#why-us`  
8. `#amenities`  
9. `#services`  
10. `#reviews`  
11. `#location`  
12. `#faq`  
13. `#contact`  

Plus sticky header, footer, fixed float chat (WA + TG).

### Live site check (26 Nov 2026)

- Homepage loads with title: **“Apartments Near Baku Airport – Book Direct | Free Transfer”**
- Contact phone visible in tour cards: **+994 50 658 17 18**
- Fetch of live HTML content is JS-heavy (many strings filled client-side via i18n)
- Confirmed: `/robots.txt` → **404**, `/sitemap.xml` → **404**

> Browser automation screenshot failed in this session (blank tab). Live conclusions below rely on HTTP fetch + repo parity with production content. Re-verify visually after deploy.

---

## 3. Apartments — current state

### Grid (active data)

From `js/apartment-cards-data.js` (order is intentional):

| # | Title (hardcoded EN) | Guests | Booking | Airbnb |
|---|----------------------|--------|---------|--------|
| 1 | Airport Studio Near Baku Airport (GYD) | Up to 3 | Yes | Yes |
| 2 | Layover Near Baku Airport (GYD) | Up to 3 | Yes | **Missing** |
| 3 | Premium Apartment Near Baku Airport (GYD) | Up to 6 | Yes | Yes |
| 4 | Family Apartment Near Baku Airport (GYD) | Up to 6 | **Same Booking URL as Premium** | **Same Airbnb as Premium** |
| 5 | Modern Apartment Near Baku Airport (GYD) | Up to 3 | Yes | **Missing** |
| 6 | 2 Bedroom Villa Near Baku Airport (GYD) | Up to 6 | **Same Booking URL as Modern** | Yes (airbnb.com.tr room) |

**Shared homepage features (verified in card renderer):**
- Top lines: ~5 min by car / ~25 min on foot (i18n)
- Badges: free airport pickup, free breakfast, national cuisine (i18n)
- OTA text buttons + WA/TG icons; OTAs open in new tab
- Card titles/descriptions/guest lines are **English hardcodes**, not locale keys

**Unverified:** Whether each Booking/Airbnb URL is the *correct* live listing for that unit. Code only shows reuse/duplicates.

---

## 4. Tours — current state

- Three vehicle cards: Sedan, Mercedes Vito, BMW X5  
- Cover image logic (local project): Sedan = city cover; Vito = Vito cover; BMW = BMW cover  
- SEO footer line present on cards via `tour_card_seo_footer`  
- Prices rendered by JS (not inventing new prices here)  
- WA tour keys (`wa_tour_book_sedan|vito|x5`) exist in locales but **are not applied** by `js/site.js` (uses generic message for `data-wa-full-key`)

---

## 5. Findings by category

### 5.1 Design & UX

| ID | Finding | Evidence | Impact |
|----|---------|----------|--------|
| D1 | Long single-page layout: apartments compete with tours, gallery, amenities, reviews before contact | `index.html` section order | Medium — message dilution |
| D2 | Apartment card copy is English-only on all languages | `APARTMENT_CARDS_DATA` plain strings | High for AZ/RU/TR users |
| D3 | No “View details” from homepage cards | `details: ""` on all six | Medium — loses deeper photo/context page |
| D4 | Price on apartment cards is marketing text (“Book on Booking.com…”) not nightly amount | `apartment-cards-data.js` | Medium — weaker compare-and-book |
| D5 | Heavy visual density (badges + icon row + OTA text + float bar) | CSS + card markup | Low–Medium on small phones |
| D6 | Warm cream + teal look is established; redesign should **preserve** brand system unless approved | `styles.css` tokens | N/A (constraint) |

### 5.2 SEO

| ID | Finding | Evidence | Impact |
|----|---------|----------|--------|
| S1 | No robots.txt / sitemap | Live 404 + absent in repo | High |
| S2 | JSON-LD scripts become empty schema stub if blank | `seo-config.js` | High |
| S3 | hreflang links all resolve to the **same URL**; language is `localStorage` only | `seo-config.js` | High for multilingual SEO |
| S4 | OG/Twitter image often falls back weakly (`/images/logo.svg` path risk) | head meta + i18n apply | Medium |
| S5 | Inventory count contradictions hurt topical clarity | locale keys (see §5.6) | Medium |
| S6 | Detail URLs not linked from cards reduce indexable apartment landing pages | `details: ""` | Medium |
| S7 | Remote postimg images: less control over permanence/alt/CDN | `*-images.js` | Medium |
| S8 | Map iframe targets airport search, not a verified property pin | `index.html` location | Low–Medium (accuracy unknown) |

### 5.3 Booking / OTA conversion

| ID | Finding | Evidence | Impact |
|----|---------|----------|--------|
| B1 | Duplicate OTA URLs across distinct cards | Premium↔Family; Horizon↔Villa Booking | **Critical** trust risk |
| B2 | Missing Airbnb on Layover + Modern | empty `airbnb` fields | Medium |
| B3 | Studio Booking URL may disagree with legacy `avia` config | cards vs `apartments-data.js` | Medium — needs human verify |
| B4 | Detail page unused from grid | `apartment-detail.html` orphaned | Medium |
| B5 | No clear “check availability” primary vs OTA secondary hierarchy on every card beyond WA | card CTA pattern | Low–Medium |

### 5.4 WhatsApp / messaging

| ID | Finding | Evidence | Impact |
|----|---------|----------|--------|
| W1 | `data-wa-full-key` ignored — always generic `whatsapp_message` | `js/site.js` comments + code | **High** for tours & listing-specific intent |
| W2 | Apartment `whatsappSuffixKey` not appended by `site.js` | keys exist; WA builder doesn’t use them | High |
| W3 | Strong default WA number hardcoded: `994506581718` | many HTML/JS files | OK if still correct — **verify with owner** |
| W4 | Telegram `t.me/apartamentnearbaku` hardcoded | site-wide | OK if still correct — **verify** |

### 5.5 Mobile

| ID | Finding | Evidence | Impact |
|----|---------|----------|--------|
| M1 | Float chat + bottom padding exist (good) | `styles.css` | Positive |
| M2 | Under ~400px float labels hide (icon-only) | CSS | Low — ensure hit targets ≥44px |
| M3 | Apartment grid 1→2→3 columns | CSS | OK |
| M4 | Long English descriptions on cards may wrap unevenly on small screens | card desc CSS | Medium |
| M5 | Live visual mobile QA blocked this session | browser tab blank | Re-test required |

### 5.6 Content / i18n consistency (verified)

Actual grid: **6 apartments**.

| Key | EN | AZ | RU | TR |
|-----|----|----|----|----|
| `hero_subtitle` | **five** | six | six | six |
| `book_preview_intro` (apartments heading area) | **Six** | **three** | **three** | **three** |
| `apartments_section_intro` | **Five** | 6 | 6 | Six |
| `amenities_intro` | **three** | three | three | three |

TR remains partially English on several high-visibility strings.

### 5.7 Technical / ops

| ID | Finding | Impact |
|----|---------|--------|
| T1 | Dual data systems (cards vs legacy apartments-data) invite drift | High maintenance risk |
| T2 | Empty `vercel.json` (no security headers / redirects) | Medium |
| T3 | Image verify/sync scripts exist but live path uses remote postimg | Medium |
| T4 | GLightbox via CDN | Low |

---

## 6. What we are **not** assuming

Do **not** treat as confirmed without owner input:

- Nightly apartment prices / “from” amounts beyond marketing strings  
- Which Booking/Airbnb URL belongs to which physical unit  
- Whether breakfast / pickup / cuisine are guaranteed for every listing every night  
- Exact walking/driving times for every unit (copy claims 5 / 25 min)  
- Property map pin vs airport pin  
- Review authenticity / source  
- Whether live production is always in sync with this Desktop folder  

---

## 7. Prioritized recommendations

### P0 — Fix before further marketing spend (trust + accuracy)

1. **Reconcile every apartment’s Booking + Airbnb URL** with the owner (one unique correct pair per unit; remove duplicates).  
2. **Align all locale inventory counts to 6** (or whatever is truly bookable — confirm first). Keys: `hero_subtitle`, `book_preview_intro`, `apartments_section_intro`, `amenities_intro`, related WA/meta copy.  
3. **Restore listing-specific WhatsApp prefills** (`whatsappSuffixKey` + tour `data-wa-full-key` actually read in `site.js`).  
4. **Add `robots.txt` + `sitemap.xml`** (home, payment-methods, apartment-detail query URLs if kept).  

### P1 — Conversion & SEO lift (1–2 sprints)

5. Wire **View details** (or dedicated SEO landing) per apartment; stop orphaning `apartment-detail.html`.  
6. Fill **real JSON-LD** (LodgingBusiness / FAQPage from on-page FAQ only — no fabricated ratings).  
7. Set a **strong default OG image** (real apartment/hero photo, absolute HTTPS URL).  
8. Decide multilingual SEO strategy: either `?lang=` / path locales with unique hreflang **or** document that language is UX-only and stop claiming hreflang alternates.  
9. Localize apartment card title/desc/guest strings (or render from i18n keys).  
10. Complete **TR** translations for remaining English leftovers.  

### P2 — UX polish (after P0/P1)

11. Clarify apartment pricing display (only if owner provides verified “from” rates).  
12. Reduce first-screen clutter; keep hero brand + one CTA group dominant (preserve existing design system).  
13. Move or compress lower-funnel sections that compete with book CTAs (amenities/services overlap).  
14. Prefer first-party / durable image hosting over postimg for cover images.  
15. Harden deploy (`vercel.json` headers, cache, trailing slash policy).  

### P3 — Optional growth

16. Separate tour landing page for “Baku city tour GYD pickup”.  
17. Analytics events on WA / Booking / Airbnb clicks (**only if analytics tool already approved**).  
18. A/B test urgency strip wording (avoid false scarcity).  

---

## 8. Suggested implementation phases (no work until approved)

| Phase | Goal | Exit criteria |
|-------|------|---------------|
| **A — Trust fix** | Correct OTAs + counts + WA prefills + robots/sitemap | No duplicate OTAs; counts = real inventory; WA messages differ by intent |
| **B — SEO foundations** | Schema, OG, detail links, hreflang decision | Rich results eligible; share preview looks professional |
| **C — Localization** | Card i18n + TR completion | AZ/RU/TR users see native apartment text |
| **D — UX refinement** | Hierarchy, mobile QA, image hosting | Faster path from hero → WA/OTA; stable images |
| **E — Expand** | Tour/SEO pages, analytics | Only after A–D signed off |

---

## 9. Acceptance checklist (for future execution)

- [ ] Owner confirms inventory count and per-listing OTA URLs in writing  
- [ ] All 6 cards show unique correct Booking and/or Airbnb links where available  
- [ ] Locale copy agrees on apartment count  
- [ ] Tour WA message ≠ apartment WA message ≠ generic contact message  
- [ ] `/robots.txt` and `/sitemap.xml` return 200 on live  
- [ ] JSON-LD validates (no empty stub)  
- [ ] Mobile: float chat does not cover primary CTAs; cards readable  
- [ ] No redesign of visual system without explicit approval  

---

## 10. Related file

Ready-to-run agent brief: [`docs/cursor-master-prompt.md`](./cursor-master-prompt.md)

---

*End of audit. No website redesign or code changes beyond creating this document.*
