import { defineI18n } from "fumadocs-core/i18n";

// Spanish first: Lendara is built for Latin America. Every page also exists in
// English as <page>.en.mdx. The locale stays in every URL (/es/…, /en/…).
export const i18n = defineI18n({
  defaultLanguage: "es",
  languages: ["es", "en"],
  parser: "dot",
});

export type Lang = (typeof i18n.languages)[number];
export const isLang = (v: string): v is Lang => (i18n.languages as readonly string[]).includes(v);
