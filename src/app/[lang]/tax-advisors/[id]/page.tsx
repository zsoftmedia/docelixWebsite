import { twSectionShell } from "@/styles/shared";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { LuArrowLeft, LuGlobe, LuMail, LuPhone } from "react-icons/lu";
import {
  AdviserFacts,
  AdviserLogo,
  AdviserRole,
  CARD,
  DirectoryNotice,
  Tag,
} from "@/components/advisers/AdviserUi";
import { getAdviserCopy } from "@/lib/adviserCopy";
import { advisersHref, hostOf, roleLabel, telHref } from "@/lib/advisers";
import { getPublicAdviser } from "@/lib/marketingApi";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

type PageProps = { params: Promise<{ lang: string; id: string }> };

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const t = getAdviserCopy(params.lang).meta;
  const adviser = await getPublicAdviser(params.id);
  if (!adviser || adviser === "not_found")
    return {
      title: t.practiceNotFound,
      robots: { index: false, follow: false },
    };
  return pageMetadata({
    locale: params.lang,
    path: `/tax-advisors/${adviser.id}`,
    title: t.practiceTitle(
      adviser.practice_name,
      roleLabel(params.lang, adviser.role),
      adviser.city,
    ),
    description: (
      adviser.description ||
      t.practiceFallbackDescription(adviser.practice_name)
    ).slice(0, 160),
  });
}

export default async function AdviserPage(props: PageProps) {
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const locale = params.lang;
  const t = getAdviserCopy(locale);
  const adviser = await getPublicAdviser(params.id);
  if (adviser === "not_found") notFound();

  const back = (
    <Link
      href={advisersHref(locale, {})}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue no-underline hover:underline"
    >
      <LuArrowLeft aria-hidden size={16} />
      {t.practice.back}
    </Link>
  );

  if (!adviser) {
    return (
      <main className={`${twSectionShell} p-8 md:p-16`}>
        {back}
        <div className="mt-6">
          <DirectoryNotice
            as="h1"
            title={t.practice.unavailableTitle}
            text={t.directory.retry}
          />
        </div>
      </main>
    );
  }

  type Contact = {
    icon: ReactNode;
    kind: string;
    label: string;
    href: string;
    external?: boolean;
  };
  const contacts = [
    adviser.website && {
      icon: <LuGlobe aria-hidden size={18} />,
      kind: t.practice.website,
      label: hostOf(adviser.website),
      href: adviser.website,
      external: true,
    },
    adviser.contact_email && {
      icon: <LuMail aria-hidden size={18} />,
      kind: t.practice.email,
      label: adviser.contact_email,
      href: `mailto:${adviser.contact_email}`,
    },
    adviser.phone && {
      icon: <LuPhone aria-hidden size={18} />,
      kind: t.practice.phone,
      label: adviser.phone,
      href: telHref(adviser.phone),
    },
  ].filter(Boolean) as Contact[];

  // Structured data so search engines can show the practice as a local business.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type":
      adviser.role === "tax_adviser"
        ? "AccountingService"
        : "ProfessionalService",
    name: adviser.practice_name,
    description: adviser.description ?? undefined,
    url: adviser.website ?? undefined,
    email: adviser.contact_email ?? undefined,
    telephone: adviser.phone ?? undefined,
    logo: adviser.logo_url ?? undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: adviser.city,
      postalCode: adviser.postal_code ?? undefined,
      addressCountry: adviser.country ?? undefined,
    },
  };

  return (
    <main className={`${twSectionShell} p-10 md:p-16`}>
      <JsonLd data={jsonLd} />
      {back}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        <article className={`${CARD} p-6 md:p-10`}>
          <header className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <AdviserLogo adviser={adviser} size="lg" />
            <div className="min-w-0">
              <AdviserRole locale={locale} role={adviser.role} />
              <h1 className="m-0 mt-1 break-words text-[clamp(1.6rem,3vw,2.3rem)] leading-tight text-brand-navy">
                {adviser.practice_name}
              </h1>
              {adviser.contact_name ? (
                <p className="m-0 mt-1">{adviser.contact_name}</p>
              ) : null}
            </div>
          </header>
          <AdviserFacts locale={locale} adviser={adviser} className="mt-5" />

          {adviser.description ? (
            <section className="mt-8">
              <h2 className="m-0 text-base text-brand-navy">
                {t.practice.about}
              </h2>
              <p className="mb-0 mt-2 whitespace-pre-line">
                {adviser.description}
              </p>
            </section>
          ) : null}

          {adviser.services.length ? (
            <section className="mt-8">
              <h2 className="m-0 text-base text-brand-navy">
                {t.practice.services}
              </h2>
              <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                {adviser.services.map((s) => (
                  <Tag key={s} size="md">
                    {s}
                  </Tag>
                ))}
              </ul>
            </section>
          ) : null}
        </article>

        <aside className={`${CARD} p-6`} aria-labelledby="adviser-contact">
          <h2 id="adviser-contact" className="m-0 text-base text-brand-navy">
            {t.practice.contact}
          </h2>
          <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
            {contacts.map((c) => (
              <li key={c.href}>
                <a
                  className="inline-flex items-center gap-2.5 break-all text-brand-ink no-underline hover:text-brand-blue"
                  href={c.href}
                  aria-label={`${c.kind}: ${c.label}`}
                  {...(c.external
                    ? {
                        target: "_blank",
                        rel: "noopener noreferrer nofollow ugc",
                      }
                    : {})}
                >
                  <span className="text-brand-blue">{c.icon}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-6 border-0 border-t border-solid border-brand-line pt-4 text-xs">
            {t.practice.disclaimer}
          </p>
        </aside>
      </div>
    </main>
  );
}
