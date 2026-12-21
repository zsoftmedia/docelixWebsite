export const twSolutionDetailImage = [
  "relative h-[min(43vw,470px)] min-h-[330px] overflow-hidden rounded-[20px] bg-[#d7e3ec] [&::after]:[content:'']",
  "[&::after]:absolute [&::after]:inset-0",
  "[&::after]:[background:linear-gradient(90deg,rgba(8,39,68,.7),rgba(8,39,68,.12)_62%,transparent)]",
  "[&_img]:w-full [&_img]:h-full [&_img]:block [&_img]:object-cover [&_>_div]:absolute [&_>_div]:z-[1]",
  "[&_>_div]:left-[clamp(24px,5vw,66px)] [&_>_div]:bottom-[clamp(24px,5vw,58px)] [&_>_div]:max-w-[420px]",
  "[&_>_div]:text-white [&_.eyebrow]:text-[#9fc8ff] [&_strong]:block [&_strong]:mt-[13px]",
  "[&_strong]:text-[clamp(1.55rem,2.6vw,2.7rem)] [&_strong]:leading-[1.08]",
].join(" ");

export const twSolutionDetailVisual = "pb-[25px]";

export const twSolutionShowcaseCard = [
  "overflow-hidden grid [grid-template-rows:230px_1fr] bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[18px]",
  "[box-shadow:0_12px_32px_rgba(24,53,79,.05)]",
  "[transition:transform_.24s_ease,_box-shadow_.24s_ease,_border-color_.24s_ease]",
  "hover:[transform:translateY(-6px)] hover:border-[#b7cce5] hover:[box-shadow:0_20px_42px_rgba(24,53,79,.12)]",
  "[&:hover_.solution-showcase-image_img]:[transform:scale(1.04)]",
].join(" ");

export const twSolutionShowcaseCopy = [
  "p-[26px_28px_28px] [&_h3]:m-[8px_0_10px] [&_h3]:text-brand-navy [&_h3]:text-[1.45rem] [&_h3]:leading-[1.12]",
  "[&_p]:min-h-[48px] [&_p]:m-[0_0_21px] [&_p]:text-[#61798d] [&_p]:text-[.86rem] [&_p]:leading-[1.55]",
  "[&_>_span]:flex [&_>_span]:items-center [&_>_span]:gap-2 [&_>_span]:text-brand-blue [&_>_span]:text-[.78rem]",
  "[&_>_span]:font-extrabold",
].join(" ");

export const twSolutionShowcaseImage = [
  "solution-showcase-image relative overflow-hidden bg-[#dae5ef] [&::after]:[content:''] [&::after]:absolute",
  "[&::after]:inset-0 [&::after]:[background:linear-gradient(180deg,transparent_35%,rgba(11,43,73,.2))]",
  "[&_img]:w-full [&_img]:h-full [&_img]:block [&_img]:object-cover [&_img]:[transition:transform_.35s_ease]",
  "[&_.audience-symbol]:absolute [&_.audience-symbol]:z-[1] [&_.audience-symbol]:top-[18px]",
  "[&_.audience-symbol]:left-[18px] [&_.audience-symbol]:w-[42px] [&_.audience-symbol]:h-[42px]",
  "[&_.audience-symbol]:grid [&_.audience-symbol]:[place-items:center] [&_.audience-symbol]:text-brand-orange",
  "[&_.audience-symbol]:bg-[rgba(255,255,255,.92)] [&_.audience-symbol]:rounded-[50%]",
  "[&_.audience-symbol]:[box-shadow:0_6px_16px_rgba(14,48,76,.16)]",
].join(" ");

export const twSolutionsShowcase = "mt-[52px] grid grid-cols-[repeat(2,minmax(0,1fr))] gap-5";

export const twValueCards = [
  "mt-[55px] grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[15px] [&_article]:min-h-[255px]",
  "[&_article]:p-7 [&_article]:relative [&_article]:[border:1px_solid_theme(colors.brand.line)] [&_article]:rounded-[14px]",
  "[&_article_>_span]:text-brand-orange [&_article_>_span]:text-[.7rem] [&_article_>_span]:font-extrabold",
  "[&_h3]:mt-[45px] [&_h3]:text-brand-navy [&_p]:text-[.82rem] [&_article_>_svg]:absolute",
  "[&_article_>_svg]:right-[25px] [&_article_>_svg]:bottom-[25px] [&_article_>_svg]:text-brand-blue",
  "down-900:grid-cols-[1fr]",
].join(" ");
