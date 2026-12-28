import assert from "node:assert/strict";
import worker from "../src/server/worker.ts";

for (const [path, status, body] of [
  ["/health?probe=ready", 200, '{"ok":true}'],
  ["/unknown?path=/health", 404, '{"error":"not found"}'],
]) {
  const request = new Request("http://localhost" + path);
  const response = await worker.fetch(request, {});
  assert.equal(response.status, status);
  assert.equal(await response.text(), body);

  const iterations = 1_000;
  async function sample() {
    let matches = 0;
    const start = performance.now();
    for (let i = 0; i < iterations; i++) {
      const result = await worker.fetch(request, {});
      const text = await result.text();
      if (result.status === status && text === body) matches++;
    }
    const elapsed = performance.now() - start;
    assert.equal(matches, iterations);
    return elapsed * 1000 / iterations;
  }

  await sample();
  const samplesUs = [];
  for (let i = 0; i < 9; i++) samplesUs.push(await sample());
  const medianUs = [...samplesUs].sort((a, b) => a - b)[4];
  console.log(JSON.stringify({ bun: Bun.version, path, status, iterations, medianUs, samplesUs }));
}
