export const twFooterBadge = [
  "inline-flex items-center gap-2 text-[#5f7082] text-[.7rem] [&_i]:w-1.5 [&_i]:h-1.5 [&_i]:bg-brand-green",
  "[&_i]:rounded-[50%]",
].join(" ");

export const twFooterBottom = [
  "mt-[48px] pt-[22px] flex justify-between text-[#6b7d8d] [border-top:1px_solid_theme(colors.brand.line)]",
  "text-[.68rem] down-680:gap-[15px] down-680:flex-col",
].join(" ");

export const twFooterBrand = "[&_p]:max-w-[320px] [&_p]:m-[22px_0] [&_p]:text-[#5f7082] [&_p]:text-[.86rem] down-680:[grid-column:1/-1]";

export const twFooterGrid = [
  "grid grid-cols-[2fr_1fr_1fr_1fr] gap-[60px] [&_h3]:m-[8px_0_20px] [&_h3]:text-[#7a8b99] [&_h3]:text-[.7rem]",
  "[&_h3]:tracking-[.12em] [&_h3]:uppercase [&_>_div:not(:first-child)_a]:w-fit",
  "[&_>_div:not(:first-child)_a]:m-[13px_0] [&_>_div:not(:first-child)_a]:block",
  "[&_>_div:not(:first-child)_a]:text-[#30495f] [&_>_div:not(:first-child)_a]:text-[.78rem] [&_a:hover]:text-brand-blue",
  "down-900:grid-cols-[2fr_1fr_1fr] down-900:[&_>_div:last-child]:[grid-column:2] down-680:grid-cols-[1fr_1fr]",
  "down-680:gap-10 down-680:[&_>_div:last-child]:[grid-column:auto]",
].join(" ");

export const twSiteFooter = "p-[56px_max(24px,_calc((100%_-_1180px)/2))_24px] text-brand-ink bg-brand-warm [border-top:1px_solid_theme(colors.brand.line)]";
