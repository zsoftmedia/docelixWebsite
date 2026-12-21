export const twDesktopNav = [
  "desktop-nav h-full flex items-center gap-[34px] ml-[55px] [&_>_a]:flex [&_>_a]:items-center [&_>_a]:h-full",
  "[&_>_a]:text-[.9rem] [&_>_a]:font-[650] [&_>_a]:text-[#32465a] [&_a:hover]:text-brand-blue down-1150:gap-5",
  "down-1150:ml-5 down-900:!hidden",
].join(" ");

export const twDesktopOnly = "desktop-only down-900:!hidden";

export const twHeaderActions = "header-actions flex items-center gap-5 down-900:gap-[11px]";

export const twHeaderInner = "header-inner w-[var(--page)] h-full flex items-center justify-between mx-auto";

export const twMegaColumn = "flex flex-col gap-[17px]";

export const twMegaGroup = [
  "[&_>_span]:m-[0_7px_4px] [&_>_span]:block [&_>_span]:text-[#8495a3] [&_>_span]:text-[.52rem]",
  "[&_>_span]:font-extrabold [&_>_span]:tracking-[.11em] [&_>_span]:uppercase [&_>_a]:min-h-[46px]",
  "[&_>_a]:p-[6px_7px] [&_>_a]:flex [&_>_a]:items-center [&_>_a]:gap-[9px] [&_>_a]:rounded-[9px]",
  "[&_>_a:hover]:bg-brand-warm",
].join(" ");

export const twMegaIntro = [
  "min-h-[310px] p-[22px_20px] flex flex-col justify-center text-brand-navy rounded-[12px] [border:1px_solid_#d3e2f6]",
  "[background:linear-gradient(160deg,#f3f8ff,#e4eefc)]",
  "[&_strong]:m-[9px_0_20px] [&_strong]:text-[1.3rem] [&_strong]:leading-[1.17]",
  "[&_strong]:tracking-[-.03em] [&_a]:flex [&_a]:items-center [&_a]:gap-[7px] [&_a]:text-brand-blue",
  "[&_a]:text-[.86rem] [&_a]:font-bold",
].join(" ");

export const twMegaLinks = [
  "p-[2px_0] grid grid-cols-[repeat(3,1fr)] items-start gap-[18px] [&_.icon-box]:w-[34px] [&_.icon-box]:h-[34px]",
  "[&_.icon-box]:flex-none [&_.icon-box]:grid [&_.icon-box]:[place-items:center] [&_.icon-box]:text-brand-blue",
  "[&_.icon-box]:bg-brand-blue-soft [&_.icon-box]:rounded-[8px] [&_strong]:text-brand-ink [&_strong]:text-[.76rem]",
  "[&_strong]:leading-[1.25] [&_strong]:tracking-[-.01em]",
].join(" ");

export const twMegaMenu = [
  "mega-menu absolute top-[68px] left-[50%] w-[min(960px,_calc(100vw_-_40px))] p-[18px] grid grid-cols-[210px_1fr]",
  "gap-5 bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[16px] [box-shadow:0_24px_65px_rgba(20,44,68,.15)]",
  "opacity-0 [visibility:hidden] [transform:translate(-50%,_7px)] [transition:.18s_ease]",
].join(" ");

export const twMobileMenuButton = [
  "mobile-menu-button hidden w-[42px] h-[42px] [place-items:center] text-brand-navy [background:none]",
  "[border:1px_solid_theme(colors.brand.line)] rounded-[9px] down-900:grid",
].join(" ");

export const twMobileNav = [
  "mobile-nav w-full max-h-[calc(100vh_-_80px)] p-[18px_24px_28px] overflow-auto absolute bg-white",
  "[border-bottom:1px_solid_theme(colors.brand.line)] [box-shadow:0_20px_40px_rgba(20,44,68,.1)] [&_>_a]:p-[13px_0]",
  "[&_>_a]:block [&_>_a]:[border-bottom:1px_solid_#edf1f4] [&_>_a]:font-[650]",
  "[&_>_a:nth-child(n+2):nth-child(-n+7)]:pl-[15px] [&_>_a:nth-child(n+2):nth-child(-n+7)]:text-brand-muted",
  "[&_>_a:nth-child(n+2):nth-child(-n+7)]:text-[.9rem] down-680:max-h-[calc(100vh_-_70px)]",
].join(" ");

