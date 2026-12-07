import Link from "next/link";
import { notFound } from "next/navigation";
import { FullSearchTrigger } from "fumadocs-ui/layouts/shared/slots/search-trigger";
import { isLang, type Lang } from "@/lib/i18n";
import { REPO_URL } from "@/lib/site";

/*
 * Docs home (Penpot "Docs · Escritorio" → Docs / Inicio): one place for every product,
 * each with its accent. One animated moment: the cards rise once on load.
 */

type ProductCard = { name: string; accent: string; phrase: string; links: [string, string][]; cta: [string, string] | null };

const COPY = {
  es: {
    title: "Documentación de Lendara",
    lead: "Guías, referencia de API y ejemplos para integrar cada producto. Todo corre en Stellar testnet.",
    soon: "Próximamente",
    noDocs: "Todavía no hay documentación.",
    sharedTitle: "Para todos los productos",
    agents: ["Para agentes de IA", "llms.txt y cada página en Markdown, para trabajar con tu asistente.", "Abrir llms.txt"],
    edit: ["Mejora estas docs", "Cada página es un archivo MDX en GitHub. Abre un PR con lo que falta.", "Ver en GitHub"],
    products: [
      { name: "Lendara Anchor", accent: "var(--color-product-anchor)", phrase: "Moneda local a USDC, dentro de tu app.", links: [["Inicio rápido", "anchor/quickstart"], ["Antes de empezar", "anchor/before-you-start"], ["Tarjetas de prueba", "anchor/test-cards"]], cta: ["Empezar con Anchor", "anchor"] },
      { name: "Lendara Shield", accent: "var(--color-brand-primary)", phrase: "Pagos privados, con auditoría cuando hace falta.", links: [["Arquitectura técnica", "shield/technical-architecture"], ["Ejecutar localmente", "shield/run-locally"], ["Modelo de amenazas", "shield/threat-model"]], cta: ["Empezar con Shield", "shield"] },
      { name: "Lendara Tokenización", accent: "var(--color-product-tokenizacion)", phrase: "Abre tu negocio a inversores.", links: [], cta: null },
    ] satisfies ProductCard[],
  },
  en: {
    title: "Lendara Docs",
    lead: "Guides, API reference and examples to integrate each product. Everything runs on Stellar testnet.",
    soon: "Coming soon",
    noDocs: "No docs yet.",
    sharedTitle: "For every product",
    agents: ["For AI agents", "llms.txt and every page as Markdown, to work with your assistant.", "Open llms.txt"],
    edit: ["Improve these docs", "Every page is an MDX file on GitHub. Open a PR with what's missing.", "View on GitHub"],
    products: [
      { name: "Lendara Anchor", accent: "var(--color-product-anchor)", phrase: "Local currency to USDC, inside your app.", links: [["Quickstart", "anchor/quickstart"], ["Before you start", "anchor/before-you-start"], ["Test cards", "anchor/test-cards"]], cta: ["Start with Anchor", "anchor"] },
      { name: "Lendara Shield", accent: "var(--color-brand-primary)", phrase: "Private payments, with audit when needed.", links: [["Technical architecture", "shield/technical-architecture"], ["Run locally", "shield/run-locally"], ["Threat model", "shield/threat-model"]], cta: ["Start with Shield", "shield"] },
      { name: "Lendara Tokenización", accent: "var(--color-product-tokenizacion)", phrase: "Open your business to investors.", links: [], cta: null },
    ] satisfies ProductCard[],
  },
} satisfies Record<Lang, unknown>;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = COPY[lang];
  return (
    <div className="relative isolate">
      <div aria-hidden className="home-scene" />
      <section className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-5 pt-16 pb-12 text-center sm:px-8 lg:px-12 lg:pt-24">
        <h1 className="rise font-display text-[40px] leading-[46px] font-semibold tracking-[-0.035em] text-ink sm:text-[56px] sm:leading-[62px]">{t.title}</h1>
        <p className="rise max-w-[680px] text-lg leading-8 text-gray" style={{ "--i": 1 } as React.CSSProperties}>
          {t.lead}
        </p>
        <FullSearchTrigger className="rise h-12 w-full max-w-[560px] rounded-xl bg-white text-base shadow-sm" style={{ "--i": 2 } as React.CSSProperties} />
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-5 px-5 pb-16 sm:px-8 md:grid-cols-3 lg:px-12">
        {t.products.map((p, i) => (
          <article
            key={p.name}
            className="rise flex flex-col gap-3 rounded-[20px] border border-line bg-white p-7 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-ink/30"
            style={{ "--i": i + 3 } as React.CSSProperties}
          >
            <span aria-hidden className="h-1 w-10 rounded-full" style={{ background: p.accent, opacity: p.cta ? 1 : 0.4 }} />
            <h2 className={`text-2xl font-semibold ${p.cta ? "text-ink" : "text-gray"}`}>{p.name}</h2>
            <p className="text-base leading-7 text-gray">{p.phrase}</p>
            {p.links.length > 0 ? (
              <ul className="flex flex-col py-1">
                {p.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={`/${lang}/${href}`} className="inline-flex min-h-10 items-center text-[15px] text-ink hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-1 text-[15px] text-gray">{t.noDocs}</p>
            )}
            <div className="mt-auto pt-1">
              {p.cta ? (
                <Link href={`/${lang}/${p.cta[1]}`} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-action hover:underline">
                  {p.cta[0]} →
                </Link>
              ) : (
                <span className="inline-flex min-h-11 items-center text-[15px] font-semibold text-gray">{t.soon}</span>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
        <div className="border-t border-line pt-10">
          <h2 className="mb-5 text-2xl font-semibold text-ink">{t.sharedTitle}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              [...t.agents, "/llms.txt", false],
              [...t.edit, REPO_URL, true],
            ].map(([title, body, cta, href, external]) => (
              <a
                key={String(href)}
                href={String(href)}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink/30"
              >
                <span className="text-[17px] font-semibold text-ink">{String(title)}</span>
                <span className="text-[15px] leading-6 text-gray">{String(body)}</span>
                <span className="text-sm font-semibold text-action">{String(cta)} →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
