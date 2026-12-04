import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { AuditResult } from "./analyzer-types";

export type AnalyzeResponse = { ok: true; result: AuditResult } | { ok: false; error: string };

export const analyzeSite = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ url: z.string().trim().min(3).max(500) }).parse(d))
  .handler(async ({ data }): Promise<AnalyzeResponse> => {
    const { analyzeWebsite } = await import("./analyzer.server");
    const { FetchBlockedError } = await import("./safe-fetch.server");
    try {
      const result = await analyzeWebsite(data.url);
      if (result.status >= 400) return { ok: false, error: `The website responded with status ${result.status}, so it couldn't be analyzed. It may block automated visits.` };
      return { ok: true, result };
    } catch (e) {
      if (e instanceof FetchBlockedError) return { ok: false, error: e.message };
      if (e instanceof TypeError && /Invalid URL/i.test(e.message)) return { ok: false, error: "That doesn't look like a valid website address." };
      console.error("analyze failed", e);
      return { ok: false, error: "We couldn't reach that website. It may be offline, too slow, or blocking automated visits." };
    }
  });
