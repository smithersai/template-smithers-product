import type { Env } from "./env";

export function createWorker() {
  return {
    async fetch(request: Request, _env: Env): Promise<Response> {
      const url = new URL(request.url);

      if (url.pathname === "/health") {
        return Response.json({ ok: true });
      }

      return Response.json(
        { error: "not found" },
        { status: 404 },
      );
    },
  };
}

export default createWorker();
