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

export default function RedirectLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Every page renders per request so it can carry the CSP nonce (src/middleware.ts).
  getNonce();
  return <html lang="de"><body>{children}</body></html>;
}
