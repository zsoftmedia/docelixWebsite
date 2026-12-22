/*
 * Google Tag Manager behind cookie consent (loaded by src/components/GoogleTagManager.tsx).
 * Sets Google consent mode to "denied", then loads the GTM container only after the visitor opts in to analytics or
 * marketing. No Google request precedes opt-in. The container ID comes from this tag's data-gtm attribute.
 *
 * CookieConsent publishes the saved choice when the page starts and every later change as the
 * "docelix:cookie-consent" event, and mirrors it on <html data-cookie-analytics/-marketing>. This file loads async, so
 * it may run after the first event: it also applies a choice that is already on <html>.
 */
(function (w, d) {
  if (w.__docelixGtm) return;
  var self = d.currentScript;
  var id = self && self.dataset.gtm;
  if (!id) return;
  w.__docelixGtm = true;
  var nonce = self.nonce;
  var layer = (w.dataLayer = w.dataLayer || []);
  function gtag() { layer.push(arguments); }
  w.gtag = w.gtag || gtag;
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });

  function apply(choice) {
    var analytics = choice.analytics === true;
    var marketing = choice.marketing === true;
    var ads = marketing ? 'granted' : 'denied';
    w.gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: ads, ad_user_data: ads, ad_personalization: ads
    });
    if (!analytics && !marketing) return;
    if (d.getElementById('gtm-container')) return;
    layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var script = d.createElement('script');
    script.id = 'gtm-container';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id);
    if (nonce) script.nonce = nonce;
    script.onerror = function () { script.remove(); };
    d.head.appendChild(script);
  }

  w.addEventListener('docelix:cookie-consent', function (event) { apply(event.detail || {}); });

  var saved = d.documentElement.dataset;
  if (saved.cookieAnalytics !== undefined) {
    apply({ analytics: saved.cookieAnalytics === 'true', marketing: saved.cookieMarketing === 'true' });
  }
})(window, document);
