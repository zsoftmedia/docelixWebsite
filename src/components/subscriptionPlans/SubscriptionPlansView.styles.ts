const styles = {
  actions: [
    "flex flex-col items-center gap-3 [&_>_button]:[border:1px_solid_#cbd5e1] [&_>_button]:rounded-[8px]",
    "[&_>_button]:p-[8px_14px] [&_>_button]:[background:white] [&_>_button]:text-[#334155]",
    "[&_>_button]:[font:inherit] [&_>_button]:text-[13px] [&_>_button]:cursor-pointer [&_>_p]:m-0 [&_>_p]:flex",
    "[&_>_p]:items-center [&_>_p]:gap-1.5 [&_>_p]:text-[#475569] [&_>_p]:text-[12px]",
  ].join(" "),
  terms: "text-[#647084] text-[12px] leading-[1.6] [&_p]:m-[0_0_12px] [&_summary]:cursor-pointer [&_summary]:mb-3",
  included: "text-[#267046] text-[13px] font-medium",
  discount: [
    "m-0 flex flex-wrap gap-2 items-center text-[#475569] text-[12px] [&_>_span]:text-[#166534]",
    "[&_>_span]:bg-[#dcfce7] [&_>_span]:p-[2px_6px] [&_>_span]:rounded-full",
  ].join(" "),
} as const;

export default styles;
