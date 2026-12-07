// Generates the API reference pages from the products' OpenAPI contracts.
//
// openapi/<product>.yaml are literal copies of each product's openapi.yaml (the source of
// truth lives in the product repo). This script adds the public sandbox server, drops the
// endpoints that are internal to a product, and writes one MDX page per tag in both
// languages: content/docs/<product>/api/<tag>.mdx and .en.mdx. The reference is in
// English in both, like the contracts.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { generateFiles } from "fumadocs-openapi";
import { createOpenAPI } from "fumadocs-openapi/server";

// `order`: sidebar order of the generated pages (file names), most used first.
const PRODUCTS = {
  anchor: { server: "https://lendaraweb-production.up.railway.app", internalTags: ["Widget"], order: ["lendara-api", "sep-24", "sep-10", "sep-1"] },
  shield: { server: "https://lendara-shield.duckdns.org", internalTags: [], order: ["onboarding", "intents", "audit", "asp", "service"] },
};

await mkdir(".openapi", { recursive: true });

for (const [product, { server, internalTags, order }] of Object.entries(PRODUCTS)) {
  const text = await readFile(`openapi/${product}.yaml`, "utf8");
  const withServer = text.replace(/^servers:\n/m, `servers:\n  - url: ${server}\n    description: Sandbox (Stellar testnet)\n`);
  await writeFile(`.openapi/${product}.yaml`, withServer);

  const out = `content/docs/${product}/api`;
  await rm(out, { recursive: true, force: true });
  await generateFiles({
    input: createOpenAPI({ input: [`./.openapi/${product}.yaml`] }),
    output: out,
    per: "tag",
    includeDescription: true,
    // Keep the tag name as written in the contract ("SEP-24", not "SEP 24").
    frontmatter: (title, description, ctx) => (ctx.type === "tag" ? { title: ctx.tag.name, description } : { title, description }),
    beforeWrite(files) {
      const keep = files.filter((f) => !internalTags.some((t) => f.path.toLowerCase().includes(t.toLowerCase())));
      files.splice(0, files.length, ...keep, ...keep.map((f) => ({ ...f, path: f.path.replace(/\.mdx$/, ".en.mdx") })));
    },
  });
  const titles = { es: "Referencia de API", en: "API reference" };
  for (const [lang, file] of [["es", "meta.json"], ["en", "meta.en.json"]]) {
    await writeFile(`${out}/${file}`, JSON.stringify({ title: titles[lang], pages: order }, null, 2) + "\n");
  }
  console.log(`[api] ${product} → ${out}`);
}
