import { availabilityLabels, type Availability } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function AvailabilityBadge({ locale, status }: { locale: Locale; status: Availability }) {
  return <span className={`availability availability--${status}`}>{availabilityLabels[locale][status]}</span>;
}
