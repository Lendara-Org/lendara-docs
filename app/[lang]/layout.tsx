import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { RootProvider } from "fumadocs-ui/provider/next";
import { i18nProvider } from "fumadocs-ui/i18n";
import { fontVariables } from "@/lib/fonts";
import { i18n, isLang } from "@/lib/i18n";
import { translations } from "@/lib/layout.shared";
import { SITE_URL } from "@/lib/site";
import "../global.css";

const META = {
  es: { title: "Docs de Lendara", description: "Guías, referencia de API y ejemplos para integrar Lendara Anchor y Lendara Shield. Todo corre en Stellar testnet." },
  en: { title: "Lendara Docs", description: "Guides, API reference and examples to integrate Lendara Anchor and Lendara Shield. Everything runs on Stellar testnet." },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: META[lang].title, template: `%s · ${META[lang].title}` },
    description: META[lang].description,
    alternates: { languages: { es: "/es", en: "/en" } },
  };
}

// The root layout of every page: <html lang> is the page's language.
export default async function LangLayout({ params, children }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider i18n={i18nProvider(translations, lang)} theme={{ enabled: false }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
