import {
  twButton,
  twButtonVariantGhostLight,
  twButtonVariantLight,
  twEyebrow,
  twEyebrowVariantLight,
  twSectionShell,
} from "@/styles/shared";
import { twCtaActions, twCtaGlow, twFinalCta } from "@/styles/FinalCTA";
import Link from "next/link";
import { copy } from "@/lib/content";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";

export function FinalCTA({ locale }: { locale: Locale }) {
  const c = copy[locale].cta;
  return <section className={`${twFinalCta} ${twSectionShell}`}><div className={twCtaGlow}/><div><span className={`${twEyebrow} ${twEyebrowVariantLight}`}>{c.eyebrow}</span><h2>{c.title}</h2><p>{c.text}</p></div><div className={twCtaActions}><Link className={`${twButton} ${twButtonVariantLight}`} href={`/${locale}/demo`}>{c.primary}<Icon name="arrow" size={18}/></Link><Link className={`${twButton} ${twButtonVariantGhostLight}`} href={`/${locale}/guide`}>{c.secondary}</Link></div></section>;
}