export const twMobileNavActions = "pt-[22px] flex items-center gap-[18px]";

export const twNavChevron = "nav-chevron flex-none mt-[1px] [transition:transform_.18s_ease]";

export const twNavDropdown = [
  "nav-dropdown [&_>_a]:flex [&_>_a]:items-center [&_>_a]:h-full [&_>_a]:text-[.9rem] [&_>_a]:font-[650]",
  "[&_>_a]:text-[#32465a] h-full flex items-center [&_>_a]:gap-[5px]",
  "[&:hover_.nav-chevron]:[transform:rotate(180deg)] [&:focus-within_.nav-chevron]:[transform:rotate(180deg)]",
  "[&:hover_.mega-menu]:opacity-[1] [&:hover_.mega-menu]:[visibility:visible]",
  "[&:hover_.mega-menu]:[transform:translate(-50%,_0)] [&:focus-within_.mega-menu]:opacity-[1]",
  "[&:focus-within_.mega-menu]:[visibility:visible] [&:focus-within_.mega-menu]:[transform:translate(-50%,_0)]",
].join(" ");

export const twSiteHeader = [
  "h-20 sticky top-0 z-[100] bg-[rgba(255,255,255,.92)] [border-bottom:1px_solid_rgba(220,228,234,.8)]",
  "[backdrop-filter:blur(16px)] down-680:h-[70px]",
].join(" ");

