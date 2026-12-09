"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/site";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const other = locale === "de" ? "en" : "de";
  const target = pathname.replace(/^\/(de|en)(?=\/|$)/, `/${other}`);
  return <Link className="language" href={target} aria-label={locale === "de" ? "Switch to English" : "Zu Deutsch wechseln"}>{other.toUpperCase()}</Link>;
}
