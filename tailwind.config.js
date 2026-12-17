/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  // The site is styled with its own CSS: no Tailwind reset, so existing pages keep their look.
  corePlugins: { preflight: false },
  theme: { extend: {} },
  plugins: [],
};
