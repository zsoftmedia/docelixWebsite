export const twAudienceGrid = [
  "grid grid-cols-[repeat(3,1fr)] [border-top:1px_solid_theme(colors.brand.line)] [border-left:1px_solid_theme(colors.brand.line)]",
  "[&_>_a]:min-h-[190px] [&_>_a]:p-[30px] [&_>_a]:flex [&_>_a]:gap-[25px]",
  "[&_>_a]:[border-right:1px_solid_theme(colors.brand.line)] [&_>_a]:[border-bottom:1px_solid_theme(colors.brand.line)]",
  "[&_>_a]:[transition:background_.2s] [&_>_a:hover]:bg-brand-warm [&_h3]:text-brand-navy [&_p]:max-w-[380px]",
  "[&_p]:m-[9px_0_20px] [&_p]:text-[.84rem] [&_div_>_span]:flex [&_div_>_span]:items-center",
  "[&_div_>_span]:gap-[7px] [&_div_>_span]:text-brand-blue [&_div_>_span]:text-[.78rem] [&_div_>_span]:font-[750]",
  "down-1200:grid-cols-[repeat(2,1fr)] down-900:grid-cols-[1fr] down-680:[&_>_a]:p-[24px_20px]",
].join(" ");

export const twBusinessShowcase = [
  "w-[var(--page)] mx-auto my-[var(--space-section)] grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
  "overflow-hidden bg-[#f7f8f5] [border:1px_solid_theme(colors.brand.line)] rounded-[24px]",
  "[box-shadow:0_28px_80px_rgba(17,49,75,.12)] down-900:min-h-0",
  "down-900:grid-cols-[1fr] down-680:rounded-[18px]",
].join(" ");

export const twBusinessShowcasePartActions =
  "flex flex-nowrap gap-3 [&_.button]:whitespace-nowrap down-1250:flex-wrap down-680:items-stretch down-680:flex-col down-680:[&_.button]:w-full";

export const twBusinessShowcasePartContent = [
  "p-[clamp(40px,4.5vw,64px)] flex flex-col justify-center [&_h2]:max-w-[560px] [&_h2]:m-[14px_0_18px]",
  "[&_h2]:text-brand-navy [&_h2]:text-[clamp(2rem,2.7vw,2.75rem)] [&_h2]:leading-[1.1] [&_h2]:tracking-[-.025em] [&_>_p]:max-w-[620px]",
  "[&_>_p]:m-0 [&_>_p]:text-[1rem] [&_ul]:m-[24px_0_28px] [&_ul]:p-0 [&_ul]:grid [&_ul]:gap-4 [&_ul]:list-none",
  "[&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li]:text-[#30495f] [&_li]:text-[.91rem] [&_li]:leading-[1.45]",
  "[&_li_>_span]:w-[25px] [&_li_>_span]:h-[25px] [&_li_>_span]:flex-none [&_li_>_span]:grid",
  "[&_li_>_span]:[place-items:center] [&_li_>_span]:text-white [&_li_>_span]:bg-brand-green",
  "[&_li_>_span]:rounded-[50%] [&_li_strong]:pt-0.5 down-900:p-[58px_48px_64px] down-680:p-[42px_24px_46px]",
  "down-680:[&_h2]:text-[1.85rem] down-680:[&_ul]:[margin-block:22px_26px]",
].join(" ");

export const twHero = [
  "hero grid grid-cols-[minmax(0,42fr)_minmax(0,58fr)] items-center gap-10 py-10",
  "[&_h1]:m-[0_0_14px] [&_h1]:[font-family:inherit] [&_h1]:font-bold [&_h1]:leading-[1.1]",
  "[&_h1]:text-[clamp(2.5rem,3.65vw,3.25rem)] [&_h1]:tracking-[-.035em] [&_h1]:text-brand-navy",
  "down-1150:grid-cols-1 down-1150:gap-6 down-1150:py-6 down-1150:[&_h1]:text-[clamp(1.5rem,8vw,3rem)]",
].join(" ");

export const twHeroActions = [
  "hero-actions mt-5 flex flex-wrap down-1150:justify-center gap-3 [&_.button]:min-h-[48px]",
  "[&_.button]:[padding-inline:24px] [&_.button]:rounded-[12px] [&_.button]:text-[.975rem]",
  "[&_.button--secondary]:border-[#becdda] [&_.button--secondary]:text-brand-navy",
  "[&_.button--secondary]:[box-shadow:0_2px_5px_#0b2b4a09]",
  "[&_.button:focus-visible]:[outline:3px_solid_theme(colors.brand.blue)] [&_.button:focus-visible]:[outline-offset:4px]",
  "down-680:items-center down-680:flex-col down-680:[&_.button]:w-auto down-680:[&_.button]:max-w-full",
].join(" ");

