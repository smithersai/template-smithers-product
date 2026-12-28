# Smithers product starter

This starter pairs a Cloudflare Worker with a separate Bun workflow. The Worker serves a health check. The workflow accepts a message and returns its uppercase text and original length. The Worker does not start the workflow.

## Run locally

Use Node.js 22 or later, pnpm 10 and Bun 1.3 or later. From the project root, run

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

The build checks TypeScript without emitting files. The tests exercise the HTTP routes and the workflow input and output schemas. They need no Cloudflare account.

Try the Worker directly in Bun, without starting a server.

```sh
bun -e 'import worker from "./src/server/worker.ts"; const res = await worker.fetch(new Request("http://localhost/health"), {}); console.log(res.status, await res.text())'
```

Expect `200 {"ok":true}`. A request to `/` returns `404 {"error":"not found"}`. Use `/health` for monitoring.

To change the workflow, start with [createProductWorkflow](src/workflow/workflow.tsx). Its `dbPath` option names the local SQLite database used by the Bun runner.

## Deploy the Worker

Sign in to the intended Cloudflare account through Alchemy. Before deploying, choose unique names for the application and Worker in [alchemy.run.ts](alchemy.run.ts). The template enables `adopt`, which can bring an existing Worker with the same name under this application's management.

```sh
pnpm deploy
```

Wait for the command to exit successfully. It prints the Worker URL after Alchemy finalizes the deployment. Append `/health` to that URL and check for the same JSON response. If the command prints `(no workers.dev url)`, check the account's workers.dev settings before retrying.

To remove a disposable deployment, verify the account and names again and run `pnpm destroy`. Only do this for resources you intend to delete.

## Worker benchmark

Run `bun run bench` to measure the local Worker handler on a health probe
and a missing route. It uses prebuilt GET requests, consumes each response
and verifies its status and body. Each JSON line reports nine warm batches
and the median in microseconds per request. Compare on the same machine
and Bun version. These timings exclude networking, deployment and workflow
execution.
