// Technical SEO check against a running site (no dependencies).
//
//   npm run test:seo                          # http://localhost:3005 (a `next start` build)
//   npm run test:seo -- https://docelix.at    # the live site, read-only
//
// It reads the sitemap and robots.txt, fetches every sitemap page and checks metadata, canonical and hreflang links,
// JSON-LD, redirects and 404 handling. Exit code 1 when any check fails. Content URLs in the sitemap always use the
// production host (NEXT_PUBLIC_SITE_URL); they are fetched from the base URL given here.

const base = (process.argv[2] || process.env.SEO_CHECK_BASE || "http://localhost:3005").replace(/\/$/, "");
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://docelix.at").replace(/\/$/, "");
const concurrency = Number(process.env.SEO_CHECK_CONCURRENCY || 3);
const toBase = (url) => url.replace(site, base);

const failures = [];
const warnings = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);
const warn = (where, message) => warnings.push(`${where}: ${message}`);

const decode = (s) => s?.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag, name) => decode((tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i")) || [])[1]);
const all = (re, s) => [...s.matchAll(re)].map((m) => m[1]);

async function get(url, init = {}) {
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30000), headers: { "user-agent": "docelix-seo-check" }, ...init });
  return { status: response.status, location: response.headers.get("location"), text: response.status === 200 ? await response.text() : "" };
}

function parsePage(html) {
  const metas = html.match(/<meta\s[^>]*>/g) || [];
  const meta = (key, value) => attr(metas.find((m) => new RegExp(`${key}="${value}"`).test(m)) || "", "content");
  const links = html.match(/<link\s[^>]*>/g) || [];
  const ld = [];
  const ldErrors = [];
  for (const block of all(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, html)) {
    try { ld.push(JSON.parse(block)); } catch (error) { ldErrors.push(String(error)); }
  }
  return {
    lang: (html.match(/<html[^>]*\slang="([^"]*)"/) || [])[1],
    title: decode((html.match(/<title>([^<]*)<\/title>/) || [])[1]),
    description: meta("name", "description"),
    robots: meta("name", "robots"),
    canonical: attr(links.find((l) => /rel="canonical"/.test(l)) || "", "href"),
    alternates: Object.fromEntries(links.filter((l) => /rel="alternate"/.test(l) && /hreflang=/i.test(l)).map((l) => [attr(l, "hrefLang") || attr(l, "hreflang"), attr(l, "href")])),
    ogUrl: meta("property", "og:url"),
    ogTitle: meta("property", "og:title"),
    ogImage: meta("property", "og:image"),
    twitterCard: meta("name", "twitter:card"),
    h1: all(/<h1[^>]*>([\s\S]*?)<\/h1>/g, html).length,
    ld,
    ldErrors,
    text: html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "),
  };
}

/** Every node of a JSON-LD document, nested ones included. */
function nodes(data, out = []) {
  if (Array.isArray(data)) data.forEach((item) => nodes(item, out));
  else if (data && typeof data === "object") { if (data["@type"]) out.push(data); Object.values(data).forEach((value) => nodes(value, out)); }
  return out;
}

function checkStructuredData(url, page) {
  for (const error of page.ldErrors) fail(url, `JSON-LD does not parse (${error})`);
  const found = page.ld.flatMap((doc) => nodes(doc));
  for (const node of found) {
    const type = [].concat(node["@type"]).join(",");
    // Ratings and reviews only with real, visible reviews; the site has none.
    if (/AggregateRating|Review/.test(type) || node.aggregateRating || node.review) fail(url, `${type} carries ratings or reviews`);
    for (const key of ["url", "mainEntityOfPage", "item"]) {
      const value = node[key];
      if (typeof value === "string" && value.startsWith("http") && !value.startsWith(site) && !["ImageObject", "CreativeWork"].includes(type)) warn(url, `${type}.${key} points off-site (${value})`);
    }
    if (type === "BlogPosting" && node.mainEntityOfPage !== page.canonical) fail(url, `BlogPosting.mainEntityOfPage ${node.mainEntityOfPage} is not the canonical ${page.canonical}`);
    if (type === "BreadcrumbList") {
      const items = node.itemListElement || [];
      if (items.at(-1)?.item !== page.canonical) fail(url, `breadcrumb ends at ${items.at(-1)?.item}, not the canonical`);
      items.forEach((item, index) => item.position !== index + 1 && fail(url, "breadcrumb positions are not 1..n"));
    }
    if (type === "FAQPage") {
      for (const question of node.mainEntity || []) {
        if (!page.text.includes(decode(question.name))) fail(url, `FAQ question not visible on the page: ${question.name}`);
      }
    }
  }
  return found.map((node) => [].concat(node["@type"]).join(","));
}

