import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Local search (Orama): the index is built from the content, no external service or key.
export const { GET } = createFromSource(source);
