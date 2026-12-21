import { twButton, twButtonVariantSecondary, twEyebrow, twSectionShell } from "@/styles/shared";
import { twCtaActions, twCtaCopy, twCtaGlow, twCtaVisual, twFinalCta } from "@/styles/FinalCTA";
import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/content";
import type { Locale } from "@/lib/site";
import dashboard from "../../public/images/product/docelix-finance-dashboard.png";
import { Icon } from "./Icon";

export function FinalCTA({ locale }: { locale: Locale }) {
  const c = copy[locale].cta;
  return (
    <section className={`${twFinalCta} ${twSectionShell}`} data-reveal>
      <div className={twCtaGlow} />
      <div className={twCtaCopy}>
        <span className={twEyebrow}>{c.eyebrow}</span>
        <h2>{c.title}</h2>
        <p>{c.text}</p>
        <div className={twCtaActions}>
          <Link className={twButton} href={`/${locale}/demo`}>
            {c.primary}
            <Icon name="arrow" size={18} />
          </Link>
          <Link className={`${twButton} ${twButtonVariantSecondary}`} href={`/${locale}/guide`}>
            {c.secondary}
          </Link>
        </div>
      </div>
      <div className={twCtaVisual}>
        <Image
          src={dashboard}
          alt={locale === "de" ? "Docelix-Dashboard mit Umsatz, Ausgaben und Bankkonten" : "Docelix dashboard with revenue, expenses and bank accounts"}
          fill
          sizes="(max-width: 680px) 1px, (max-width: 1100px) 65vw, 880px"
        />
      </div>
    </section>
  );
}
