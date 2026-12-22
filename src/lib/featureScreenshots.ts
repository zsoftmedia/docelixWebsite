/**
 * Real, anonymised Docelix screenshots for the features overview. (The finance dashboard image is a device composite with
 * blurred figures, so finance keeps its coded screen.) A feature without an entry here shows its
 * coded product screen (FeatureVisual) instead. To add one: drop the file in public/images/product/ and add a line.
 */
export type ProductScreenshot = {
  src: string;
  width: number;
  height: number;
  alt: { de: string; en: string };
  /** Optional crop so a full app window stays readable in a half-width column: zoom factor and the left/top edge (0 to 1). */
  crop?: { zoom: number; x: number; y: number; aspect: string };
};

export const featureScreenshots: Partial<Record<string, ProductScreenshot>> = {
  documents: {
    src: "/images/home/docelix-invoices-demo.png",
    width: 1732,
    height: 908,
    alt: { de: "Docelix Rechnungsübersicht mit Beispielrechnungen und ersetzten Kundennamen", en: "Docelix invoice list with sample invoices and replaced customer names" },
    crop: { zoom: 1.4, x: 0.235, y: 0.1, aspect: "16 / 10" },
  },
};
