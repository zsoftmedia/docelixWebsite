/**
 * Render the bootstrap in the initial HTML. CookieConsent publishes both saved
 * preferences on mount and subsequent changes. No Google request precedes opt-in.
 */
export function GoogleTagManager({ id, nonce }: { id: string; nonce?: string }) {
  const src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(id);
  const bootstrap = `
(function (w, d) {
  if (w.__docelixGtm) return;
  w.__docelixGtm = true;
  var nonce = d.currentScript.nonce;
  var layer = w.dataLayer = w.dataLayer || [];
  function gtag() { layer.push(arguments); }
  w.gtag = w.gtag || gtag;
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });

  w.addEventListener('docelix:cookie-consent', function (event) {
    var choice = event.detail || {};
    var analytics = choice.analytics === true;
    var marketing = choice.marketing === true;
    var ads = marketing ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: ads, ad_user_data: ads, ad_personalization: ads
    });
    if (!analytics && !marketing) return;
    if (d.getElementById('gtm-container')) return;
    layer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    var script = d.createElement('script');
    script.id = 'gtm-container';
    script.async = true;
    script.src = ${JSON.stringify(src)};
    if (nonce) script.nonce = nonce;
    script.onerror = function () { script.remove(); };
    d.head.appendChild(script);
  });
})(window, document);`;
  // Browsers hide the nonce attribute after parsing, so the client sees "" and React would warn.
  return <script id="gtm-bootstrap" nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bootstrap }} />;
}
