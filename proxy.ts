import { NextResponse, type NextRequest } from "next/server";
import { createI18nMiddleware } from "fumadocs-core/i18n/middleware";
import { isMarkdownPreferred } from "fumadocs-core/negotiation";
import { i18n } from "@/lib/i18n";

const i18nProxy = createI18nMiddleware(i18n);

// Next 16 proxy: files for agents first (llms.txt, page.md, or an agent that asks for
// Markdown), then the locale prefix (/ → /es or /en from the browser's language).
export default function proxy(request: NextRequest, event: Parameters<typeof i18nProxy>[1]) {
  const { pathname } = request.nextUrl;
  const isAgentFile = /^\/llms(-full)?\.txt$/.test(pathname) || /\/llms(-full)?\.txt$/.test(pathname) || pathname.endsWith(".md");
  if (isAgentFile) return NextResponse.rewrite(new URL(`/api/llms${pathname}`, request.nextUrl));
  if (isMarkdownPreferred(request) && /^\/(es|en)\/.+/.test(pathname)) {
    return NextResponse.rewrite(new URL(`/api/llms${pathname}.md`, request.nextUrl), { headers: { Vary: "Accept" } });
  }
  return i18nProxy(request, event);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
