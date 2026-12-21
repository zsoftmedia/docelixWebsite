export const twAdminAlert = "m-[18px_0] p-[12px_15px] rounded-[9px] text-[.82rem]";

export const twAdminBlogLayout = "grid grid-cols-[minmax(0,1.3fr)_minmax(280px,.7fr)] items-start gap-5 down-850:grid-cols-[1fr]";

export const twAdminEditor = [
  "[&_label]:flex [&_label]:flex-col [&_label]:gap-[7px] [&_label]:text-[#40596c] [&_label]:text-[.76rem]",
  "[&_label]:font-[750] [&_input]:w-full [&_input]:p-[11px_12px] [&_input]:text-brand-navy [&_input]:bg-white",
  "[&_input]:[border:1px_solid_#d5e0e7] [&_input]:rounded-[8px] [&_input]:[font:inherit] [&_input]:font-medium",
  "[&_select]:w-full [&_select]:p-[11px_12px] [&_select]:text-brand-navy [&_select]:bg-white",
  "[&_select]:[border:1px_solid_#d5e0e7] [&_select]:rounded-[8px] [&_select]:[font:inherit] [&_select]:font-medium",
  "[&_textarea]:w-full [&_textarea]:p-[11px_12px] [&_textarea]:text-brand-navy [&_textarea]:bg-white",
  "[&_textarea]:[border:1px_solid_#d5e0e7] [&_textarea]:rounded-[8px] [&_textarea]:[font:inherit]",
  "[&_textarea]:font-medium min-w-0 p-[26px] bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[14px] [&_form]:flex",
  "[&_form]:flex-col [&_form]:gap-[15px] [&_small]:text-[#7c8e9d] [&_small]:text-[.66rem] [&_small]:font-medium",
  "[&_textarea]:[resize:vertical] [&_textarea]:leading-[1.55] [&_.admin-content-input]:min-h-[300px]",
  "[&_.admin-content-input]:[font-family:ui-monospace,_SFMono-Regular,_Menlo,_monospace]",
  "[&_.admin-content-input]:text-[.78rem] down-600:p-[20px_16px]",
].join(" ");

export const twAdminEditorPartActions = "pt-1 flex justify-end";

export const twAdminEmpty = [
  "p-[45px_25px] text-center bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[14px] [&_h2]:text-brand-navy",
  "[&_p]:text-brand-muted",
].join(" ");

export const twAdminError = "text-[#a42d39] bg-[#fff0f0]";

export const twAdminFormGrid = "grid grid-cols-[1fr_1fr] gap-[13px] down-600:grid-cols-[1fr]";

export const twAdminLoading = "text-brand-muted text-[.84rem]";

export const twAdminLogin = [
  "w-[min(100%_-_36px,_490px)] m-[50px_auto] p-[38px] bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[18px]",
  "[box-shadow:0_20px_60px_rgba(20,44,68,.08)] [&_h1]:m-[12px_0] [&_h1]:text-brand-navy [&_h1]:text-[2rem]",
  "[&_>_p]:text-brand-muted [&_>_p]:text-[.9rem] [&_>_p]:leading-[1.6] [&_form]:mt-[25px] [&_form]:flex",
  "[&_form]:flex-col [&_form]:gap-4 [&_label]:flex [&_label]:flex-col [&_label]:gap-[7px] [&_label]:text-[#40596c]",
  "[&_label]:text-[.76rem] [&_label]:font-[750] [&_input]:w-full [&_input]:p-[11px_12px] [&_input]:text-brand-navy",
  "[&_input]:bg-white [&_input]:[border:1px_solid_#d5e0e7] [&_input]:rounded-[8px] [&_input]:[font:inherit]",
  "[&_input]:font-medium down-600:p-[28px_22px]",
].join(" ");

export const twAdminMuted = "text-brand-muted text-[.84rem]";

export const twAdminNotice = "m-[18px_0] p-[12px_15px] rounded-[9px] text-[.82rem] text-[#17664a] bg-[#eaf8f1]";

export const twAdminPost = [
  "[&_>_button]:text-brand-blue [&_>_button]:[background:none] [&_>_button]:[border:0] [&_>_button]:[font:inherit]",
  "[&_>_button]:text-[.76rem] [&_>_button]:font-[750] [&_>_button]:cursor-pointer p-[14px_0] flex items-center",
  "justify-between gap-3 [border-top:1px_solid_#edf1f4] [&_>_div]:min-w-0 [&_>_div]:flex [&_>_div]:flex-col",
  "[&_>_div]:gap-[5px] [&_strong]:overflow-hidden [&_strong]:text-brand-navy [&_strong]:text-[.83rem]",
  "[&_strong]:[text-overflow:ellipsis] [&_strong]:whitespace-nowrap [&_small]:overflow-hidden",
  "[&_small]:text-[#84929d] [&_small]:text-[.65rem] [&_small]:[text-overflow:ellipsis] [&_small]:whitespace-nowrap",
].join(" ");