async function main() {
  // robots.txt: every group that allows crawling keeps the private paths closed.
  const robots = await get(`${base}/robots.txt`);
  if (robots.status !== 200) fail("robots.txt", `status ${robots.status}`);
  const groups = robots.text.split(/\n\s*\n/).filter((g) => /user-agent/i.test(g));
  for (const group of groups) {
    const agents = all(/user-agent:\s*(.+)/gi, group).join(", ");
    const allowsAll = /^allow:\s*\/\s*$/im.test(group);
    if (allowsAll && !/^disallow:\s*\/api\/\s*$/im.test(group)) fail("robots.txt", `group "${agents}" allows / without disallowing /api/`);
  }
  if (!/sitemap:\s*\S+\/sitemap\.xml/i.test(robots.text)) fail("robots.txt", "no Sitemap line");

  // Sitemap: only 200 pages, no duplicates, no private paths.
  const sitemap = await get(`${base}/sitemap.xml`);
  if (sitemap.status !== 200) { fail("sitemap.xml", `status ${sitemap.status}`); return; }
  const urls = all(/<loc>([^<]+)<\/loc>/g, sitemap.text);
  if (!urls.length) fail("sitemap.xml", "no URLs");
  if (new Set(urls).size !== urls.length) fail("sitemap.xml", "duplicate URLs");
  for (const url of urls) {
    if (!url.startsWith(`${site}/`)) fail("sitemap.xml", `foreign or bare URL ${url}`);
    if (/\/(admin|api|app|account|preview)(\/|$)/.test(url)) fail("sitemap.xml", `private URL ${url}`);
  }
  const lastmods = all(/<lastmod>([^<]+)<\/lastmod>/g, sitemap.text);
  if (lastmods.length && new Set(lastmods).size === 1 && lastmods.length > 3) warn("sitemap.xml", "every lastmod is the same (build time?)");

  // Pages.
  const pages = new Map();
  const queue = [...urls];
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (queue.length) {
      const url = queue.shift();
      const response = await get(toBase(url));
      if (response.status !== 200) { fail(url, `status ${response.status}${response.location ? ` → ${response.location}` : ""}`); continue; }
      pages.set(url, parsePage(response.text));
    }
  }));

  const titles = new Map();
  const descriptions = new Map();
  const typeCounts = {};
  for (const [url, page] of pages) {
    const locale = url.slice(site.length + 1).split("/")[0];
    if (page.lang !== locale) fail(url, `html lang "${page.lang}"`);
    if (!page.title) fail(url, "no <title>"); else if (page.title.length > 70) warn(url, `title ${page.title.length} characters`);
    if (!page.description) fail(url, "no meta description"); else if (page.description.length > 170) warn(url, `description ${page.description.length} characters`); else if (page.description.length < 70) warn(url, `description only ${page.description.length} characters`);
    if (page.robots && /noindex/.test(page.robots)) fail(url, `listed in the sitemap but robots="${page.robots}"`);
    if (page.canonical !== url) fail(url, `canonical is ${page.canonical}`);
    if (page.ogUrl !== url) fail(url, `og:url is ${page.ogUrl}`);
    if (!page.ogTitle || !page.ogImage) fail(url, "Open Graph title or image missing");
    if (!page.twitterCard) fail(url, "twitter:card missing");
    if (page.h1 !== 1) fail(url, `${page.h1} <h1> elements`);
    if (page.alternates[locale] !== url) fail(url, `hreflang ${locale} is ${page.alternates[locale]}, not the page itself`);
    if (!page.alternates["x-default"]) fail(url, "no x-default hreflang");
    for (const [lang, href] of Object.entries(page.alternates)) {
      if (lang === "x-default" || lang === locale) continue;
      const other = pages.get(href);
      if (!other) { if (urls.includes(href)) continue; fail(url, `hreflang ${lang} → ${href} is not in the sitemap`); continue; }
      if (other.alternates[locale] !== url) fail(url, `hreflang ${lang} → ${href} does not link back (it says ${other.alternates[locale]})`);
    }
    titles.set(page.title, [...(titles.get(page.title) || []), url]);
    descriptions.set(page.description, [...(descriptions.get(page.description) || []), url]);
    for (const type of checkStructuredData(url, page)) typeCounts[type] = (typeCounts[type] || 0) + 1;
  }
  for (const [title, list] of titles) if (list.length > 1) fail("titles", `"${title}" on ${list.join(", ")}`);
  for (const [description, list] of descriptions) if (list.length > 1) fail("descriptions", `"${description.slice(0, 60)}…" on ${list.join(", ")}`);

  // Redirects and errors.
  const expectations = [
    ["/", 308, `${site}/de`],
    ["/de/", 308, `${site}/de`],
    ["/pricing", 308, `${site}/de/pricing`],
    ["/de/pricing/", 308, `${site}/de/pricing`],
    ["/de/this-page-does-not-exist", 404],
    ["/fr", 404],
    ["/de/blog/this-article-does-not-exist", 404],
    ["/de/features/this-feature-does-not-exist", 404],
  ];
  for (const [path, status, target] of expectations) {
    const response = await get(`${base}${path}`);
    const location = response.location ? new URL(response.location, `${site}/`).href.replace(/\/$/, "") : null;
    if (response.status !== status) fail(path, `status ${response.status}, expected ${status}`);
    else if (target && location !== target) fail(path, `redirects to ${location}, expected ${target}`);
  }
  for (const path of ["/de/admin", "/en/admin"]) {
    const response = await get(`${base}${path}`);
    if (response.status === 200 && !/<meta name="robots" content="[^"]*noindex/.test(response.text)) fail(path, "admin page is indexable");
  }
  const adminApi = await get(`${base}/api/admin/blog-posts`);
  if (adminApi.status !== 401) fail("/api/admin/blog-posts", `status ${adminApi.status} without sign-in, expected 401`);

  console.log(`Checked ${pages.size} of ${urls.length} sitemap pages on ${base}`);
  console.log(`Structured data: ${Object.entries(typeCounts).map(([type, count]) => `${type} ${count}`).join(", ") || "none"}`);
  if (warnings.length) console.log(`\n${warnings.length} warning(s):\n  ${warnings.join("\n  ")}`);
  if (failures.length) { console.log(`\n${failures.length} failure(s):\n  ${failures.join("\n  ")}`); process.exitCode = 1; }
  else console.log("\nAll checks passed.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
