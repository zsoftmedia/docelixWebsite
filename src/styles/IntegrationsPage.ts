export const twIntegrationCard = [
  "min-h-[340px] p-7 flex flex-col [border:1px_solid_theme(colors.brand.line)] rounded-[16px] scroll-mt-[120px]",
  "target:[border-color:theme(colors.brand.blue)] target:[box-shadow:0_0_0_3px_rgba(23,93,204,.15)]",
  "[transition:transform_.2s_ease,_border-color_.2s_ease,_box-shadow_.2s_ease] hover:[transform:translateY(-4px)]",
  "hover:border-[#b5cae4] hover:[box-shadow:0_18px_45px_rgba(26,55,82,.08)] [&_h2]:m-[8px_0_10px]",
  "[&_h2]:text-brand-navy [&_h2]:text-[1.35rem] [&_>_p]:min-h-[68px] [&_>_p]:m-0 [&_>_p]:text-[.82rem]",
  "[&_ul]:m-[auto_0_0] [&_ul]:p-[20px_0_0] [&_ul]:[border-top:1px_solid_theme(colors.brand.line)] [&_ul]:list-none",
  "[&_li]:mt-[9px] [&_li]:flex [&_li]:items-center [&_li]:gap-2 [&_li]:text-[#526777] [&_li]:text-[.72rem]",
  "[&_li_svg]:text-brand-green down-680:min-h-0 down-680:[&_>_p]:min-h-0 down-680:[&_>_p]:mb-[22px]",
].join(" ");

export const twIntegrationCardGrid = "grid grid-cols-[repeat(3,1fr)] gap-4 down-900:grid-cols-[repeat(2,1fr)] down-680:grid-cols-[1fr]";

export const twIntegrationCardTop = "flex items-start justify-between gap-4";

export const twIntegrationCategory = "mt-6 text-brand-blue text-[.62rem] font-extrabold tracking-[.1em] uppercase";

export const twIntegrationHeadingCopy = "[&_.text-arrow]:mt-3.5";

export const twIntegrationMark = [
  "w-[42px] h-[42px] grid [place-items:center] text-brand-blue bg-brand-blue-soft rounded-[11px]",
  "[&.integration-mark--stripe]:text-[#635bff] [&.integration-mark--stripe]:bg-[#eeedff]",
  "[&.integration-mark--google]:text-[#c23b34] [&.integration-mark--google]:bg-[#fff0ee]",
  "[&.integration-mark--microsoft]:text-[#176db6] [&.integration-mark--microsoft]:bg-[#e8f3fc]",
  "[&.integration-mark--email]:text-[#526b7d] [&.integration-mark--email]:bg-[#edf2f5]",
  "[&.integration-mark--fiskaly]:text-[#0b715a] [&.integration-mark--fiskaly]:bg-[#e4f5ef]",
  "[&.integration-mark--quickbooks]:text-[#20883e] [&.integration-mark--quickbooks]:bg-[#e9f7ed]",
  "[&.integration-mark--xero]:text-[#1488ad] [&.integration-mark--xero]:bg-[#e6f7fb]",
  "[&.integration-mark--shopify]:text-[#668536] [&.integration-mark--shopify]:bg-[#eff5e7]",
].join(" ");

export const twIntegrationPreview = "bg-brand-warm";

/** Homepage preview: connection hub on the left, linked integration cards on the right. */
export const twIntegrationPreviewLayout = [
  "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-5 items-stretch",
  "down-1000:grid-cols-1",
].join(" ");

export const twIntegrationHub = [
  "flex flex-col p-6 rounded-[20px] bg-white [border:1px_solid_theme(colors.brand.line)]",
  "[box-shadow:0_1px_2px_rgba(16,37,59,.04),0_12px_32px_-18px_rgba(16,37,59,.22)] down-680:p-4",
].join(" ");

export const twIntegrationHubStage = [
  "relative flex-1 min-h-[320px] rounded-[14px] [border:1px_solid_#e3ebf5]",
  "[background:radial-gradient(circle,#d6e2f1_1px,transparent_1.4px)_0_0/18px_18px,radial-gradient(circle_at_50%_50%,#e9f1fc,#f6f9fd_70%)]",
  "down-1000:min-h-[280px] down-680:min-h-[250px]",
].join(" ");

