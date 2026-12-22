import { documentClasses } from "@/styles/document";
import type { Metadata } from "next";
import "../globals.css";
import { getNonce } from "@/lib/nonce";

export const metadata: Metadata = {
  title: "Docelix",
  description: "Business documents and financial workflows in one structured workspace.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export default async function RedirectLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Every page renders per request so it can carry the CSP nonce (src/proxy.ts).
  await getNonce();
  // suppressHydrationWarning on <html> and <body> only ignores their own attributes, never their content: browser
  // translation (Chrome sets lang and a translated-ltr class) and extensions such as Grammarly (data-gr-*) change them
  // before React hydrates.
  return <html className={documentClasses} lang="de" suppressHydrationWarning><body className="m-0 bg-white text-brand-ink antialiased" suppressHydrationWarning>{children}</body></html>;
}
