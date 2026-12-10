/**
 * WhatsApp links — primary channel (+994 50 658 17 18).
 *
 * - `data-wa-full-key` → full message from that i18n key (tours, transfer, services)
 * - `data-wa-prefill` + optional `data-wa-suffix-key` → apartment reservation base + suffix
 * - `data-wa-prefill` + `data-wa-intent="general"` → general inquiry message
 * - `data-wa-body` → exact body override (highest priority when set with prefill)
 *
 * Never promises complimentary transfer in templates.
 */
(function () {
  "use strict";

  var WA_BASE = "https://wa.me/994506581718";

  function encode(text) {
    return encodeURIComponent(text || "");
  }

  function i18nText(key) {
    if (!key) return "";
    if (window.I18N && typeof window.I18N.t === "function") {
      var v = window.I18N.t(key);
      if (v && v !== key) return v;
    }
    return "";
  }

  function apartmentReservationBase() {
    return (
      i18nText("whatsapp_message_apartment") ||
      i18nText("whatsapp_message") ||
      ""
    );
  }

  function generalInquiryMessage() {
    return (
      i18nText("whatsapp_message_general") ||
      i18nText("whatsapp_message") ||
      ""
    );
  }

  function applyWaLinks() {
    document.querySelectorAll("a[data-wa-full-key]").forEach(function (a) {
      var key = a.getAttribute("data-wa-full-key");
      var body = i18nText(key) || apartmentReservationBase();
      a.setAttribute("href", WA_BASE + "?text=" + encode(body));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("a[data-wa-prefill]").forEach(function (a) {
      if (a.hasAttribute("data-wa-full-key")) return;

      var bodyOnly = a.getAttribute("data-wa-body");
      var intent = (a.getAttribute("data-wa-intent") || "").trim().toLowerCase();
      var msg;

      if (bodyOnly !== null && bodyOnly !== "") {
        msg = bodyOnly;
      } else if (intent === "general") {
        msg = generalInquiryMessage();
      } else if (intent === "transfer") {
        msg = i18nText("wa_svc_transfer") || generalInquiryMessage();
      } else {
        msg = apartmentReservationBase();
        var suffixKey = a.getAttribute("data-wa-suffix-key");
        if (suffixKey) {
          var suffix = i18nText(suffixKey);
          if (suffix) msg = String(msg).replace(/\s+$/, "") + suffix;
        }
      }

      a.setAttribute("href", WA_BASE + "?text=" + encode(msg));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

  window.applyWhatsAppLinks = applyWaLinks;
  window.addEventListener("i18n:applied", applyWaLinks);
  document.addEventListener("DOMContentLoaded", function () {
    if (!window.I18N) applyWaLinks();
  });
})();
