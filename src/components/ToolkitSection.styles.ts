import { twEyebrow, twSectionHeading, twSectionHeadingVariantSplit } from "@/styles/shared";

/**
 * Toolkit bento: one card recipe (white, hairline border, soft shadow, 20px radius),
 * one icon tile, one header row, and one product preview per card on a light "stage".
 */
const cardShadow = "[box-shadow:0_1px_2px_rgba(16,37,59,.04),0_12px_32px_-18px_rgba(16,37,59,.22)]";

const styles = {
  section: "w-[var(--page)] mx-auto [margin-block:var(--space-section)] text-brand-ink [&_.availability]:text-[.66rem]",
  heading: `${twSectionHeading} ${twSectionHeadingVariantSplit}`,
  eyebrow: twEyebrow,

  grid: [
    "grid grid-cols-3 gap-5 items-stretch",
    "down-1000:grid-cols-2 down-680:grid-cols-1 down-680:gap-4",
  ].join(" "),

  card: [
    "card-lift relative min-w-0 flex flex-col p-7 rounded-[20px] bg-white",
    "[border:1px_solid_theme(colors.brand.line)]",
    cardShadow,
    "down-1279:p-6 down-680:p-5 down-680:rounded-[18px]",
  ].join(" "),

  cardHeader: "flex items-center justify-between gap-3 mb-5",
  icon: [
    "w-10 h-10 shrink-0 grid [place-items:center] rounded-[12px] bg-brand-blue-soft text-brand-blue",
    "[box-shadow:inset_0_0_0_1px_rgba(23,93,204,.12)]",
  ].join(" "),

  title: "m-0 text-[1.25rem] leading-[1.25] font-bold tracking-[-0.015em] text-brand-ink",
  titleMedium: "m-0 text-[1.6rem] leading-[1.2] font-bold tracking-[-0.02em] text-brand-ink down-680:text-[1.4rem]",
  titleLarge: "m-0 text-[2rem] leading-[1.15] font-bold tracking-[-0.025em] text-brand-ink down-1279:text-[1.75rem] down-680:text-[1.5rem]",
  text: "m-[10px_0_0] text-[.95rem] leading-[1.55] text-brand-muted",

  /** Stretched title link: the whole small card is one target, with a visible focus ring. */
  small: [
    "[&_h3_a]:text-inherit [&_h3_a]:no-underline [&_h3_a::after]:[content:''] [&_h3_a::after]:absolute",
    "[&_h3_a::after]:inset-0 [&_h3_a::after]:rounded-[inherit] [&_h3_a:focus-visible]:[outline:0]",
    "[&_h3_a:focus-visible::after]:[outline:3px_solid_theme(colors.brand.blue)]",
    "[&_h3_a:focus-visible::after]:[outline-offset:3px]",
    "hover:[border-color:#c5d5ea] [&:hover_.toolkit-more]:text-brand-blue [&:hover_.toolkit-more_svg]:translate-x-[3px]",
  ].join(" "),
  more: [
    "toolkit-more mt-auto pt-5 inline-flex items-center gap-1.5 text-[.875rem] font-semibold text-brand-ink",
    "[&_svg]:[transition:transform_var(--motion-fast)_var(--ease-out)] motion-reduce:[&_svg]:[transition:none]",
  ].join(" "),
  explore: [
    "mt-6 self-start inline-flex items-center gap-2 text-[.9rem] font-semibold text-brand-blue no-underline",
    "hover:underline hover:[text-underline-offset:4px] [&_svg]:[transition:transform_var(--motion-fast)_var(--ease-out)]",
    "hover:[&_svg]:translate-x-[3px] motion-reduce:[&_svg]:[transition:none]",
  ].join(" "),

  /** Light product surface every preview sits on. */
  stage: [
    "m-0 mt-5 p-4 rounded-[14px] list-none",
    "[background:linear-gradient(180deg,#f6f9fd,#eef3fa)] [border:1px_solid_#e3ebf5]",
  ].join(" "),
  stageTitle: "block mb-3 text-[.8rem] font-bold text-brand-ink",

  pill: [
    "inline-flex items-center gap-[5px] w-fit rounded-full p-[3px_9px] text-[.7rem] leading-[1.35] font-semibold whitespace-nowrap",
    "[&::before]:[content:''] [&::before]:w-[5px] [&::before]:h-[5px] [&::before]:rounded-full [&::before]:bg-current",
  ].join(" "),
  green: "text-[#0b715a] bg-[#e4f5ef]",
  orange: "text-[#b04310] bg-[#fff0e7]",
  blue: "text-brand-blue bg-brand-blue-soft",

  row: [
    "flex items-center justify-between gap-3 p-[10px_12px] rounded-[10px] bg-white",
    "[box-shadow:0_1px_2px_rgba(16,37,59,.06)] [border:1px_solid_#e8eef5]",
  ].join(" "),
  rowMain: [
    "min-w-0 flex flex-col gap-1 [&_strong]:text-[.82rem] [&_strong]:font-semibold [&_strong]:text-brand-ink",
    "[&_strong]:truncate [&_>_span:not([class])]:text-[.75rem] [&_>_span:not([class])]:text-brand-muted",
  ].join(" "),
  rowEnd: "shrink-0 flex flex-col items-end gap-1 [&_strong]:text-[.82rem] [&_strong]:font-semibold [&_strong]:tabular-nums",

  /* Quotes & invoices: copy | document preview */
  quotes: [
    "[grid-column:span_2] grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 items-stretch",
    "down-1000:[grid-column:1/-1] down-680:grid-cols-1 down-680:gap-0",
  ].join(" "),
  quoteCopy: "flex flex-col min-w-0",
  points: [
    "list-none p-0 m-[22px_0_0] flex flex-col gap-2.5 [&_li]:flex [&_li]:items-center [&_li]:gap-2.5",
    "[&_li]:text-[.9rem] [&_li]:leading-[1.4] [&_li]:font-semibold [&_li]:text-brand-ink",
  ].join(" "),
  check: "w-5 h-5 shrink-0 grid [place-items:center] rounded-full bg-[#e4f5ef] text-brand-green",
  quoteStage: [
    "mt-0 p-8 flex flex-col items-center justify-center gap-5 down-1279:p-5 down-680:mt-6 down-680:p-4",
    "[background:radial-gradient(circle,#d6e2f1_1px,transparent_1.4px)_0_0/18px_18px,linear-gradient(180deg,#f6f9fd,#eef3fa)]",
  ].join(" "),
  /** A second sheet peeks out behind the quote, so the preview reads as a document stack. */
  docWrap: "relative w-full max-w-[340px]",
  docSheet: [
    "absolute inset-0 rounded-[12px] bg-white [border:1px_solid_#e3ebf5] [transform:translate(10px,10px)_rotate(2.5deg)]",
    "[box-shadow:0_10px_30px_-18px_rgba(16,37,59,.3)] down-680:hidden",
  ].join(" "),
  sent: [
    "relative w-full max-w-[340px] flex items-center gap-3 p-[11px_14px] rounded-[12px] bg-white",
    "[border:1px_solid_#e3ebf5] [box-shadow:0_8px_24px_-16px_rgba(16,37,59,.3)]",
    "[&_div]:min-w-0 [&_div]:flex [&_div]:flex-col [&_strong]:text-[.8rem] [&_strong]:font-semibold [&_strong]:text-brand-ink",
    "[&_div_span]:text-[.74rem] [&_div_span]:text-brand-muted",
  ].join(" "),
  sentIcon: "w-8 h-8 shrink-0 grid [place-items:center] rounded-full bg-[#e4f5ef] text-brand-green",
  doc: [
    "relative w-full p-5 rounded-[12px] bg-white [border:1px_solid_#e3ebf5]",
    "[box-shadow:0_2px_4px_rgba(16,37,59,.04),0_18px_40px_-20px_rgba(16,37,59,.3)]",
  ].join(" "),
  docHeader: [
    "flex items-start justify-between gap-3 pb-4 mb-1 [border-bottom:1px_solid_#eef2f7]",
    "[&_div]:flex [&_div]:flex-col [&_div]:gap-1 [&_strong]:text-[.95rem] [&_strong]:text-brand-ink",
    "[&_div_span]:text-[.78rem] [&_div_span]:text-brand-muted",
  ].join(" "),
  docLine: [
    "flex items-center justify-between gap-3 py-2.5 text-[.82rem] [&_span]:text-brand-muted",
    "[&_strong]:font-semibold [&_strong]:tabular-nums [&_strong]:whitespace-nowrap",
  ].join(" "),
  docTotal: [
    "flex items-center justify-between gap-3 mt-1 pt-3.5 [border-top:1px_solid_#eef2f7] text-[.8rem]",
    "[&_span]:text-brand-muted [&_strong]:text-[1.2rem] [&_strong]:tabular-nums [&_strong]:whitespace-nowrap",
  ].join(" "),
  docAction: [
    "mt-4 flex items-center justify-center gap-1.5 p-[10px_12px] rounded-[10px] bg-brand-primary text-white",
    "text-[.8rem] font-semibold",
  ].join(" "),

  /* Payments & reminders */
  rows: "p-2.5 flex flex-col gap-2",

  /* Incoming invoices */
  capture: "p-3",
  fileRow: [
    "flex items-center gap-2.5 p-[9px_10px] rounded-[10px] bg-white [border:1px_solid_#e8eef5]",
    "[&_strong]:min-w-0 [&_strong]:flex-1 [&_strong]:truncate [&_strong]:text-[.8rem] [&_strong]:font-semibold",
  ].join(" "),
  fileIcon: "w-7 h-7 shrink-0 grid [place-items:center] rounded-[8px] bg-[#fff0e7] text-[#b04310]",
  fields: [
    "m-[10px_0_0] grid grid-cols-2 gap-2 [&_div]:p-[8px_10px] [&_div]:rounded-[10px] [&_div]:bg-white",
    "[&_div]:[border:1px_dashed_#c9d8ec] [&_dt]:text-[.7rem] [&_dt]:text-brand-muted [&_dd]:m-[2px_0_0]",
    "[&_dd]:text-[.8rem] [&_dd]:font-semibold [&_dd]:truncate [&_dd]:tabular-nums",
  ].join(" "),

  /* Banking & accounting: copy | transactions */
  banking: [
    "[grid-column:span_2] grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-8 items-start",
    "down-1000:[grid-column:1/-1] down-680:grid-cols-1 down-680:gap-0",
  ].join(" "),
  splitCopy: "flex flex-col min-w-0",
  bankStage: "mt-0 self-center down-680:mt-6",
  transactions: "list-none m-0 p-0 flex flex-col gap-2",
  amountIn: "shrink-0 text-[.82rem] font-semibold tabular-nums whitespace-nowrap text-brand-green",
  amountOut: "shrink-0 text-[.82rem] font-semibold tabular-nums whitespace-nowrap text-brand-ink",

  /* Teams, approvals & email */
  teamStage: "flex flex-col items-start gap-3",
  teamRow: "flex items-center gap-3",
  avatars: [
    "flex [&_span]:w-9 [&_span]:h-9 [&_span]:grid [&_span]:[place-items:center] [&_span]:rounded-full",
    "[&_span]:[border:2px_solid_white] [&_span]:text-[.7rem] [&_span]:font-bold [&_span+span]:-ml-2",
    "[&_span:nth-child(1)]:bg-brand-blue-soft [&_span:nth-child(1)]:text-brand-blue",
    "[&_span:nth-child(2)]:bg-[#fff0e7] [&_span:nth-child(2)]:text-[#b04310]",
    "[&_span:nth-child(3)]:bg-[#e4f5ef] [&_span:nth-child(3)]:text-[#0b715a]",
  ].join(" "),
  members: "text-[.8rem] font-semibold text-brand-ink",

  /* Austrian cash register: copy | signed receipt */
  register: [
    "[grid-column:span_2] grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-8 items-start",
    "down-1000:[grid-column:auto] down-1000:grid-cols-1 down-1000:gap-0 down-1000:items-start",
    "down-680:[grid-column:auto]",
  ].join(" "),
  receiptStage: "mt-0 self-center p-6 grid [place-items:center] down-1000:mt-6 down-1000:p-4 down-1000:self-stretch",
  receipt: [
    "w-full max-w-[300px] p-[16px_18px] bg-white [border:1px_solid_#e3ebf5] rounded-[10px]",
    "[box-shadow:0_2px_4px_rgba(16,37,59,.04),0_18px_40px_-20px_rgba(16,37,59,.3)]",
    "[mask:radial-gradient(circle_at_6px_100%,transparent_5px,#000_5.5px)_-6px_0/12px_100%_repeat-x]",
  ].join(" "),
  receiptHeader: [
    "flex items-center justify-between gap-3 pb-3 mb-1 [border-bottom:1px_dashed_#d6e0ec]",
    "[&_strong]:text-[.85rem] [&_strong]:text-brand-ink",
  ].join(" "),
} as const;

export default styles;
