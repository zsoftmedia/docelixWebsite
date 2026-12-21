export const twCapabilityGrid = [
  "mt-[50px] grid grid-cols-[repeat(4,1fr)] gap-3.5 [&_>_div]:p-[25px] [&_>_div]:[border:1px_solid_theme(colors.brand.line)]",
  "[&_>_div]:rounded-[13px] [&_>_div_>_span:first-child]:w-[39px] [&_>_div_>_span:first-child]:h-[39px]",
  "[&_>_div_>_span:first-child]:grid [&_>_div_>_span:first-child]:[place-items:center]",
  "[&_>_div_>_span:first-child]:text-brand-blue [&_>_div_>_span:first-child]:bg-brand-blue-soft",
  "[&_>_div_>_span:first-child]:rounded-[9px] [&_h3]:m-[25px_0_8px] [&_h3]:text-[1rem] [&_p]:m-0",
  "[&_p]:text-[.78rem] [&_>_div_>_.availability]:w-fit [&_>_div_>_.availability]:h-auto",
  "[&_>_div_>_.availability]:mt-3.5 [&_>_div_>_.availability]:p-[5px_8px] [&_>_div_>_.availability]:inline-flex",
  "[&_>_div_>_.availability_+_h3]:mt-[13px] down-900:grid-cols-[repeat(2,1fr)] down-680:grid-cols-[1fr]",
].join(" ");

export const twCapabilitySection = "[&_>_div:first-child]:max-w-[550px] [&_>_div:first-child_h2]:mt-3 [&_>_div:first-child_h2]:text-brand-navy";

export const twContentReview = [
  "p-[16px_20px] flex flex-wrap justify-center gap-[15px_30px] text-[#738391] bg-brand-warm rounded-[8px]",
  "text-[.65rem]",
].join(" ");

export const twDetailProcess = [
  "bg-brand-warm [&_ol]:m-0 [&_ol]:p-0 [&_ol]:grid [&_ol]:grid-cols-[repeat(4,1fr)]",
  "[&_ol]:[border-top:1px_solid_#cad5dc] [&_ol]:list-none [&_li]:p-[28px_20px_0_0] [&_li]:relative",
  "[&_li::before]:[content:''] [&_li::before]:w-[9px] [&_li::before]:h-[9px] [&_li::before]:absolute",
  "[&_li::before]:top-[-5px] [&_li::before]:left-0 [&_li::before]:bg-brand-orange [&_li::before]:rounded-[50%]",
  "[&_li::before]:[box-shadow:0_0_0_5px_theme(colors.brand.warm)] [&_li_span]:block [&_li_span]:text-brand-blue",
  "[&_li_span]:text-[.68rem] [&_li_span]:font-extrabold [&_li_strong]:mt-[9px] [&_li_strong]:block",
  "[&_li_strong]:text-[.9rem] down-900:[&_ol]:grid-cols-[repeat(2,1fr)] down-900:[&_ol]:gap-y-[40px]",
  "down-680:[&_ol]:grid-cols-[1fr] down-680:[&_ol]:[border-top:0] down-680:[&_li]:p-[18px_0_18px_45px]",
  "down-680:[&_li]:[border-left:1px_solid_#cad5dc] down-680:[&_li::before]:top-6",
  "down-680:[&_li::before]:left-[-5px] [&_li_p]:m-[10px_0_0] [&_li_p]:text-[#61798d] [&_li_p]:text-[.82rem]",
  "[&_li_p]:leading-[1.55]",
].join(" ");

export const twDetailVisual = [
  "max-w-[1000px] pt-5 pb-[var(--space-page-end)] [&_.feature-visual]:min-h-[560px] [&_.invoice-mockup]:min-h-[560px]",
  "[&_.visual-body]:min-h-[510px] down-680:overflow-hidden",
  "down-680:[&_.feature-visual]:min-h-[380px] down-680:[&_.visual-body]:min-h-[330px]",
  "down-680:[&_.invoice-mockup]:w-[760px] down-680:[&_.invoice-mockup]:min-h-[520px]",
].join(" ");

export const twEvidenceNote = "mt-[22px] p-[20px_25px] bg-brand-warm rounded-[9px] [&_p]:m-[8px_0_0] [&_p]:text-[.78rem]";

export const twFeatureKicker = "flex flex-wrap items-center justify-start gap-3";

export const twFeatureStories = "pt-[34px] pb-[var(--space-page-end)]";

export const twFeatureStory = "[padding-block:var(--space-section)] bg-white [&:nth-child(even)]:bg-[#f6f9fb]";

