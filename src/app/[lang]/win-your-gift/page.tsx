import type { Metadata } from "next";
import { WinningGiftForm } from "@/components/WinningGiftForm";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const de = params.lang === "de";
  return {
    ...pageMetadata({
      locale: params.lang,
      path: "/win-your-gift",
      title: de ? "Ihr BerriNex-Geschenk" : "Your BerriNex gift",
      description: de
        ? "Wählen Sie Ihre Plattform und senden Sie Ihren gewonnenen Rabatt, um Ihr exklusives BerriNex-Geschenk einzulösen."
        : "Choose your platform and submit your winning discount to claim your exclusive BerriNex gift.",
    }),
    // Campaign page reached from a direct link: keep it out of search results (and out of the sitemap).
    robots: { index: false, follow: false },
  };
}

export default async function Page(props: { params: Promise<{ lang: string }> }) { const params = await props.params;
  if (!isLocale(params.lang)) return null;
  return <WinningGiftForm locale={params.lang} />;
}
