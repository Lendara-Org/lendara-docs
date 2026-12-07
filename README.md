# Lendara Docs

Documentation for every Lendara product in one place: **Anchor** (local currency to USDC) and **Shield** (private
payments with audit). Spanish and English. Everything runs on Stellar testnet.

Built with [Fumadocs](https://fumadocs.dev) on Next.js 16, styled with the Lendara brand tokens.

## Run it

```bash
corepack pnpm install
corepack pnpm dev      # http://localhost:3002
```

| Check | Command |
| --- | --- |
| Lint | `corepack pnpm lint` |
| Types | `corepack pnpm typecheck` |
| Build | `corepack pnpm build` |

## Write a page

```
content/docs/<product>/<page>.mdx      Spanish (default)
content/docs/<product>/<page>.en.mdx   English
content/docs/<product>/meta.json       Sidebar order and sections (meta.en.json for English)
```

Every page has a `title` and a `description` in its frontmatter. Components you can use in MDX: `<Callout>`,
`<Steps>`/`<Step>`, `<Cards>`/`<Card>`, `<Tabs>`/`<Tab>`, code blocks with `title="file.ts"` or `tab="npm"`.

A new product is a new folder with `"root": true` in its `meta.json`.

## API reference

Generated from `openapi/<product>.yaml` (copies of each product's contract) by `scripts/generate-api.mjs`, which runs
before `dev`, `build` and `typecheck`. To update it, copy the product's new `openapi.yaml` over the old one.

## For AI agents

- `/llms.txt`: index of every page, per language (`/en/llms.txt`).
- `/llms-full.txt` and `/<lang>/<product>/llms-full.txt`: full text.
- `<page>.md`: any page as Markdown (`/en/anchor/quickstart.md`), also served when a client sends
  `Accept: text/markdown`.
