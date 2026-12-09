import { NextResponse } from "next/server";

export const apiBase = (process.env.DOCELIX_API_URL || process.env.NEXT_PUBLIC_DOCELIX_API_URL || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:3001/api" : "https://main.docelix.at/api")).replace(/\/$/, "");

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
  created_at?: string;
  updated_at?: string;
};

export async function getPublishedPosts(locale: string): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${apiBase}/public/blog?locale=${encodeURIComponent(locale)}`, { next: { revalidate: 300 } });
    if (!response.ok) return [];
    const result = await response.json();
    return Array.isArray(result.data) ? result.data : [];
  } catch {
    return [];
  }
}

export async function getPublishedPost(locale: string, slug: string): Promise<BlogPost | null> {
  try {
    const response = await fetch(`${apiBase}/public/blog/${encodeURIComponent(slug)}?locale=${encodeURIComponent(locale)}`, { next: { revalidate: 300 } });
    if (!response.ok) return null;
    const result = await response.json();
    return result.data || null;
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
