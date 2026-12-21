export const twAudienceGrid = [
  "grid grid-cols-[repeat(2,1fr)] [border-top:1px_solid_theme(colors.brand.line)] [border-left:1px_solid_theme(colors.brand.line)]",
  "[&_>_a]:min-h-[190px] [&_>_a]:p-[30px] [&_>_a]:flex [&_>_a]:gap-[25px]",
  "[&_>_a]:[border-right:1px_solid_theme(colors.brand.line)] [&_>_a]:[border-bottom:1px_solid_theme(colors.brand.line)]",
  "[&_>_a]:[transition:background_.2s] [&_>_a:hover]:bg-brand-warm [&_h3]:text-brand-navy [&_p]:max-w-[380px]",
  "[&_p]:m-[9px_0_20px] [&_p]:text-[.84rem] [&_div_>_span]:flex [&_div_>_span]:items-center",
  "[&_div_>_span]:gap-[7px] [&_div_>_span]:text-brand-blue [&_div_>_span]:text-[.78rem] [&_div_>_span]:font-[750]",
  "down-900:grid-cols-[1fr] down-680:[&_>_a]:p-[24px_20px]",
].join(" ");

export const twBenefitNumber = "text-brand-orange-text text-[.7rem] font-[850] tracking-[.1em]";

export const twBenefitStrip = [
  "p-[32px_0] grid grid-cols-[repeat(3,1fr)] [border-top:1px_solid_theme(colors.brand.line)]",
  "[border-bottom:1px_solid_theme(colors.brand.line)] [&_>_div]:p-[0_32px] [&_>_div]:flex [&_>_div]:gap-[18px]",
  "[&_>_div]:[border-right:1px_solid_theme(colors.brand.line)] [&_>_div:first-child]:pl-0 [&_>_div:last-child]:[border-right:0]",
  "[&_h2]:mb-1.5 [&_h2]:text-[1rem] [&_h2]:tracking-[-.01em] [&_p]:m-0 [&_p]:text-[.79rem] [&_p]:leading-[1.5]",
  "down-900:grid-cols-[1fr] down-900:[&_>_div]:p-[22px_0] down-900:[&_>_div]:[border-right:0]",
  "down-900:[&_>_div]:[border-bottom:1px_solid_theme(colors.brand.line)] down-900:[&_>_div:last-child]:[border-bottom:0]",
].join(" ");

export const twBusinessShowcase = [
  "w-[min(1440px,_calc(100%_-_48px))] min-h-[620px] m-[112px_auto_0] grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
  "overflow-hidden bg-[#f7f8f5] [border:1px_solid_theme(colors.brand.line)] rounded-[24px]",
  "[box-shadow:0_28px_80px_rgba(17,49,75,.12)] down-900:w-[var(--page)] down-900:min-h-0 down-900:mt-[85px]",
  "down-900:grid-cols-[1fr] down-680:w-[calc(100%_-_24px)] down-680:mt-[70px] down-680:rounded-[18px]",
].join(" ");

export const twBusinessShowcasePartActions = "flex flex-wrap gap-3 down-680:items-stretch down-680:flex-col down-680:[&_.button]:w-full";

export const twBusinessShowcasePartContent = [
  "p-[clamp(56px,6vw,92px)] flex flex-col justify-center [&_h2]:max-w-[610px] [&_h2]:m-[15px_0_22px]",
  "[&_h2]:text-brand-navy [&_h2]:text-[clamp(2.4rem,3.7vw,4rem)] [&_h2]:leading-[1.04] [&_>_p]:max-w-[620px]",
  "[&_>_p]:m-0 [&_>_p]:text-[1rem] [&_ul]:m-[30px_0_34px] [&_ul]:p-0 [&_ul]:grid [&_ul]:gap-4 [&_ul]:list-none",
  "[&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li]:text-[#30495f] [&_li]:text-[.91rem] [&_li]:leading-[1.45]",
  "[&_li_>_span]:w-[25px] [&_li_>_span]:h-[25px] [&_li_>_span]:flex-none [&_li_>_span]:grid",
  "[&_li_>_span]:[place-items:center] [&_li_>_span]:text-white [&_li_>_span]:bg-brand-green",
  "[&_li_>_span]:rounded-[50%] [&_li_strong]:pt-0.5 down-900:p-[58px_48px_64px] down-680:p-[42px_24px_46px]",
  "down-680:[&_h2]:text-[2.25rem] down-680:[&_ul]:[margin-block:25px_30px]",
].join(" ");

