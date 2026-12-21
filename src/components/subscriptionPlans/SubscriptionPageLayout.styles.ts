const styles = {
  page: [
    "max-w-[1280px] m-[0_auto] p-4 text-[#0f172a] [font-family:inherit] flex flex-col gap-6 [&_*]:box-border",
    "[&_*::before]:box-border [&_*::after]:box-border",
  ].join(" "),
  header: [
    "[&_h1]:m-0 [&_h1]:text-[24px] [&_h1]:leading-[1.35] [&_h1]:font-bold [&_h1]:tracking-[-.025em]",
    "[&_p]:m-[8px_0_0] [&_p]:text-[16px] [&_p]:leading-[1.6] [&_p]:text-[#475569] down-640:[&_p]:text-[14px]",
  ].join(" "),
  toolbar: [
    "flex flex-wrap items-end justify-between gap-4 [border-top:1px_solid_#e2e8f0] pt-7 [&_h2]:text-[16px]",
    "[&_h2]:m-0 [&_h2]:font-semibold [&_p]:text-[13px] [&_p]:text-[#475569] [&_p]:m-[4px_0_0]",
  ].join(" "),
  cycle: [
    "inline-flex gap-1 rounded-full [border:1px_solid_#e2e8f0] bg-[#f1f5f9] p-1 [&_button]:[border:0]",
    "[&_button]:rounded-full [&_button]:p-[6px_16px] [&_button]:[font:inherit] [&_button]:text-[14px]",
    "[&_button]:font-medium [&_button]:bg-transparent [&_button]:text-[#475569] [&_button]:cursor-pointer",
    "[&_button[aria-pressed=true]]:[background:white] [&_button[aria-pressed=true]]:text-[#0f172a]",
    "[&_button[aria-pressed=true]]:[box-shadow:0_1px_2px_#0001]",
  ].join(" "),
  grid: [
    "grid grid-cols-[repeat(4,minmax(0,1fr))] gap-5 pt-2 down-1200:grid-cols-[repeat(2,minmax(0,1fr))]",
    "down-640:grid-cols-[1fr] down-640:gap-7",
  ].join(" "),
  offer: [
    "grid grid-cols-[1fr_auto] overflow-hidden [border:1px_solid_#dce5ee] rounded-[12px] [background:white]",
    "text-[#182638] down-640:grid-cols-[1fr]",
  ].join(" "),
  offerMain: [
    "p-[25px_28px] [&_>_span]:text-[#647084] [&_>_span]:text-[12px] [&_h2]:text-[22px] [&_h2]:font-[650]",
    "[&_h2]:tracking-[-.5px] [&_h2]:m-[10px_0_9px] [&_p]:text-[13px] [&_p]:leading-[1.6] [&_p]:m-[5px_0_0]",
    "[&_p]:text-[#647084]",
  ].join(" "),
  offerPrice: [
    "p-[30px_28px] flex flex-col items-end justify-center gap-[5px] [&_strong]:text-[30px] [&_strong]:font-semibold",
    "[&_strong]:tracking-[-1px] [&_span]:text-[12px] [&_span]:text-[#647084] down-640:items-start down-640:pt-0",
  ].join(" "),
  setup: [
    "[grid-column:1/-1] flex justify-between items-center gap-5 p-[20px_28px] [border-top:1px_solid_#edf0f5]",
    "[&_h3]:m-0 [&_h3]:text-[14px] [&_h3]:font-semibold [&_p]:text-[13px] [&_p]:leading-[1.6] [&_p]:text-[#647084]",
    "[&_p]:m-[5px_0] [&_small]:text-[12px] [&_small]:text-[#647084] [&_a]:whitespace-nowrap [&_a]:text-[13px]",
    "[&_a]:text-[#1c3e5e] [&_a]:font-semibold down-640:items-start down-640:flex-col",
  ].join(" "),
  offerFooter: [
    "[grid-column:1/-1] m-0 p-[12px_28px] bg-[#f8fafc] [border-top:1px_solid_#edf0f5] text-[12px] text-[#54647a]",
    "leading-[1.5]",
  ].join(" "),
} as const;

export default styles;
