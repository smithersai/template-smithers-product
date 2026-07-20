import alchemy from "alchemy";
import { Worker } from "alchemy/cloudflare";

const app = await alchemy("template-smithers-product");

export const worker = await Worker("template-smithers-product", {
  entrypoint: "src/server/worker.ts",
  compatibilityDate: "2025-05-01",
  url: true,
  adopt: true,
  bindings: {},
});

console.log(`deployed → ${worker.url ?? "(no workers.dev url)"}`);

await app.finalize();
