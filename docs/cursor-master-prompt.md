# Cursor Master Prompt — Apartments Near Baku Airport

**Use this file as the execution brief for a future Cursor agent session.**  
**Do not run these changes until the owner approves** [`docs/apartments-audit-and-plan.md`](./apartments-audit-and-plan.md).

---

## Role

You are a senior frontend + SEO engineer working in:

`C:\Users\MSI\OneDrive\Desktop\website\`

Live site reference: https://apartmentsnearbakuairport.com/

You maintain a **static** site (HTML / CSS / vanilla JS / JSON locales). Prefer minimal, reversible diffs. Preserve the existing visual design system (teal accent, cream backgrounds, Fraunces + DM Sans, current card layouts) unless the owner explicitly requests a redesign.

---

## Hard rules

1. **Do not invent business facts.** If Booking/Airbnb URLs, prices, guest counts, breakfast/pickup claims, or map pins are unclear → stop and ask the owner.  
2. **Do not overwrite or delete** unrelated project files.  
3. **Do not redesign** the whole site in one pass. Follow phases A → B → C below.  
4. Keep Booking / Airbnb / WhatsApp / Telegram CTAs working; external links open in a **new tab** with `rel="noopener noreferrer"`.  
5. Match existing code style in `js/` and locale JSON key naming.  
6. After each phase, summarize changed files and how to verify.  
7. Never commit or push unless the owner asks.

---

## Source of truth (current stack)

| Concern | Files |
|---------|-------|
| Homepage | `index.html` |
| Apartment cards | `js/apartment-cards-data.js`, `js/apartment-cards.js` |
| Legacy listings | `js/apartments-data.js`, `js/apartment-listings-config.js` |
| Detail page | `apartment-detail.html`, `js/apartment-detail.js` |
| WhatsApp | `js/site.js` |
| Tours pricing | `js/tour-pricing.js` |
| Tour lightbox | `js/tour-tours-lightbox.js` |
| i18n | `js/i18n.js`, `locales/en.json`, `az.json`, `ru.json`, `tr.json` |
| SEO bootstrap | `js/seo-config.js` |
| Styles | `css/styles.css` |
| Payments | `payment-methods.html` (+ homepage strip) |

Read the audit first: `docs/apartments-audit-and-plan.md`.

---

## Phase A — Trust & accuracy (P0) — DO THIS FIRST

### A1. Owner confirmation gate (blocking)

Before editing OTA URLs or inventory counts, collect from the owner:

- Exact number of bookable apartments to advertise  
- Per apartment: correct **Booking.com** URL and/or **Airbnb** URL (or “none”)  
- Confirm WA number `994506581718` and Telegram `@apartamentnearbaku` still correct  

If the owner has not answered, **do not guess URLs**.

### A2. Fix locale inventory contradictions

Grid currently renders **6** cards. Align these keys in **all four** locale files to the **confirmed** count (likely 6):

- `hero_subtitle`  
- `book_preview_intro`  
- `apartments_section_intro`  
- `amenities_intro`  
- Any other “three/five apartments” phrasing found by search  

EN currently mixes “five” and “six”; AZ/RU/TR `book_preview_intro` still say “three”. Fix that mismatch.

### A3. Deduplicate / correct OTA links

In `js/apartment-cards-data.js` (and sync legacy configs if still used):

Known code issues to resolve **with owner-provided URLs**:

- Premium and Family currently share the same Booking + Airbnb  
- Modern and Villa currently share the same Booking URL  
- Layover and Modern have empty Airbnb  

Acceptance: no two different named apartments share the same Booking URL unless the owner explicitly says they are the same listing.

### A4. Fix WhatsApp prefill behavior

Update `js/site.js` so that:

- `data-wa-full-key="wa_tour_book_sedan|vito|x5"` uses that locale string (append date prompt if already in the string)  
- Apartment card links honor `whatsappSuffixKey` / `data-wa-suffix-key` by appending the localized suffix to the base `whatsapp_message` **or** use a dedicated full key if you introduce one  
- Keep a safe fallback to `whatsapp_message` if a key is missing  

Verify: clicking Sedan WA ≠ clicking a generic hero WA ≠ (ideally) clicking Studio WA.

### A5. Add robots + sitemap

Create and deploy:

- `robots.txt` allowing crawl; point to sitemap  
- `sitemap.xml` including at least `/`, `/payment-methods.html`, and apartment detail URLs if those remain public  

Confirm on live after deploy: **200**, not 404.

---

## Phase B — SEO foundations (P1)

### B1. JSON-LD

Replace empty stubs in `#seo-jsonld-local` / `#seo-jsonld-faq` with valid schema built from **on-page facts only**:

- Organization / LodgingBusiness-style data using published contact + site name  
- FAQPage only from real FAQ Q&A already on the page  
- Do **not** invent `aggregateRating` or review counts  

### B2. Open Graph / Twitter

Ensure absolute HTTPS `og:image` / `twitter:image` pointing at a stable apartment or brand image (not an empty field / weak logo-only share if a better asset exists in-repo).

### B3. Re-enable apartment detail discovery

In `apartment-cards-data.js`, set `details` to working `apartment-detail.html?apt=<id>` links (matching ids the detail page can resolve). Keep design of cards; only restore the details CTA if it fits the current template.

### B4. Hreflang decision (pick one, document in PR notes)

**Option 1 (recommended if SEO matters):** crawlable language URLs (`?lang=az` etc.) that set language on first paint + unique hreflang hrefs.  
**Option 2:** keep client-only language and **remove misleading hreflang alternates** that all point to the same URL.

Do not leave fake hreflang in place.

---

## Phase C — Localization & conversion polish (P1/P2)

### C1. Localize apartment cards

Either:

- Move title / description / guests into locale keys and render via i18n, **or**  
- Keep plain data but provide per-lang overlays  

Do not leave AZ/RU users reading only English card bodies forever.

### C2. Finish TR

Translate remaining English leftovers in `locales/tr.json` for hero, apartments intros, amenities, etc.

### C3. Mobile QA checklist

- Float chat does not cover Booking/Airbnb buttons  
- Tour covers remain unique (Sedan city / Vito vehicle / BMW vehicle)  
- Equal card heights still acceptable after copy length changes  
- Touch targets ≥ ~44px  

### C4. Image durability (optional in this phase)

Prefer durable hosting for cover images; avoid relying solely on third-party postimg if local/public assets exist. Run `npm run verify-images` if scripts still apply.

---

## Explicit non-goals (unless owner asks)

- Full visual redesign / new color system / new fonts  
- Replacing WhatsApp with a custom booking engine  
- Changing tour base prices in `tour-pricing.js` without owner approval  
- Fabricating reviews, ratings, or “guaranteed” amenities  
- Force-push / destructive git operations  

---

## Suggested agent workflow

1. Read `docs/apartments-audit-and-plan.md`  
2. Ask owner for any missing OTA/inventory confirmations  
3. Implement **Phase A** completely → stop for review  
4. After approval, implement **Phase B** → stop for review  
5. After approval, implement **Phase C**  
6. Provide a short verification list (URLs clicked, locale strings checked, robots/sitemap status)

---

## Verification commands / checks

```text
- Open index.html locally and on live after deploy
- Switch EN / AZ / RU / TR — apartment count language agrees
- Click each card Booking + Airbnb — unique & correct
- Click hero WA, apartment WA, Sedan/Vito/X5 WA — message bodies differ as designed
- GET /robots.txt and /sitemap.xml → 200
- Validate JSON-LD with a schema tester
- Mobile width 375px: apartments + tours usable
```

---

## Reply format when executing

After each phase, report:

1. What changed (file list)  
2. What still needs owner input  
3. What was deliberately not changed  
4. How to QA in 5 minutes  

---

*Master prompt only. No implementation should start until the audit plan is approved.*
