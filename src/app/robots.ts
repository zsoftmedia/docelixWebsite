import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Crawlers obey only the most specific group that names them, so every named group repeats the private paths:
 * a group with only "Allow: /" would open /api/ to that crawler. robots.txt is a crawl hint, not access control;
 * the admin API checks the sign-in itself. The admin page is not listed: it is noindex, and blocking it would hide that.
 */
const privatePaths = ["/api/", "/app/", "/account/", "/preview/"];

/**
 * Search and answer engines that link back to docelix.at may crawl the public pages. AI training crawlers follow the
 * company's content-use choice: GPTBot (OpenAI training) is blocked; Google-Extended (Gemini training) is allowed.
 * Change these two only on the company's instruction.
 */
const searchCrawlers = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      { userAgent: searchCrawlers, allow: "/", disallow: privatePaths },
      { userAgent: "GPTBot", disallow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
