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

  it("rejects negative length", () => {
    const result = resultSchema.safeParse({ processed: "HELLO", length: -1 });
    expect(result.success).toBe(false);
  });
});
