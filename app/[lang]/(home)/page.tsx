import Link from "next/link";
import { notFound } from "next/navigation";
import { FullSearchTrigger } from "fumadocs-ui/layouts/shared/slots/search-trigger";
import { isLang, type Lang } from "@/lib/i18n";
import { REPO_URL } from "@/lib/site";

/*
 * Docs home (Penpot "Docs · Escritorio" → Docs / Inicio): one place for every product,
 * each with its accent and its own gradient visual (Anchor: vino + damasco; Shield: crimson
 * + orange, its real brand duo; Tokenización: its own muted tone, everything else gray).
 * Two animated moments: the cards rise once on load, and the hero mesh drifts slowly,
 * like Shield's `.payment-mesh` — both honor `prefers-reduced-motion`.
 */

type ProductCard = { name: string; visual: "anchor" | "shield" | "soon"; phrase: string; links: [string, string][]; cta: [string, string] | null };

const COPY = {
  es: {
    title: "Documentación de Lendara",
    lead: "Guías, referencia de API y ejemplos para integrar cada producto. Todo corre en Stellar testnet.",
    soon: "Próximamente",
    noDocs: "Todavía no hay documentación.",
    aiConnect: {
      title: "Conectá tu asistente de IA",
      body: "Esta documentación está pensada también para agentes: cada página existe como Markdown y hay un índice completo para que tu asistente la lea directo, sin scraping.",
      chips: ["Claude", "ChatGPT", "Cursor"],
      link: "Ver llms.txt",
      exampleLabel: "# pegá esto en tu asistente",
      exampleQuestion: "¿Cómo creo un intent de Anchor en sandbox?",
    },
    edit: ["Mejora estas docs", "Cada página es un archivo MDX en GitHub. Abre un PR con lo que falta.", "Ver en GitHub"],
    products: [
      { name: "Lendara Anchor", visual: "anchor", phrase: "Moneda local a USDC, dentro de tu app.", links: [["Inicio rápido", "anchor/quickstart"], ["Antes de empezar", "anchor/before-you-start"], ["Tarjetas de prueba", "anchor/test-cards"]], cta: ["Empezar con Anchor", "anchor"] },
      { name: "Lendara Shield", visual: "shield", phrase: "Pagos privados, con auditoría cuando hace falta.", links: [["Arquitectura técnica", "shield/technical-architecture"], ["Ejecutar localmente", "shield/run-locally"], ["Modelo de amenazas", "shield/threat-model"]], cta: ["Empezar con Shield", "shield"] },
      { name: "Lendara Tokenización", visual: "soon", phrase: "Abre tu negocio a inversores.", links: [], cta: null },
    ] satisfies ProductCard[],
  },
  en: {
    title: "Lendara Docs",
    lead: "Guides, API reference and examples to integrate each product. Everything runs on Stellar testnet.",
    soon: "Coming soon",
    noDocs: "No docs yet.",
    aiConnect: {
      title: "Connect your AI assistant",
      body: "This documentation is built for agents too: every page exists as Markdown, with a full index so your assistant can read it directly, no scraping.",
      chips: ["Claude", "ChatGPT", "Cursor"],
      link: "View llms.txt",
      exampleLabel: "# paste this into your assistant",
      exampleQuestion: "How do I create an Anchor intent in sandbox?",
    },
    edit: ["Improve these docs", "Every page is an MDX file on GitHub. Open a PR with what's missing.", "View on GitHub"],
    products: [
      { name: "Lendara Anchor", visual: "anchor", phrase: "Local currency to USDC, inside your app.", links: [["Quickstart", "anchor/quickstart"], ["Before you start", "anchor/before-you-start"], ["Test cards", "anchor/test-cards"]], cta: ["Start with Anchor", "anchor"] },
      { name: "Lendara Shield", visual: "shield", phrase: "Private payments, with audit when needed.", links: [["Technical architecture", "shield/technical-architecture"], ["Run locally", "shield/run-locally"], ["Threat model", "shield/threat-model"]], cta: ["Start with Shield", "shield"] },
      { name: "Lendara Tokenización", visual: "soon", phrase: "Open your business to investors.", links: [], cta: null },
    ] satisfies ProductCard[],
  },
} satisfies Record<Lang, unknown>;

