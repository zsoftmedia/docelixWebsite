import { getNonce } from "@/lib/nonce";

/** Structured data for search engines. Carries the CSP nonce; "<" is escaped so data cannot close the script tag. */
export async function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" nonce={await getNonce()} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}/>;
}
