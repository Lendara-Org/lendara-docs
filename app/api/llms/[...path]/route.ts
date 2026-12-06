import { docsLlms } from "@/lib/source";

// Serves /llms.txt, /llms-full.txt, /<lang>/llms(-full).txt (one language) and
// /<lang>/<page>.md, rewritten here by proxy.ts.
export async function GET(_req: Request, { params }: RouteContext<"/api/llms/[...path]">) {
  const { path } = await params;
  const url = `/${path.join("/")}`;
  const perLang = /^\/(es|en)(\/llms(?:-full)?\.txt)$/.exec(url);
  const res = perLang ? await docsLlms.serve(perLang[2]!, perLang[1]) : await docsLlms.serve(url);
  return res ?? new Response("Not found", { status: 404 });
}
