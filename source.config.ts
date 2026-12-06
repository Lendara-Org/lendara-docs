import { remarkMdxMermaid } from "fumadocs-core/mdx-plugins/remark-mdx-mermaid";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";

// One collection for every product: content/docs/<product>/<page>.mdx (Spanish) and
// <page>.en.mdx (English). Each product folder is a root folder, so it gets its own
// sidebar and a tab in the product switcher.
export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    // Keeps the processed Markdown of every page for llms.txt and the .md files.
    postprocess: { includeProcessedMarkdown: true },
  },
});

export default defineConfig({
  mdxOptions: {
    // ```mermaid blocks become <Mermaid chart="…" /> (components/mermaid.tsx).
    remarkPlugins: (v) => [...v, remarkMdxMermaid],
  },
});
