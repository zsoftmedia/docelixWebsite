export const twBlogArticle = "max-w-[1030px]";

export const twBlogArticlePage = "pt-[var(--space-page-top)] pb-[var(--space-page-end)] bg-[#fbfcfd]";

export const twBlogArticlePartByline = "mt-[22px] flex flex-wrap justify-center gap-[9px] text-[#748695] text-[.78rem]";

/** "Fachlich geprüft von ... am ..." under the byline. */
export const twBlogArticlePartReview = "mt-2 mb-0 text-center text-[#5d7183] text-[.78rem] font-[650]";

/** Cited sources after the article text. */
export const twBlogArticlePartSources = [
  "max-w-[720px] m-[48px_auto_0] p-[24px_0_0] text-[.9rem] text-[#526a7d] [border-top:1px_solid_theme(colors.brand.line)]",
  "[&_h2]:m-[0_0_.8em] [&_h2]:text-brand-navy [&_h2]:text-[1.1rem] [&_ol]:m-0 [&_ol]:pl-[1.4em] [&_li]:m-[.4em_0]",
  "[&_a]:text-brand-blue [&_a]:underline [&_a]:[text-underline-offset:3px] [&_a]:[overflow-wrap:anywhere]",
].join(" ");

export const twBlogArticlePartContent = [
  "max-w-[720px] m-[0_auto] text-[#43596b] text-[1.02rem] leading-[1.85] [&_h2]:m-[2.3em_0_.7em]",
  "[&_h2]:text-brand-navy [&_h2]:leading-[1.2] [&_h2]:tracking-[-.025em] [&_h3]:m-[2.3em_0_.7em]",
  "[&_h3]:text-brand-navy [&_h3]:leading-[1.2] [&_h3]:tracking-[-.025em] [&_h4]:m-[2.3em_0_.7em]",
  "[&_h4]:text-brand-navy [&_h4]:leading-[1.2] [&_h4]:tracking-[-.025em] [&_h2]:text-[2rem] [&_h3]:text-[1.5rem]",
  "[&_h4]:text-[1.15rem] [&_p]:m-[0_0_1.25em] [&_p]:text-[#526a7d] [&_ul]:m-[0_0_1.4em] [&_ul]:pl-[1.4em]",
  "[&_ol]:m-[0_0_1.4em] [&_ol]:pl-[1.4em] [&_li]:pl-[.3em] [&_li]:m-[.35em_0] [&_blockquote]:m-[2em_0]",
  "[&_blockquote]:p-[8px_0_8px_22px] [&_blockquote]:text-brand-navy",
  "[&_blockquote]:[border-left:3px_solid_theme(colors.brand.blue)] [&_blockquote]:text-[1.2rem] [&_blockquote]:font-[650]",
  "[&_a]:text-brand-blue [&_a]:underline [&_a]:[text-underline-offset:3px] [&_code]:p-[2px_5px]",
  "[&_code]:text-brand-navy [&_code]:bg-[#edf3f8] [&_code]:rounded-[4px] [&_code]:text-[.9em]",
].join(" ");

export const twBlogArticlePartCover = "w-full max-h-[560px] m-[0_auto_50px] block object-cover rounded-[20px] down-600:rounded-[12px]";

export const twBlogArticlePartExcerpt = "m-[0_auto] text-brand-muted text-[1.15rem] leading-[1.65]";

export const twBlogArticlePartFooter = [
  "m-[60px_auto_0] p-[26px_0_0] flex items-center justify-between gap-5 [border-top:1px_solid_theme(colors.brand.line)]",
  "[&_p]:text-brand-navy [&_p]:font-[750] down-600:items-start down-600:flex-col",
].join(" ");

export const twBlogArticlePartHeader = [
  "max-w-[850px] m-[45px_auto_38px] text-center [&_h1]:m-[17px_0] [&_h1]:text-brand-navy",
  "[&_h1]:text-[clamp(2.6rem,5.6vw,5rem)] [&_h1]:leading-[1.03] [&_h1]:tracking-[-.05em] down-600:mt-8",
].join(" ");

