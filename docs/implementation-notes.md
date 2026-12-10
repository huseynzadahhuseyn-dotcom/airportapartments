# Implementation notes (approved action plan)

**Branch:** `feat/approved-action-plan`  
**Checkpoint:** `checkpoint/pre-approved-plan-2026-11-26`  
**Date:** 26 Nov 2026

## How to edit (owner)

| What | Where |
|------|--------|
| Apartment titles / blurbs / guests (localized) | `locales/*.json` keys `listing_name_*`, `apt_card_blurb_*`, `apt_card_guests_*` |
| Apartment OTA links / detail URLs / English fallbacks | `js/apartment-cards-data.js` (**OTA URLs frozen until owner confirms**) |
| Tour prices | `js/tour-pricing.js` |
| WhatsApp templates | `locales/*.json` — `whatsapp_message_apartment`, `whatsapp_message_general`, `wa_svc_transfer`, `wa_tour_book_*`, `wa_suffix_*` |
| Transfer policy wording | `transfer_policy` + related hero/badge keys in locales |

## WhatsApp intents

- Apartment reservation: `data-wa-prefill` (+ optional `data-wa-suffix-key`)
- Airport transfer: `data-wa-full-key="wa_svc_transfer"` or `data-wa-intent="transfer"`
- General inquiry: `data-wa-intent="general"`
- Tours: `data-wa-full-key="wa_tour_book_sedan|vito|x5"`

Number: `https://wa.me/994506581718` / +994 50 658 17 18

## Crawlable languages

Use `?lang=en|az|ru|tr`. Language switcher updates the query string. Hreflang points at these URLs.
