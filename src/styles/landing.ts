/** Search-intent sections on feature and solution pages (LandingSections) and the "Read next" block under articles. */

export const twLandingProse = [
  "max-w-[860px] mx-auto grid gap-[clamp(36px,5vw,56px)] [&_h2]:m-0 [&_h2]:text-brand-navy",
  "[&_h2]:text-[clamp(1.55rem,2.6vw,2.1rem)] [&_h2]:leading-[1.2] [&_p]:m-[14px_0_0] [&_p]:text-[1rem] [&_p]:leading-[1.75]",
  "[&_ul]:m-[16px_0_0] [&_ul]:p-0 [&_ul]:list-none [&_ul]:grid [&_ul]:gap-2.5 [&_li]:flex [&_li]:gap-2.5 [&_li]:items-start",
  "[&_li]:leading-[1.6] [&_li_svg]:flex-none [&_li_svg]:mt-[3px] [&_li_svg]:text-brand-blue",
].join(" ");

export const twLandingLegal = [
  "max-w-[860px] mx-auto p-[clamp(22px,3vw,34px)] bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[16px]",
  "[&_h2]:m-[10px_0_0] [&_h2]:text-brand-navy [&_h2]:text-[clamp(1.35rem,2.2vw,1.75rem)] [&_>_p]:m-[12px_0_0] [&_>_p]:text-[.95rem]",
  "[&_ol]:m-[18px_0_0] [&_ol]:pl-[1.3em] [&_ol]:grid [&_ol]:gap-2 [&_ol_li]:leading-[1.6]",
  "[&_small]:block [&_small]:mt-[18px] [&_small]:text-[#5d7183] [&_small]:text-[.8rem]",
].join(" ");

export const twLandingSources = [
  "mt-[18px] pt-[16px] [border-top:1px_solid_theme(colors.brand.line)] text-[.85rem] [&_h3]:m-0 [&_h3]:text-brand-navy",
  "[&_h3]:text-[.9rem] [&_ul]:m-[8px_0_0] [&_ul]:pl-[1.2em] [&_a]:text-brand-blue [&_a]:underline",
  "[&_a]:[text-underline-offset:3px] [&_a]:[overflow-wrap:anywhere]",
].join(" ");

export const twLandingLimits = [
  "max-w-[860px] mx-auto p-[22px_24px] flex gap-[15px] bg-[#f2f7fb] [border-left:3px_solid_theme(colors.brand.blue)] rounded-[6px]",
  "[&_>_svg]:flex-none [&_>_svg]:text-brand-blue [&_strong]:text-brand-navy [&_ul]:m-[8px_0_0] [&_ul]:pl-[1.1em]",
  "[&_li]:m-[5px_0] [&_li]:text-[.88rem] [&_li]:leading-[1.6]",
].join(" ");

export const twLandingGuides = [
  "[&_h2]:m-[10px_0_0] [&_h2]:text-brand-navy [&_h2]:text-[clamp(1.4rem,2.3vw,1.9rem)] [&_>_div]:mt-[22px] [&_>_div]:grid",
  "[&_>_div]:grid-cols-[repeat(3,1fr)] [&_>_div]:gap-3 down-900:[&_>_div]:grid-cols-[1fr]",
  "[&_a]:p-[18px_20px] [&_a]:flex [&_a]:flex-col [&_a]:gap-2 [&_a]:bg-white [&_a]:text-inherit",
  "[&_a]:[border:1px_solid_theme(colors.brand.line)] [&_a]:rounded-[12px] [&_a]:[transition:border-color_.2s_ease]",
  "[&_a:hover]:[border-color:#c5d5ea] [&_a_strong]:text-brand-navy [&_a_strong]:text-[.95rem] [&_a_strong]:leading-[1.35]",
  "[&_a_span]:text-[#63798a] [&_a_span]:text-[.82rem] [&_a_span]:leading-[1.55]",
].join(" ");

export const twLandingSignup = [
  "max-w-[860px] mx-auto p-[clamp(22px,3vw,32px)] flex items-center justify-between gap-6 bg-brand-blue-soft",
  "[border:1px_solid_#c9dcf5] rounded-[16px] [&_h2]:m-0 [&_h2]:text-brand-navy [&_h2]:text-[1.35rem] [&_p]:m-[8px_0_0]",
  "[&_p]:text-[.92rem] down-680:flex-col down-680:items-start",
].join(" ");

export const twLandingSignupActions = "flex flex-wrap gap-3 flex-none";

export const twReadNext = [
  "max-w-[720px] m-[48px_auto_0] p-[24px_0_0] [border-top:1px_solid_theme(colors.brand.line)] [&_h2]:m-[0_0_14px]",
  "[&_h2]:text-brand-navy [&_h2]:text-[1.1rem] [&_ul]:m-0 [&_ul]:p-0 [&_ul]:list-none [&_ul]:grid [&_ul]:gap-2.5",
  "[&_a]:text-brand-blue [&_a]:font-[650] [&_a]:underline [&_a]:[text-underline-offset:3px]",
  "[&_small]:block [&_small]:text-[#63798a] [&_small]:text-[.78rem] [&_small]:font-normal",
].join(" ");