export const twBlogBack = "text-brand-blue text-[.84rem] font-[750]";

export const twBlogCard = [
  "overflow-hidden bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[18px]",
  "[box-shadow:0_14px_40px_rgba(20,44,68,.045)] [transition:transform_.2s_ease,_box-shadow_.2s_ease]",
  "hover:[transform:translateY(-4px)] hover:[box-shadow:0_22px_50px_rgba(20,44,68,.1)]",
  "[&:hover_.blog-card-part-image_img]:[transform:scale(1.04)] [&_h2]:m-[12px_0_10px] [&_h2]:text-brand-navy",
  "[&_h2]:text-[1.42rem] [&_h2]:leading-[1.2] [&_h2]:tracking-[-.025em] [&_p]:m-0 [&_p]:text-[#63798a]",
  "[&_p]:text-[.88rem] [&_p]:leading-[1.65]",
].join(" ");

export const twBlogCardPartBody = "p-[25px_26px_28px] flex flex-1 flex-col items-start";

export const twBlogCardPartDate = "text-[#8393a1] text-[.72rem]";

export const twBlogCardPartImage = [
  "blog-card-part-image [aspect-ratio:1.72] overflow-hidden [background:linear-gradient(140deg,#dbeaff,#eff8f5)]",
  "[&_img]:w-full [&_img]:h-full [&_img]:block [&_img]:object-cover [&_img]:[transition:transform_.35s_ease]",
].join(" ");

export const twBlogCardPartImageVariantPlaceholder = [
  "blog-card-part-image--placeholder [&.blog-card-part-image--placeholder]:grid",
  "[&.blog-card-part-image--placeholder]:[place-items:center]",
  "[&.blog-card-part-image--placeholder]:text-brand-blue [&.blog-card-part-image--placeholder]:text-[.75rem]",
  "[&.blog-card-part-image--placeholder]:font-extrabold [&.blog-card-part-image--placeholder]:tracking-[.16em]",
  "[&.blog-card-part-image--placeholder]:uppercase",
].join(" ");

export const twBlogCardPartLink = "h-full flex flex-col text-inherit";

export const twBlogCardPartRead = "mt-auto pt-[25px] inline-flex items-center gap-2 text-brand-blue text-[.8rem] font-extrabold";

export const twBlogCta = [
  "mt-[78px] p-[32px_0] flex items-center justify-between gap-6 [border-top:1px_solid_theme(colors.brand.line)]",
  "[&_h2]:m-[9px_0_0] [&_h2]:text-brand-navy [&_h2]:text-[1.8rem] [&_h2]:tracking-[-.03em] down-600:items-start",
  "down-600:flex-col",
].join(" ");

export const twBlogEmpty = [
  "[grid-column:1/-1] p-[60px_30px] text-center bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[18px]",
  "[&_h2]:text-brand-navy [&_h2]:text-[1.7rem] [&_p]:text-brand-muted",
].join(" ");

export const twBlogGrid = [
  "grid grid-cols-[repeat(3,_minmax(0,1fr))] gap-[22px] down-850:grid-cols-[repeat(2,minmax(0,1fr))]",
  "down-600:grid-cols-[1fr]",
].join(" ");

export const twBlogIntro = [
  "max-w-[1040px] pb-[52px] [&_h1]:max-w-[820px] [&_h1]:m-[16px_0] [&_h1]:text-brand-navy",
  "[&_h1]:text-[clamp(2.7rem,_6vw,_5.6rem)] [&_h1]:leading-[.99] [&_h1]:tracking-[-.055em] [&_p]:max-w-[680px]",
  "[&_p]:text-brand-muted [&_p]:text-[1.12rem] [&_p]:leading-[1.65] down-600:pb-[35px]",
].join(" ");

export const twBlogPage = "pt-[var(--space-page-top)] pb-[var(--space-page-end)] bg-[#fbfcfd]";
