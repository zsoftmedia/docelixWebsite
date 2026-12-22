/**
 * Loads the consent-gated Tag Manager bootstrap (public/scripts/gtm-consent.js): consent mode defaults to "denied" and
 * the container loads only after opt-in, so no Google request precedes it.
 *
 * A file, not an inline <script>: React 19 never runs inline scripts it renders in the browser and warns about them,
 * while an async script with src is a resource React loads in either case. The nonce lets it past the CSP.
 */
export function GoogleTagManager({ id, nonce }: { id: string; nonce?: string }) {
  return <script async src="/scripts/gtm-consent.js" data-gtm={id} nonce={nonce} />;
}
