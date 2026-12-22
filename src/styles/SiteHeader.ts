export const twDesktopNav = [
  "desktop-nav h-full flex items-center gap-[34px] ml-[55px] [&_>_a]:flex [&_>_a]:items-center [&_>_a]:h-full",
  "[&_>_a]:text-[.9rem] [&_>_a]:font-[650] [&_>_a]:text-[#32465a] [&_a:hover]:text-brand-blue down-1150:gap-5",
  "down-1150:ml-5 down-900:!hidden",
].join(" ");

export const twDesktopOnly = "desktop-only down-900:!hidden";

export const twHeaderActions = "header-actions flex items-center gap-5 down-900:gap-[11px]";

export const twHeaderInner = "header-inner w-[var(--page)] h-full flex items-center justify-between mx-auto";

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
  "[&[data-dismissed=false]:hover_.nav-chevron]:[transform:rotate(180deg)] [&[data-dismissed=false]:focus-within_.nav-chevron]:[transform:rotate(180deg)]",
  "[&[data-dismissed=false]:hover_.mega-menu]:opacity-[1] [&[data-dismissed=false]:hover_.mega-menu]:[visibility:visible]",
  "[&[data-dismissed=false]:hover_.mega-menu]:[transform:translateY(0)] [&[data-dismissed=false]:focus-within_.mega-menu]:opacity-[1]",
  "[&[data-dismissed=false]:focus-within_.mega-menu]:[visibility:visible] [&[data-dismissed=false]:focus-within_.mega-menu]:[transform:translateY(0)]",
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
  "[&.site-header--pill_.nav-item:focus-visible]:[outline:3px_solid_#0b4268]",
  "[&.site-header--pill_.nav-item:focus-visible]:[outline-offset:4px]",
  "[&.site-header--pill_.header-demo:focus-visible]:[outline:3px_solid_#0b4268]",
  "[&.site-header--pill_.header-demo:focus-visible]:[outline-offset:4px]",
  "[&.site-header--pill_.header-inner]:relative [&.site-header--pill_.mega-menu]:top-[calc(100%_+_18px)]",
  "[&.site-header--pill_.header-actions]:[justify-self:end] [&.site-header--pill_.header-actions]:gap-6",
  "[&.site-header--pill_.header-actions]:whitespace-nowrap [&.site-header--pill_.text-link]:text-[#1c3e5e]",
  "[&.site-header--pill_.text-link]:text-[16px] [&.site-header--pill_.text-link]:font-[650]",
  "[&.site-header--pill_.header-demo]:min-h-[52px] [&.site-header--pill_.header-demo]:[padding-inline:25px]",
  "[&.site-header--pill_.header-demo]:rounded-full [&.site-header--pill_.header-demo]:text-white",
  "[&.site-header--pill_.header-demo]:bg-[#c84712] [&.site-header--pill_.header-demo]:text-[16px]",
  "[&.site-header--pill_.header-demo]:font-[650] [&.site-header--pill_.header-demo]:shadow-none",
  "[&.site-header--pill_.header-demo:hover]:bg-[#a93b0e] [&.site-header--pill_.header-demo:hover]:shadow-none",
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

/** Features mega menu: aligned to the header edges, 18px below the nav pill (an invisible bridge keeps hover alive across the gap). */
export const twMegaMenu = [
  "mega-menu absolute top-[calc(100%_+_18px)] left-0 right-0 z-10 grid grid-cols-[1fr_300px] bg-white",
  "border border-solid border-[#e3e9ef] rounded-[20px]",
  "[box-shadow:0_32px_80px_-12px_rgba(8,64,104,.22),0_4px_14px_rgba(8,64,104,.06)]",
  "before:content-[''] before:absolute before:left-0 before:right-0 before:top-[-34px] before:h-[34px]",
  "opacity-0 [visibility:hidden] [transform:translateY(10px)] [transition:opacity_.2s_ease,transform_.2s_ease,visibility_.2s]",
].join(" ");

export const twMegaColumns = "p-[30px_28px_26px] grid grid-cols-[repeat(3,minmax(0,1fr))] gap-x-7";