export const twHeroCopy = [
  "hero-copy hero-enter w-full max-w-[1120px] mx-auto relative z-[2] text-left down-1150:text-center [&_>_p]:max-w-[42rem] [&_>_p]:m-[0_auto]",
  "[&_>_p]:text-[clamp(1rem,_1.3vw,_1.125rem)] [&_>_p]:leading-[1.55] down-1150:[&_>_p]:text-balance",
  "[&_>_p]:text-[#394f65] [&_>_.hero-offer-note]:mt-2.5 [&_>_.hero-offer-note]:text-[.875rem]",
  "[&_>_.hero-offer-note]:text-[#506176] down-1150:max-w-[760px] down-680:[&_.hero-actions]:mt-4",
  "down-680:[&_.hero-actions_.button]:w-[min(100%,_22rem)]",
].join(" ");

export const twHeroOffer = [
  "inline-flex mb-3 items-center gap-2 p-[6px_14px] [border:1px_solid_#b9dccf] rounded-full bg-[#eef8f4] text-[#096653]",
  "text-balance leading-[1.4] text-[.86rem] font-bold no-underline [transition:background_.2s,_border-color_.2s]",
  "hover:bg-[#e1f3ec] hover:border-brand-green focus-visible:[outline:3px_solid_theme(colors.brand.blue)]",
  "focus-visible:[outline-offset:3px]",
].join(" ");

export const twHomeHero = [
  "[background:radial-gradient(ellipse_58%_570px_at_50%_230px,_#fffaf7_12%,_transparent_100%),_linear-gradient(90deg,_rgba(11,43,74,.035)_1px,_transparent_1px)_center_top_/_clamp(48px,_5vw,_84px)_880px_repeat-x,_#fff0e9]",
  "overflow-clip [&_.hero]:w-[var(--page)] [&_.hero]:mx-auto",
].join(" ");

export const twReviewNote = [
  "p-[15px] flex gap-3 bg-white [border:1px_solid_#d8e4f2] rounded-[12px] [box-shadow:0_6px_18px_rgba(17,49,75,.05)]",
  "[&_svg]:flex-none [&_svg]:text-brand-green [&_p]:m-0 [&_p]:text-[#41566b] [&_p]:text-[.76rem]",
  "[&_p]:leading-[1.55]",
].join(" ");

export const twSpotlightCopy = [
  "[&_h2]:m-[15px_0_20px] [&_h2]:text-brand-navy [&_>_p]:text-[#4d6275] [&_ol]:m-[30px_0]",
  "[&_ol]:p-0 [&_ol]:grid [&_ol]:grid-cols-[repeat(2,1fr)] [&_ol]:gap-3 [&_ol]:list-none [&_li]:flex",
  "[&_li]:items-center [&_li]:gap-2.5 [&_li]:text-[#30495f] [&_li]:text-[.8rem] [&_li]:font-semibold [&_li_span]:w-[26px]",
  "[&_li_span]:h-[26px] [&_li_span]:grid [&_li_span]:[place-items:center] [&_li_span]:text-brand-blue",
  "[&_li_span]:bg-white [&_li_span]:[border:1px_solid_#cfdff3] [&_li_span]:rounded-[50%] [&_li_span]:text-[.72rem]",
  "[&_li_span]:font-[750] down-1150:max-w-[700px] down-680:[&_h2]:text-[2.25rem]",
  "down-680:[&_ol]:grid-cols-[1fr_1fr]",
].join(" ");

export const twSpotlightGrid =
  "grid grid-cols-[.75fr_1.25fr] items-center gap-[70px] down-1150:grid-cols-[1fr] down-680:gap-[45px]";

export const twSpotlightSection = [
  "overflow-hidden text-brand-ink [border-block:1px_solid_#e1ebf6]",
  "[background:radial-gradient(ellipse_50%_60%_at_85%_40%,rgba(23,93,204,.08),transparent_70%),linear-gradient(180deg,#f5f9ff_0%,#edf4fd_100%)]",
].join(" ");

export const twSpotlightVisual =
  "down-680:[margin-inline:-10px] down-680:overflow-hidden";

export const twWorkflowSection = [
  "bg-brand-warm scroll-mt-[130px] down-1250:scroll-mt-[100px]",
].join(" ");

