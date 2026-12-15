/**
 * Central image paths for the site.
 * Replace `hero.src` with the final photograph path when ready (e.g. "/images/hero.jpg").
 * Until then, `hero.placeholder` is used so the layout never shows a broken image.
 */
(function (global) {
  "use strict";

  var SITE_IMAGES = {
    placeholder: "/images/placeholder.svg",
    hero: {
      src: "/images/hero.jpg",
      placeholder: "/images/hero-placeholder.svg",
      width: 1024,
      height: 768,
      altKey: "hero_image_alt",
    },
  };

  global.SITE_IMAGES = SITE_IMAGES;
})(typeof window !== "undefined" ? window : this);
