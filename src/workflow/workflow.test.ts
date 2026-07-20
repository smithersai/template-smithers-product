import { describe, expect, it } from "bun:test";
import { z } from "zod/v4";

const inputSchema = z.object({
  message: z.string(),
});

const resultSchema = z.object({
  processed: z.string(),
  length: z.number().int().nonnegative(),
});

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

  it("rejects negative length", () => {
    const result = resultSchema.safeParse({ processed: "HELLO", length: -1 });
    expect(result.success).toBe(false);
  });
});