export const twFeatureStoryVariantReverse = [
  "feature-story--reverse [&.feature-story--reverse_.feature-story-image]:[order:2]",
  "[&.feature-story--reverse_.feature-story-content]:[order:1]",
  "down-900:[&.feature-story--reverse_.feature-story-image]:[order:initial]",
  "down-900:[&.feature-story--reverse_.feature-story-content]:[order:initial]",
].join(" ");

export const twFeatureStoryContent = [
  "feature-story-content min-w-0 max-w-[650px] [overflow-wrap:anywhere] [&_h2]:m-[16px_0_18px] [&_h2]:text-brand-navy",
  "[&_h2]:text-[clamp(2.35rem,3.6vw,4rem)] [&_h2]:leading-[1.03] [&_h2]:tracking-[-.055em] [&_>_p]:max-w-[590px]",
  "[&_>_p]:text-[#506a7f] [&_>_p]:text-[1rem] [&_>_p]:leading-[1.65] [&_ul]:m-[26px_0_28px] [&_ul]:p-0",
  "[&_ul]:list-none [&_li]:m-[11px_0] [&_li]:flex [&_li]:items-center [&_li]:gap-[9px] [&_li]:text-[#4e6274]",
  "[&_li]:text-[.88rem] [&_li_svg]:text-brand-green",
].join(" ");

export const twFeatureStoryImage = [
  "feature-story-image relative h-[min(42vw,570px)] min-h-[440px] overflow-hidden rounded-[22px] bg-[#dce6ed]",
  "[box-shadow:0_22px_48px_rgba(22,53,78,.13)] [&::after]:[content:''] [&::after]:absolute [&::after]:inset-0",
  "[&::after]:[background:linear-gradient(180deg,transparent_44%,rgba(8,38,67,.28))] [&_img]:w-full [&_img]:h-full",
  "[&_img]:block [&_img]:object-cover [&_span]:absolute [&_span]:z-[1] [&_span]:left-[26px] [&_span]:bottom-5",
  "[&_span]:text-white [&_span]:text-[4.3rem] [&_span]:font-extrabold [&_span]:leading-[1]",
  "[&_span]:tracking-[-.08em] down-900:h-[58vw] down-900:min-h-[380px]",
].join(" ");

export const twFeatureStoryInner = [
  "grid grid-cols-[minmax(0,.9fr)_minmax(440px,1.1fr)] items-center gap-[clamp(50px,7vw,120px)]",
  "down-900:grid-cols-[1fr] down-900:gap-[42px]",
].join(" ");

export const twHumanNote = [
  "mt-[35px] p-[25px] flex gap-[18px] bg-[#f2f7fb] [border-left:3px_solid_theme(colors.brand.blue)] rounded-[6px]",
  "[&_svg]:flex-none [&_svg]:text-brand-blue [&_strong]:text-brand-navy [&_p]:m-[6px_0_0] [&_p]:text-[.82rem]",
].join(" ");

export const twPageHero = [
  "max-w-[930px] pt-[var(--space-page-top)] pb-[clamp(36px,4.5vw,56px)] text-center [&_h1]:m-[17px_auto_22px] [&_h1]:text-brand-navy",
  "[&_h1]:text-[clamp(2.8rem,5vw,4.7rem)] [&_>_p]:max-w-[710px] [&_>_p]:mx-auto [&_>_p]:text-[1.05rem]",
  "down-680:[&_h1]:text-[2.65rem]",
].join(" ");

export const twPageHeroActions = [
  "mt-7 flex justify-center gap-3 down-680:items-center down-680:flex-col down-680:[&_.button]:w-auto",
  "down-680:[&_.button]:max-w-full down-680:w-full",
].join(" ");

export const twPageHeroKicker = "flex items-center justify-center gap-3 down-680:flex-wrap";

export const twRelatedFeatures = [
  "pb-20 [&_>_div]:mt-[22px] [&_>_div]:grid [&_>_div]:grid-cols-[repeat(3,1fr)] [&_>_div]:gap-3 [&_a]:p-[18px]",
  "[&_a]:grid [&_a]:grid-cols-[38px_1fr_auto] [&_a]:items-center [&_a]:gap-[11px]",
  "[&_a]:[border:1px_solid_theme(colors.brand.line)] [&_a]:rounded-[11px] [&_a_>_span:first-child]:w-[38px]",
  "[&_a_>_span:first-child]:h-[38px] [&_a_>_span:first-child]:grid [&_a_>_span:first-child]:[place-items:center]",
  "[&_a_>_span:first-child]:text-brand-blue [&_a_>_span:first-child]:bg-brand-blue-soft",
  "[&_a_>_span:first-child]:rounded-[8px] [&_a_>_strong]:text-[.8rem] [&_a_>_svg]:[grid-column:3]",
  "[&_a_>_svg]:text-brand-blue [&_a_.availability]:[grid-column:2] down-900:[&_>_div]:grid-cols-[1fr]",
].join(" ");