export const twIntegrationHubLines = [
  "absolute inset-0 w-full h-full [&_line]:stroke-[#9db7da] [&_line]:[stroke-width:1.5]",
  "[&_line]:[stroke-dasharray:4_5] [&_line]:[stroke-linecap:round]",
].join(" ");

export const twIntegrationHubCore = [
  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] p-[14px_18px] rounded-[16px] bg-white",
  "[border:1px_solid_#dbe6f3] [box-shadow:0_0_0_8px_rgba(23,93,204,.06),0_18px_40px_-18px_rgba(16,37,59,.35)]",
  "[&_img]:block [&_img]:w-[120px] [&_img]:h-auto down-680:[&_img]:w-[100px]",
].join(" ");

export const twIntegrationHubNode = [
  "absolute z-[1] -translate-x-1/2 -translate-y-1/2 [border:3px_solid_white]",
  "[box-shadow:0_6px_16px_-6px_rgba(16,37,59,.35)] w-12 h-12 rounded-[14px] down-680:w-10 down-680:h-10",
].join(" ");

export const twIntegrationHubNote = [
  "mt-4 flex items-start gap-3 [&_>_span]:w-9 [&_>_span]:h-9 [&_>_span]:shrink-0 [&_>_span]:grid",
  "[&_>_span]:[place-items:center] [&_>_span]:rounded-[10px] [&_>_span]:bg-[#e4f5ef] [&_>_span]:text-brand-green",
  "[&_p]:m-0 [&_p]:text-[.85rem] [&_p]:leading-[1.5] [&_p]:text-brand-muted",
].join(" ");

export const twIntegrationPreviewGrid = [
  "m-0 p-0 list-none grid grid-cols-2 gap-4 [&_>_li]:flex [&_>_li:last-child:nth-child(odd)]:col-span-2",
  "down-680:grid-cols-1 down-680:gap-3 down-680:[&_>_li:last-child:nth-child(odd)]:col-span-1",
].join(" ");

export const twIntegrationMiniCard = [
  "w-full p-5 grid grid-cols-[44px_minmax(0,1fr)_auto] [align-content:start] gap-x-3 gap-y-3 bg-white no-underline",
  "rounded-[16px] [border:1px_solid_theme(colors.brand.line)] [box-shadow:0_1px_2px_rgba(16,37,59,.04)]",
  "[transition:border-color_var(--motion-fast)] hover:[border-color:#c5d5ea]",
  "focus-visible:[outline:3px_solid_theme(colors.brand.blue)] focus-visible:[outline-offset:3px]",
  "[&_>_span:first-child]:w-11 [&_>_span:first-child]:h-11",
].join(" ");

export const twIntegrationMiniTitle = [
  "min-w-0 self-center [&_strong]:block [&_strong]:text-[1rem] [&_strong]:leading-[1.3] [&_strong]:font-bold",
  "[&_strong]:text-brand-ink [&_small]:block [&_small]:mt-0.5 [&_small]:text-[.8rem] [&_small]:text-brand-muted",
].join(" ");

export const twIntegrationMiniText = [
  "[grid-column:1/-1] text-[.85rem] leading-[1.55] text-brand-muted",
  "[display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden",
].join(" ");

export const twIntegrationSecurity = [
  "mt-[70px] p-[52px] grid grid-cols-[1fr_1fr] gap-[70px] text-brand-ink rounded-[20px] [border:1px_solid_#d3e2f6]",
  "[background:linear-gradient(135deg,#f3f8ff,#e6effc)]",
  "[&_h2]:m-[12px_0_0] [&_h2]:text-brand-navy [&_h2]:text-[2.2rem] [&_p]:m-0",
  "[&_p]:text-[#4d6275] down-900:grid-cols-[1fr] down-900:gap-6 down-680:mt-[45px]",
  "down-680:p-[34px_24px] down-680:[&_h2]:text-[1.8rem]",
].join(" ");

export const twIntegrationTrademarkNote = "max-w-[900px] m-[26px_auto_0] text-center text-[.66rem] leading-[1.55]";

export const twIntegrationsSection = "pt-10";
