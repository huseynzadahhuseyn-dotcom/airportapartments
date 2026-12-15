/**
 * Loads locales/*.json, applies data-i18n / data-i18n-html / aria / title / img alt,
 * updates document title & meta, runs `window.__i18nDomHydrators`, then dispatches i18n:applied.
 *
 * Locales: en (base), az, tr, ru — non-English bundles merge over en.json for missing keys.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "site_lang";
  var SUPPORTED = ["en", "az", "tr", "ru"];
  var DEFAULT_LANG = "en";

  var bundle = null;
  var currentLang = DEFAULT_LANG;

  function normalizeStoredLang(code) {
    if (!code || typeof code !== "string") return DEFAULT_LANG;
    var s = code.trim().toLowerCase();
    if (s === "ar") return DEFAULT_LANG;
    if (SUPPORTED.indexOf(s) !== -1) return s;
    return DEFAULT_LANG;
  }

  function langFromPath() {
    try {
      var path = window.location.pathname || "";
      var m = path.match(/^\/(en|az|ru|tr)(\/|$)/);
      if (m) return normalizeStoredLang(m[1]);
    } catch (e0) {}
    return "";
  }

  function hasPathLangPrefix() {
    try {
      return /^\/(en|az|ru|tr)(\/|$)/.test(window.location.pathname || "");
    } catch (e1) {
      return false;
    }
  }

  function langFromQuery() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      var q = params.get("lang");
      if (q) return normalizeStoredLang(q);
    } catch (e) {}
    return "";
  }

  function getLang() {
    var path = "/";
    try {
      path = window.location.pathname || "/";
    } catch (ePath) {}
    var prefixed = path.match(/^\/(az|ru|tr)(\/|$)/);
    if (prefixed) {
      try {
        localStorage.setItem(STORAGE_KEY, prefixed[1]);
      } catch (eP) {}
      return prefixed[1];
    }
    if (/^\/en(\/|$)/.test(path)) return "en";
    try {
      localStorage.setItem(STORAGE_KEY, "en");
    } catch (eEn) {}
    return "en";
  }

  function syncLangInUrl() {
    /* Language lives in the path (/ , /az/ , /ru/ , /tr/), not ?lang=. */
  }

  function setLang(lang) {
    var l = normalizeStoredLang(lang);
    if (SUPPORTED.indexOf(l) === -1) l = DEFAULT_LANG;
    currentLang = l;
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch (e) {}
    document.documentElement.setAttribute("lang", l);
    document.documentElement.setAttribute("dir", "ltr");
    syncLangInUrl(l);
  }

  function localeFetchUrl(lang) {
    return "/locales/" + encodeURIComponent(lang) + ".json";
  }

  function interpolate(str, vars) {
    if (!str || !vars) return str;
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] != null ? String(vars[k]) : "";
    });
  }

  function t(key, vars) {
    if (!bundle || !key) return "";
    var raw = bundle[key];
    if (raw == null) return key;
    return interpolate(String(raw), vars);
  }

  function applyMeta() {
    var html = document.documentElement;
    var titleKey = html.getAttribute("data-i18n-page-title") || "page_title";
    var metaKey = html.getAttribute("data-i18n-meta-description") || "meta_description";

    var titleEl = document.getElementById("page-title");
    if (titleEl) titleEl.textContent = t(titleKey);

    var md = document.getElementById("meta-description");
    if (md) md.setAttribute("content", t(metaKey));

    var base = window.location.href.split("#")[0];
    var ogTitle = t(titleKey);
    var ogDesc = t(metaKey);

    function setMeta(id, attr, val) {
      var el = document.getElementById(id);
      if (el && val) el.setAttribute(attr, val);
    }

    setMeta("og-title", "content", ogTitle);
    setMeta("og-desc", "content", ogDesc);
    setMeta("og-url", "content", base.split("?")[0]);
    setMeta("tw-title", "content", ogTitle);
    setMeta("tw-desc", "content", ogDesc);

    var siteName = document.getElementById("og-site-name");
    if (siteName) siteName.setAttribute("content", t("logo_text_fallback") || "Airport Apartments");

    var ogDefault = t("og_image_default") || "/images/avia-01.jpg";
    if (ogDefault === "og_image_default") {
      ogDefault = "/images/avia-01.jpg";
    }
    var ogImg = document.getElementById("og-image");
    if (ogImg) ogImg.setAttribute("content", ogDefault);
    var twImg = document.getElementById("tw-image");
    if (twImg) twImg.setAttribute("content", ogDefault);

    var localeMap = { en: "en_US", az: "az_AZ", tr: "tr_TR", ru: "ru_RU" };
    var ogLoc = document.getElementById("og-locale");
    if (ogLoc) ogLoc.setAttribute("content", localeMap[currentLang] || "en_US");
  }

  function applyToRoot(root) {
    var scope = root || document;

    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;
      var val = t(key);
      if (val === "") return;
      if (el.tagName === "IMG") {
        el.setAttribute("alt", val);
        return;
      }
      if (el.getAttribute("data-i18n-html") === "true") {
        if (val) el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    scope.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria-label");
      if (key) {
        var v = t(key);
        if (v && v !== key) el.setAttribute("aria-label", v);
      }
    });

    scope.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (key) {
        var v = t(key);
        if (v && v !== key) el.setAttribute("title", v);
      }
    });

    scope.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (key) {
        var v = t(key);
        if (v && v !== key) el.setAttribute("placeholder", v);
      }
    });
  }

  function updateLangButtons() {
    document.querySelectorAll(".lang-btn[data-set-lang]").forEach(function (btn) {
      var l = btn.getAttribute("data-set-lang");
      var on = l === currentLang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("lang-btn-active", on);
      if (on) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  }

  function applyAll() {
    applyToRoot(document);
    applyMeta();
    updateLangButtons();
    var hydrators = window.__i18nDomHydrators;
    if (Array.isArray(hydrators) && hydrators.length) {
      for (var hi = 0; hi < hydrators.length; hi++) {
        try {
          hydrators[hi]();
        } catch (e) {}
      }
    }
    window.dispatchEvent(new CustomEvent("i18n:applied", { detail: { lang: currentLang } }));
  }

  function mergeBundles(enBase, overlay) {
    var merged = Object.assign({}, enBase || {});
    if (overlay) {
      Object.keys(overlay).forEach(function (k) {
        var v = overlay[k];
        if (v != null && v !== "") merged[k] = v;
      });
    }
    return merged;
  }

  function loadBundle(lang) {
    var target = normalizeStoredLang(lang);
    if (SUPPORTED.indexOf(target) === -1) target = DEFAULT_LANG;

    function finish(enBase, overlay) {
      bundle = mergeBundles(enBase, overlay);
      setLang(target);
      applyAll();
    }

    return fetch(localeFetchUrl("en"), { credentials: "same-origin" })
      .then(function (r) {
        if (!r.ok) throw new Error("en");
        return r.json();
      })
      .then(function (enBase) {
        if (target === "en") {
          finish(enBase, {});
          return;
        }
        return fetch(localeFetchUrl(target), { credentials: "same-origin" })
          .then(function (r) {
            if (!r.ok) throw new Error(target);
            return r.json();
          })
          .then(function (loc) {
            finish(enBase, loc);
          })
          .catch(function () {
            finish(enBase, {});
          });
      })
      .catch(function () {
        bundle = {};
        setLang(DEFAULT_LANG);
        applyAll();
      });
  }

  function switchLangPath(targetLang) {
    var path = window.location.pathname || "/";
    var hash = window.location.hash || "";
    var lang = normalizeStoredLang(targetLang);
    var stripped = path.replace(/^\/(en|az|ru|tr)(?=\/|$)/, "") || "/";
    if (stripped.charAt(0) !== "/") stripped = "/" + stripped;
    if (stripped === "/index.html") stripped = "/";
    var dest = lang === "en" ? stripped : "/" + lang + (stripped === "/" ? "/" : stripped);
    dest = dest.replace(/\/{2,}/g, "/");
    if (dest.charAt(dest.length - 1) !== "/" && dest.indexOf(".") === -1) dest += "/";
    window.location.href = dest + hash;
  }

  function initLangSwitchers() {
    document.querySelectorAll(".lang-btn[data-set-lang]").forEach(function (btn) {
      if (btn.tagName === "A") return;
      btn.addEventListener("click", function () {
        var l = btn.getAttribute("data-set-lang");
        if (!l) return;
        var next = normalizeStoredLang(l);
        if (next === currentLang) return;
        switchLangPath(next);
      });
    });
  }

  window.I18N = {
    t: t,
    apply: function (root) {
      applyToRoot(root || document);
    },
    getLang: function () {
      return currentLang;
    },
    setLang: loadBundle,
  };

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitchers();
    var initial = getLang();
    if (hasPathLangPrefix()) {
      loadBundle(initial);
    } else {
      loadBundle(initial);
    }
  });
})();