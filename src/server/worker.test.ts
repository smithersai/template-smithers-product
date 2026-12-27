import { describe, expect, it } from "bun:test";
import { createWorker } from "./worker";

describe("worker", () => {
  const worker = createWorker();

  async function request(path: string) {
    const response = await worker.fetch(new Request(`http://localhost${path}`), {});
    expect(response.headers.get("content-type")?.split(";")[0]).toBe("application/json");
    return { status: response.status, body: await response.json() };
  }

  it.each(["/health", "/health?probe=ready"])("returns health for %s", async (path) => {
    expect(await request(path)).toEqual({ status: 200, body: { ok: true } });
  });

  it.each(["/", "/unknown", "/health/extra", "/unknown?path=/health"])(
    "returns 404 for %s",
    async (path) => {
      expect(await request(path)).toEqual({ status: 404, body: { error: "not found" } });
    },
  );
});
