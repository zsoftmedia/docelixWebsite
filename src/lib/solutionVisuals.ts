/**
 * Which product screen illustrates each solution (a feature slug, see ProductVisual). Replaces the former stock photos:
 * a visitor choosing a workflow sees the part of Docelix that does the work. coded: show the quote editor, not the
 * invoice-list screenshot.
 */
export type SolutionVisual = { slug: string; coded?: boolean };

export const solutionVisuals: Record<string, SolutionVisual> = {
  quotations: { slug: "documents", coded: true },
  freelancers: { slug: "payment-management" },
  "business-owners": { slug: "finance" },
  "saas-online-sales": { slug: "banking-accounting" },
  "austrian-invoicing": { slug: "e-invoicing" },
  "tax-adviser-collaboration": { slug: "tax" },
  "finance-teams": { slug: "teams-integrations" },
  accountants: { slug: "purchase-invoices" },
  consultants: { slug: "documents", coded: true },
};
