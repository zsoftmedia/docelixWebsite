import { twLogo, twLogoVariantImage, twLogoVariantInverted } from "@/styles/Logo";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/site";

export function Logo({ locale, inverted = false }: { locale: Locale; inverted?: boolean }) {
  return <Link className={`${twLogo} ${twLogoVariantImage} ${inverted ? twLogoVariantInverted : ""}`} href={`/${locale}`} aria-label="Docelix home">
    <Image
      src="/images/brand/docelix-logo.png"
      alt="Docelix"
      width={1879}
      height={462}
      priority
      sizes={inverted ? "156px" : "(max-width: 680px) 136px, (max-width: 1450px) 150px, 176px"}
    />
  </Link>;
}
