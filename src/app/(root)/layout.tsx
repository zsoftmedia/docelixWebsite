import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Docelix",
  description: "Business documents and financial workflows in one structured workspace.",
};

export default function RedirectLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body>{children}</body></html>;
}
