# AGENTS.md — Lendara Docs

> Reglas para el equipo y sus asistentes de IA. Con el equipo, en **español**; código, commits y PRs en **inglés**.
> Las reglas generales (Git, PRs, seguridad, marca) son las de `lendara-monorepo/AGENTS.md`; acá va lo propio de las docs.

## Qué es

Un solo sitio de documentación con un espacio por producto (decisión del 2026-12-05, `lendara-monorepo/docs/docs-platform.md`).
Fumadocs 16 sobre Next.js 16 (App Router, `proxy.ts`), Tailwind 4, MDX. Sin servicios externos: la búsqueda es local.

## Estructura

- `content/docs/<producto>/` con `"root": true` en `meta.json`: cada producto es una pestaña con su barra lateral.
- Español es el idioma por defecto (`pagina.mdx`); inglés en `pagina.en.mdx`. **Toda página existe en los dos idiomas.**
- Secciones de la barra lateral, iguales en todos los productos: Empezar, Conceptos/Guías, Referencia, Recursos.
- `app/[lang]/(home)`: inicio (elegir producto). `app/[lang]/[...slug]`: páginas de docs.
- `proxy.ts`: archivos para agentes (`llms.txt`, `.md`, `Accept: text/markdown`) y luego el prefijo de idioma.

## Estilo de escritura (como Stripe)

- Claro y corto: una idea por párrafo, el código antes que la explicación larga, tablas para datos exactos.
- Cada página abre con qué logra el lector (la `description`) y termina con el siguiente paso (`<Cards>`).
- Tuteo, español neutro. Nada que no se pueda verificar (AGENTS.md §1 del monorepo).
- `<Callout type="warn">` solo para lo que rompe una integración; no más de uno por página si se puede.

## Diagramas

- Bloques ` ```mermaid ` en el MDX: el plugin `remarkMdxMermaid` (`source.config.ts`) los convierte en `<Mermaid>`
  (`components/mermaid.tsx`), que dibuja en el navegador con los colores y la tipografía de Lendara.
- `mermaid` solo se descarga en las páginas que tienen un diagrama; mientras carga (o si falla) se ve el código.
- `securityLevel: "strict"`: el texto del diagrama no puede meter HTML ni scripts en la página.
- No se renderiza a SVG al compilar porque exigiría un navegador headless (Playwright/Puppeteer) en el build.

## Referencia de API

- `openapi/anchor.yaml` y `openapi/shield.yaml` son **copias literales** del `openapi.yaml` de cada producto (la fuente
  de verdad vive en su repo). Cuando cambia el contrato, copia el archivo de nuevo; no lo edites acá.
- `scripts/generate-api.mjs` (corre en `dev`, `build` y `typecheck`) agrega el servidor público del sandbox, saca los
  endpoints internos (el tag `Widget` de Anchor) y genera una página por tag en `content/docs/<producto>/api/`, en los
  dos idiomas. Esas páginas están en `.gitignore`: no las edites a mano. El orden del menú está en `PRODUCTS.order`.
- La referencia es de solo lectura: sin "probar" en el navegador, para que nadie pegue una API key en las docs.
- Las descripciones de los endpoints quedan en inglés (son las del contrato); las etiquetas de la interfaz, traducidas.
- Para agentes, el `.md` de cada página de referencia lista todos los endpoints (`lib/openapi-text.ts`).

## Marca

- `app/design-tokens.css` es copia literal del de Shield (como en `apps/web`). No uses colores sueltos.
- El acento del producto (`--color-fd-primary`) lo pone `<span data-product>` en cada página (`app/global.css`):
  Anchor vino, Shield crimson.
- Dos momentos animados en el inicio, los dos con `prefers-reduced-motion`: las tarjetas al cargar, y el
  fondo del hero (`.home-scene`), que deriva lento como el `.payment-mesh` de Shield.
- Referencias en Penpot: página "Docs · Escritorio".

## Seguridad

- Sitio sin secretos: `.env.example` solo tiene la URL pública. Ejemplos con `lnd_test_…`, nunca keys reales.
- Headers de seguridad en `next.config.mjs` (`X-Frame-Options: DENY`, `nosniff`, etc.). Sin scripts de terceros.

## Verificar antes de entregar

`corepack pnpm lint`, `corepack pnpm typecheck`, `corepack pnpm build`, y mirar en el navegador a 1440 y 390 px.

## Pendiente

- En Shield migrado, la primera frase repite la `description`: editarla a mano página por página.
- Deploy (Vercel, proyecto `lendara-docs`) y redirecciones desde `/docs` de Anchor y desde GitBook.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