const LLMS_TXT_HREF: Record<Lang, string> = { es: "/llms.txt", en: "/en/llms.txt" };

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = COPY[lang];
  const ai = t.aiConnect;

  return (
    <div className="relative isolate">
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="home-scene" />
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-5 pt-16 pb-12 text-center sm:px-8 lg:px-12 lg:pt-24">
          <h1 className="rise font-display text-[40px] leading-[46px] font-semibold tracking-[-0.035em] text-ink sm:text-[64px] sm:leading-[72px]">{t.title}</h1>
          <p className="rise max-w-[680px] text-lg leading-8 text-gray" style={{ "--i": 1 } as React.CSSProperties}>
            {t.lead}
          </p>
          <FullSearchTrigger className="rise h-12 w-full max-w-[560px] rounded-xl bg-white text-base shadow-sm" style={{ "--i": 2 } as React.CSSProperties} />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-6 px-5 pb-16 sm:px-8 md:grid-cols-3 lg:px-12">
        {t.products.map((p, i) => (
          <article
            key={p.name}
            className="rise flex flex-col overflow-hidden rounded-[20px] border border-line bg-white transition-[border-color,transform] hover:-translate-y-0.5 hover:border-ink/30"
            style={{ "--i": i + 3 } as React.CSSProperties}
          >
            <div aria-hidden className={`docs-card-visual docs-card-visual--${p.visual} relative h-[140px]`}>
              <span
                aria-hidden
                className="absolute bottom-[18px] left-6 h-1 w-9 rounded-full"
                style={{ background: p.visual === "soon" ? "var(--color-product-tokenizacion)" : p.visual === "anchor" ? "var(--color-product-anchor)" : "var(--color-action-primary)", opacity: p.cta ? 1 : 0.45 }}
              />
            </div>
            <div className="flex flex-col gap-3 p-7">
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
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-8 lg:px-12">
        <div className="docs-ai-card grid gap-8 rounded-[24px] p-8 sm:p-10 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <h2 className="mb-2.5 text-[26px] font-semibold text-ink">{ai.title}</h2>
            <p className="mb-5 max-w-[420px] text-[15px] leading-6 text-gray">{ai.body}</p>
            <div className="mb-5 flex flex-wrap gap-2.5">
              {ai.chips.map((chip) => (
                <span key={chip} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-action" />
                  {chip}
                </span>
              ))}
            </div>
            <a href={LLMS_TXT_HREF[lang]} className="text-sm font-semibold text-action hover:underline">
              {ai.link} →
            </a>
          </div>
          <div className="docs-ai-example rounded-2xl p-5">
            <p className="m-0 text-[12.5px] leading-relaxed text-[#8FA6C2]">{ai.exampleLabel}</p>
            <p className="m-0 text-[12.5px] leading-relaxed text-[#FFB36B]">{LLMS_TXT_HREF[lang]}</p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-white">&quot;{ai.exampleQuestion}&quot;</p>
          </div>
        </div>
      </section>

      <section className="docs-developer-banner">
        <div className="mx-auto max-w-[1440px]">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="flex max-w-[700px] flex-col gap-2 rounded-2xl border border-line bg-white p-8 transition-colors hover:border-ink/30"
          >
            <span className="text-[17px] font-semibold text-ink">{t.edit[0]}</span>
            <span className="text-[15px] leading-6 text-gray">{t.edit[1]}</span>
            <span className="text-sm font-semibold text-action">{t.edit[2]} →</span>
          </a>
        </div>
      </section>
    </div>
  );
}
