import Image from "next/image";
import type { Locale } from "@/lib/site";
import { featureScreenshots } from "@/lib/featureScreenshots";
import { twBrowserFrame } from "@/styles/PageTemplates";
import { FeatureVisual } from "./ProductMockups";
/** A real screenshot in a browser frame when one exists, otherwise the feature's coded product screen. */
/** coded: always use the coded screen, e.g. the quote editor rather than the invoice-list screenshot. */
export function ProductVisual({ slug, locale, priority = false, coded = false }: { slug: string; locale: Locale; priority?: boolean; coded?: boolean }) {
  const shot = coded ? undefined : featureScreenshots[slug];
  if (!shot) return <FeatureVisual type={slug} locale={locale} />;
  return (
    <figure className={twBrowserFrame}>
      <div className="frame-bar" aria-hidden="true"><i /><i /><i /></div>
      {shot.crop ? (
        <div className="relative overflow-hidden" style={{ aspectRatio: shot.crop.aspect }}>
          <Image
            src={shot.src}
            alt={shot.alt[locale]}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 900px) 150vw, 1000px"
            priority={priority}
            style={{ position: "absolute", maxWidth: "none", width: `${shot.crop.zoom * 100}%`, left: `${-shot.crop.x * shot.crop.zoom * 100}%`, top: 0, marginTop: `${-shot.crop.y * shot.crop.zoom * (shot.height / shot.width) * 100}%` }}
          />
        </div>
      ) : (
        <Image src={shot.src} alt={shot.alt[locale]} width={shot.width} height={shot.height} sizes="(max-width: 900px) 100vw, 680px" priority={priority} />
      )}
    </figure>
  );
}
