import { openapi } from "./openapi";

// Markdown of an API reference page for llms.txt and the .md files: the generated pages
// render their endpoints in React, so their processed text has only the tag description.
// One page per tag (scripts/generate-api.mjs), so the page title is the tag name.

type Json = Record<string, unknown>;
const METHODS = ["get", "post", "put", "patch", "delete"] as const;

function resolve(doc: Json, value: unknown): Json {
  let v = value as Json;
  for (let i = 0; i < 10 && v && typeof v.$ref === "string" && v.$ref.startsWith("#/"); i++) {
    v = (v.$ref as string).slice(2).split("/").reduce<unknown>((o, k) => (o as Json)?.[k], doc) as Json;
  }
  return v ?? {};
}

const cell = (s: unknown) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n+/g, " ");

function schemaRows(doc: Json, schema: unknown): string[] {
  const s = resolve(doc, schema);
  const props = resolve(doc, s.properties) as Record<string, unknown>;
  const required = new Set((s.required as string[] | undefined) ?? []);
  return Object.entries(props ?? {}).map(([name, p]) => {
    const r = resolve(doc, p);
    const type = r.enum ? (r.enum as unknown[]).map((e) => `\`${e}\``).join(", ") : (r.type ?? (r.$ref ? "object" : ""));
    return `| \`${name}\` | ${cell(type)} | ${required.has(name) ? "yes" : "no"} | ${cell(r.description)} |`;
  });
}

export async function apiPageText(documentId: string, tag: string): Promise<string> {
  const doc = (await openapi.getSchema(documentId)).bundled as unknown as Json;
  const server = ((doc.servers as Json[] | undefined)?.[0]?.url as string | undefined) ?? "";
  const out: string[] = [`Base URL: \`${server}\``];
  for (const [path, item] of Object.entries((doc.paths as Json) ?? {})) {
    for (const method of METHODS) {
      const op = (item as Json)[method] as Json | undefined;
      if (!op || !((op.tags as string[] | undefined) ?? []).includes(tag)) continue;
      out.push(`\n## ${method.toUpperCase()} ${path}\n`);
      if (op.summary) out.push(`${op.summary}\n`);
      if (op.description) out.push(`${op.description}\n`);
      const params = [...(((item as Json).parameters as unknown[]) ?? []), ...((op.parameters as unknown[]) ?? [])].map((p) => resolve(doc, p));
      if (params.length) {
        out.push("| Parameter | In | Required | Description |\n| --- | --- | --- | --- |");
        for (const p of params) out.push(`| \`${p.name}\` | ${p.in} | ${p.required ? "yes" : "no"} | ${cell(p.description)} |`);
        out.push("");
      }
      const body = resolve(doc, op.requestBody);
      const json = ((body.content as Json | undefined)?.["application/json"] ?? Object.values((body.content as Json) ?? {})[0]) as Json | undefined;
      if (json?.schema) {
        const rows = schemaRows(doc, json.schema);
        if (rows.length) out.push("Request body:\n\n| Field | Type | Required | Description |\n| --- | --- | --- | --- |", ...rows, "");
      }
      const responses = Object.entries((op.responses as Json) ?? {});
      if (responses.length) {
        out.push("Responses:\n");
        for (const [code, r] of responses) out.push(`- \`${code}\`: ${cell(resolve(doc, r).description)}`);
      }
    }
  }
  return out.join("\n");
}
