import { describe, expect, it } from "bun:test";
import { renderWorkflow, runTask } from "smithers-orchestrator/testing";
import { inputSchema, resultSchema } from "./schemas";
import { createProductWorkflow } from "./workflow";

describe("product workflow", () => {
  const workflow = createProductWorkflow({ dbPath: ":memory:" });

  it.each([
    { message: "hello", processed: "HELLO", length: 5 },
    { message: "", processed: "", length: 0 },
    // Uppercasing ß expands to SS. Length belongs to the original input.
    { message: "Straße", processed: "STRASSE", length: 6 },
  ])("processes '$message' and keeps its original length", async ({ message, processed, length }) => {
    const input = inputSchema.parse({ message });
    const { tasks } = await renderWorkflow(workflow, { input });
    expect(tasks).toHaveLength(1);

    const result = await runTask(tasks[0]);
    expect(result).toEqual({ processed, length });
    expect(resultSchema.parse(result)).toEqual({ processed, length });
  });
});

describe("workflow schemas", () => {
  it("rejects a missing or non-string message", () => {
    expect(inputSchema.safeParse({}).success).toBe(false);
    expect(inputSchema.safeParse({ message: 123 }).success).toBe(false);
  });

  it("rejects a non-string result even when the length is valid", () => {
    expect(resultSchema.safeParse({ processed: 42, length: 2 }).success).toBe(false);
  });

  for (const length of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
    it(`rejects an invalid result length of ${length}`, () => {
      expect(resultSchema.safeParse({ processed: "HELLO", length }).success).toBe(false);
    });
  }
});