export const twMegaGroup = [
  "flex flex-col gap-1 min-w-0",
  "[&_>_span]:flex [&_>_span]:items-center [&_>_span]:gap-2 [&_>_span]:m-[0_12px_12px] [&_>_span]:pb-3",
  "[&_>_span]:border-0 [&_>_span]:border-b [&_>_span]:border-solid [&_>_span]:border-[#edf1f5]",
  "[&_>_span]:text-[.7rem] [&_>_span]:font-extrabold [&_>_span]:tracking-[.1em] [&_>_span]:uppercase [&_>_span]:text-[#5f7082]",
  "[&_>_span]:before:content-[''] [&_>_span]:before:w-1.5 [&_>_span]:before:h-1.5 [&_>_span]:before:rounded-full [&_>_span]:before:bg-[#e05820]",
].join(" ");

export const twMegaItem = [
  "group/item flex items-center gap-3.5 p-[10px_12px] rounded-[12px] no-underline [transition:background_.15s_ease]",
  "hover:bg-[#f4f7fa] focus-visible:bg-[#f4f7fa] focus-visible:[outline:2px_solid_#084068] focus-visible:[outline-offset:-2px]",
  "[&_.icon-box]:w-10 [&_.icon-box]:h-10 [&_.icon-box]:flex-none [&_.icon-box]:grid [&_.icon-box]:[place-items:center]",
  "[&_.icon-box]:rounded-[11px] [&_.icon-box]:text-[#084068] [&_.icon-box]:bg-white [&_.icon-box]:border [&_.icon-box]:border-solid [&_.icon-box]:border-[#e3e9ef]",
  "[&_.icon-box]:[box-shadow:0_1px_2px_rgba(8,64,104,.06)] [&_.icon-box]:[transition:background_.15s_ease,color_.15s_ease,border-color_.15s_ease]",
  "[&_strong]:block [&_strong]:text-[.94rem] [&_strong]:leading-[1.3] [&_strong]:font-bold [&_strong]:text-[#0b2b4a]",
  "[&_small]:block [&_small]:mt-[3px] [&_small]:text-[.8rem] [&_small]:leading-[1.4] [&_small]:text-[#5f7082]",
  "[&_.item-arrow]:ml-auto [&_.item-arrow]:flex-none [&_.item-arrow]:text-[#e05820] [&_.item-arrow]:opacity-0 [&_.item-arrow]:[transform:translateX(-4px)]",
  "[&_.item-arrow]:[transition:opacity_.15s_ease,transform_.15s_ease]",
].join(" ");

export const twMegaAside = [
  "m-3 ml-0 p-[28px_26px] flex flex-col rounded-[16px] bg-[#f6f9fc] border border-solid border-[#e6edf3]",
  "[&_.eyebrow]:text-[#b8410f] [&_strong]:mt-3 [&_strong]:text-[1.2rem] [&_strong]:leading-[1.3] [&_strong]:tracking-[-.02em] [&_strong]:text-[#0b2b4a]",
  "[&_p]:m-[10px_0_20px] [&_p]:text-[.86rem] [&_p]:leading-[1.55] [&_p]:text-[#5f7082]",
  "[&_ul]:m-[0_0_24px] [&_ul]:p-0 [&_ul]:list-none [&_ul]:grid [&_ul]:gap-2.5",
  "[&_li]:flex [&_li]:items-center [&_li]:gap-2.5 [&_li]:text-[.84rem] [&_li]:font-semibold [&_li]:text-[#0b2b4a]",
  "[&_li_svg]:flex-none [&_li_svg]:w-[18px] [&_li_svg]:h-[18px] [&_li_svg]:p-[3px] [&_li_svg]:rounded-full [&_li_svg]:bg-[#fde7dc] [&_li_svg]:text-[#e05820]",
].join(" ");

export const twMegaFooter = [
  "col-span-2 flex items-center justify-between gap-4 p-[16px_40px] bg-[#fafbfd] rounded-b-[20px]",
  "border-0 border-t border-solid border-[#e3e9ef] text-[.84rem] text-[#5f7082]",
  "[&_a]:inline-flex [&_a]:items-center [&_a]:gap-1.5 [&_a]:font-bold [&_a]:text-[#084068] [&_a:hover]:text-[#e05820] [&_a_svg]:text-[#e05820]",
  "[&_nav]:flex [&_nav]:gap-7",
].join(" ")