export const twSiteHeaderVariantPill = [
  "site-header--pill [&.site-header--pill]:h-[116px] [&.site-header--pill]:flex [&.site-header--pill]:items-center",
  "[&.site-header--pill]:bg-[#FFF0E9]",
  "[&.site-header--pill]:[background-image:linear-gradient(90deg,_transparent_calc(50%_-_1px),_rgba(0,_0,_0,_.02)_calc(50%_-_1px),_rgba(0,_0,_0,_.02)_calc(50%_+_1px),_transparent_calc(50%_+_1px))]",
  "[&.site-header--pill]:[background-size:calc(100%_/_26)_880px]",
  "[&.site-header--pill]:[background-repeat:repeat-x] [&.site-header--pill]:[background-position:left_top]",
  "[&.site-header--pill]:[border-bottom:0] [&.site-header--pill]:[backdrop-filter:none]",
  "[&.site-header--pill_.header-inner]:w-[min(1280px,_calc(100%_-_160px))]",
  "[&.site-header--pill_.header-inner]:h-[52px] [&.site-header--pill_.header-inner]:flex",
  "[&.site-header--pill_.header-inner]:justify-between [&.site-header--pill_.header-inner]:gap-6",
  "[&.site-header--pill_.logo--image]:w-[176px] [&.site-header--pill_.logo--image]:h-auto",
  "[&.site-header--pill_.logo--image]:p-0 [&.site-header--pill_.logo--image]:[justify-self:start]",
  "[&.site-header--pill_.desktop-nav]:h-[52px] [&.site-header--pill_.desktop-nav]:m-0",
  "[&.site-header--pill_.desktop-nav]:gap-0.5 [&.site-header--pill_.desktop-nav]:p-1",
  "[&.site-header--pill_.desktop-nav]:rounded-full [&.site-header--pill_.desktop-nav]:bg-white",
  "[&.site-header--pill_.nav-dropdown]:h-11 [&.site-header--pill_.desktop-nav_.nav-item]:h-11",
  "[&.site-header--pill_.desktop-nav_.nav-item]:p-[0_22px]",
  "[&.site-header--pill_.desktop-nav_.nav-item]:rounded-full",
  "[&.site-header--pill_.desktop-nav_.nav-item]:text-[#1c3e5e]",
  "[&.site-header--pill_.desktop-nav_.nav-item]:text-[16px]",
  "[&.site-header--pill_.desktop-nav_.nav-item]:font-[650]",
  "[&.site-header--pill_.desktop-nav_.nav-item]:whitespace-nowrap",
  "[&.site-header--pill_.desktop-nav_.nav-item]:[transition:background_.18s_ease,_color_.18s_ease]",
  "[&.site-header--pill_.desktop-nav_.nav-item:hover]:text-[#1c3e5e]",
  "[&.site-header--pill_.desktop-nav_.nav-item:hover]:bg-[#f2f5f8]",
  "[&.site-header--pill_.desktop-nav_.nav-item.is-active]:text-brand-blue",
  "[&.site-header--pill_.desktop-nav_.nav-item.is-active]:bg-brand-blue-soft",
  "[&.site-header--pill_.nav-item:focus-visible]:[outline:3px_solid_#175dcc]",
  "[&.site-header--pill_.nav-item:focus-visible]:[outline-offset:4px]",
  "[&.site-header--pill_.header-demo:focus-visible]:[outline:3px_solid_#175dcc]",
  "[&.site-header--pill_.header-demo:focus-visible]:[outline-offset:4px]",
  "[&.site-header--pill_.mega-menu]:top-[calc(50%_+_22px)]",
  "[&.site-header--pill_.header-actions]:[justify-self:end] [&.site-header--pill_.header-actions]:gap-6",
  "[&.site-header--pill_.header-actions]:whitespace-nowrap [&.site-header--pill_.text-link]:text-[#1c3e5e]",
  "[&.site-header--pill_.text-link]:text-[16px] [&.site-header--pill_.text-link]:font-[650]",
  "[&.site-header--pill_.header-demo]:min-h-[52px] [&.site-header--pill_.header-demo]:[padding-inline:25px]",
  "[&.site-header--pill_.header-demo]:rounded-full [&.site-header--pill_.header-demo]:text-white",
  "[&.site-header--pill_.header-demo]:bg-[#ef5b20] [&.site-header--pill_.header-demo]:text-[16px]",
  "[&.site-header--pill_.header-demo]:font-[650] [&.site-header--pill_.header-demo]:shadow-none",
  "[&.site-header--pill_.header-demo:hover]:bg-[#d94b13] [&.site-header--pill_.header-demo:hover]:shadow-none",
  "[&.site-header--pill_.language-switch]:border-transparent",
  "[&.site-header--pill_.language-switch]:bg-[rgba(255,255,255,.7)]",
  "laptop:[&.site-header--pill_.header-inner]:w-[min(1280px,_calc(100%_-_160px))]",
  "laptop:[&.site-header--pill_.header-inner]:gap-[18px]",
  "laptop:[&.site-header--pill_.desktop-nav_.nav-item]:[padding-inline:14px]",
  "laptop:[&.site-header--pill_.desktop-nav_.nav-item]:text-[14px]",
  "laptop:[&.site-header--pill_.logo--image]:w-[150px] laptop:[&.site-header--pill_.header-actions]:gap-[18px]",
  "laptop:[&.site-header--pill_.header-demo]:[padding-inline:20px]",
  "laptop:[&.site-header--pill_.header-demo]:text-[14px] down-1250:[&.site-header--pill]:h-[88px]",
  "down-1250:[&.site-header--pill_.header-inner]:w-[calc(100%_-_48px)]",
  "down-1250:[&.site-header--pill_.header-inner]:grid-cols-[1fr_auto]",
  "down-1250:[&.site-header--pill_.header-inner]:gap-4 down-1250:[&.site-header--pill_.desktop-nav]:!hidden",
  "down-1250:[&.site-header--pill_.desktop-only]:!hidden down-1250:[&.site-header--pill_.mobile-menu-button]:grid",
  "down-1250:[&.site-header--pill_.mobile-menu-button]:rounded-[50%]",
  "down-1250:[&.site-header--pill_.mobile-menu-button]:bg-white",
  "down-1250:[&.site-header--pill_.mobile-menu-button]:border-transparent",
  "down-1250:[&.site-header--pill_.logo--image]:w-[150px] down-1250:[&.site-header--pill_.mobile-nav]:top-[88px]",
  "down-1250:[&.site-header--pill_.mobile-nav]:max-h-[calc(100dvh_-_88px)] down-680:[&.site-header--pill]:h-[78px]",
  "down-680:[&.site-header--pill_.header-inner]:w-[calc(100%_-_32px)]",
  "down-680:[&.site-header--pill_.logo--image]:w-[136px] down-680:[&.site-header--pill_.header-actions]:gap-[18px]",
  "down-680:[&.site-header--pill_.mobile-nav]:top-[78px]",
  "down-680:[&.site-header--pill_.mobile-nav]:max-h-[calc(100dvh_-_78px)]",
].join(" ");

export const twTextLink = "text-link text-[.88rem] font-[650]";
