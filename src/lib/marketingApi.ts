import { NextResponse } from "next/server";

/** Server-side Docelix API base. Local development uses the Docelix API on port 3000. */
export const apiBase = (process.env.DOCELIX_API_URL || process.env.NEXT_PUBLIC_DOCELIX_API_URL || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:3000/api" : "https://main.docelix.at/api")).replace(/\/$/, "");

/**
 * Public content requests give up after this long, so a slow or unreachable API cannot hold up a page or the sitemap:
 * callers then show their "unavailable" state (blog list empty, adviser directory notice) instead of hanging.
 */
const PUBLIC_FETCH_TIMEOUT_MS = 6000;

/** Fetch for public, cacheable content, with a timeout and a server log line that names what failed. */
async function publicFetch(path: string): Promise<Response | null> {
  try {
    const response = await fetch(`${apiBase}${path}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(PUBLIC_FETCH_TIMEOUT_MS) });
    if (!response.ok && response.status !== 404 && response.status !== 400) console.warn(`[marketingApi] ${path} answered ${response.status}`);
    return response;
  } catch (error) {
    console.warn(`[marketingApi] ${path} failed: ${error instanceof Error ? error.name : "error"}`);
    return null;
  }
}

export type BlogPost = {
  id: string;
  locale: "de" | "en";
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  cover_image_url: string | null;
  author_name: string;
  status?: "draft" | "published";
  published_at: string | null;
  /** Published versions of this article in other languages (single-post endpoint only). */
  translations?: { locale: "de" | "en"; slug: string }[];
  created_at?: string;
  updated_at?: string;
  /** SEO and review fields (single-post endpoint; absent on older APIs, so every one is optional). */
  seo_title?: string | null;
  meta_description?: string | null;
  og_image_url?: string | null;
  reviewed_by?: string | null;
  reviewed_at?: string | null;
  sources?: { title: string; url: string }[];
};

export async function getPublishedPosts(locale: string): Promise<BlogPost[]> {
  try {
    const response = await publicFetch(`/public/blog?locale=${encodeURIComponent(locale)}`);
    if (!response?.ok) return [];
    const result = await response.json();
    return Array.isArray(result.data) ? result.data : [];
  } catch {
    return [];
  }
}

export async function getPublishedPost(locale: string, slug: string): Promise<BlogPost | null> {
  try {
    const response = await publicFetch(`/public/blog/${encodeURIComponent(slug)}?locale=${encodeURIComponent(locale)}`);
    if (!response) return null;
    if (!response.ok) return null;
    const result = await response.json();
    return result.data || null;
  } catch {
    return null;
  }
}

/** A practice listed in the public adviser directory (opt-in; see docelix GET /api/public/advisers). */
export type PublicAdviser = {
  id: string;
  role: "tax_adviser" | "accountant";
  practice_name: string;
  contact_name: string | null;
  logo_url: string | null;
  city: string;
  postal_code: string | null;
  country: string | null;
  description: string | null;
  services: string[];
  website: string | null;
  contact_email: string | null;
  phone: string | null;
  professional_body: "ksw" | "stbk" | "other" | null;
};

export type AdviserRole = PublicAdviser["role"];
export type AdviserQuery = { role?: AdviserRole; city?: string; q?: string; page?: number; limit?: number };
type AdviserPage = { data: PublicAdviser[]; total: number; page: number; limit: number };

/**
 * One page of the directory from GET /api/public/advisers (filters run on the API). Without page/limit the API
 * returns the whole filtered list. Null when the directory could not be reached, so the page can say so instead of "none".
 */
export async function getPublicAdvisers(query: AdviserQuery = {}): Promise<AdviserPage | null> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value !== undefined && value !== "") params.set(key, String(value));
  try {
    const response = await publicFetch(`/public/advisers${params.size ? `?${params}` : ""}`);
    if (!response?.ok) return null;
    const result = await response.json();
    return Array.isArray(result.data) ? { data: result.data, total: Number(result.total) || 0, page: Number(result.page) || 1, limit: Number(result.limit) || result.data.length } : null;
  } catch {
    return null;
  }
}

/** One practice from GET /api/public/advisers/{id}: "not_found" once it is no longer listed, null when unreachable. */
export async function getPublicAdviser(id: string): Promise<PublicAdviser | "not_found" | null> {
  if (!/^[a-f0-9]{16}$/.test(id)) return "not_found";
  try {
    const response = await publicFetch(`/public/advisers/${id}`);
    if (!response) return null;
    if (response.status === 404 || response.status === 400) return "not_found";
    if (!response.ok) return null;
    const result = await response.json();
    return result.data ?? null;
  } catch {
    return null;
  }
}

export async function proxyAdminRequest(request: Request, backendPath: string): Promise<Response> {
  const authorization = request.headers.get("authorization") || "";
  if (!authorization.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Sign in is required." }, { status: 401 });
  }

  const method = request.method.toUpperCase();
  const body = method === "GET" ? undefined : await request.text();
  try {
    const response = await fetch(`${apiBase}/admin/${backendPath}`, {
      method,
      headers: {
        authorization,
        // Lets the API answer errors in the admin's language.
        ...(request.headers.get("x-app-language") ? { "x-app-language": request.headers.get("x-app-language")! } : {}),
        ...(body ? { "content-type": "application/json" } : {}),
      },
      ...(body ? { body } : {}),
      cache: "no-store",
    });
    const payload = await response.text();
    return new Response(payload, {
      status: response.status,
      headers: { "content-type": response.headers.get("content-type") || "application/json" },
    });
  } catch {
    return NextResponse.json({ error: "The admin service is temporarily unavailable." }, { status: 502 });
  }
}
