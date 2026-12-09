import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/site";

export function Logo({ locale, inverted = false }: { locale: Locale; inverted?: boolean }) {
  return <Link className={`logo logo--image ${inverted ? "logo--inverted" : ""}`} href={`/${locale}`} aria-label="Docelix home">
    <Image
      src="/images/brand/docelix-logo.png"
      alt="Docelix"
      width={1879}
      height={462}
      priority
      sizes="(max-width: 680px) 118px, 136px"
    />
  </Link>;
}
