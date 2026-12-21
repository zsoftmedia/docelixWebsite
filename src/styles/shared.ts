export const twAudienceSymbol = [
  "audience-symbol w-[45px] h-[45px] flex-none grid [place-items:center] text-brand-orange bg-[#fff0e9]",
  "rounded-[50%] text-[1.2rem]",
].join(" ");

export const twBillingOverview = [
  "[--billing-line:#e5e9f0] [--billing-muted:#647084] text-[#182638] text-start [&_*]:box-border",
  "[&_*::before]:box-border [&_*::after]:box-border [&_p]:m-0 [&_h3]:m-0 [&_h4]:m-0 [&_button]:[font:inherit]",
  "[&_input]:[font:inherit] [&_button:focus-visible]:[outline:2px_solid_#587ba4]",
  "[&_button:focus-visible]:[outline-offset:3px] [&_summary:focus-visible]:[outline:2px_solid_#587ba4]",
  "[&_summary:focus-visible]:[outline-offset:3px] [&_input:focus-visible]:[outline:2px_solid_#587ba4]",
  "[&_input:focus-visible]:[outline-offset:3px] [&_.billing-footnote]:mt-[13px] [&_.billing-footnote]:text-[11px]",
  "[&_.billing-footnote]:leading-[1.7] [&_.billing-footnote]:[color:var(--billing-muted)]",
].join(" ");

export const twBillingProduct = [
  "flex flex-col items-start min-w-0 p-[23px] [border:1px_solid_var(--billing-line)] rounded-[10px] bg-white",
  "[&_h4]:text-[15px] [&_h4]:!font-semibold [&_.billing-product-part-description]:[color:var(--billing-muted)]",
  "[&_.billing-product-part-description]:text-[12px] [&_.billing-product-part-description]:leading-[1.7]",
  "[&_.billing-product-part-description]:mt-[7px] [&_.billing-product-part-description]:min-h-[42px]",
  "down-700:[&_.billing-product-part-description]:min-h-0",
].join(" ");

export const twBillingProductPartAction = "mt-auto pt-[23px] w-full";

export const twBillingProductPartIcon = "text-[#526881] mb-4";

export const twBillingProductPartPrice = [
  "flex items-baseline flex-wrap gap-[7px] mt-5 [&_strong]:text-[25px] [&_strong]:font-semibold",
  "[&_strong]:tracking-[-0.7px] [&_span]:[color:var(--billing-muted)] [&_span]:text-[11px]",
].join(" ");

export const twButton = [
  "button min-h-[48px] p-[0_22px] inline-flex items-center justify-center gap-[9px] [border:0] rounded-[9px]",
  "text-white bg-brand-blue [box-shadow:0_8px_20px_rgba(23,93,204,.18)] text-[.9rem] font-[750] cursor-pointer",
  "[transition:transform_.18s_ease,_background_.18s_ease,_box-shadow_.18s_ease] hover:[transform:translateY(-2px)]",
  "hover:bg-[#104fad] hover:[box-shadow:0_12px_26px_rgba(23,93,204,.24)]",
].join(" ");

export const twButtonVariantGhostLight = [
  "button--ghost-light [&.button--ghost-light]:text-white [&.button--ghost-light]:bg-transparent",
  "[&.button--ghost-light]:[border:1px_solid_rgba(255,255,255,.3)] [&.button--ghost-light]:shadow-none",
  "[&.button--ghost-light:hover]:bg-[rgba(255,255,255,.08)] [&.button--ghost-light:hover]:shadow-none",
].join(" ");

export const twButtonVariantLight = [
  "button--light [&.button--light]:text-brand-navy [&.button--light]:bg-white [&.button--light]:shadow-none",
  "[&.button--light:hover]:text-brand-blue [&.button--light:hover]:bg-white",
].join(" ");