export const twBusinessShowcasePartImage = [
  "min-h-[620px] relative overflow-hidden bg-[#dce5e9] [&::after]:[content:''] [&::after]:absolute",
  "[&::after]:inset-0 [&::after]:[background:linear-gradient(180deg,transparent_58%,rgba(8,37,62,.16))]",
  "[&::after]:pointer-events-none [&_img]:w-full [&_img]:h-full [&_img]:absolute [&_img]:inset-0 [&_img]:block",
  "[&_img]:object-cover [&_img]:[object-position:center] down-900:min-h-[470px] down-680:min-h-[360px]",
  "down-680:[&_img]:[object-position:43%_center]",
].join(" ");

export const twHero = [
  "hero min-h-[auto] pt-[clamp(64px,_5.5vw,_88px)] pb-[70px] grid grid-cols-[1fr] [justify-items:center]",
  "items-start gap-10 [&_h1]:max-w-[52rem] [&_h1]:m-[24px_auto_18px] [&_h1]:[font-family:inherit]",
  "[&_h1]:text-[clamp(2rem,_5.6vw,_3.875rem)] [&_h1]:font-bold [&_h1]:leading-[1.1] [&_h1]:tracking-[-.035em]",
  "[&_h1]:text-balance [&_h1]:[overflow-wrap:anywhere] [&_h1]:text-brand-navy down-1150:grid-cols-[1fr]",
  "down-1150:pt-[70px] down-1150:overflow-hidden down-900:min-h-[auto] down-680:pt-[55px] down-680:pb-[65px]",
  "down-680:gap-[35px] down-680:[&_h1]:m-[20px_auto_16px] down-680:[&_h1]:text-[clamp(1.875rem,_8vw,_2.65rem)]",
].join(" ");

export const twHeroActions = [
  "hero-actions mt-8 flex flex-wrap justify-center gap-3 [&_.button]:min-h-[52px]",
  "[&_.button]:[padding-inline:24px] [&_.button]:rounded-[12px] [&_.button]:text-[.975rem]",
  "[&_.button--secondary]:border-[#becdda] [&_.button--secondary]:text-brand-navy",
  "[&_.button--secondary]:[box-shadow:0_2px_5px_#0b2b4a09]",
  "[&_.button:focus-visible]:[outline:3px_solid_theme(colors.brand.blue)] [&_.button:focus-visible]:[outline-offset:4px]",
  "down-680:items-center down-680:flex-col down-680:[&_.button]:w-auto down-680:[&_.button]:max-w-full",
].join(" ");

export const twHeroAssurance = [
  "mt-[22px] flex flex-wrap justify-center gap-6 text-[#40566b] text-[.875rem] font-semibold [&_span]:flex",
  "[&_span]:items-center [&_span]:gap-[7px] [&_svg]:text-brand-green down-680:gap-3 down-680:flex-col",
  "down-680:items-center",
].join(" ");

export const twHeroCopy = [
  "hero-copy w-full max-w-[1120px] mx-auto relative z-[2] text-center [&_>_p]:max-w-[42rem] [&_>_p]:m-[0_auto]",
  "[&_>_p]:text-[clamp(1.0625rem,_1.6vw,_1.25rem)] [&_>_p]:leading-[1.55] [&_>_p]:text-balance",
  "[&_>_p]:text-[#394f65] [&_>_.hero-offer-note]:mt-3.5 [&_>_.hero-offer-note]:text-[.875rem]",
  "[&_>_.hero-offer-note]:text-[#506176] down-1150:max-w-[760px] down-680:[&_.hero-actions]:mt-6",
  "down-680:[&_.hero-actions_.button]:w-[min(100%,_22rem)]",
].join(" ");

export const twHeroOffer = [
  "inline-flex items-center gap-2 p-[7px_15px] [border:1px_solid_#b9dccf] rounded-full bg-[#eef8f4] text-[#096653]",
  "text-balance leading-[1.4] text-[.86rem] font-bold no-underline [transition:background_.2s,_border-color_.2s]",
  "hover:bg-[#e1f3ec] hover:border-brand-green focus-visible:[outline:3px_solid_theme(colors.brand.blue)]",
  "focus-visible:[outline-offset:3px]",
].join(" ");

