export const twBillingCurrent = [
  "grid grid-cols-[1fr_auto] overflow-hidden [border:1px_solid_#dce5ee] rounded-[12px] bg-white",
  "[&_.billing-current-part-until]:mt-[9px] [&_.billing-current-part-until]:text-[13px]",
  "[&_.billing-current-part-until]:text-[#3b4b60] [&_.billing-muted]:[color:var(--billing-muted)]",
  "[&_.billing-muted]:text-[13px] [&_.billing-muted]:mt-[5px] [&_.billing-muted]:leading-[1.6]",
  "down-420:grid-cols-[1fr]",
].join(" ");

export const twBillingCurrentPartFooter = [
  "[grid-column:1_/_-1] flex items-center gap-2 bg-[#f8fafc] [border-top:1px_solid_#edf0f5] p-[12px_28px]",
  "text-[#54647a] text-[12px] leading-[1.5] down-700:p-[12px_20px]",
].join(" ");

export const twBillingCurrentPartMain = "p-[25px_28px] down-700:p-5";

export const twBillingCurrentPartName = [
  "flex flex-wrap items-center gap-3 [&_h3]:text-[22px] [&_h3]:!font-[650] [&_h3]:tracking-[-0.5px]",
  "down-700:[&_h3]:text-[19px]",
].join(" ");

export const twBillingCurrentPartPrice = [
  "p-[30px_28px] flex flex-col items-end justify-center gap-[5px] [&_strong]:text-[30px] [&_strong]:font-semibold",
  "[&_strong]:tracking-[-1px] [&_span]:text-[12px] [&_span]:[color:var(--billing-muted)] down-700:p-5",
  "down-700:[&_strong]:text-[25px] down-420:items-start down-420:pt-0",
].join(" ");

export const twBillingCurrentPartSetup = [
  "[grid-column:1_/_-1] flex justify-between items-center gap-6 p-[20px_28px] [border-top:1px_solid_#edf0f5]",
  "[&_h4]:text-[14px] [&_h4]:!font-semibold [&_p]:mt-1.5 [&_p]:max-w-[660px] [&_p]:text-[13px] [&_p]:leading-[1.7]",
  "[&_p]:text-[#54647a] [&_small]:block [&_small]:mt-[7px] [&_small]:max-w-[660px] [&_small]:text-[11px]",
  "[&_small]:leading-[1.7] [&_small]:text-[#647084] down-700:p-5 down-700:flex-col down-700:items-start",
  "down-700:gap-[15px]",
].join(" ");

export const twBillingEyebrow = "block [color:var(--billing-muted)] text-[12px] font-medium mb-2.5";

export const twBillingSetupLink = [
  "inline-flex shrink-0 items-center justify-center gap-[7px] p-[10px_14px] [border:1px_solid_#cbd5e1]",
  "rounded-[6px] text-[#223e61] [background:white] no-underline text-[12px] font-medium hover:bg-[#f3f6fa]",
  "hover:border-[#9aadc4] focus-visible:[outline:2px_solid_#587ba4] focus-visible:[outline-offset:3px]",
].join(" ");
