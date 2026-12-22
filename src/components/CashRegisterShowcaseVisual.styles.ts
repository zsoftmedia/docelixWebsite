const card = "bg-white [border:1px_solid_#e1e8ef] [box-shadow:0_16px_40px_rgba(17,49,75,.14)] text-[#10253b]";

const styles = {
  panel: [
    "relative isolate overflow-hidden min-h-[520px] grid [place-items:center] p-[clamp(28px,4vw,56px)]",
    "[background:radial-gradient(ellipse_70%_55%_at_15%_100%,rgba(240,100,49,.14),transparent_70%),radial-gradient(ellipse_60%_50%_at_90%_0%,rgba(23,93,204,.14),transparent_70%),linear-gradient(150deg,#f5f9ff_0%,#ebf2fc_100%)]",
    // Faint grid, same language as the hero background.
    "[&::before]:[content:''] [&::before]:absolute [&::before]:inset-0 [&::before]:z-[-1] [&::before]:opacity-[.5]",
    "[&::before]:[background:linear-gradient(90deg,rgba(11,43,74,.05)_1px,transparent_1px)_0_0/56px_56px,linear-gradient(rgba(11,43,74,.05)_1px,transparent_1px)_0_0/56px_56px]",
    "[&::before]:[mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]",
    "down-900:min-h-[460px] down-680:min-h-0 down-680:p-[22px_16px]",
  ].join(" "),
  // The cards are positioned against this stage, so they stay with the screenshot at any panel height.
  stage: "media-reveal relative w-full max-w-[640px] pt-[22px] pb-[112px] down-1100:pb-[104px] down-680:pt-4 down-680:pb-[64px]",
  frame: [
    "relative w-full max-w-[640px] overflow-hidden rounded-[16px] bg-white [border:1px_solid_#dbe4ee]",
    "[box-shadow:0_26px_60px_rgba(17,49,75,.18)] [aspect-ratio:1752/897] [&_img]:object-cover",
    "down-680:rounded-[12px]",
  ].join(" "),
  status: [
    card,
    "absolute z-[2] top-0 right-[18px] flex items-center gap-2 rounded-full",
    "p-[8px_14px] text-[12px] font-bold [&_i]:w-2 [&_i]:h-2 [&_i]:rounded-full [&_i]:bg-[#16a276]",
    "[&_i]:[box-shadow:0_0_0_4px_rgba(22,162,118,.18)] [&_span]:text-[#5f7082] [&_span]:font-semibold",
    "down-680:text-[10.5px] down-680:p-[6px_11px]",
  ].join(" "),
  receipt: [
    card,
    "absolute z-[2] left-[-18px] bottom-0 w-[236px] rounded-[18px] p-4",
    "[transform:rotate(-3deg)] down-1100:w-[212px] down-1100:left-[-8px] down-680:left-0 down-680:w-[200px] down-680:p-3 down-680:rounded-[14px]",
  ].join(" "),
  receiptHead: [
    "flex items-center justify-between gap-2 pb-2.5 [border-bottom:1px_dashed_#d6dee6] [&_strong]:text-[13px]",
    "[&_strong]:font-bold [&_strong]:whitespace-nowrap down-680:[&_strong]:text-[11px]",
  ].join(" "),
  signed: [
    "inline-flex items-center gap-1 rounded-full bg-[#e0f4eb] text-[#047953] text-[11px] font-bold p-[3px_8px]",
    "whitespace-nowrap down-680:text-[11px] down-680:p-[2px_6px]",
  ].join(" "),
  lines: [
    "list-none m-0 p-[10px_0] grid gap-1.5 text-[12px] text-[#41566b] [&_li]:flex [&_li]:justify-between",
    "[&_li]:gap-3 down-680:hidden",
  ].join(" "),
  receiptFoot: [
    "flex items-end justify-between gap-3 pt-2.5 [border-top:1px_dashed_#d6dee6] [&_small]:block [&_small]:text-[11px]",
    "[&_small]:text-[#5f7082] [&_strong]:text-[20px] [&_strong]:leading-[1.1] [&_strong]:tracking-[-.02em]",
    "down-680:[&_strong]:text-[16px] down-680:[border-top:0]",
  ].join(" "),
  qr: "w-11 h-11 shrink-0 text-[#10253b] down-680:w-9 down-680:h-9",
  total: [
    card,
    "absolute z-[2] right-[-14px] bottom-[22px] w-[214px] rounded-[18px] p-4",
    "[&_>_span]:text-[12px] [&_>_span]:text-[#5f7082] [&_>_strong]:block [&_>_strong]:mt-1 [&_>_strong]:text-[24px]",
    "[&_>_strong]:tracking-[-.02em] [&_>_strong]:leading-[1.15] down-1100:w-[190px] down-1100:right-[-6px] down-680:hidden",
  ].join(" "),
  bar: "mt-3 h-2 rounded-full overflow-hidden flex bg-[#eef2f6] [&_i]:block [&_i]:h-full",
  legend: [
    "mt-2 flex justify-between text-[11px] text-[#41566b] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-1.5",
    "[&_b]:w-2 [&_b]:h-2 [&_b]:rounded-full",
  ].join(" "),
} as const;

export default styles;
