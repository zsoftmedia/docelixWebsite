export const twBillingProductPartDetails = [
  "w-full mt-[15px] text-[12px] text-[#5d6f85] [&_summary]:cursor-pointer [&_summary]:w-fit [&_p]:text-[12px]",
  "[&_p]:leading-[1.8] [&_p]:mt-2.5",
].join(" ");

export const twBillingProducts = "grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-4 down-700:grid-cols-[1fr]";

export const twBillingSectionHeading = [
  "flex justify-between items-end gap-[15px] m-[33px_0_15px] [&_h3]:text-[16px] [&_h3]:!font-semibold",
  "[&_p]:[color:var(--billing-muted)] [&_p]:text-[13px] [&_p]:mt-[5px] [&_p]:leading-[1.5]",
  "[&_>_span]:[color:var(--billing-muted)] [&_>_span]:text-[11px] [&_>_span]:whitespace-nowrap",
  "down-700:items-start down-700:flex-col down-700:gap-[7px]",
].join(" ");
