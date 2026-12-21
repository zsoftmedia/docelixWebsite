const styles = {
  visual: [
    "hero-visual-enter relative w-full max-w-[1456px] m-[0_auto] p-[28px_0_48px] isolate down-680:pt-[20px]",
    "down-680:pb-[36px] [&::before]:[content:''] [&::before]:absolute [&::before]:z-[-1] [&::before]:inset-[0_6%_4%]",
    "[&::before]:pointer-events-none [&::before]:rounded-[50%]",
    "[&::before]:[background:radial-gradient(closest-side,rgba(23,93,204,.16),rgba(240,100,49,.08)_60%,transparent)]",
  ].join(" "),
  screen: [
    "w-[80%] mx-auto overflow-hidden [border:1px_solid_#dfe5ed] rounded-[16px] bg-white",
    "[box-shadow:0_24px_70px_#142d4326] [&_img]:block [&_img]:w-full [&_img]:h-auto down-680:w-[calc(100%_-_48px)]",
    "down-680:rounded-[10px]",
  ].join(" "),
  income: [
    "hero-float absolute z-[2] bg-white [border:1px_solid_#e4e8eb] [box-shadow:0_18px_40px_#142d4314] text-[#1d1d1d] flex",
    "flex-col gap-[13px] p-6 rounded-[26px] [&_>_strong]:text-[32px] [&_>_strong]:leading-[1.15]",
    "[&_>_strong]:font-semibold [&_>_strong]:tracking-[-.025em] [&_>_strong]:whitespace-nowrap down-1100:p-[18px]",
    "down-1100:gap-2.5 down-1100:rounded-[22px] down-1100:[&_>_strong]:text-[26px] down-680:p-3 down-680:gap-[7px]",
    "down-680:rounded-[16px] down-680:[&_>_strong]:text-[20px] down-380:[&_>_strong]:text-[17px]",
  ].join(" "),
  outstanding: [
    "hero-float [--card-delay:350ms] absolute z-[2] bg-white [border:1px_solid_#e4e8eb] [box-shadow:0_18px_40px_#142d4314]",
    "text-[#1d1d1d] top-[18%] down-680:hidden",
    "left-[1.5%] p-[10px_16px] rounded-full flex items-center gap-3 text-[16px] down-1100:text-[14px]",
    "down-680:top-[15%] down-680:left-1.5 down-680:p-[6px_10px] down-680:text-[11px] down-680:gap-[7px]",
    "[&_>_span:last-child]:flex [&_>_span:last-child]:flex-col [&_>_span:last-child]:gap-[3px]",
    "[&_>_span:last-child_>_span]:text-[11px] [&_>_span:last-child_>_span]:text-[#595959] [&_strong]:font-semibold",
    "[&_strong]:whitespace-nowrap",
  ].join(" "),
  curvedArrow: [
    "absolute z-[2] bg-white [border:1px_solid_#e4e8eb] shadow-none text-[#1d1d1d] right-[5%] bottom-[9%] grid down-680:hidden",
    "[place-items:center] w-[50px] h-[50px] rounded-[50%] down-680:w-9 down-680:h-9 down-680:right-[3%]",
    "down-680:bottom-[5%] down-680:[&_svg]:w-5 down-680:[&_svg]:h-5",
  ].join(" "),
  label: "text-[16px] leading-[1.3] text-[#595959] [&_>_span]:ml-1 down-1100:text-[14px] down-680:text-[10px]",
  left: [
    "[--card-delay:500ms] w-[252px] left-[2.5%] top-[44%] [transform:rotate(-6deg)] down-1100:w-[216px] down-680:w-[156px]",
    "down-680:left-2 down-680:top-[48%] down-380:w-32",
  ].join(" "),
  right: [
    "[--card-delay:650ms] w-[248px] right-[2.5%] top-[25%] down-1100:w-[212px] down-680:w-[152px] down-680:right-1.5 down-680:top-[25%]",
    "down-380:w-[120px]",
  ].join(" "),
  up: [
    "w-[26px] h-[26px] shrink-0 rounded-[50%] grid [place-items:center] bg-[#ee6024] text-[#142d43] text-[20px]",
    "leading-[1] down-680:w-[21px] down-680:h-[21px] down-680:text-[16px]",
  ].join(" "),
  paidShare: [
    "flex items-center gap-3 mt-2 text-[16px] down-1100:text-[14px] down-680:text-[11px] down-680:gap-[7px]",
    "down-680:mt-0.5",
  ].join(" "),
  avatars: [
    "hero-float [--card-delay:800ms] absolute z-[3] right-[12%] bottom-[17%] w-[194px] h-12 rounded-full",
    "[background-image:url('/images/home/hero-client-avatars.webp')] [background-size:100%_100%]",
    "[background-repeat:no-repeat] [box-shadow:0_8px_24px_#142d431a] down-1100:bottom-[16%] down-1100:right-[10%]",
    "down-680:right-[14%] down-680:bottom-[10%] down-680:[transform:scale(.75)]",
    "down-680:[transform-origin:bottom_right] down-380:[transform:scale(.65)]",
  ].join(" "),
} as const;

export default styles;
