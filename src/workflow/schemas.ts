import { z } from "zod/v4";

export const inputSchema = z.object({
  message: z.string().describe("Input message to process"),
});

export const resultSchema = z.object({
  processed: z.string(),
  length: z.number().int().nonnegative(),
});
