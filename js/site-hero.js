/**
 * Applies centralized hero image config.
 * Uses placeholder when the final photo is absent or fails — never shows a broken icon.
 */
(function () {
  "use strict";

  function applyHeroImage() {
    var cfg = window.SITE_IMAGES && window.SITE_IMAGES.hero;
    if (!cfg) return;

    var frame = document.querySelector("[data-hero-media]");
    if (!frame) return;

    var img = frame.querySelector("[data-hero-img]");
    var fallback = frame.querySelector("[data-hero-fallback]");
    if (!img) return;

    var placeholder = cfg.placeholder || "/images/hero-placeholder.svg";
    var preferred = cfg.src || placeholder;
    var alt =
      (window.I18N && typeof window.I18N.t === "function" && cfg.altKey
        ? window.I18N.t(cfg.altKey)
        : "") || "";

    img.setAttribute("width", String(cfg.width || 1200));
    img.setAttribute("height", String(cfg.height || 1500));
    img.setAttribute("alt", alt);
    img.setAttribute("data-no-img-fallback", "true");

    function showFallback() {
      img.setAttribute("hidden", "");
      try {
        img.removeAttribute("src");
      } catch (e0) {}
      if (fallback) {
        fallback.style.backgroundImage = 'url("' + placeholder + '")';
        fallback.removeAttribute("hidden");
      }
      frame.classList.add("hero-media--placeholder");
      frame.classList.remove("hero-media--photo");
    }

    function showPhoto(src, isFinalPhoto) {
      img.onload = function () {
        /* Decorative SVG placeholders stay in placeholder mode (CSS skyline remains). */
        if (!isFinalPhoto) {
          showFallback();
          return;
        }
        img.removeAttribute("hidden");
        if (fallback) fallback.setAttribute("hidden", "");
        frame.classList.add("hero-media--photo");
        frame.classList.remove("hero-media--placeholder");
      };
      img.onerror = function () {
        showFallback();
      };
      img.src = src;
    }

    var existing = img.getAttribute("src") || "";
    if (existing && existing !== placeholder) {
      img.onload = function () {
        img.removeAttribute("hidden");
        if (fallback) fallback.setAttribute("hidden", "");
        frame.classList.add("hero-media--photo");
        frame.classList.remove("hero-media--placeholder");
      };
      img.onerror = function () {
        showFallback();
      };
      if (img.complete && img.naturalWidth > 0) {
        img.onload();
      }
      return;
    }
    showFallback();
    if (preferred && preferred !== placeholder) {
      showPhoto(preferred, true);
    }
  }

  window.applyHeroImage = applyHeroImage;
  window.addEventListener("i18n:applied", applyHeroImage);
  document.addEventListener("DOMContentLoaded", function () {
    if (!window.I18N) applyHeroImage();
  });
})();
