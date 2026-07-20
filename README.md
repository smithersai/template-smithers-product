# template-smithers-product

Minimal smithers-orchestrator product service skeleton deployable to Cloudflare Workers. Includes a workflow definition with JSX, a worker entry with health check, and Alchemy infrastructure-as-code.

Requires [Bun](https://bun.sh) for tests and workflow execution.

```sh
pnpm install
pnpm build
pnpm test
```

## Deploy

```sh
bun x alchemy deploy
```
