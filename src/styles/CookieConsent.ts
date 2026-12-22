export const twCookieAction = [
  "min-h-[42px] p-[0_16px] border border-solid rounded-[8px] [font:inherit] text-[.72rem] font-[750]",
  "cursor-pointer focus-visible:[outline:3px_solid_rgba(75,143,232,.45)] focus-visible:[outline-offset:2px]",
].join(" ");

export const twCookieActionVariantPrimary = [
  "border-brand-primary cookie-action--primary [&.cookie-action--primary]:text-white [&.cookie-action--primary]:bg-brand-primary",
  "[&.cookie-action--primary:hover]:bg-brand-primary-hover",
].join(" ");

export const twCookieActionVariantSecondary = [
  "border-brand-primary cookie-action--secondary [&.cookie-action--secondary]:text-brand-primary [&.cookie-action--secondary]:bg-white",
  "[&.cookie-action--secondary:hover]:bg-brand-blue-soft",
].join(" ");

export const twCookieBanner = [
  "fixed inset-x-0 bottom-0 z-[500] bg-brand-navy text-white [box-shadow:0_-4px_20px_rgba(11,43,74,.1)]",
  "grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-5 px-[max(24px,calc((100%_-_1280px)/2))]",
  "pt-5 pb-[calc(20px_+_env(safe-area-inset-bottom))] max-h-[85dvh] overflow-y-auto",
  "down-900:grid-cols-[40px_minmax(0,1fr)] down-900:gap-3 down-680:grid-cols-1 down-680:px-4 down-680:pt-4",
].join(" ");

export const twBannerAccept = "bg-white text-brand-navy border-white hover:bg-blue-50";
export const twBannerNecessary = "bg-transparent text-white border-[#91abc1] hover:bg-white/10";

export const twCookieBannerPartActions = [
  "flex items-center justify-center gap-3 down-900:col-span-full down-680:grid down-680:grid-cols-2 down-680:gap-2",
  "[&_button]:text-sm [&_button]:font-semibold [&_button]:min-h-[44px] down-680:[&_button]:px-1 down-680:[&_button]:text-[13px]",
].join(" ");

export const twCookieBannerPartCopy = [
  "[&_h2]:m-0 [&_h2]:text-white [&_h2]:text-base [&_p]:mt-1 [&_p]:mb-0 [&_p]:text-[13px] [&_p]:leading-relaxed [&_p]:text-[#d4e2ee]",
  "[&_a]:text-white [&_a]:underline [&_a]:underline-offset-2",
].join(" ");

export const twCookieBannerPartIcon = [
  "w-10 h-10 grid place-items-center text-[#99e7d7] bg-white/10 rounded-full down-680:hidden",
].join(" ");

export const twCookieCurrentStatus = [
  "mt-[22px] p-[13px_15px] flex items-start gap-2.5 text-[#0b715a] bg-[#e4f5ef] rounded-[9px] text-[.7rem]",
  "leading-[1.5] [&_svg]:flex-none [&_svg]:mt-[1px]",
].join(" ");

export const twCookieModal = [
  "[&_a]:text-brand-blue [&_a]:underline [&_a]:[text-underline-offset:3px] w-[min(650px,100%)]",
  "max-h-[calc(100vh_-_48px)] p-[34px] relative overflow-y-auto bg-white rounded-[18px]",
  "[box-shadow:0_30px_90px_rgba(0,0,0,.28)] [&_h2]:m-[10px_45px_10px_0] [&_h2]:text-brand-navy [&_h2]:text-[2rem]",
  "[&_>_p]:m-0 [&_>_p]:text-[.82rem] down-680:max-h-[calc(100vh_-_20px)] down-680:p-[26px_18px]",
  "down-680:[&_h2]:text-[1.65rem]",
].join(" ");

export const twCookieModalBackdrop = [
  "p-6 fixed z-[600] inset-0 grid [place-items:center] bg-[rgba(3,20,36,.62)] [backdrop-filter:blur(6px)]",
  "down-680:p-2.5",
].join(" ");

export const twCookieModalPartActions = "mt-6 grid grid-cols-[1fr_1fr] gap-2.5 down-680:grid-cols-[1fr]";

export const twCookieModalPartClose = [
  "focus-visible:[outline:3px_solid_rgba(75,143,232,.45)] focus-visible:[outline-offset:2px] w-[38px] h-[38px]",
  "absolute top-5 right-5 grid [place-items:center] text-brand-navy bg-brand-warm [border:1px_solid_theme(colors.brand.line)]",
  "rounded-[9px] cursor-pointer down-680:top-4 down-680:right-4",
].join(" ");

export const twCookieModalPartLinks = "mt-[18px] flex flex-wrap gap-[15px] text-[.68rem]";

export const twCookiePreference = [
  "cookie-preference p-[18px] grid grid-cols-[1fr_auto] items-center gap-5 cursor-pointer",
  "[&_+_.cookie-preference]:[border-top:1px_solid_theme(colors.brand.line)] [&_strong]:block [&_small]:block",
  "[&_strong]:text-brand-navy [&_strong]:text-[.8rem] [&_small]:mt-1 [&_small]:text-brand-muted",
  "[&_small]:text-[.66rem] [&_small]:leading-[1.45] down-680:p-[15px]",
].join(" ");

export const twCookiePreferenceVariantLocked = [
  "cookie-preference--locked [&.cookie-preference--locked]:cursor-default",
  "[&.cookie-preference--locked_.cookie-switch_i]:bg-brand-green",
].join(" ");

export const twCookiePreferences = "mt-6 [border:1px_solid_theme(colors.brand.line)] rounded-[12px]";

export const twCookieSettingsLink = [
  "col-span-full px-2 text-white bg-transparent border-0 underline underline-offset-4 cursor-pointer focus-visible:outline-white",
].join(" ");

export const twCookieSwitch = [
  "cookie-switch w-11 h-6 relative flex-none [&_input]:w-[1px] [&_input]:h-[1px] [&_input]:absolute",
  "[&_input]:opacity-0 [&_i]:absolute [&_i]:inset-0 [&_i]:bg-[#c6d0d8] [&_i]:rounded-[99px]",
  "[&_i]:[transition:background_.18s_ease] [&_i::after]:[content:''] [&_i::after]:w-[18px] [&_i::after]:h-[18px]",
  "[&_i::after]:absolute [&_i::after]:top-[3px] [&_i::after]:left-[3px] [&_i::after]:bg-white",
  "[&_i::after]:rounded-[50%] [&_i::after]:[box-shadow:0_2px_5px_rgba(0,0,0,.18)]",
  "[&_i::after]:[transition:transform_.18s_ease] [&_input:checked_+_i]:bg-brand-blue",
  "[&_input:checked_+_i::after]:[transform:translateX(20px)]",
  "[&_input:focus-visible_+_i]:[outline:3px_solid_rgba(75,143,232,.4)]",
  "[&_input:focus-visible_+_i]:[outline-offset:2px]",
].join(" ");

export const twFooterCookieSettings = [
  "w-fit m-[13px_0] p-0 block text-[#30495f] [background:none] [border:0] [font-family:inherit] text-[.78rem]",
  "leading-[inherit] cursor-pointer hover:text-brand-blue focus-visible:[outline:3px_solid_rgba(75,143,232,.45)]",
  "focus-visible:[outline-offset:2px]",
].join(" ");