export const twButtonVariantSecondary = [
  "button--secondary [&.button--secondary]:text-brand-navy [&.button--secondary]:bg-white",
  "[&.button--secondary]:[border:1px_solid_theme(colors.brand.line)] [&.button--secondary]:shadow-none",
  "[&.button--secondary:hover]:text-brand-blue [&.button--secondary:hover]:bg-brand-blue-soft",
  "[&.button--secondary:hover]:shadow-none",
].join(" ");

export const twButtonVariantSmall = [
  "button--small [&.button--small]:min-h-[41px] [&.button--small]:[padding-inline:17px]",
  "[&.button--small]:text-[.82rem]",
].join(" ");

export const twEyebrow = "eyebrow block text-brand-blue text-[.74rem] font-extrabold tracking-[.13em] uppercase";

export const twEyebrowVariantLight = "eyebrow--light [&.eyebrow--light]:text-[#83baff]";

export const twFaq = [
  "[&_.section-heading]:mb-[35px] [&_details]:[border-bottom:1px_solid_theme(colors.brand.line)] [&_summary]:p-[22px_0]",
  "[&_summary]:flex [&_summary]:justify-between [&_summary]:cursor-pointer [&_summary]:text-brand-navy",
  "[&_summary]:text-[.95rem] [&_summary]:font-bold [&_summary]:list-none",
  "[&_summary::-webkit-details-marker]:hidden [&_summary_span]:text-brand-blue [&_summary_span]:text-[1.2rem]",
  "[&_details[open]_summary_span]:[transform:rotate(45deg)] [&_details_p]:max-w-[720px]",
  "[&_details_p]:m-[-5px_0_22px] [&_details_p]:text-[.85rem]",
].join(" ");

export const twIntegrationStatusNote = [
  "mb-[42px] p-[22px_24px] flex items-start gap-[15px] text-brand-blue bg-brand-blue-soft",
  "[border:1px_solid_#c9dcf5] rounded-[13px] [&_svg]:flex-none [&_strong]:text-brand-navy [&_p]:max-w-[900px]",
  "[&_p]:m-[5px_0_0] [&_p]:text-[#536c83] [&_p]:text-[.8rem]",
].join(" ");

export const twSectionBlock = "[padding-block:112px] down-900:[padding-block:85px] down-680:[padding-block:70px]";

export const twSectionHeading = [
  "section-heading mb-[58px] [&_h2]:max-w-[760px] [&_h2]:mt-3.5 [&_h2]:text-brand-navy [&_p]:max-w-[490px]",
  "[&_p]:m-0 [&.centered]:max-w-[780px] [&.centered]:mx-auto [&.centered]:text-center",
  "[&.centered_p]:m-[18px_auto_0] down-680:mb-[38px] down-680:[&_h2]:text-[2.25rem]",
].join(" ");

export const twSectionHeadingVariantSplit = [
  "section-heading--split [&.section-heading--split]:grid [&.section-heading--split]:grid-cols-[1.4fr_.7fr]",
  "[&.section-heading--split]:items-end [&.section-heading--split]:gap-[50px]",
  "down-900:[&.section-heading--split]:grid-cols-[1fr] down-900:[&.section-heading--split]:gap-5",
].join(" ");

export const twSectionShell = "w-[var(--page)] mx-auto";

export const twSkipLink = "fixed top-[-100px] left-5 z-[999] bg-white p-[12px_18px] rounded-[8px] [box-shadow:var(--shadow)] focus:top-5";

export const twSolutionValue = [
  "[&_>_div:first-child]:grid [&_>_div:first-child]:grid-cols-[1fr_1.3fr] [&_>_div:first-child]:items-end",
  "[&_>_div:first-child]:gap-[50px] [&_h2]:mt-3 [&_h2]:text-brand-navy",
  "down-900:[&_>_div:first-child]:grid-cols-[1fr]",
].join(" ");

export const twTextArrow = "text-arrow mt-[25px] inline-flex items-center gap-2 text-brand-blue text-[.85rem] font-[750]";
