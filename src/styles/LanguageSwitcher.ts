export const twLanguageSwitch = [
  "language-switch inline-flex p-0.5 gap-0.5 [border:1px_solid_theme(colors.brand.line)] rounded-[8px] bg-white",
  "[&[data-pending]]:opacity-[.55] [&[data-pending]]:cursor-progress",
].join(" ");

export const twLanguageSwitchPartItem = [
  "min-w-[30px] p-[4px_7px] rounded-[6px] text-[.72rem] font-extrabold leading-[1.2] tracking-[.04em] text-center",
  "text-brand-muted no-underline [a&:hover]:text-brand-navy [a&:hover]:bg-brand-blue-soft",
  "[a&:focus-visible]:[outline:2px_solid_theme(colors.brand.blue)] [a&:focus-visible]:[outline-offset:1px]",
  "[&.is-active]:text-white [&.is-active]:bg-brand-primary",
].join(" ");
