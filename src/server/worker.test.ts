import { describe, expect, it } from "bun:test";
import { createWorker } from "./worker";

describe("worker", () => {
  const worker = createWorker();

  it("returns health check", async () => {
    const req = new Request("http://localhost/health");
    const res = await worker.fetch(req, {});
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ ok: true });
  });

  it.each(["/", "/unknown"])("returns 404 for %s", async (path) => {
    const req = new Request(`http://localhost${path}`);
    const res = await worker.fetch(req, {});
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "not found" });
  });
});
