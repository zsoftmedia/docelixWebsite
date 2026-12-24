import type { IconName } from "@/components/Icon";

/** Icon for each solution slug; new slugs fall back to a neutral spark. */
const solutionIcons: Record<string, IconName> = {
  quotations: "file",
  freelancers: "send",
  "business-owners": "chart",
  "saas-online-sales": "card",
  "austrian-invoicing": "percent",
  "tax-adviser-collaboration": "shield",
  "finance-teams": "users",
  accountants: "scan",
};

export const solutionIcon = (slug: string): IconName => solutionIcons[slug] ?? "spark";
