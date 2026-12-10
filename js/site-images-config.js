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
      /** Final photo path — swap this when you upload the real hero photograph. */
      src: "/images/hero.jpg",
      /** Attractive stand-in used when hero.src is missing or fails to load. */
      placeholder: "/images/hero-placeholder.svg",
      width: 1200,
      height: 1500,
      altKey: "hero_image_alt",
    },
  };

  global.SITE_IMAGES = SITE_IMAGES;
})(typeof window !== "undefined" ? window : this);
