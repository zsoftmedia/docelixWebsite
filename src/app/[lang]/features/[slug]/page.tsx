import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeatureDetail } from "@/components/PageTemplates";
import { publishedGuides } from "@/components/LandingSections";
import { getFeature, getFeatures } from "@/lib/content";
import { getLanding, guidesForPath } from "@/lib/landingContent";
import { isLocale, locales } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage, graph } from "@/lib/structuredData";

export function generateStaticParams() { return locales.flatMap(lang => getFeatures(lang).map(item => ({ lang, slug: item.slug }))); }
export async function generateMetadata(props: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const feature = getFeature(params.lang, params.slug);
  if (!feature) return {};
  const landing = getLanding(params.lang, `features/${params.slug}`);
  return pageMetadata({ locale: params.lang, path: `/features/${params.slug}`, title: landing?.metaTitle ?? feature.metaTitle, description: landing?.metaDescription ?? feature.metaDescription });
}
export default async function Page(props: { params: Promise<{ lang: string; slug: string }> }) { const params = await props.params; if (!isLocale(params.lang)) notFound(); const feature = getFeature(params.lang, params.slug); if (!feature) notFound();
  const locale = params.lang;
  const landing = getLanding(locale, `features/${feature.slug}`);
  const guides = await publishedGuides(locale, landing?.guides ?? guidesForPath(locale, `/features/${feature.slug}`));
  const trail = [{ name: locale === "de" ? "Funktionen" : "Features", path: "/features" }, { name: feature.title, path: `/features/${feature.slug}` }];
  return <><JsonLd data={graph(breadcrumbs(locale, trail), landing && faqPage(landing.faq))}/><FeatureDetail locale={locale} feature={feature} landing={landing} guides={guides}/></>; }
