const styles = {
  section: [
    "w-[min(1280px,_calc(100%_-_160px))] mx-auto [margin-block:var(--space-section)] grid grid-cols-[minmax(0,_28fr)_minmax(0,_31fr)]",
    "gap-x-[100px] items-start text-[#132d40] down-1279:w-[calc(100%_-_64px)] down-1279:gap-x-[48px]",
    "down-960:grid-cols-[1fr] down-960:w-[min(700px,_calc(100%_-_48px))] down-960:gap-10",
    "down-540:w-[calc(100%_-_32px)] down-540:gap-8",
  ].join(" "),
  eyebrow: "block text-[12px] leading-[1.4] font-bold",
  copy: [
    "[&_h2]:max-w-[510px] [&_h2]:m-[26px_0_0] [&_h2]:text-[clamp(34px,_3.4vw,_48px)] [&_h2]:leading-[1.12]",
    "[&_h2]:tracking-[-0.025em] [&_h2]:font-bold [&_.InvoicePaymentSection-description]:max-w-[445px]",
    "[&_.InvoicePaymentSection-description]:m-[36px_0_0] [&_.InvoicePaymentSection-description]:text-[#5d6b78]",
    "[&_.InvoicePaymentSection-description]:text-[16px] [&_.InvoicePaymentSection-description]:leading-[1.6]",
    "down-960:[&_h2]:max-w-[560px] down-960:[&_.InvoicePaymentSection-description]:max-w-[560px]",
    "down-960:[&_.InvoicePaymentSection-description]:mt-6 down-540:[&_h2]:text-[34px] down-540:[&_h2]:mt-[18px]",
  ].join(" "),
  steps: [
    "steps-progress list-none m-[28px_0_0] p-0 [&_li]:grid [&_li]:grid-cols-[52px_minmax(0,_1fr)_38px] [&_li]:items-start",
    "[&_li]:gap-6 [&_li]:p-[20px_0] [&_li]:[border-bottom:1px_solid_#d9dfe2] [&_li:first-child]:pt-3.5",
    "[&_li:last-child]:[border-bottom:0] [&_li:last-child]:pb-0 [&_h3]:m-[2px_0_4px] [&_h3]:text-[21px]",
    "[&_h3]:font-bold [&_h3]:tracking-[0] [&_h3]:leading-[1.2] [&_p]:max-w-[315px] [&_p]:m-0 [&_p]:text-[14px]",
    "[&_p]:leading-[1.5] [&_p]:text-[#5d6b78] down-960:[&_p]:max-w-full down-540:[&_li]:gap-3.5",
    "down-540:[&_li]:grid-cols-[46px_minmax(0,_1fr)_30px] down-540:[&_h3]:text-[19px]",
  ].join(" "),
  stepIcon: [
    "w-[52px] h-[54px] grid [place-items:center] rounded-[14px] bg-[#f3f4f5] text-[#15334d] down-540:w-[46px]",
    "down-540:h-12",
  ].join(" "),
  stepNumber: "pt-[9px] text-[#86949f] text-[30px] leading-[1] font-bold text-right down-540:text-[25px]",
  preview: "mt-3 p-7 rounded-[32px] bg-[#f3f4f5] down-960:mt-0 down-540:p-4 down-540:rounded-[24px]",
  invoices: [
    "list-none m-0 p-0 flex flex-col gap-3 [&_li]:min-h-[92px] [&_li]:p-[20px_24px] [&_li]:rounded-[23px]",
    "[&_li]:[background:white] [&_li]:flex [&_li]:items-center [&_li]:gap-[18px] down-540:[&_li]:p-[16px_14px]",
    "down-540:[&_li]:gap-2.5 down-540:[&_li]:rounded-[18px]",
  ].join(" "),
  avatar: [
    "grid [place-items:center] w-11 h-11 shrink-0 rounded-[50%] bg-[#f3f4f5] text-[#1c3e5e] text-[13px] font-bold",
    "down-540:w-9 down-540:h-9 down-540:text-[11px]",
  ].join(" "),
  customer: [
    "flex flex-col gap-[5px] min-w-0 [&_strong]:text-[16px] [&_strong]:font-bold [&_strong]:leading-[1.2]",
    "[&_strong]:text-[#15334d] [&_>_span]:text-[13px] [&_>_span]:leading-[1.4] [&_>_span]:text-[#617087]",
    "down-540:[&_strong]:text-[14px] down-540:[&_>_span]:text-[11px]",
  ].join(" "),
  invoiceStatus: [
    "[&_strong]:text-[16px] [&_strong]:font-bold [&_strong]:leading-[1.2] [&_strong]:text-[#15334d] ml-auto flex",
    "flex-col items-end gap-[7px] whitespace-nowrap down-540:[&_strong]:text-[14px]",
  ].join(" "),
  status: [
    "min-w-[78px] rounded-full p-[5px_12px] text-center text-[10px] font-bold leading-[1.4] uppercase",
    "down-540:min-w-[68px] down-540:text-[9px] down-540:[padding-inline:8px]",
  ].join(" "),
  paid: "text-[#047953] bg-[#e0f4eb]",
  open: "text-[#1c3e5e] bg-[#dce7f5]",
  overdue: "text-[#ba4012] bg-[#ffe7dc]",
  note: [
    "mt-7 p-[30px_28px_24px] rounded-[24px] bg-white [border:1px_solid_#dfe6ee] text-brand-navy [&_h3]:m-[24px_0_10px] [&_h3]:text-[24px]",
    "[&_h3]:leading-[1.2] [&_h3]:font-bold [&_h3]:tracking-[-0.015em] [&_p]:max-w-[410px] [&_p]:m-0",
    "[&_p]:text-[14px] [&_p]:leading-[1.6] [&_p]:text-[#5d6b78] down-540:mt-5 down-540:p-[24px_20px]",
    "down-540:rounded-[20px] down-540:[&_h3]:text-[22px] down-540:[&_h3]:mt-6",
  ].join(" "),
  noteIcon: "grid [place-items:center] w-11 h-11 rounded-[50%] bg-[#ef6024] [color:white]",
  description: "InvoicePaymentSection-description",
} as const;

export default styles;
