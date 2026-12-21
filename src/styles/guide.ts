export const twChapterNo = "text-brand-orange text-[.72rem] font-[850]";

export const twGuideContent = [
  "[&_ul]:m-[22px_0_0] [&_ul]:p-0 [&_ul]:list-none [&_li]:m-[10px_0] [&_li]:flex [&_li]:items-center",
  "[&_li]:gap-[9px] [&_li]:text-[#4e6274] [&_li]:text-[.83rem] [&_li_svg]:text-brand-green",
  "[&_article]:p-[10px_0_70px] [&_article]:grid [&_article]:grid-cols-[50px_1fr] [&_article]:gap-[25px]",
  "[&_article]:[border-bottom:1px_solid_theme(colors.brand.line)] [&_article_+_article]:pt-[70px] [&_h2]:max-w-[680px]",
  "[&_h2]:m-[12px_0_20px] [&_h2]:text-brand-navy [&_h2]:text-[2.3rem] [&_p]:text-[.9rem]",
  "down-680:[&_article]:grid-cols-[1fr] down-680:[&_article]:gap-3 down-680:[&_h2]:text-[2rem]",
].join(" ");

export const twGuideLayout = [
  "pt-10 grid grid-cols-[250px_1fr] items-start gap-[75px] [&_aside]:p-[22px] [&_aside]:sticky",
  "[&_aside]:top-[105px] [&_aside]:bg-brand-warm [&_aside]:rounded-[12px] [&_aside_>_span]:mb-3.5",
  "[&_aside_>_span]:block [&_aside_>_span]:text-[#80909c] [&_aside_>_span]:text-[.58rem]",
  "[&_aside_>_span]:font-extrabold [&_aside_>_span]:tracking-[.12em] [&_aside_a]:p-[10px_0] [&_aside_a]:flex",
  "[&_aside_a]:gap-[11px] [&_aside_a]:text-[#536879] [&_aside_a]:[border-bottom:1px_solid_#e1e7e9]",
  "[&_aside_a]:text-[.72rem] [&_aside_a_span]:text-brand-blue [&_aside_a_span]:text-[.61rem]",
  "[&_aside_a_span]:font-[750] down-900:grid-cols-[1fr] down-900:[&_aside]:static",
].join(" ");

export const twGuideTip = [
  "mt-[25px] p-[18px] flex gap-3 text-brand-blue bg-brand-blue-soft rounded-[10px] [&_strong]:mb-1",
  "[&_strong]:block [&_strong]:text-brand-navy [&_span]:text-[#536c83] [&_span]:text-[.78rem]",
  "[&_span]:leading-[1.5]",
].join(" ");
