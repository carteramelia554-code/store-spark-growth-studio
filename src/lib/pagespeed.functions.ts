import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { PageSpeed } from "./analyzer-types";

export const pageSpeed = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ url: z.string().trim().min(3).max(500) }).parse(d))
  .handler(async ({ data }): Promise<{ ok: true; results: PageSpeed[] } | { ok: false; error: string }> => {
    const key = process.env["PAGESPEED_API_KEY"];
    if (!key) return { ok: false, error: "Configuration required: Google PageSpeed Insights has not been connected yet, so real speed data isn't available." };
    const { normalizeUrl, FetchBlockedError } = await import("./safe-fetch.server");
    const { runPageSpeed } = await import("./analyzer.server");
    let u: URL;
    try { u = normalizeUrl(data.url); } catch (e) { return { ok: false, error: e instanceof FetchBlockedError ? e.message : "That doesn't look like a valid website address." }; }
    const r = await Promise.allSettled([runPageSpeed(u.toString(), "mobile", key), runPageSpeed(u.toString(), "desktop", key)]);
    const results = r.flatMap((x) => (x.status === "fulfilled" ? [x.value] : []));
    if (!results.length) return { ok: false, error: "Google PageSpeed Insights couldn't test this page right now. Please try again shortly." };
    return { ok: true, results };
  });
