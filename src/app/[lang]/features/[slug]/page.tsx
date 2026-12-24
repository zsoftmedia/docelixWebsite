import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeatureDetail } from "@/components/PageTemplates";
import { getFeature, getFeatures } from "@/lib/content";
import { isLocale, locales } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, graph } from "@/lib/structuredData";

export function generateStaticParams() { return locales.flatMap(lang => getFeatures(lang).map(item => ({ lang, slug: item.slug }))); }
export async function generateMetadata(props: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const feature = getFeature(params.lang, params.slug);
  if (!feature) return {};
  return pageMetadata({ locale: params.lang, path: `/features/${params.slug}`, title: feature.metaTitle, description: feature.metaDescription });
}
export default async function Page(props: { params: Promise<{ lang: string; slug: string }> }) { const params = await props.params; if (!isLocale(params.lang)) notFound(); const feature = getFeature(params.lang, params.slug); if (!feature) notFound(); const trail = [{ name: params.lang === "de" ? "Funktionen" : "Features", path: "/features" }, { name: feature.title, path: `/features/${feature.slug}` }];
  return <><JsonLd data={graph(breadcrumbs(params.lang, trail))}/><FeatureDetail locale={params.lang} feature={feature}/></>; }
