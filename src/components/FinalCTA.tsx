import Link from "next/link";
import { copy } from "@/lib/content";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";

export function FinalCTA({ locale }: { locale: Locale }) {
  const c = copy[locale].cta;
  return <section className="final-cta section-shell"><div className="cta-glow"/><div><span className="eyebrow eyebrow--light">{c.eyebrow}</span><h2>{c.title}</h2><p>{c.text}</p></div><div className="cta-actions"><Link className="button button--light" href={`/${locale}/demo`}>{c.primary}<Icon name="arrow" size={18}/></Link><Link className="button button--ghost-light" href={`/${locale}/guide`}>{c.secondary}</Link></div></section>;
}
