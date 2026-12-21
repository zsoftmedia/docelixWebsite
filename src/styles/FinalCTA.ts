export const twFinalCta = [
  "relative isolate overflow-hidden mb-[var(--space-section)] p-[56px_0_0_64px] grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]",
  "items-center gap-[48px] rounded-[24px] [border:1px_solid_#f1ddd2]",
  "[background:radial-gradient(ellipse_60%_80%_at_100%_100%,rgba(23,93,204,.10),transparent_70%),linear-gradient(135deg,#fff1e9_0%,#fff8f4_45%,#f3f7ff_100%)]",
  "[box-shadow:0_24px_60px_rgba(17,49,75,.08)]",
  "[&_h2]:max-w-[560px] [&_h2]:m-[14px_0] [&_h2]:text-brand-navy [&_p]:max-w-[520px] [&_p]:m-0 [&_p]:text-[#4d6275]",
  "down-1100:grid-cols-[minmax(0,1fr)_minmax(0,.85fr)] down-900:grid-cols-[1fr] down-900:p-[48px_40px_0] down-900:gap-9",
  "down-680:w-[calc(100%_-_24px)] down-680:p-[40px_24px] down-680:[&_h2]:text-[2.1rem]",
].join(" ");

export const twCtaCopy = "pb-[56px] down-900:pb-0";

export const twCtaActions = "mt-7 flex flex-wrap gap-3 down-680:flex-col down-680:[&_.button]:w-full";

export const twCtaGlow = [
  "absolute z-[-1] w-[420px] h-[420px] left-[-160px] bottom-[-260px] rounded-[50%] pointer-events-none",
  "[border:70px_solid_rgba(240,100,49,.07)]",
].join(" ");

/** Product screenshot that bleeds off the bottom-right corner of the card. */
export const twCtaVisual = [
  "relative self-end h-[340px] overflow-hidden rounded-tl-[18px] bg-white [border:1px_solid_#dfe6ee] [border-right:0]",
  "[border-bottom:0] [box-shadow:0_-10px_50px_rgba(17,49,75,.12)]",
  // Zoom to the laptop and crop the phone: the mobile apps are not generally available yet.
  "[&_img]:!w-[140%] [&_img]:!max-w-none [&_img]:!h-auto [&_img]:!top-[-3%] [&_img]:!left-[-2%]",
  "down-1100:h-[300px] down-900:h-[280px] down-900:mr-[-40px] down-680:hidden",
].join(" ");
