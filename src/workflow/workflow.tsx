/** @jsxImportSource smithers-orchestrator */
import { createSmithers, Sequence } from "smithers-orchestrator";
import { inputSchema, resultSchema } from "./schemas";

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
