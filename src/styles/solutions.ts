/** Product stage under the solution hero: the screen that does this workflow's work. */
export const twSolutionDetailImage = [
  "relative p-[clamp(16px,2.6vw,36px)] rounded-[26px] border border-solid border-[#e1e9f0]",
  "[background:radial-gradient(120%_90%_at_0%_0%,#ffffff_0%,#f0f5fa_55%,#e7eff7_100%)]",
  "[box-shadow:0_30px_70px_-28px_rgba(8,64,104,.28)]",
  "before:content-[''] before:absolute before:right-[-1px] before:top-[-1px] before:w-[38%] before:h-[3px] before:rounded-tr-[26px]",
  "before:[background:linear-gradient(90deg,transparent,#e05820)]",
].join(" ");

export const twSolutionDetailVisual = "pb-[25px]";

export const twSolutionShowcaseCard = [
  "overflow-hidden grid [grid-template-rows:230px_1fr] bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[18px]",
  "[box-shadow:0_12px_32px_rgba(24,53,79,.05)]",
  "[transition:transform_.24s_ease,_box-shadow_.24s_ease,_border-color_.24s_ease]",
  "hover:[transform:translateY(-6px)] hover:border-[#b7cce5] hover:[box-shadow:0_20px_42px_rgba(24,53,79,.12)]",
  "[&:hover_.solution-peek]:[transform:translate(-6px,-6px)]",
].join(" ");

export const twSolutionShowcaseCopy = [
  "p-[26px_28px_28px] [&_h3]:m-[8px_0_10px] [&_h3]:text-brand-navy [&_h3]:text-[1.45rem] [&_h3]:leading-[1.12]",
  "[&_p]:min-h-[48px] [&_p]:m-[0_0_21px] [&_p]:text-[#53697d] [&_p]:text-[.86rem] [&_p]:leading-[1.55]",
  "[&_>_span]:flex [&_>_span]:items-center [&_>_span]:gap-2 [&_>_span]:text-brand-blue [&_>_span]:text-[.78rem]",
  "[&_>_span]:font-extrabold",
].join(" ");

/** Card preview: the product screen at its natural size, peeking in from the bottom right and cropped by the card. */
export const twSolutionShowcaseImage = [
  "solution-showcase-image relative overflow-hidden [background:linear-gradient(160deg,#f7fafc_0%,#e9f0f7_100%)]",
  "[border-bottom:1px_solid_theme(colors.brand.line)]",
  "[&_.solution-peek]:absolute [&_.solution-peek]:left-[76px] [&_.solution-peek]:top-[26px] [&_.solution-peek]:w-[760px]",
  "[&_.solution-peek]:[transition:transform_.35s_ease] [&_.solution-peek_figcaption]:hidden",
  "[&_.screen-grid]:!grid-cols-[1fr] [&_.screen-nav]:!hidden",
  "after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-14 after:[background:linear-gradient(180deg,transparent,rgba(233,240,247,.95))]",
  "[&_.audience-symbol]:absolute [&_.audience-symbol]:z-[1] [&_.audience-symbol]:top-[18px] [&_.audience-symbol]:left-[18px] [&_.audience-symbol]:w-[42px] [&_.audience-symbol]:h-[42px] [&_.audience-symbol]:grid [&_.audience-symbol]:[place-items:center] [&_.audience-symbol]:text-brand-orange [&_.audience-symbol]:bg-[rgba(255,255,255,.92)] [&_.audience-symbol]:rounded-[50%] [&_.audience-symbol]:[box-shadow:0_6px_16px_rgba(14,48,76,.16)]",
].join(" ");

export const twSolutionsShowcase = "mt-[52px] grid grid-cols-[repeat(2,minmax(0,1fr))] gap-5";

export const twValueCards = [
  "mt-[55px] grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[15px] [&_article]:min-h-[255px]",
  "[&_article]:p-7 [&_article]:relative [&_article]:[border:1px_solid_theme(colors.brand.line)] [&_article]:rounded-[14px]",
  "[&_article_>_span]:text-[#b8410f] [&_article_>_span]:text-[.7rem] [&_article_>_span]:font-extrabold",
  "[&_h3]:mt-[45px] [&_h3]:text-brand-navy [&_p]:text-[.82rem] [&_article_>_svg]:absolute",
  "[&_article_>_svg]:right-[25px] [&_article_>_svg]:bottom-[25px] [&_article_>_svg]:text-brand-blue",
  "down-900:grid-cols-[1fr]",
].join(" ");