export const twAdminPostPartStatus = [
  "w-fit text-[#7a641d] text-[.62rem] font-extrabold uppercase tracking-[.06em]",
  "[&.admin-post-part-status--published]:text-[#12815a]",
].join(" ");

export const twAdminPosts = [
  "min-w-0 p-[26px] bg-white [border:1px_solid_theme(colors.brand.line)] rounded-[14px] flex flex-col gap-[7px]",
  "[&_.admin-section-heading]:mb-3 down-600:p-[20px_16px]",
].join(" ");

export const twAdminRequest = [
  "p-[22px_24px] flex items-start justify-between gap-[25px] bg-white [border:1px_solid_theme(colors.brand.line)]",
  "rounded-[13px] down-600:flex-col",
].join(" ");

export const twAdminRequestPartCompany = "m-[6px_0] text-[#43596b] text-[.86rem] font-bold [&_span]:text-brand-muted [&_span]:font-medium";

export const twAdminRequestPartHeading = [
  "flex items-baseline flex-wrap gap-[13px] [&_h2]:m-0 [&_h2]:text-brand-navy [&_h2]:text-[1.1rem]",
  "[&_time]:text-[#81909b] [&_time]:text-[.72rem]",
].join(" ");

export const twAdminRequestPartMain = "min-w-0 [&_>_a]:text-brand-blue [&_>_a]:text-[.82rem]";

export const twAdminRequestPartMessage = [
  "max-w-[800px] m-[14px_0_0] p-[12px_14px] text-[#526a7d] bg-[#f6f9fb] rounded-[8px] text-[.82rem]",
  "whitespace-pre-wrap",
].join(" ");

export const twAdminRequests = "grid gap-[13px]";

export const twAdminSectionHeading = [
  "admin-section-heading mb-5 flex items-center justify-between gap-[15px] [&_h2]:m-[6px_0_0]",
  "[&_h2]:text-brand-navy [&_h2]:text-[1.35rem]",
].join(" ");

export const twAdminShell = "w-[min(100%_-_48px,_1440px)] m-[0_auto] down-600:w-[calc(100%_-_28px)]";

export const twAdminStatus = [
  "[&_select]:w-full [&_select]:p-[11px_12px] [&_select]:text-brand-navy [&_select]:bg-white",
  "[&_select]:[border:1px_solid_#d5e0e7] [&_select]:rounded-[8px] [&_select]:[font:inherit] [&_select]:font-medium",
  "w-[155px] flex-none flex flex-col gap-1.5 text-[#758695] text-[.68rem] font-[750] down-600:w-full",
].join(" ");

export const twAdminTabs = [
  "mb-6 flex items-center gap-2 [border-bottom:1px_solid_theme(colors.brand.line)] [&_button]:p-[13px_15px]",
  "[&_button]:text-[#65798a] [&_button]:bg-transparent [&_button]:[border:0]",
  "[&_button]:[border-bottom:2px_solid_transparent] [&_button]:[font:inherit] [&_button]:text-[.82rem]",
  "[&_button]:font-[750] [&_button]:cursor-pointer [&_button.is-active]:text-brand-blue",
  "[&_button.is-active]:[border-bottom-color:theme(colors.brand.blue)] [&_button_span]:ml-1.5 [&_button_span]:p-[2px_7px]",
  "[&_button_span]:text-[#536d80] [&_button_span]:bg-[#eaf0f4] [&_button_span]:rounded-[99px]",
  "[&_button_span]:text-[.67rem] [&_.admin-refresh]:ml-auto [&_.admin-refresh]:text-brand-blue",
  "down-600:overflow-x-auto down-600:[&_button]:[padding-inline:10px] down-600:[&_button]:whitespace-nowrap",
].join(" ");

export const twAdminTextButton = "text-brand-blue [background:none] [border:0] [font:inherit] text-[.76rem] font-[750] cursor-pointer";

export const twAdminTopbar = [
  "mb-[30px] flex items-center justify-between gap-5 [&_h1]:m-[8px_0_4px] [&_h1]:text-brand-navy",
  "[&_h1]:text-[clamp(2rem,4vw,3.2rem)] [&_h1]:tracking-[-.04em] [&_p]:m-0 [&_p]:text-brand-muted",
  "[&_p]:text-[.8rem] down-600:items-start down-600:flex-col",
].join(" ");
