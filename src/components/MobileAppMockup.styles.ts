/** Phone mockup for the mobile-apps feature page: one phone with two floating cards, all built in CSS. */
const s = {
  stage: [
    "relative mx-auto max-w-[1100px] min-h-[560px] grid [place-items:center] overflow-hidden rounded-[24px]",
    "[background:radial-gradient(circle_at_30%_20%,#ffffff_0,#eef4ff_45%,#e6eefb_100%)]",
    "[border:1px_solid_theme(colors.brand.line)] p-[48px_24px] down-680:min-h-0 down-680:p-[32px_16px]",
  ].join(" "),
  phone: [
    "relative z-[2] w-[290px] rounded-[44px] bg-brand-navy p-[11px]",
    "[box-shadow:0_30px_60px_#0b2b4a33,0_8px_20px_#0b2b4a1f] down-380:w-[260px]",
  ].join(" "),
  screen: "relative overflow-hidden rounded-[34px] bg-white text-brand-ink",
  notch: "absolute left-1/2 top-[10px] -translate-x-1/2 w-[92px] h-[24px] rounded-full bg-brand-navy",
  status: "flex justify-between p-[14px_22px_0] text-[.6875rem] font-bold text-brand-ink",
  appBar: [
    "flex items-center justify-between p-[22px_18px_12px]",
    "[&_strong]:text-[.95rem] [&_strong]:tracking-[-.01em] [&_strong]:text-brand-navy",
    "[&_small]:block [&_small]:text-[.6875rem] [&_small]:text-brand-muted",
  ].join(" "),
  back: "w-8 h-8 grid [place-items:center] rounded-full bg-brand-warm text-brand-navy text-[.8rem]",
  receipt: [
    "mx-[18px] p-[16px_16px_14px] rounded-[14px] bg-[#fbfaf6] [border:1px_dashed_#d9d3c3] relative",
    "[&_b]:block [&_b]:text-[.72rem] [&_b]:tracking-[.08em] [&_b]:text-brand-navy",
    "[&_>_span]:block [&_>_span]:text-[.6875rem] [&_>_span]:text-brand-muted",
  ].join(" "),
  receiptLines: "mt-3 grid gap-[6px] [&_i]:block [&_i]:h-[5px] [&_i]:rounded-full [&_i]:bg-[#e7e2d4]",
  receiptTotal: "mt-3 pt-2 flex justify-between [border-top:1px_solid_#e7e2d4] text-[.7rem] font-extrabold text-brand-navy",
  scanFrame: "pointer-events-none absolute inset-[-6px] rounded-[17px] [border:2px_solid_theme(colors.brand.blue)] opacity-70",
  fields: [
    "m-[14px_18px_0] grid gap-2",
    "[&_div]:flex [&_div]:items-center [&_div]:justify-between [&_div]:p-[9px_11px] [&_div]:rounded-[10px]",
    "[&_div]:[border:1px_solid_theme(colors.brand.line)] [&_small]:block [&_small]:text-[.6875rem] [&_small]:text-brand-muted",
    "[&_strong]:text-[.72rem] [&_strong]:text-brand-ink",
  ].join(" "),
  ok: "w-[18px] h-[18px] grid [place-items:center] rounded-full bg-[#e4f5ef] text-brand-green",
  action: [
    "m-[14px_18px_20px] flex items-center justify-center gap-2 p-[11px] rounded-[12px]",
    "bg-brand-primary text-white text-[.74rem] font-bold",
  ].join(" "),
  card: [
    "absolute z-[3] w-[264px] p-[14px] flex gap-3 items-start rounded-[16px] bg-white",
    "[border:1px_solid_theme(colors.brand.line)] [box-shadow:0_14px_34px_#142d431f]",
    "[&_strong]:block [&_strong]:text-[.76rem] [&_strong]:text-brand-navy [&_small]:block [&_small]:text-[.6875rem] [&_small]:text-brand-muted",
    "down-900:hidden",
  ].join(" "),
  left: "left-[5%] top-[22%]",
  right: "right-[5%] bottom-[20%]",
  iconBlue: "shrink-0 w-9 h-9 grid [place-items:center] rounded-[10px] bg-brand-blue-soft text-brand-blue",
  iconGreen: "shrink-0 w-9 h-9 grid [place-items:center] rounded-[10px] bg-[#e4f5ef] text-brand-green",
  caption: "mt-4 text-center text-[.74rem] text-brand-muted",
};

export default s;