export const twHomeHero = [
  "[background:radial-gradient(ellipse_58%_570px_at_50%_230px,_#fffaf7_12%,_transparent_100%),_linear-gradient(90deg,_rgba(11,43,74,.035)_1px,_transparent_1px)_center_top_/_clamp(48px,_5vw,_84px)_880px_repeat-x,_#fff0e9]",
  "[&_.hero]:w-[min(1456px,_100%)] [&_.hero]:pb-0 [&_.hero-copy]:w-[min(1120px,_calc(100%_-_48px))]",
  "down-680:[&_.hero-copy]:w-[calc(100%_-_32px)]",
].join(" ");

export const twOperationIcon = "w-[38px] h-[38px] grid [place-items:center] text-brand-blue bg-brand-blue-soft rounded-[9px]";

export const twOperationsGrid = [
  "grid grid-cols-[repeat(2,1fr)] [border-top:1px_solid_theme(colors.brand.line)] [border-left:1px_solid_theme(colors.brand.line)]",
  "[&_>_a]:min-h-[88px] [&_>_a]:p-[18px_20px] [&_>_a]:grid [&_>_a]:grid-cols-[38px_1fr_auto_18px]",
  "[&_>_a]:items-center [&_>_a]:gap-[13px] [&_>_a]:[border-right:1px_solid_theme(colors.brand.line)]",
  "[&_>_a]:[border-bottom:1px_solid_theme(colors.brand.line)] [&_>_a]:[transition:background_.2s_ease]",
  "[&_>_a:hover]:bg-brand-warm [&_strong]:text-[.8rem] [&_strong]:leading-[1.4] [&_>_a_>_svg]:text-brand-blue",
  "down-900:grid-cols-[1fr] down-680:[&_>_a]:grid-cols-[34px_1fr_auto] down-680:[&_>_a]:[padding-inline:14px]",
  "down-680:[&_>_a_>_svg]:hidden down-680:[&_strong]:text-[.74rem]",
].join(" ");

export const twOperationsSection = "pt-[100px]";

export const twReviewNote = [
  "p-[15px] flex gap-3 bg-[rgba(255,255,255,.07)] [border:1px_solid_rgba(255,255,255,.1)] rounded-[10px]",
  "[&_svg]:flex-none [&_svg]:text-[#81c8af] [&_p]:m-0 [&_p]:text-[#d0dbe3] [&_p]:text-[.76rem]",
  "[&_p]:leading-[1.55]",
].join(" ");

export const twSpotlightCopy = [
  "[&_.eyebrow]:text-[#7db5ff] [&_h2]:m-[15px_0_20px] [&_h2]:text-white [&_>_p]:text-[#bdcbd7] [&_ol]:m-[30px_0]",
  "[&_ol]:p-0 [&_ol]:grid [&_ol]:grid-cols-[repeat(2,1fr)] [&_ol]:gap-3 [&_ol]:list-none [&_li]:flex",
  "[&_li]:items-center [&_li]:gap-2.5 [&_li]:text-[#dfe8ef] [&_li]:text-[.8rem] [&_li_span]:w-[25px]",
  "[&_li_span]:h-[25px] [&_li_span]:grid [&_li_span]:[place-items:center] [&_li_span]:text-[#8bbcff]",
  "[&_li_span]:bg-[rgba(255,255,255,.08)] [&_li_span]:rounded-[50%] [&_li_span]:text-[.62rem]",
  "[&_li_span]:font-[750] [&_.text-arrow]:text-[#8ebdff] down-1150:max-w-[700px] down-680:[&_h2]:text-[2.25rem]",
  "down-680:[&_ol]:grid-cols-[1fr_1fr]",
].join(" ");

export const twSpotlightGrid = "grid grid-cols-[.75fr_1.25fr] items-center gap-[70px] down-1150:grid-cols-[1fr] down-680:gap-[45px]";

export const twSpotlightSection = "overflow-hidden bg-brand-navy text-white";

export const twSpotlightVisual = "down-680:[margin-inline:-10px] down-680:overflow-hidden";

export const twWorkflowSection = [
  "bg-brand-warm scroll-mt-[130px] down-1250:scroll-mt-[100px] [&_~_*]:[content-visibility:auto]",
  "[&_~_*]:[contain-intrinsic-size:auto_800px]",
].join(" ");

export const twWorkflowSteps = [
  "m-0 p-0 grid grid-cols-[repeat(5,1fr)] list-none [&_li]:relative [&_li]:pr-[25px] [&_li]:flex [&_li]:flex-col",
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
