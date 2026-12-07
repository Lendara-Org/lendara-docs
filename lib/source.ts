import { docs } from "collections/server";
import { llms, loader } from "fumadocs-core/source";
import { i18n } from "./i18n";
import { openapi } from "./openapi";
import { apiPageText } from "./openapi-text";

// The site is only docs, so pages hang from the root: /es/anchor/quickstart.
export const source = loader({
  i18n,
  baseUrl: "/",
  source: docs.toFumadocsSource(),
  plugins: [openapi.loaderPlugin()],
});

/**
 * Files for agents: /llms.txt, /llms-full.txt and a .md file per page
 * (/es/anchor/quickstart.md). Each product is a section with its own llms-full.txt.
 */
export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const head = `# ${page.data.title}\n\nURL: ${page.url}\n${page.data.description ? `\n> ${page.data.description}\n` : ""}\n`;
    const body = await page.data.getText("processed");
    // API reference pages: add every endpoint of the tag from the contract.
    const preload = (page.data as { _openapi?: { preload?: string[] } })._openapi?.preload?.[0];
    return head + body + (preload ? `\n\n${await apiPageText(preload, page.data.title)}` : "");
  },
});
