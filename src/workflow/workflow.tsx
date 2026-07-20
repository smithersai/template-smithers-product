/** @jsxImportSource smithers-orchestrator */
import { createSmithers, Sequence } from "smithers-orchestrator";
import { z } from "zod/v4";

const inputSchema = z.object({
  message: z.string().describe("Input message to process"),
});

const resultSchema = z.object({
  processed: z.string(),
  length: z.number().int().nonnegative(),
});

export function createProductWorkflow(opts: { dbPath: string }) {
  const { Workflow, Task, smithers, outputs } = createSmithers(
    {
      input: inputSchema,
      result: resultSchema,
    },
    { dbPath: opts.dbPath },
  );

  return smithers((ctx) => {
    const input = ctx.input;

    return (
      <Workflow name="product">
        <Sequence>
          <Task id="process" output={outputs.result}>
            {async () => ({
              processed: input.message.toUpperCase(),
              length: input.message.length,
            })}
          </Task>
        </Sequence>
      </Workflow>
    );
  });
}
