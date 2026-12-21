import { twAvailability } from "@/styles/AvailabilityBadge";
import { availabilityLabels, type Availability } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function AvailabilityBadge({ locale, status }: { locale: Locale; status: Availability }) {
  return <span className={`${twAvailability} availability--${status}`}>{availabilityLabels[locale][status]}</span>;
}
