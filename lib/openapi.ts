import { createOpenAPI } from "fumadocs-openapi/server";

// The contracts as scripts/generate-api.mjs leaves them (copies + the public server).
// The keys are the `document` IDs the generated pages point to.
export const openapi = createOpenAPI({
  input: ["./.openapi/anchor.yaml", "./.openapi/shield.yaml"],
});
