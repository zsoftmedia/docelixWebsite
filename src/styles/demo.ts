export const twFormCard = [
  "p-[38px] bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[18px] [box-shadow:var(--shadow)]",
  "[&_>_div_>_span]:text-brand-blue [&_>_div_>_span]:text-[.65rem] [&_>_div_>_span]:font-extrabold",
  "[&_>_div_>_span]:tracking-[.12em] [&_h2]:m-[8px_0_25px] [&_h2]:text-brand-navy [&_h2]:text-[1.55rem]",
  "down-680:p-[26px_20px]",
].join(" ");

export const twFormIntro = [
  "[&_h1]:m-[16px_0_22px] [&_h1]:text-brand-navy [&_h1]:text-[clamp(2.8rem,4.5vw,4.5rem)] [&_>_p]:text-[1rem]",
  "[&_ul]:m-[30px_0] [&_ul]:p-0 [&_ul]:list-none [&_li]:m-[13px_0] [&_li]:flex [&_li]:items-center",
  "[&_li]:gap-[11px] [&_li]:text-[#43596b] [&_li]:text-[.85rem] [&_li_span]:w-[27px] [&_li_span]:h-[27px]",
  "[&_li_span]:grid [&_li_span]:[place-items:center] [&_li_span]:text-brand-green [&_li_span]:bg-[#e1f3ed]",
  "[&_li_span]:rounded-[50%] [&_blockquote]:m-[45px_0_0] [&_blockquote]:p-[20px_0_0]",
  "[&_blockquote]:[border-top:1px_solid_theme(colors.brand.line)] [&_blockquote_p]:text-brand-navy",
  "[&_blockquote_p]:text-[1.05rem] [&_blockquote_p]:font-semibold [&_blockquote_small]:text-brand-muted",
  "[&_blockquote_small]:text-[.7rem] down-900:[&_blockquote]:hidden down-680:[&_h1]:text-[2.65rem]",
].join(" ");

export const twFormLayout = [
  "grid grid-cols-[.9fr_1.1fr] items-start gap-[95px] down-1150:gap-[50px] down-900:grid-cols-[1fr]",
  "down-900:max-w-[650px]",
].join(" ");

export const twFormPage = "pt-[var(--space-page-top)] pb-[var(--space-page-end)] bg-brand-warm";
