export const twFormError = "m-0 text-[#b33443] text-[.72rem]";

export const twFormRow = "grid grid-cols-[1fr_1fr] gap-[13px] down-680:grid-cols-[1fr]";

export const twFormSubmit = "w-full disabled:opacity-[.65] disabled:cursor-wait";

export const twFormSuccess = [
  "min-h-[400px] flex flex-col items-center justify-center text-center [&_>_span]:w-[55px] [&_>_span]:h-[55px]",
  "[&_>_span]:grid [&_>_span]:[place-items:center] [&_>_span]:text-brand-green [&_>_span]:bg-[#e1f3ed]",
  "[&_>_span]:rounded-[50%] [&_h3]:mt-5 [&_h3]:text-[1.5rem] [&_p]:max-w-[330px]",
].join(" ");

export const twLeadForm = [
  "lead-form flex flex-col gap-4 [&_label_>_span]:mb-[7px] [&_label_>_span]:block [&_label_>_span]:text-[#4b6072]",
  "[&_label_>_span]:text-[.68rem] [&_label_>_span]:font-bold [&_input]:w-full [&_input]:p-[12px_13px]",
  "[&_input]:text-brand-ink [&_input]:bg-white [&_input]:[border:1px_solid_#cfdae1] [&_input]:rounded-[8px]",
  "[&_input]:[outline:none] [&_input]:text-[.8rem] [&_select]:w-full [&_select]:p-[12px_13px]",
  "[&_select]:text-brand-ink [&_select]:bg-white [&_select]:[border:1px_solid_#cfdae1] [&_select]:rounded-[8px]",
  "[&_select]:[outline:none] [&_select]:text-[.8rem] [&_textarea]:w-full [&_textarea]:p-[12px_13px]",
  "[&_textarea]:text-brand-ink [&_textarea]:bg-white [&_textarea]:[border:1px_solid_#cfdae1]",
  "[&_textarea]:rounded-[8px] [&_textarea]:[outline:none] [&_textarea]:text-[.8rem]",
  "[&_input:focus]:border-brand-blue [&_input:focus]:[box-shadow:0_0_0_3px_rgba(23,93,204,.1)]",
  "[&_select:focus]:border-brand-blue [&_select:focus]:[box-shadow:0_0_0_3px_rgba(23,93,204,.1)]",
  "[&_textarea:focus]:border-brand-blue [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(23,93,204,.1)]",
  "[&_textarea]:[resize:vertical] [&_.checkbox]:grid [&_.checkbox]:grid-cols-[17px_1fr] [&_.checkbox]:items-start",
  "[&_.checkbox]:gap-[9px] [&_.checkbox_input]:w-4 [&_.checkbox_input]:h-4 [&_.checkbox_input]:m-[2px_0_0]",
  "[&_.checkbox_input]:[accent-color:theme(colors.brand.blue)] [&_.checkbox_span]:m-0 [&_.checkbox_span]:text-[#71818e]",
  "[&_.checkbox_span]:text-[.62rem] [&_.checkbox_span]:font-medium [&_.checkbox_span]:leading-[1.5]",
].join(" ");
