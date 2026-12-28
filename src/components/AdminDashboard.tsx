"use client";

import { formatDate, viennaDateKey } from "@/lib/dates";
import {
  twAdminAlert,
  twAdminBlogLayout,
  twAdminEditor,
  twAdminEditorPartActions,
  twAdminEmpty,
  twAdminError,
  twAdminFormGrid,
  twAdminLoading,
  twAdminLogin,
  twAdminMuted,
  twAdminNotice,
  twAdminPost,
  twAdminPostPartStatus,
  twAdminPosts,
  twAdminRequest,
  twAdminRequestPartCompany,
  twAdminRequestPartHeading,
  twAdminRequestPartMain,
  twAdminRequestPartMessage,
  twAdminRequests,
  twAdminSectionHeading,
  twAdminShell,
  twAdminStatus,
  twAdminTabs,
  twAdminTextButton,
  twAdminTopbar,
} from "@/styles/AdminDashboard";
import { twButton, twButtonVariantSecondary, twEyebrow } from "@/styles/shared";
import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/site";

type DemoRequest = {
  id: string;
  first_name: string;
  last_name: string;
  company: string;
  email: string;
  team_size: string | null;
  message: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
};
type Post = {
  id: string; locale: "de" | "en"; slug: string; title: string; excerpt: string;
  content: string; cover_image_url: string | null; status: "draft" | "published";
  published_at: string | null; updated_at: string;
  /** Posts sharing a group are the same article in different languages. */
  translation_group: string | null;
  author_name?: string | null;
  seo_title?: string | null; meta_description?: string | null; og_image_url?: string | null;
  reviewed_by?: string | null; reviewed_at?: string | null; sources?: Source[];
};
type Source = { title: string; url: string };
/** translation_of: id of the post in the other language this one translates; "" for none. */
type PostForm = {
  locale: "de" | "en"; slug: string; title: string; excerpt: string; content: string; cover_image_url: string; status: "draft" | "published"; translation_of: string;
  author_name: string; seo_title: string; meta_description: string; og_image_url: string; reviewed_by: string; reviewed_at: string; sources: Source[];
};
const blankPost = (): PostForm => ({ locale: "de", slug: "", title: "", excerpt: "", content: "", cover_image_url: "", status: "draft", translation_of: "", author_name: "Docelix", seo_title: "", meta_description: "", og_image_url: "", reviewed_by: "", reviewed_at: "", sources: [] });
/** Search results show about 60 characters of a title and 160 of a description; the API accepts up to 70 and 170. */
const SEO_TITLE_LIMIT = { ideal: 60, max: 70 };
const META_DESCRIPTION_LIMIT = { ideal: 160, max: 170 };

/** "42 / 60" counter under a field (counting the fallback text while the field is empty); amber past the ideal length. */
function CharCount({ id, value, limit, fallback }: { id: string; value: string; limit: { ideal: number; max: number }; fallback: string }) {
  const length = (value || fallback).length;
  // aria-hidden keeps the count out of the field's name; the field still reads it as its description (aria-describedby).
  return <small id={id} aria-hidden="true" className={length > limit.ideal ? "text-[#b45309]" : undefined}>{length} / {limit.ideal}</small>;
}

/** The linked post in another language, if any. */
const translationOf = (post: Pick<Post, "id" | "locale" | "translation_group">, posts: Post[]) =>
  post.translation_group ? posts.find((other) => other.id !== post.id && other.locale !== post.locale && other.translation_group === post.translation_group) : undefined;
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 180);
}

