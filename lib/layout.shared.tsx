import { openapiTranslations } from "fumadocs-openapi/i18n";
import { uiTranslations } from "fumadocs-ui/i18n";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { Isotipo } from "@/components/isotipo";
import { i18n, type Lang } from "./i18n";
import { ANCHOR_DASHBOARD_URL, REPO_URL, SHIELD_APP_URL } from "./site";

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .extend(openapiTranslations())
  .add({
    // Spanish for every piece of interface text (fumadocs-ui ships English only).
    es: {
      displayName: "Español",
      "Choose a language(language switcher)": "Elige un idioma",
      "Copied Markdown(page actions)": "Markdown copiado",
      "Copy Markdown(page actions)": "Copiar Markdown",
      "Edit on GitHub(edit page)": "Editar en GitHub",
      "Hide Sidebar(sidebar)": "Ocultar menú",
      "Show Sidebar(sidebar)": "Mostrar menú",
      "Last updated on(page footer)": "Actualizado el",
      "Layout Tab(layout tab trigger)": "Producto",
      "Next Page(pagination)": "Siguiente",
      "Previous Page(pagination)": "Anterior",
      "No Headings(table of contents)": "Sin secciones",
      "No results found(search dialog)": "Sin resultados",
      "On this page(table of contents)": "En esta página",
      "Open in ChatGPT(page actions)": "Abrir en ChatGPT",
      "Open in Claude(page actions)": "Abrir en Claude",
      "Open in Cursor(page actions)": "Abrir en Cursor",
      "Open in GitHub(page actions)": "Ver en GitHub",
      "Open in Scira AI(page actions)": "Abrir en Scira AI",
      "Open(page actions)": "Abrir",
      "View as Markdown(page actions)": "Ver como Markdown",
      "Search failed(search dialog)": "La búsqueda falló",
      "Search(search dialog)": "Buscar",
      "Search(search trigger)": "Buscar",
      "Skip to Content(skip link)": "Saltar al contenido",
      "Table of Contents(inline table of contents)": "Índice",
      "Parameters(type table)": "Parámetros",
      "Returns(type table)": "Devuelve",
      "Type(type table)": "Tipo",
      "Default(type table)": "Por defecto",
      "Prop(type table)": "Propiedad",
      // API reference (fumadocs-openapi). The endpoint descriptions stay in English, like the contracts.
      "Authorization(operation page)": "Autorización",
      "Authorization(security scheme)": "Autorización",
      "Request Body(operation page)": "Cuerpo de la solicitud",
      "Response Body(operation page)": "Cuerpo de la respuesta",
      "Query Parameters(operation page)": "Parámetros de consulta",
      "Path Parameters(operation page)": "Parámetros de ruta",
      "Header Parameters(operation page)": "Parámetros de encabezado",
      "Cookie Parameters(operation page)": "Parámetros de cookie",
      "Example Request(operation page)": "Ejemplo de solicitud",
      "Example Requests(operation page)": "Ejemplos de solicitud",
      "Example request(operation page)": "Ejemplo de solicitud",
      "Example Response(operation page)": "Ejemplo de respuesta",
      "Example(operation page)": "Ejemplo",
      "Response status(operation page)": "Estado de la respuesta",
      "Media type(operation page)": "Tipo de contenido",
      "Code language(operation page)": "Lenguaje",
      "Schema(operation page)": "Esquema",
      "Security scheme(operation page)": "Esquema de seguridad",
      "Deprecated(operation page)": "Obsoleto",
      "Deprecated(security scheme)": "Obsoleto",
      "Default(operation page)": "Por defecto",
      "Empty(operation page)": "Vacío",
      "Close(operation page)": "Cerrar",
      "Callbacks(operation page)": "Callbacks",
      "Scope(security scheme)": "Alcance",
      "Properties(schema UI)": "Propiedades",
      "Default(schema UI)": "Por defecto",
      "Deprecated(schema UI)": "Obsoleto",
      "Example(schema UI)": "Ejemplo",
      "Format(schema UI)": "Formato",
      "Items(schema UI)": "Elementos",
      "Length(schema UI)": "Longitud",
      "Range(schema UI)": "Rango",
      "Match(schema UI)": "Patrón",
      "Filter Properties(schema UI)": "Filtrar propiedades",
      "No property matching(schema UI)": "Ninguna propiedad coincide",
      "Schema variant(schema UI)": "Variante del esquema",
    },
    en: {
      displayName: "English",
    },
  });

const COPY = {
  es: { anchor: "Dashboard de Anchor", shield: "App de Shield" },
  en: { anchor: "Anchor dashboard", shield: "Shield app" },
} satisfies Record<Lang, Record<string, string>>;

/** The Lendara product header, with "Docs" as the product (Penpot "Docs · Escritorio"). */
export function baseOptions(lang: Lang): BaseLayoutProps {
  return {
    nav: {
      url: `/${lang}`,
      title: (
        <span className="flex items-center gap-2.5">
          <Isotipo className="h-7 w-auto text-crimson" />
          <span className="font-display text-xl font-semibold text-ink">Lendara</span>
          <span aria-hidden className="h-4 w-px bg-line" />
          <span className="text-base font-semibold text-ink">Docs</span>
        </span>
      ),
    },
    // Lendara is a light brand: no dark mode toggle.
    themeSwitch: { enabled: false },
    githubUrl: REPO_URL,
    links: [
      { text: COPY[lang].anchor, url: ANCHOR_DASHBOARD_URL, external: true },
      { text: COPY[lang].shield, url: SHIELD_APP_URL, external: true },
    ],
  };
}
