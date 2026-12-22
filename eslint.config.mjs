// ESLint 9 flat config (Next.js 16 removed `next lint`; run `npm run lint`). Same rules as the former .eslintrc.json.
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const config = [
  { ignores: [".next/**", ".next-dev/**", "node_modules/**", "design/**", "next-env.d.ts"] },
  ...nextCoreWebVitals,
  prettier,
];

export default config;
