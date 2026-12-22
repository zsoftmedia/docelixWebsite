// Layout of the hero product film. Motion (keyframes, timing, reduced motion) lives in globals.css under "Hero product film".
// Sizes inside the window are in em so the whole film scales with its width, like a video.
const styles = {
  visual: [
    "hero-visual-enter hero-film relative w-full max-w-[960px] mx-auto isolate [container-type:inline-size]",
    "min-w-0",
    "before:[content:''] before:absolute before:z-[-1] before:inset-[-4%_0_6%] before:pointer-events-none before:rounded-[50%]",
    "before:[background:radial-gradient(closest-side,rgba(23,93,204,.16),rgba(240,100,49,.08)_60%,transparent)]",
  ].join(" "),
  window: [
    "relative overflow-hidden rounded-[16px] [border:1px_solid_#dfe5ed] bg-white text-left text-[#10253b]",
    "[box-shadow:0_24px_70px_#142d4326,0_2px_6px_#142d430d] [font-size:clamp(12.5px,1.3cqw,14.5px)] leading-[1.35]",
    "down-680:rounded-[12px]",
  ].join(" "),
  titlebar: [
    "flex items-center gap-[.9em] h-[2.8em] px-[1em] [border-bottom:1px_solid_#e6ebf0] bg-[#fbfcfd]",
  ].join(" "),
  dots: "flex gap-[.4em] [&_i]:block [&_i]:w-[.7em] [&_i]:h-[.7em] [&_i]:rounded-full [&_i]:bg-[#dbe2ea]",
  url: [
    "relative flex-none w-[19em] max-w-[55%] overflow-hidden h-[1.85em] rounded-full bg-white [border:1px_solid_#e1e7ee] mx-auto",
    "[&_>_span]:absolute [&_>_span]:inset-0 [&_>_span]:flex [&_>_span]:items-center [&_>_span]:justify-center",
    "[&_>_span]:gap-[.4em] [&_>_span]:text-[.88em] [&_>_span]:text-[#53697d] [&_>_span]:whitespace-nowrap",
  ].join(" "),
  lock: "w-[.75em] h-[.75em] text-[#16836a]",
  titleSpacer: "w-[4.6em] flex-none down-680:hidden",
  body: "flex h-[31em] down-680:h-[28.5em]",
  sidebar: [
    "flex-none w-[12.5em] flex flex-col gap-[1.4em] p-[1.2em_.9em] bg-[#f6f9fc] [border-right:1px_solid_#e6ebf0] [@container(max-width:800px)]:hidden",
  ].join(" "),
  brand: "block px-[.4em] [&_img]:block [&_img]:w-[7.2em] [&_img]:h-auto",
  nav: "relative flex flex-col gap-[.35em] m-0 p-0 list-none",
  navIndicator: [
    "film-nav absolute left-0 right-0 top-0 h-[2.6em] rounded-[.6em] bg-white [border:1px_solid_#e1e7ee]",
    "[box-shadow:0_2px_6px_#142d4314]",
  ].join(" "),
  navItem: [
    "relative flex items-center gap-[.6em] h-[2.6em] px-[.7em] text-[.95em] text-[#3f566b] font-medium",
    "[&_svg]:text-[#175dcc]",
  ].join(" "),
  company: [
    "mt-auto flex items-center gap-[.55em] px-[.4em] text-[.9em] text-[#3f566b]",
    "[&_b]:grid [&_b]:place-items-center [&_b]:w-[2em] [&_b]:h-[2em] [&_b]:rounded-full [&_b]:bg-[#eaf2ff]",
    "[&_b]:text-[#175dcc] [&_b]:text-[.85em]",
  ].join(" "),
  stage: "relative flex-1 min-w-0 bg-white",
  scene: "film-scene absolute inset-0 flex flex-col gap-[1em] p-[1.5em_1.7em] down-680:p-[1.1em]",
  head: "flex items-start justify-between gap-[1em]",
  title: "block text-[1.25em] font-semibold text-[#0b2b4a] tracking-[-.01em]",
  sub: "block mt-[.15em] text-[.9em] text-[#53697d]",
  chip: [
    "inline-flex flex-none items-center gap-[.35em] h-[2em] px-[.75em] rounded-full text-[.88em] font-semibold whitespace-nowrap",
  ].join(" "),
  chipBlue: "bg-[#eaf2ff] text-[#1550b4]",
  chipGreen: "bg-[#e6f4ef] text-[#11705a]",
  chipOrange: "bg-[#fdeee6] text-[#a93b0e]",
  chipGrey: "bg-[#eef2f6] text-[#3f566b]",

  // Scene 1: a receipt is read by AI
  captureGrid: "grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] gap-[1.4em] flex-1 min-h-0 down-680:grid-cols-[1fr]",
  paper: [
    "film-drop relative overflow-hidden self-start rounded-[.8em] [border:1px_solid_#e1e7ee] bg-white p-[1.2em]",
    "[box-shadow:0_14px_34px_#142d431a] down-680:hidden",
  ].join(" "),
  paperHead: "flex items-center gap-[.7em] mb-[1.1em] [&_b]:block [&_b]:text-[.95em] [&_b]:text-[#0b2b4a]",
  paperLogo: "w-[2.2em] h-[2.2em] rounded-[.5em] bg-[linear-gradient(135deg,#175dcc,#0b2b4a)] flex-none",
  paperLabel: "block mb-[.6em] text-[.88em] font-semibold tracking-[.06em] text-[#53697d] uppercase",
  paperLine: [
    "flex items-center justify-between gap-[1em] py-[.45em] [border-bottom:1px_solid_#eef2f6] text-[.88em] text-[#3f566b]",
  ].join(" "),
  paperTotal: "flex justify-between mt-[.8em] text-[.95em] font-semibold text-[#0b2b4a]",
  scan: [
    "film-scan absolute left-0 right-0 top-0 h-[2.6em] pointer-events-none [--scan:14em]",
    "[background:linear-gradient(180deg,transparent,rgba(23,93,204,.14))] [border-bottom:2px_solid_#175dcc]",
  ].join(" "),
  captureSide: "flex flex-col gap-[.9em] min-w-0",
  upload: [
    "flex items-center gap-[.7em] p-[.7em_.8em] rounded-[.7em] [border:1px_dashed_#bcd0ea] bg-[#f8fbff]",
    "[&_svg]:flex-none [&_svg]:text-[#175dcc]",
  ].join(" "),
  uploadText: "flex-1 min-w-0 [&_b]:block [&_b]:text-[.92em] [&_b]:truncate [&_span]:text-[.88em] [&_span]:text-[#53697d]",
  track: "block h-[.35em] mt-[.35em] rounded-full bg-[#e3e9ef] overflow-hidden",
  trackFill: "film-fill block h-full rounded-full bg-[#175dcc] origin-left",
  fields: "grid grid-cols-2 gap-[.6em]",
  field: [
    "film-rise flex flex-col gap-[.15em] p-[.5em_.7em] rounded-[.55em] bg-[#f6f9fc] [border:1px_solid_#e6ebf0] min-w-0",
    "[&_span]:text-[.88em] [&_span]:text-[#53697d] [&_b]:text-[1em] [&_b]:text-[#0b2b4a] [&_b]:truncate",
  ].join(" "),
  chipsRow: "flex flex-wrap gap-[.5em]",

  // Scene 2: an invoice is written and sent
  card: "flex-1 min-h-0 flex flex-col rounded-[.8em] [border:1px_solid_#e1e7ee] p-[1.1em_1.2em] gap-[.8em]",
  billTo: [
    "film-rise flex justify-between gap-[1em] text-[.92em] [&_span]:block [&_span]:text-[#53697d] [&_b]:text-[#0b2b4a]",
    "[&_>_div:last-child]:text-right",
  ].join(" "),
  table: "flex flex-col text-[.92em]",
  tr: [
    "grid grid-cols-[minmax(0,1fr)_4em_6em_6.5em] gap-[.8em] py-[.55em] [border-bottom:1px_solid_#eef2f6]",
    "[&_>_span:not(:first-child)]:text-right down-680:grid-cols-[minmax(0,1fr)_6.5em]",
    "down-680:[&_>_span:nth-child(2)]:hidden down-680:[&_>_span:nth-child(3)]:hidden",
  ].join(" "),
  th: "text-[#53697d] font-semibold",
  totals: [
    "film-rise ml-auto w-[16em] max-w-full flex flex-col gap-[.3em] text-[.92em] [&_>_div]:flex [&_>_div]:justify-between",
    "[&_span]:text-[#53697d] [&_>_div:last-child]:pt-[.4em] [&_>_div:last-child]:[border-top:1px_solid_#e1e7ee]",
    "[&_>_div:last-child]:font-semibold [&_>_div:last-child]:text-[#0b2b4a] [&_>_div:last-child_span]:text-[#0b2b4a]",
  ].join(" "),
  sendRow: "mt-auto flex items-center justify-between gap-[.8em] down-680:[&_.toast-sub]:hidden",
  sendButton: [
    "film-press inline-flex items-center gap-[.5em] h-[2.5em] px-[1.1em] rounded-[.6em] bg-[#0b2b4a] text-white text-[.95em]",
    "font-semibold",
  ].join(" "),
  toast: [
    "film-pop inline-flex items-center gap-[.55em] p-[.55em_.85em] rounded-[.7em] bg-white [border:1px_solid_#e1e7ee]",
    "[box-shadow:0_10px_28px_#142d4320] text-[.92em] [&_b]:text-[#0b2b4a] [&_span]:text-[#53697d]",
  ].join(" "),
  toastIcon: "grid place-items-center flex-none w-[2em] h-[2em] rounded-full bg-[#e6f4ef] text-[#11705a]",

  // Scene 3: the payment arrives and is matched
  list: "flex flex-col rounded-[.8em] [border:1px_solid_#e1e7ee] overflow-hidden",
  row: [
    "film-rise relative isolate grid grid-cols-[8.5em_minmax(0,1fr)_7em_7.5em] items-center gap-[.8em] p-[.75em_1em]",
    "[border-bottom:1px_solid_#eef2f6] last:[border-bottom:0] text-[.92em] [&_>_span:nth-child(3)]:text-right",
    "[&_>_span:nth-child(3)]:font-semibold [&_>_span:nth-child(3)]:text-[#0b2b4a] [&_>_span:first-child]:text-[#53697d]",
    "down-680:grid-cols-[minmax(0,1fr)_6.5em_6.8em] down-680:[&_>_span:first-child]:hidden",
  ].join(" "),
  rowFlash: "film-pop absolute inset-0 z-[-1] bg-[#f1f8f5] [border-left:3px_solid_#16836a]",
  rowCell: "relative min-w-0 truncate",
  // The row text is .92em; scale back so the chips match the other chips (never under 11px).
  status: "relative justify-self-end grid text-[1.087em] [&_>_*]:[grid-area:1/1] [&_>_*]:justify-self-end",
  bankToast: "self-end mt-auto",

  // Scene 4: the month and the VAT return at a glance
  kpis: "grid grid-cols-3 gap-[.8em]",
  kpi: [
    "film-rise flex flex-col gap-[.2em] p-[.8em_.9em] rounded-[.7em] [border:1px_solid_#e1e7ee] min-w-0",
    "[&_span]:text-[.88em] [&_span]:text-[#53697d] [&_b]:text-[1.35em] [&_b]:tracking-[-.02em] [&_b]:text-[#0b2b4a]",
    "[&_b]:whitespace-nowrap down-680:[&_b]:text-[1.05em]",
  ].join(" "),
  reportGrid: "grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-[.9em] flex-1 min-h-0 down-680:grid-cols-[1fr]",
  chart: [
    "flex flex-col rounded-[.7em] [border:1px_solid_#e1e7ee] p-[.9em_1em] min-h-0 down-680:hidden",
    "[&_>_span]:text-[.88em] [&_>_span]:text-[#53697d]",
  ].join(" "),
  bars: "flex-1 flex items-end justify-around gap-[.7em] pt-[.8em] min-h-0",
  bar: [
    "flex-1 max-w-[3.2em] flex flex-col items-center gap-[.35em] h-full justify-end [&_span]:text-[.88em] [&_span]:text-[#53697d]",
    "[&_i]:block [&_i]:w-[70%] [&_i]:rounded-[.35em_.35em_.15em_.15em] [&_i]:origin-bottom",
    "[&_i]:bg-[linear-gradient(180deg,#175dcc,#6f9be3)] [&:last-child_i]:bg-[linear-gradient(180deg,#c84712,#f2875e)]",
  ].join(" "),
  vat: [
    "film-pop flex flex-col gap-[.6em] rounded-[.7em] p-[1em] bg-[#f6f9fc] [border:1px_solid_#e1e7ee]",
    "[&_>_span]:text-[.88em] [&_>_span]:text-[#53697d] [&_>_b]:text-[1.1em] [&_>_b]:text-[#0b2b4a]",
  ].join(" "),
  vatRows: [
    "flex flex-col gap-[.3em] text-[.92em] [&_>_div]:flex [&_>_div]:justify-between [&_span]:text-[#53697d]",
    "[&_b]:text-[#0b2b4a]",
  ].join(" "),

  // Step rail under the window
  rail: "grid grid-cols-4 gap-[clamp(8px,2cqw,24px)] mt-5 m-0 p-0 list-none down-680:mt-4",
  step: "relative pt-3.5 min-w-0",
  stepTrack: "absolute top-0 left-0 right-0 h-[3px] rounded-full bg-[#dce4ea] overflow-hidden",
  stepFill: "film-bar block h-full origin-left bg-[linear-gradient(90deg,#c84712,#175dcc)]",
  stepHead: "flex items-center gap-2.5 down-680:flex-col down-680:items-start down-680:gap-1.5",
  badge: [
    "relative grid flex-none place-items-center w-7 h-7 rounded-full [border:1px_solid_#cfd9e3] bg-white text-[13px] font-semibold",
    "text-[#3f566b]",
  ].join(" "),
  badgeOn: "film-step-on absolute inset-[-1px] grid place-items-center rounded-full bg-[#0b2b4a] text-white",
  stepLabel: "text-[15px] font-semibold text-[#0b2b4a] leading-[1.25] [@container(max-width:800px)]:text-[13px] down-680:!text-[clamp(10px,3.1vw,12.5px)] [overflow-wrap:anywhere]",
  stepText: "block mt-1.5 text-[14px] leading-[1.45] text-[#53697d] [@container(max-width:800px)]:hidden",
  control: [
    "film-control absolute z-[3] top-[calc(1px_+_(2.8em_-_2rem)/2)] right-[.8em] grid place-items-center w-8 h-8 rounded-full",
    "[border:1px_solid_#dfe5ed] bg-white text-[#0b2b4a] cursor-pointer p-0 [font-size:clamp(12.5px,1.3cqw,14.5px)]",
    "hover:bg-[#f6f9fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#175dcc]",
    "down-680:top-[calc(1px_+_(2.8em_-_1.75rem)/2)] down-680:w-7 down-680:h-7",
  ].join(" "),
} as const;

export default styles;
