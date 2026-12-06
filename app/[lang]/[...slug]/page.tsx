import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsBody, DocsDescription, DocsPage, DocsTitle, MarkdownCopyButton, ViewOptionsPopover } from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { APIPage } from "@/components/api-page";
import { getMDXComponents } from "@/components/mdx";
import { openapi } from "@/lib/openapi";
import { isLang } from "@/lib/i18n";
import { REPO_URL, productOf } from "@/lib/site";
import { source } from "@/lib/source";

async function resolve(props: PageProps<"/[lang]/[...slug]">) {
  const { lang, slug } = await props.params;
  if (!isLang(lang)) notFound();
  const page = source.getPage(slug, lang);
  if (!page) notFound();
  return { lang, slug, page };
}

export default async function Page(props: PageProps<"/[lang]/[...slug]">) {
  const { slug, page } = await resolve(props);
  const MDX = page.data.body;
  const product = productOf(slug);
  // API reference pages (scripts/generate-api.mjs) carry their contract, preloaded here.
  const isApi = "_openapi" in page.data;
  const preloaded = isApi ? await openapi.preloadOpenAPIPage(page) : null;
  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      {/* Product accent for the whole page (app/global.css), no JavaScript needed. */}
      {product && <span hidden data-product={product} />}
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-2">{page.data.description}</DocsDescription>
      {/* For agents and for people who work with one: the page as Markdown. */}
      <div className="flex flex-row flex-wrap items-center gap-2 border-b border-fd-border pb-6">
        <MarkdownCopyButton markdownUrl={`${page.url}.md`} />
        <ViewOptionsPopover markdownUrl={`${page.url}.md`} githubUrl={`${REPO_URL}/blob/main/content/docs/${page.path}`} />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
            ...(preloaded && { OpenAPIPage: (props: Parameters<typeof APIPage>[0]) => <APIPage {...props} {...preloaded} /> }),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams("slug", "lang").filter((p) => p.slug.length > 0);
}

export async function generateMetadata(props: PageProps<"/[lang]/[...slug]">): Promise<Metadata> {
  const { page } = await resolve(props);
  return { title: page.data.title, description: page.data.description };
}
