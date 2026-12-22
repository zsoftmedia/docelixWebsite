import localFont from "next/font/local";

// Preloaded on every route by next/font. Note: builds made on Windows omit the preload (Next 14.2's font manifest plugin
// matches "/next-font-loader/" with forward slashes only); Linux builds such as Netlify's include it.
const figtree = localFont({
  src: "../../public/fonts/figtree/Figtree-Variable.woff2",
  weight: "300 900",
  display: "swap",
  fallback: ["Roboto", "system-ui", "sans-serif"],
});

// Keep element defaults at type-selector specificity so component utilities win.
export const documentClasses = [
  figtree.className,
  "scroll-smooth [&_*]:box-border",
  "[--page:min(1280px,calc(100%_-_48px))] down-900:[--page:min(700px,calc(100%_-_36px))] down-680:[--page:calc(100%_-_32px)]",
  "[--radius:18px] [--shadow:0_24px_70px_rgba(22,52,80,.13)]",
  "[:where(&)_a]:text-inherit [:where(&)_a]:no-underline",
  "[:where(&)_:is(a,button)]:[-webkit-tap-highlight-color:transparent]",
  "[:where(&)_:is(button,input,textarea,select)]:[font:inherit]",
  "[:where(&)_:is(img,svg)]:block",
  "[:where(&)_p]:text-brand-muted [:where(&)_p]:leading-[1.7]",
  "[:where(&)_:is(h1,h2,h3)]:m-0 [:where(&)_:is(h1,h2,h3)]:tracking-[-.035em] [:where(&)_:is(h1,h2,h3)]:leading-[1.08]",
  "[:where(&)_h1]:text-[clamp(3rem,5.25vw,5rem)] [:where(&)_h2]:text-[clamp(2.2rem,3.7vw,3.6rem)] [:where(&)_h3]:text-[1.25rem]",
  "[&[data-navigating]_main]:opacity-[.55] [&[data-navigating]_main]:pointer-events-none [&[data-navigating]_main]:[transition:opacity_.15s_ease_.15s]",
  "motion-reduce:!scroll-auto motion-reduce:[&_*]:!scroll-auto motion-reduce:[&_*]:!duration-[.01ms] motion-reduce:[&_*]:![animation-duration:.01ms]",
  "motion-reduce:[&_*::before]:!duration-[.01ms] motion-reduce:[&_*::after]:!duration-[.01ms]",
  "motion-reduce:[&_*::before]:![animation-duration:.01ms] motion-reduce:[&_*::after]:![animation-duration:.01ms]",
  "motion-reduce:[&[data-navigating]_main]:transition-none",
].join(" ");
