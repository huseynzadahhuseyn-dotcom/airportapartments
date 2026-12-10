/**
 * Compact cookie consent. Analytics / advertising scripts load only after Accept.
 * Reject keeps essential cookies only (language preference remains allowed).
 */
(function () {
  "use strict";

  var STORAGE_KEY = "cookie_consent_v1";
  var banner;
  var pendingScripts = [];

  function readConsent() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && (parsed.choice === "accepted" || parsed.choice === "rejected")) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  function writeConsent(choice) {
    var payload = { choice: choice, ts: Date.now() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
    return payload;
  }

  function isAccepted() {
    var c = readConsent();
    return !!(c && c.choice === "accepted");
  }

  /**
   * Queue a third-party script; runs only when visitor has accepted.
   * Usage: window.CookieConsent.loadScript({ src, async, defer, id })
   */
  function loadScript(opts) {
    if (!opts || !opts.src) return;
    if (isAccepted()) {
      injectScript(opts);
    } else {
      pendingScripts.push(opts);
    }
  }

  function injectScript(opts) {
    if (opts.id && document.getElementById(opts.id)) return;
    var s = document.createElement("script");
    s.src = opts.src;
    if (opts.id) s.id = opts.id;
    if (opts.async) s.async = true;
    if (opts.defer) s.defer = true;
    document.head.appendChild(s);
  }

  function flushPending() {
    if (!isAccepted()) return;
    var queue = pendingScripts.slice();
    pendingScripts = [];
    queue.forEach(injectScript);
    document.documentElement.setAttribute("data-consent-analytics", "granted");
    window.dispatchEvent(new CustomEvent("cookie:accepted"));
  }

  function denyAnalytics() {
    pendingScripts = [];
    document.documentElement.setAttribute("data-consent-analytics", "denied");
    window.dispatchEvent(new CustomEvent("cookie:rejected"));
  }

  function hideBanner() {
    if (!banner) return;
    banner.setAttribute("hidden", "");
    banner.classList.remove("is-visible");
    document.body.classList.remove("has-cookie-banner");
  }

  function showBanner() {
    if (!banner) return;
    banner.removeAttribute("hidden");
    banner.classList.add("is-visible");
    document.body.classList.add("has-cookie-banner");
  }

  function onAccept() {
    writeConsent("accepted");
    hideBanner();
    flushPending();
  }

  function onReject() {
    writeConsent("rejected");
    hideBanner();
    denyAnalytics();
  }

  function init() {
    banner = document.getElementById("cookie-banner");
    if (!banner) return;

    var acceptBtn = banner.querySelector("[data-cookie-accept]");
    var rejectBtn = banner.querySelector("[data-cookie-reject]");
    if (acceptBtn) acceptBtn.addEventListener("click", onAccept);
    if (rejectBtn) rejectBtn.addEventListener("click", onReject);

    var existing = readConsent();
    if (existing) {
      hideBanner();
      if (existing.choice === "accepted") flushPending();
      else denyAnalytics();
      return;
    }

    showBanner();
    denyAnalytics();
  }

  window.CookieConsent = {
    loadScript: loadScript,
    hasAnalyticsConsent: isAccepted,
    getConsent: readConsent,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
