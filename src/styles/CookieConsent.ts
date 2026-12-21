export const twCookieAction = [
  "min-h-[42px] p-[0_16px] [border:1px_solid_theme(colors.brand.primary)] rounded-[8px] [font:inherit] text-[.72rem] font-[750]",
  "cursor-pointer focus-visible:[outline:3px_solid_rgba(75,143,232,.45)] focus-visible:[outline-offset:2px]",
].join(" ");

export const twCookieActionVariantPrimary = [
  "cookie-action--primary [&.cookie-action--primary]:text-white [&.cookie-action--primary]:bg-brand-primary",
  "[&.cookie-action--primary:hover]:bg-brand-primary-hover",
].join(" ");

export const twCookieActionVariantSecondary = [
  "cookie-action--secondary [&.cookie-action--secondary]:text-brand-primary [&.cookie-action--secondary]:bg-white",
  "[&.cookie-action--secondary:hover]:bg-brand-blue-soft",
].join(" ");

export const twCookieBanner = [
  "w-[min(1180px,_calc(100%_-_32px))] p-[22px] fixed z-[500] left-[50%] bottom-[18px] grid",
  "grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-[18px] text-brand-ink bg-[rgba(255,255,255,.98)]",
  "[border:1px_solid_#ccd8e1] rounded-[16px] [box-shadow:0_24px_70px_rgba(7,31,54,.24)]",
  "[transform:translateX(-50%)] [backdrop-filter:blur(18px)] down-900:grid-cols-[48px_1fr]",
  "down-680:w-[calc(100%_-_20px)] down-680:bottom-2.5 down-680:p-[17px] down-680:grid-cols-[40px_1fr]",
  "down-680:gap-3",
].join(" ");

export const twCookieBannerPartActions = [
  "grid grid-cols-[repeat(2,minmax(135px,1fr))] gap-2 down-900:[grid-column:1/-1]",
  "down-900:grid-cols-[repeat(2,1fr)] down-680:grid-cols-[1fr]",
].join(" ");

export const twCookieBannerPartCopy = [
  "[&_h2]:m-[0_0_6px] [&_h2]:text-brand-navy [&_h2]:text-[1rem] [&_p]:m-0 [&_p]:text-[.72rem] [&_p]:leading-[1.55]",
  "[&_a]:text-brand-blue [&_a]:underline [&_a]:[text-underline-offset:3px] down-680:[&_h2]:text-[.9rem]",
].join(" ");

export const twCookieBannerPartIcon = [
  "w-12 h-12 grid [place-items:center] text-brand-blue bg-brand-blue-soft rounded-[12px] down-680:w-10",
  "down-680:h-10",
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
  "[grid-column:1/-1] p-[3px] text-[#526777] [background:none] [border:0] [font:inherit] text-[.68rem] font-bold",
  "underline [text-underline-offset:3px] cursor-pointer focus-visible:[outline:3px_solid_rgba(75,143,232,.45)]",
  "focus-visible:[outline-offset:2px] down-680:[grid-column:auto]",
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
