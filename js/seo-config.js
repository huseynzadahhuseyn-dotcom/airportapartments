/**
 * Canonical URL, path-based hreflang, Open Graph image, JSON-LD (runs on DOMContentLoaded).
 * Hreflang is emitted only for languages with localized locale files (en, az, ru, tr).
 */
(function () {
  "use strict";

  var HREFLANG_LANGS = ["en", "az", "ru", "tr"];
  var OG_FALLBACK = "/images/avia-01.jpg";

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
    var p = path.charAt(0) === "/" ? path : "/" + path;
    if (p.length > 1 && p.charAt(p.length - 1) !== "/") {
      if (p.indexOf(".") === -1) p += "/";
    }
    return base + p;
  }

  function hasPathLang() {
    return /^\/(en|az|ru|tr)(\/|$)/.test(window.location.pathname || "");
  }

  function pathLangSegment() {
    var m = (window.location.pathname || "").match(/^\/(en|az|ru|tr)(\/|$)/);
    return m ? m[1] : "";
  }

  function langHomePath(lang) {
    if (lang === "en") return "/en/";
    return "/" + lang + "/";
  }

  /** Same page path for another language (path-prefix URLs). */
  function swapLangInPath(basePath, lang) {
    var p = basePath || "/";
    if (p === "/index.html") p = "/";
    var m = p.match(/^\/(en|az|ru|tr)(\/.*)?$/);
    if (m) {
      var tail = m[2] || "/";
      if (tail.charAt(0) !== "/") tail = "/" + tail;
      return "/" + lang + (tail === "/" ? "/" : tail);
    }
    if (p === "/" || p === "") return langHomePath(lang);
    if (p.indexOf("apartment-detail.html") !== -1) {
      return langHomePath(lang);
    }
    if (p.charAt(0) !== "/") p = "/" + p;
    return "/" + lang + p;
  }

  function currentPathForSeo() {
    var html = document.documentElement;
    var fromAttr = html.getAttribute("data-canonical-path");
    if (fromAttr) return fromAttr;
    var path = window.location.pathname || "/";
    if (path === "/index.html") path = "/";
    if (path.endsWith("/index.html")) {
      path = path.slice(0, -"index.html".length);
      if (path.charAt(path.length - 1) !== "/") path += "/";
    }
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

  var SAME_AS_PROFILES = [
    "https://www.facebook.com/profile.php?id=61586049942919",
    "https://www.instagram.com/apartmentsbakuairport/",
    "https://www.linkedin.com/company/apartments-near-baku-airport/",
    "https://t.me/apartamentnearbaku",
    "https://bakulandia.com",
    "https://share.google/IENqEkjrl5wL8qabZ",
    "https://yandex.az/maps/user/wr06t0p9nxy6bbbh03yvcr8t60",
    "https://www.booking.com/hotel/az/airport-haven-cozy-and-convenient.html",
    "https://www.airbnb.com/h/aviaapartmentz",
  ];

  function hasRealReviewsForLd() {
    var r =
      window.I18N && window.I18N.t
        ? window.I18N.t("review_1")
        : "";
    return Boolean(r && r !== "review_1" && String(r).replace(/<[^>]+>/g, "").length > 24);
  }

  function buildLocalBusiness() {
    var ogImg = OG_FALLBACK;
    if (window.I18N && window.I18N.t) {
      var fromLocale = window.I18N.t("og_image_default");
      if (fromLocale && fromLocale !== "og_image_default" && fromLocale.indexOf("postimg") === -1) {
        ogImg = fromLocale;
      }
    }
    if (ogImg.charAt(0) === "/") {
      ogImg = absUrl(ogImg);
    }
    var ld = {
      "@context": "https://schema.org",
      "@type": "LodgingBusiness",
      name: "Apartments Near Baku Airport",
      url: "https://apartmentsnearbakuairport.com/",
      telephone: "+994506581718",
      email: "info@apartmentsnearbakuairport.com",
      image: ogImg,
      priceRange: "₼50+",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mardakan Highway, Aviator residential complex",
        addressLocality: "Baku",
        addressCountry: "AZ",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.4675,
        longitude: 50.0467,
      },
      checkinTime: "14:00",
      checkoutTime: "12:00",
      numberOfRooms: 6,
      description:
        "Apartments Near Baku Airport — short-term apartments in Baku, Azerbaijan near Heydar Aliyev International Airport (GYD). Prices start from 50 manat (50 AZN) per night. Airport transfer terms confirmed on WhatsApp. Locker storage. WhatsApp +994506581718.",
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Airport transfer", value: true },
        { "@type": "LocationFeatureSpecification", name: "Locker storage", value: true },
        { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
        { "@type": "LocationFeatureSpecification", name: "Kitchen", value: true },
      ],
      availableLanguage: ["az", "en", "ru", "tr"],
      sameAs: SAME_AS_PROFILES,
      potentialAction: {
        "@type": "ReserveAction",
        target: "https://wa.me/994506581718",
      },
    };
    return ld;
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
    var canonicalPath = path.split("?")[0] || "/";
    if (canonicalPath.indexOf("apartment-detail.html") !== -1 && path.indexOf("?") !== -1) {
      canonicalPath = path;
    }
    if (!hasPathLang() && (canonicalPath === "/" || canonicalPath === "")) {
      canonicalPath = "/";
    }

    var canonical = absUrl(canonicalPath);

    var link = document.getElementById("seo-canonical");
    if (link) link.setAttribute("href", canonical);

    var hreflangBase = canonicalPath.split("?")[0] || "/";
    if (hreflangBase === "/index.html") hreflangBase = "/";

    document.querySelectorAll("link[data-hreflang]").forEach(function (el) {
      var lang = el.getAttribute("data-hreflang");
      if (HREFLANG_LANGS.indexOf(lang) === -1) {
        el.removeAttribute("href");
        return;
      }
      if (hasPathLang() || hreflangBase.match(/^\/(en|az|ru|tr)\//)) {
        el.setAttribute("href", absUrl(swapLangInPath(hreflangBase, lang)));
      } else {
        el.setAttribute("href", absUrl(langHomePath(lang)));
      }
    });

    var xdef = document.getElementById("hreflang-x-default");
    if (xdef) {
      xdef.setAttribute(
        "href",
        absUrl(hasPathLang() ? swapLangInPath(hreflangBase, "en") : langHomePath("en"))
      );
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