export function AdminDashboard({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const client = useMemo<SupabaseClient | null>(() => {
    if (!supabaseUrl || !supabaseAnonKey) return null;
    return createClient(supabaseUrl, supabaseAnonKey);
  }, []);
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"requests" | "blog">("requests");
  const [requests, setRequests] = useState<DemoRequest[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<PostForm>(blankPost);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  // Whether the dashboard data has arrived for the current session; until then the dashboard shows "Loading".
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!client) return;
    client.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = client.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => data.subscription.unsubscribe();
  }, [client]);

  const accessToken = session?.access_token;
  const adminFetch = useCallback(async (path: string, init: RequestInit = {}) => {
    if (!accessToken) throw new Error(de ? "Bitte melden Sie sich erneut an." : "Please sign in again.");
    const response = await fetch(path, {
      ...init,
      headers: { "content-type": "application/json", authorization: `Bearer ${accessToken}`, "x-app-language": locale, ...(init.headers || {}) },
      cache: "no-store",
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || (de ? "Die Anfrage ist fehlgeschlagen." : "The request failed."));
    return result;
  }, [de, locale, accessToken]);

  // Sets state only in the promise callbacks, after the requests return, so the effect below can call it on sign-in.
  const fetchDashboard = useCallback(() => Promise.all([
    adminFetch("/api/admin/demo-requests"),
    adminFetch("/api/admin/blog-posts"),
  ]).then(([requestResult, postResult]) => {
    setRequests(requestResult.data || []);
    setPosts(postResult.data || []);
    setError("");
  }, (cause) => {
    setError(cause instanceof Error ? cause.message : (de ? "Daten konnten nicht geladen werden." : "Could not load data."));
  }).finally(() => {
    setLoading(false);
    setLoaded(true);
  }), [adminFetch, de]);

  const loadDashboard = useCallback(() => {
    setLoading(true);
    setError("");
    return fetchDashboard();
  }, [fetchDashboard]);

  useEffect(() => { if (session) void fetchDashboard(); }, [session, fetchDashboard]);
  const busy = loading || (!!session && !loaded);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client) return;
    setLoading(true); setError("");
    const { data, error: authError } = await client.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (authError) { setError(de ? "Anmeldung fehlgeschlagen. Prüfen Sie E-Mail und Passwort." : "Sign-in failed. Check your email and password."); return; }
    setSession(data.session);
  }

  async function signOut() {
    await client?.auth.signOut();
    setSession(null); setRequests([]); setPosts([]); setLoaded(false);
  }

  async function updateStatus(id: string, status: DemoRequest["status"]) {
    setError(""); setNotice("");
    try {
      await adminFetch(`/api/admin/demo-requests/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ status }) });
      setRequests((items) => items.map((item) => item.id === id ? { ...item, status } : item));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : (de ? "Status konnte nicht geändert werden." : "Could not update status."));
    }
  }

  function editPost(post: Post) {
    setEditingId(post.id);
    setForm({ locale: post.locale, slug: post.slug, title: post.title, excerpt: post.excerpt, content: post.content, cover_image_url: post.cover_image_url || "", status: post.status, translation_of: translationOf(post, posts)?.id ?? "", author_name: post.author_name || "Docelix", seo_title: post.seo_title || "", meta_description: post.meta_description || "", og_image_url: post.og_image_url || "", reviewed_by: post.reviewed_by || "", reviewed_at: post.reviewed_at || "", sources: post.sources ?? [] });
    setNotice("");
    setTab("blog");
  }

  // Posts in the other language that this one can translate. A post whose group already has a post in this language
  // (other than the one being edited) is taken.
  const translationCandidates = posts.filter((post) => post.locale !== form.locale && post.id !== editingId).map((post) => ({
    post,
    taken: !!post.translation_group && posts.some((other) => other.id !== editingId && other.locale === form.locale && other.translation_group === post.translation_group),
  }));

  function resetEditor() { setEditingId(null); setForm(blankPost()); setNotice(""); }

  async function savePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setError(""); setNotice("");
    try {
      const path = editingId ? `/api/admin/blog-posts/${encodeURIComponent(editingId)}` : "/api/admin/blog-posts";
      const result = await adminFetch(path, { method: editingId ? "PATCH" : "POST", body: JSON.stringify({ ...form, cover_image_url: form.cover_image_url || null, translation_of: form.translation_of || null, seo_title: form.seo_title || null, meta_description: form.meta_description || null, og_image_url: form.og_image_url || null, reviewed_by: form.reviewed_by || null, reviewed_at: form.reviewed_at || null, sources: form.sources.filter((source) => source.title.trim() || source.url.trim()) }) });
      await loadDashboard();
      resetEditor();
      setNotice(de ? (form.status === "published" ? "Beitrag veröffentlicht." : "Entwurf gespeichert.") : (form.status === "published" ? "Article published." : "Draft saved."));
      // A new post is saved even when linking its translation fails; the API then reports why next to the post.
      if (result.error) setError(result.error);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : (de ? "Beitrag konnte nicht gespeichert werden." : "Could not save article."));
    } finally {
      setSaving(false);
    }
  }

  if (!client) return <section className={twAdminLogin}><span className={twEyebrow}>Docelix CMS</span><h1>{de ? "Admin-Konfiguration fehlt" : "Admin configuration missing"}</h1><p>{de ? "Für die Admin-Anmeldung müssen NEXT_PUBLIC_SUPABASE_URL und NEXT_PUBLIC_SUPABASE_ANON_KEY in der Website-Umgebung gesetzt sein." : "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in the website environment to enable admin sign-in."}</p></section>;

  if (!session) return <section className={twAdminLogin}>
    <span className={twEyebrow}>Docelix CMS</span>
    <h1>{de ? "Admin-Anmeldung" : "Admin sign in"}</h1>
    <p>{de ? "Melden Sie sich mit Ihrem Docelix-Administratorkonto an." : "Sign in with your Docelix administrator account."}</p>
    <form onSubmit={signIn}>
      <label>{de ? "E-Mail" : "Email"}<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required/></label>
      <label>{de ? "Passwort" : "Password"}<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required/></label>
      {error && <p className={twAdminError} role="alert">{error}</p>}
      <button className={twButton} type="submit" disabled={loading}>{loading ? (de ? "Wird angemeldet …" : "Signing in …") : (de ? "Anmelden" : "Sign in")} →</button>
    </form>
  </section>;

  return <section className={twAdminShell}>
    <header className={twAdminTopbar}><div><span className={twEyebrow}>Docelix CMS</span><h1>{de ? "Inhalte & Anfragen" : "Content & requests"}</h1><p>{session.user.email}</p></div><button type="button" className={`${twButton} ${twButtonVariantSecondary}`} onClick={signOut}>{de ? "Abmelden" : "Sign out"}</button></header>
    <div className={twAdminTabs}>
      {/* Tabs pattern: one tab stop, arrow keys move between tabs; Refresh is a normal button outside the tablist. */}
      <div role="tablist" aria-label={de ? "Bereiche" : "Sections"} className="contents" onKeyDown={(event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === "Home" ? "requests" : event.key === "End" ? "blog" : tab === "requests" ? "blog" : "requests";
        setTab(next);
        document.getElementById(`admin-tab-${next}`)?.focus();
      }}>
      <button type="button" role="tab" id="admin-tab-requests" aria-controls="admin-panel-requests" tabIndex={tab === "requests" ? 0 : -1} aria-selected={tab === "requests"} className={tab === "requests" ? "is-active" : ""} onClick={() => setTab("requests")}>{de ? "Demo-Anfragen" : "Demo requests"} <span>{requests.length}</span></button>
      <button type="button" role="tab" id="admin-tab-blog" aria-controls="admin-panel-blog" tabIndex={tab === "blog" ? 0 : -1} aria-selected={tab === "blog"} className={tab === "blog" ? "is-active" : ""} onClick={() => setTab("blog")}>Blog <span>{posts.length}</span></button>
      </div>
      <button type="button" className="admin-refresh" onClick={() => void loadDashboard()} disabled={busy}>{de ? "Aktualisieren" : "Refresh"} ↻</button>
    </div>
    {error && <p className={`${twAdminError} ${twAdminAlert}`} role="alert">{error}</p>}
    {notice && <p className={twAdminNotice} role="status">{notice}</p>}
    {busy && <p className={twAdminLoading} role="status">{de ? "Wird geladen …" : "Loading …"}</p>}

    {tab === "requests" && <div className={twAdminRequests} role="tabpanel" id="admin-panel-requests" aria-labelledby="admin-tab-requests">
      {requests.length === 0 && !busy && <div className={twAdminEmpty}><h2>{de ? "Noch keine Anfragen" : "No demo requests yet"}</h2><p>{de ? "Neue Anfragen aus dem Website-Formular erscheinen hier." : "New website requests will appear here."}</p></div>}
      {requests.map((request) => <article className={twAdminRequest} key={request.id}>
        <div className={twAdminRequestPartMain}><div className={twAdminRequestPartHeading}><h2>{request.first_name} {request.last_name}</h2><time dateTime={request.created_at}>{formatDate(request.created_at, locale, "timestamp")}</time></div>
          <p className={twAdminRequestPartCompany}>{request.company}{request.team_size ? <span> · {de ? "Team" : "Team"} {request.team_size}</span> : null}</p>
          <a href={`mailto:${encodeURIComponent(request.email)}`}>{request.email}</a>
          {request.message && <p className={twAdminRequestPartMessage}>{request.message}</p>}
        </div>
        <label className={twAdminStatus}>{de ? "Status" : "Status"}<select value={request.status} onChange={(event) => void updateStatus(request.id, event.target.value as DemoRequest["status"])}>
          <option value="new">{de ? "Neu" : "New"}</option><option value="contacted">{de ? "Kontaktiert" : "Contacted"}</option><option value="closed">{de ? "Abgeschlossen" : "Closed"}</option>
        </select></label>
      </article>)}
    </div>}

    {tab === "blog" && <div className={twAdminBlogLayout} role="tabpanel" id="admin-panel-blog" aria-labelledby="admin-tab-blog">
      <section className={twAdminEditor}>
        <div className={twAdminSectionHeading}><div><span className={twEyebrow}>{editingId ? (de ? "Beitrag bearbeiten" : "Edit article") : (de ? "Neuer Beitrag" : "New article")}</span><h2>{de ? "Blogbeitrag erstellen" : "Create a blog article"}</h2></div>{editingId && <button className={twAdminTextButton} type="button" onClick={resetEditor}>{de ? "Abbrechen" : "Cancel"}</button>}</div>
        <form onSubmit={savePost}>
          <div className={twAdminFormGrid}><label>{de ? "Sprache" : "Language"}<select value={form.locale} onChange={(event) => setForm((current) => ({ ...current, locale: event.target.value as "de" | "en", translation_of: "" }))}><option value="de">Deutsch</option><option value="en">English</option></select></label>
            <label>{de ? "Status" : "Status"}<select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value as "draft" | "published" }))}><option value="draft">{de ? "Entwurf" : "Draft"}</option><option value="published">{de ? "Veröffentlicht" : "Published"}</option></select></label></div>
          <label>{de ? "Übersetzung von (optional)" : "Translation of (optional)"}<select value={form.translation_of} onChange={(event) => setForm((current) => ({ ...current, translation_of: event.target.value }))}>
            <option value="">{de ? "Keine (eigenständiger Beitrag)" : "None (standalone article)"}</option>
            {translationCandidates.map(({ post, taken }) => <option key={post.id} value={post.id} disabled={taken}>{post.locale.toUpperCase()} · {post.title}{taken ? (de ? " (bereits übersetzt)" : " (already translated)") : ""}</option>)}
          </select><small>{de ? "Verknüpft den Beitrag mit seiner Fassung in der anderen Sprache. Der Sprachwechsel auf der Website führt dann direkt dorthin." : "Links the article to its version in the other language, so the website's language switch goes straight to it."}</small></label>
          <label>{de ? "Titel" : "Title"}<input value={form.title} maxLength={180} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value, slug: editingId ? current.slug : slugify(event.target.value) }))} required/></label>
          <label>URL slug<input value={form.slug} maxLength={180} pattern="[a-z0-9]+(-[a-z0-9]+)*" onChange={(event) => setForm((current) => ({ ...current, slug: slugify(event.target.value) }))} required/><small>/{form.locale}/blog/{form.slug || "artikel-titel"}</small></label>
          <label>{de ? "Kurzbeschreibung" : "Excerpt"}<textarea value={form.excerpt} maxLength={500} rows={3} onChange={(event) => setForm((current) => ({ ...current, excerpt: event.target.value }))} required/></label>
          <label>{de ? "Titelbild-URL (optional)" : "Cover image URL (optional)"}<input type="url" value={form.cover_image_url} onChange={(event) => setForm((current) => ({ ...current, cover_image_url: event.target.value }))} placeholder="https://…"/></label>
          <label>{de ? "Artikeltext (Markdown)" : "Article body (Markdown)"}<textarea className="admin-content-input" value={form.content} maxLength={100000} rows={14} onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))} placeholder={de ? "# Zwischenüberschrift\n\nAbsatztext …" : "# Section heading\n\nParagraph text …"} required/></label>
          <fieldset className="m-0 grid gap-4 rounded-[12px] border border-solid border-brand-line p-4">
            <legend className="px-1 font-bold text-brand-navy">{de ? "Suche & fachliche Prüfung" : "Search & review"}</legend>
            <label>{de ? "Autor:in" : "Author"}<input value={form.author_name} maxLength={120} onChange={(event) => setForm((current) => ({ ...current, author_name: event.target.value }))} placeholder="Docelix"/><small>{de ? "Name, wie er im Beitrag steht. Leer: Docelix." : "Name shown on the article. Empty: Docelix."}</small></label>
            <label>{de ? "SEO-Titel (optional)" : "SEO title (optional)"}<input aria-describedby="admin-seo-title-count" value={form.seo_title} maxLength={SEO_TITLE_LIMIT.max} onChange={(event) => setForm((current) => ({ ...current, seo_title: event.target.value }))} placeholder={form.title}/><CharCount id="admin-seo-title-count" value={form.seo_title} limit={SEO_TITLE_LIMIT} fallback={form.title}/><small>{de ? "Titel in Google und anderen Suchmaschinen. Leer: der Beitragstitel." : "Title in Google and other search engines. Empty: the article title."}</small></label>
            <label>{de ? "Meta-Beschreibung (optional)" : "Meta description (optional)"}<textarea aria-describedby="admin-meta-description-count" value={form.meta_description} maxLength={META_DESCRIPTION_LIMIT.max} rows={2} onChange={(event) => setForm((current) => ({ ...current, meta_description: event.target.value }))} placeholder={form.excerpt}/><CharCount id="admin-meta-description-count" value={form.meta_description} limit={META_DESCRIPTION_LIMIT} fallback={form.excerpt}/><small>{de ? "Text unter dem Titel in den Suchergebnissen. Leer: die Kurzbeschreibung." : "Text under the title in search results. Empty: the excerpt."}</small></label>
            <label>{de ? "Social-Media-Bild (optional)" : "Social image (optional)"}<input type="url" value={form.og_image_url} onChange={(event) => setForm((current) => ({ ...current, og_image_url: event.target.value }))} placeholder={form.cover_image_url || "https://…"}/><small>{de ? "Vorschaubild beim Teilen (1200 × 630 px). Leer: das Titelbild." : "Preview image when shared (1200 × 630 px). Empty: the cover image."}</small></label>
            <div className={twAdminFormGrid}>
              <label>{de ? "Fachlich geprüft von" : "Fact-checked by"}<input value={form.reviewed_by} maxLength={160} onChange={(event) => setForm((current) => ({ ...current, reviewed_by: event.target.value }))} placeholder={de ? "z. B. Mag. Maria Huber, Steuerberaterin" : "e.g. Mag. Maria Huber, tax adviser"}/></label>
              <label>{de ? "Prüfdatum" : "Review date"}<input type="date" value={form.reviewed_at} max={viennaDateKey(new Date())} onChange={(event) => setForm((current) => ({ ...current, reviewed_at: event.target.value }))}/></label>
            </div>
            <small>{de ? "Nur ausfüllen, wenn eine fachkundige Person den Beitrag tatsächlich geprüft hat. Beides oder keines." : "Fill in only when a qualified person has actually checked the article. Both or neither."}</small>
            <div className="grid gap-2">
              <strong className="text-brand-navy">{de ? "Quellen" : "Sources"}</strong>
              {form.sources.map((source, index) => <div key={index} className="grid grid-cols-[1fr_1.4fr_auto] gap-2 down-600:grid-cols-1">
                <input aria-label={de ? `Quelle ${index + 1}: Titel` : `Source ${index + 1}: title`} value={source.title} maxLength={200} placeholder={de ? "z. B. BMF: Kleinunternehmerregelung" : "e.g. BMF: small business exemption"} onChange={(event) => setForm((current) => ({ ...current, sources: current.sources.map((item, i) => i === index ? { ...item, title: event.target.value } : item) }))}/>
                <input aria-label={de ? `Quelle ${index + 1}: Link` : `Source ${index + 1}: link`} type="url" value={source.url} placeholder="https://www.bmf.gv.at/…" onChange={(event) => setForm((current) => ({ ...current, sources: current.sources.map((item, i) => i === index ? { ...item, url: event.target.value } : item) }))}/>
                <button type="button" className={twAdminTextButton} onClick={() => setForm((current) => ({ ...current, sources: current.sources.filter((_, i) => i !== index) }))}>{de ? "Entfernen" : "Remove"}</button>
              </div>)}
              {form.sources.length < 20 && <button type="button" className={`${twAdminTextButton} justify-self-start`} onClick={() => setForm((current) => ({ ...current, sources: [...current.sources, { title: "", url: "" }] }))}>+ {de ? "Quelle hinzufügen" : "Add source"}</button>}
              <small>{de ? "Primärquellen bevorzugen: BMF, RIS (Gesetzestext), USP. Erscheinen als Liste unter dem Beitrag." : "Prefer primary sources: BMF, RIS (law text), USP. Shown as a list under the article."}</small>
            </div>
          </fieldset>
          <div className={twAdminEditorPartActions}><button className={twButton} type="submit" disabled={saving}>{saving ? (de ? "Wird gespeichert …" : "Saving …") : (form.status === "published" ? (de ? "Veröffentlichen" : "Publish") : (de ? "Entwurf speichern" : "Save draft"))}</button></div>
        </form>
      </section>
      <aside className={twAdminPosts}><div className={twAdminSectionHeading}><div><span className={twEyebrow}>{de ? "Bibliothek" : "Library"}</span><h2>{de ? "Beiträge" : "Articles"}</h2></div></div>
        {posts.length === 0 && <p className={twAdminMuted}>{de ? "Noch keine Beiträge angelegt." : "No articles yet."}</p>}
        {posts.map((post) => { const linked = translationOf(post, posts); return <article className={twAdminPost} key={post.id}><div><span className={`${twAdminPostPartStatus} admin-post-part-status--${post.status}`}>{post.status === "published" ? (de ? "Veröffentlicht" : "Published") : (de ? "Entwurf" : "Draft")}</span><strong>{post.title}</strong><small>{post.locale.toUpperCase()} · /{post.slug}{linked ? ` · ↔ ${linked.locale.toUpperCase()}` : ""}</small></div><button type="button" onClick={() => editPost(post)}>{de ? "Bearbeiten" : "Edit"}</button></article>; })}
      </aside>
    </div>}
  </section>;
}
