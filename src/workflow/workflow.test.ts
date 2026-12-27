import { describe, expect, it } from "bun:test";
import { inputSchema, resultSchema } from "./schemas";

describe("workflow schemas", () => {
  it("validates input", () => {
    const result = inputSchema.safeParse({ message: "hello" });
    expect(result.success).toBe(true);
  });

  it("rejects invalid input", () => {
    const result = inputSchema.safeParse({ message: 123 });
    expect(result.success).toBe(false);
  });

  it("validates output", () => {
    const result = resultSchema.safeParse({ processed: "HELLO", length: 5 });
    expect(result.success).toBe(true);
  });

  it("accepts zero length for an empty result", () => {
    expect(resultSchema.safeParse({ processed: "", length: 0 }).success).toBe(true);
  });

  for (const length of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
    it(`rejects an invalid result length of ${length}`, () => {
      const result = resultSchema.safeParse({ processed: "HELLO", length });
      expect(result.success).toBe(false);
    });
  }
});
