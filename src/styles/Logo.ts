export const twLogo = [
  "inline-flex items-center gap-2.5 font-[760] text-[1.42rem] tracking-[-.04em] text-brand-navy",
  "down-680:text-[1.25rem]",
].join(" ");

export const twLogoVariantImage = [
  "logo--image [&.logo--image]:w-[136px] [&.logo--image]:h-[39px] [&.logo--image]:p-[4px_0]",
  "[&.logo--image]:flex-none [&.logo--image_img]:w-full [&.logo--image_img]:h-auto",
  "[&.logo--image_img]:object-contain down-680:[&.logo--image]:w-[118px] down-680:[&.logo--image]:h-[34px]",
].join(" ");

export const twLogoVariantInverted = [
  "logo--inverted [&.logo--inverted]:w-[156px] [&.logo--inverted]:h-auto [&.logo--inverted]:p-[10px_12px]",
  "[&.logo--inverted]:text-white [&.logo--inverted]:bg-white [&.logo--inverted]:rounded-[9px]",
  "down-680:[&.logo--inverted]:w-[150px] down-680:[&.logo--inverted]:h-auto",
].join(" ");
