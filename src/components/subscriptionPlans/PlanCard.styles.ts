const styles = {
  card: [
    "relative flex flex-col [border:1px_solid_#e2e8f0] rounded-[16px] p-6 [background:white] text-[#0f172a]",
    "[box-shadow:0_1px_2px_#0f172a0d] [font-family:inherit] min-w-0 [&_.PlanCard-description]:m-[6px_0_0]",
    "[&_.PlanCard-description]:min-h-[40px] [&_.PlanCard-description]:text-[14px]",
    "[&_.PlanCard-description]:leading-[1.4] [&_.PlanCard-description]:text-[#475569]",
    "[&_.PlanCard-features_p]:m-[0_0_10px] [&_.PlanCard-features_p]:text-[12px]",
    "[&_.PlanCard-features_p]:font-semibold [&_.PlanCard-features_p]:uppercase",
    "[&_.PlanCard-features_p]:tracking-[0.03em] [&_.PlanCard-features_p]:text-[#475569] [&_li_svg]:shrink-0",
    "[&_li_svg]:mt-0.5",
  ].join(" "),
  highlighted: [
    "border-brand-primary [box-shadow:0_0_0_1px_#0b4268] [&_.PlanCard-action_a]:bg-brand-primary",
    "[&_.PlanCard-action_a]:border-brand-primary [&_.PlanCard-action_a]:[color:white] [&_.PlanCard-action_a:hover]:bg-brand-primary-hover",
  ].join(" "),
  focused: "[outline:2px_solid_#dbeafe]",
  badge: [
    "absolute top-[-13px] left-[50%] [transform:translateX(-50%)] whitespace-nowrap rounded-full bg-brand-primary",
    "p-[4px_12px] [color:white] text-[11px] font-semibold uppercase tracking-[0.04em]",
  ].join(" "),
  heading: "flex justify-between items-center gap-2 [&_h3]:m-0 [&_h3]:text-[16px] [&_h3]:font-semibold",
  current: "rounded-full bg-[#eef2f7] p-[2px_8px] text-[11px]",
  price: [
    "flex flex-col justify-end mt-5 min-h-[64px] [&_strong]:text-[36px] [&_strong]:font-bold",
    "[&_strong]:tracking-[-0.035em] [&_small]:text-[#475569] [&_small]:text-[13px]",
  ].join(" "),
  action: [
    "PlanCard-action mt-5 [&_>_*]:w-full [&_a]:block [&_a]:box-border [&_a]:[border:1px_solid_#cbd5e1]",
    "[&_a]:rounded-[8px] [&_a]:p-[11px_12px] [&_a]:text-center [&_a]:no-underline [&_a]:text-[14px]",
    "[&_a]:font-semibold [&_a]:text-[#1e293b] [&_a:hover]:[filter:brightness(0.92)]",
    "[&_a:focus-visible]:[outline:3px_solid_#93c5fd] [&_a:focus-visible]:[outline-offset:3px]",
  ].join(" "),
  limits: [
    "m-[24px_0_0] p-[20px_0_0] [border-top:1px_solid_#f1f5f9] list-none flex flex-col gap-2 [&_li]:flex",
    "[&_li]:items-start [&_li]:gap-2.5 [&_li]:text-[14px] [&_li]:leading-[1.5] [&_li]:font-medium",
    "[&_li_svg]:text-[#1c3e5e]",
  ].join(" "),
  features: [
    "PlanCard-features [&_li]:flex [&_li]:items-start [&_li]:gap-2.5 [&_li]:text-[14px] [&_li]:leading-[1.5] mt-5",
    "[&_ul]:list-none [&_ul]:p-0 [&_ul]:m-0 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2.5 [&_li]:text-[#334155]",
    "[&_li_svg]:text-[#059669]",
  ].join(" "),
  description: "PlanCard-description",
} as const;

export default styles;
