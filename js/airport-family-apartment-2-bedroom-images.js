/**
 * Family Apartment Near Baku Airport (GYD) — listing `airport-family-apartment-2-bedroom` only.
 * First image: primary interior (WhatsApp). Remaining URLs preserve full gallery for cards + detail.
 */
(function () {
  "use strict";

  var COVER_FIRST =
    "/images/family-01.jpg";

  var REST = [
    "/images/family-02.png",
    "/images/family-03.jpg",
    "/images/family-04.jpg",
    "/images/family-05.jpg",
    "/images/family-06.jpg",
    "/images/family-07.png",
    "/images/family-08.png",
    "/images/family-09.jpg",
    "/images/family-10.jpg",
    "/images/family-11.jpg",
    "/images/family-12.jpg",
    "/images/family-13.jpg",
    "/images/family-14.jpg",
    "/images/family-15.jpg",
    "/images/family-16.jpg",
    "/images/listings/listing-family-17.webp",
  ];

  var out = [COVER_FIRST];
  for (var i = 0; i < REST.length; i++) {
    if (REST[i] !== COVER_FIRST) out.push(REST[i]);
  }

  window.AIRPORT_FAMILY_APARTMENT_2_BEDROOM_IMAGE_URLS = out;
})();
