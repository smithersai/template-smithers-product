import { expect, it, mock, spyOn } from "bun:test";

it("does not announce the Worker when finalization fails", async () => {
  const failure = new Error("finalization failed");
  const finalize = mock(async () => { throw failure; });
  mock.module("alchemy", () => ({ default: async () => ({ finalize }) }));
  mock.module("alchemy/cloudflare", () => ({
    Worker: async () => ({ url: "https://worker.example" }),
  }));
  const log = spyOn(console, "log").mockImplementation(() => {});
  try {
    await expect(import("../../alchemy.run.ts")).rejects.toThrow(failure);
    expect(finalize).toHaveBeenCalledTimes(1);
    expect(log).not.toHaveBeenCalled();
  } finally {
    log.mockRestore();
  }
});