export const twWorkflowSteps = [
  "workflow-progress m-0 p-0 grid grid-cols-[repeat(5,1fr)] list-none [&_li]:relative [&_li]:pr-[25px] [&_li]:flex [&_li]:flex-col",
  "[&_li]:gap-4 [&_li_>_span]:w-[39px] [&_li_>_span]:h-[39px] [&_li_>_span]:z-[2] [&_li_>_span]:grid",
  "[&_li_>_span]:[place-items:center] [&_li_>_span]:text-brand-blue [&_li_>_span]:bg-white",
  "[&_li_>_span]:[border:1px_solid_#bdd2ee] [&_li_>_span]:rounded-[50%] [&_li_>_span]:text-[.76rem]",
  "[&_li_>_span]:font-extrabold [&_li:first-child_>_span]:[color:white] [&_li:first-child_>_span]:bg-brand-blue",
  "[&_li:first-child_>_span]:border-brand-blue [&_strong]:max-w-[150px] [&_strong]:text-[.85rem]",
  "[&_strong]:leading-[1.4] [&_i]:h-[1px] [&_i]:absolute [&_i]:z-[1] [&_i]:top-5 [&_i]:left-12 [&_i]:right-[9px]",
  "[&_i]:bg-[#c8d5df] down-900:grid-cols-[1fr] down-900:gap-0 down-900:[&_li]:min-h-[76px]",
  "down-900:[&_li]:pl-[55px] down-900:[&_li]:justify-start down-900:[&_li_>_span]:absolute",
  "down-900:[&_li_>_span]:left-0 down-900:[&_i]:w-[1px] down-900:[&_i]:h-auto down-900:[&_i]:top-[42px]",
  "down-900:[&_i]:bottom-0 down-900:[&_i]:left-[19px] down-900:[&_i]:right-auto down-900:[&_i]:bg-[#c8d5df]",
].join(" ");

/** Four Austria-specific facts directly under the hero. */
export const twTrustStrip = [
  "grid grid-cols-[repeat(4,1fr)] py-[clamp(20px,2vw,26px)] [border-bottom:1px_solid_theme(colors.brand.line)]",
  "[&_>_div]:p-[0_26px] [&_>_div]:[border-right:1px_solid_theme(colors.brand.line)]",
  "[&_>_div:first-child]:pl-0 [&_>_div:last-child]:pr-0 [&_>_div:last-child]:[border-right:0]",
  "[&_span]:w-[38px] [&_span]:h-[38px] [&_span]:grid [&_span]:[place-items:center] [&_span]:rounded-[9px]",
  "[&_span]:text-brand-blue [&_span]:bg-brand-blue-soft",
  "[&_h2]:m-[14px_0_6px] [&_h2]:text-[.95rem] [&_h2]:leading-[1.3] [&_h2]:tracking-[-.01em] [&_h2]:text-brand-navy",
  "[&_p]:m-0 [&_p]:text-[.79rem] [&_p]:leading-[1.5] [&_p]:text-brand-muted",
  "down-900:grid-cols-[repeat(2,1fr)] down-900:gap-y-7 down-900:[&_>_div:nth-child(2)]:pr-0",
  "down-900:[&_>_div:nth-child(2)]:[border-right:0] down-900:[&_>_div:nth-child(3)]:pl-0",
  "down-680:grid-cols-[1fr] down-680:[&_>_div]:p-0 down-680:[&_>_div]:[border-right:0]",
].join(" ");

/** Home FAQ on the page width: heading and contact line on the left (sticky), questions on the right. */
export const twHomeFaq = [
  "grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(32px,5vw,80px)] [&_.faq-list]:max-w-none",
  "[&_.section-heading]:sticky [&_.section-heading]:top-[140px] [&_.section-heading]:mb-0",
  "[&_.faq-contact]:mt-5 [&_.faq-contact]:text-[1rem] [&_.faq-contact]:text-[#394f65] [&_.faq-contact_a]:font-semibold",
  "[&_.faq-contact_a]:text-brand-blue",
  "down-900:grid-cols-[1fr] down-900:[&_.section-heading]:static",
].join(" ");

/**
 * One size for every section heading on the home page (sections set their own sizes elsewhere, 39 to 53 px before).
 * Important so it wins over those section rules; the small titles of the feature strip keep their own size.
 */
/**
 * Sections after the hero and the strip are below the fold on every screen. content-visibility lets the browser
 * skip their style, layout and paint until they approach the viewport (most of the first frame on mobile);
 * "auto 900px" remembers each section's real height once rendered, so the scrollbar does not jump.
 */
export const twHomeMain = [
  "[&_h2:not(.strip-title)]:!text-[clamp(2rem,2.9vw,2.75rem)] [&_h2:not(.strip-title)]:!leading-[1.1]",
  "[&>section:nth-of-type(n+3)]:[content-visibility:auto] [&>section:nth-of-type(n+3)]:[contain-intrinsic-size:auto_900px]",
].join(" ");
