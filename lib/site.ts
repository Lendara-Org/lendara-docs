// Public URLs. Products live in their own repos and deployments.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002";
export const REPO_URL = "https://github.com/Lendara-Org/lendara-docs";
export const ANCHOR_DASHBOARD_URL = "https://lendara-monorepo-fixh.vercel.app/dashboard";
export const SHIELD_APP_URL = "https://lendara-shield.duckdns.org";

/** The products with docs, in the order of the product tabs. Accents from Penpot "Docs · Escritorio". */
export const PRODUCTS = ["anchor", "shield"] as const;
export type Product = (typeof PRODUCTS)[number];
export const productOf = (slugs: string[]): Product | undefined =>
  (PRODUCTS as readonly string[]).includes(slugs[0] ?? "") ? (slugs[0] as Product) : undefined;
