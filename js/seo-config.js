/**
 * Canonical URL, crawlable ?lang= hreflang, Open Graph image, JSON-LD (runs on DOMContentLoaded).
 * Hreflang is emitted only for languages with localized locale files (en, az, ru, tr).
 */
(function () {
  "use strict";

  var HREFLANG_LANGS = ["en", "az", "ru", "tr"];
  var OG_FALLBACK = "https://i.postimg.cc/nrdy5s9F/1.png";

  function siteOrigin() {
    try {
      var host = (window.location.hostname || "").toLowerCase();
      if (
        host === "apartmentsnearbakuairport.com" ||
        host === "www.apartmentsnearbakuairport.com"
      ) {
        return "https://apartmentsnearbakuairport.com";
      }
    } catch (e0) {}
    return window.location.origin || "https://apartmentsnearbakuairport.com";
  }

  function absUrl(path) {
    var base = siteOrigin();
    if (!path || path === "/") return base + "/";
    return base + (path.charAt(0) === "/" ? path : "/" + path);
  }

  function pagePathWithLang(path, lang) {
    var clean = path || "/";
    if (clean.charAt(0) !== "/") clean = "/" + clean;
    if (clean === "/index.html") clean = "/";
    var q = "lang=" + encodeURIComponent(lang);
    if (clean.indexOf("?") !== -1) {
      return absUrl(clean.replace(/([?&])lang=[^&]*/i, "$1" + q).replace(/\?&/, "?"));
    }
    if (clean.indexOf("apartment-detail.html") !== -1) {
      return absUrl(clean) + (clean.indexOf("?") !== -1 ? "&" : "?") + q;
    }
    return absUrl(clean === "/" ? "/?" + q : clean + "?" + q);
  }

  function currentPathForSeo() {
    var html = document.documentElement;
    var path = html.getAttribute("data-canonical-path") || window.location.pathname || "/";
    if (path === "/index.html") path = "/";
    var search = window.location.search || "";
    if (path.indexOf("apartment-detail.html") !== -1 && search) {
      var params = new URLSearchParams(search);
      var apt = params.get("apt");
      if (apt) return "/apartment-detail.html?apt=" + encodeURIComponent(apt);
    }
    return path;
  }

  function setJsonLd(id, obj) {
    var node = document.getElementById(id);
    if (!node) return;
    node.textContent = JSON.stringify(obj);
  }

  function buildLocalBusiness() {
    return {
      "@context": "https://schema.org",
      "@type": "LodgingBusiness",
      name: "Apartments Near Baku Airport",
      url: "https://apartmentsnearbakuairport.com/",
      telephone: "+994506581718",
      email: "info@apartmentsnearbakuairport.com",
      image: OG_FALLBACK,
      priceRange: "₼50+",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Baku",
        addressCountry: "AZ",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.4675,
        longitude: 50.0467,
      },
      description:
        "Apartments Near Baku Airport — short-term apartments in Baku, Azerbaijan near Heydar Aliyev International Airport (GYD). Prices start from 50 manat (50 AZN) per night. Free airport transfer and locker storage. WhatsApp +994506581718.",
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Free airport transfer", value: true },
        { "@type": "LocationFeatureSpecification", name: "Locker storage", value: true },
        { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
        { "@type": "LocationFeatureSpecification", name: "Kitchen", value: true },
      ],
      availableLanguage: ["az", "en", "ru", "tr"],
      sameAs: [
        "https://t.me/apartamentnearbaku",
        "https://bakulandia.com",
      ],
      potentialAction: {
        "@type": "ReserveAction",
        target: "https://wa.me/994506581718",
      },
    };
  }

  function buildFaqLd() {
    var faqs = [];
    for (var i = 1; i <= 8; i++) {
      var qEl = document.querySelector('[data-i18n="faq_q' + i + '"]');
      var aEl = document.querySelector('[data-i18n="faq_a' + i + '"]');
      var q =
        qEl && window.I18N
          ? window.I18N.t("faq_q" + i)
          : qEl
            ? qEl.textContent
            : "";
      var a =
        aEl && window.I18N
          ? window.I18N.t("faq_a" + i)
          : aEl
            ? aEl.textContent
            : "";
      if (q && a) {
        faqs.push({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        });
      }
    }
    if (!faqs.length) {
      return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [] };
    }
    return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs };
  }

  function applySeo() {
    var path = currentPathForSeo();
    var canonical = absUrl(path.split("?")[0] === "/apartment-detail.html" ? path : path.split("?")[0] || "/");
    if (path.indexOf("apartment-detail.html") !== -1) {
      canonical = absUrl(path);
    } else if (path === "/" || path === "") {
      canonical = absUrl("/");
    } else {
      canonical = absUrl(path.split("?")[0]);
    }

    var link = document.getElementById("seo-canonical");
    if (link) link.setAttribute("href", canonical);

    var pathForLang = path.indexOf("apartment-detail.html") !== -1 ? path : path.split("?")[0] || "/";
    if (pathForLang === "/index.html") pathForLang = "/";

    document.querySelectorAll("link[data-hreflang]").forEach(function (el) {
      var lang = el.getAttribute("data-hreflang");
      if (HREFLANG_LANGS.indexOf(lang) === -1) {
        el.removeAttribute("href");
        return;
      }
      el.setAttribute("href", pagePathWithLang(pathForLang === "/" ? "/" : pathForLang, lang));
    });

    var xdef = document.getElementById("hreflang-x-default");
    if (xdef) {
      xdef.setAttribute("href", pagePathWithLang(pathForLang === "/" ? "/" : pathForLang, "en"));
    }

    var ogImg = document.getElementById("og-image");
    var twImg = document.getElementById("tw-image");
    var ogUrl =
      (window.I18N && window.I18N.t("og_image_default")) || OG_FALLBACK;
    if (ogUrl === "og_image_default") ogUrl = OG_FALLBACK;
    if (ogImg) ogImg.setAttribute("content", ogUrl);
    if (twImg) twImg.setAttribute("content", ogUrl);

    var ogUrlEl = document.getElementById("og-url");
    if (ogUrlEl) ogUrlEl.setAttribute("content", canonical);

    setJsonLd("seo-jsonld-local", buildLocalBusiness());
  }

  function refreshFaqWhenI18nReady() {
    setJsonLd("seo-jsonld-faq", buildFaqLd());
  }

  document.addEventListener("DOMContentLoaded", applySeo);
  window.addEventListener("i18n:applied", function () {
    applySeo();
    refreshFaqWhenI18nReady();
  });
})();
