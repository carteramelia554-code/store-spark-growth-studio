export type CheckStatus = "pass" | "warn" | "fail" | "unknown";
export type Priority = "critical" | "high" | "medium" | "low";
export type Category = "performance" | "seo" | "accessibility" | "mobile" | "shopify" | "conversion" | "marketing";

export type Check = {
  id: string;
  category: Category;
  title: string;
  status: CheckStatus;
  priority: Priority;
  evidence: string;
  explanation: string;
  recommendation: string;
  benefit: string;
};

export type CategoryScore = { category: Category; label: string; score: number | null; source: string; passed: number; total: number };

export type PageSpeed = {
  strategy: "mobile" | "desktop";
  performance: number | null;
  accessibility: number | null;
  seo: number | null;
  bestPractices: number | null;
  lcp: string | null;
  cls: string | null;
  tbt: string | null;
  inp: string | null;
  opportunities: { title: string; savings: string }[];
};

export type AuditResult = {
  url: string;
  finalUrl: string;
  fetchedAt: string;
  status: number;
  responseMs: number;
  platform: string;
  pageTitle: string | null;
  pagespeed: { status: "ok" | "not_configured" | "error"; message?: string; mobile?: PageSpeed; desktop?: PageSpeed };
  scores: CategoryScore[];
  overall: number | null;
  checks: Check[];
};

export const PRIORITY_WEIGHT: Record<Priority, number> = { critical: 4, high: 3, medium: 2, low: 1 };

// Score = weighted share of passed checks among checks we could observe; warnings count half; unknown checks are excluded.
export function scoreChecks(checks: Check[]): { score: number | null; passed: number; total: number } {
  const known = checks.filter((c) => c.status !== "unknown");
  if (known.length === 0) return { score: null, passed: 0, total: 0 };
  let got = 0;
  let max = 0;
  for (const c of known) {
    const w = PRIORITY_WEIGHT[c.priority];
    max += w;
    if (c.status === "pass") got += w;
    else if (c.status === "warn") got += w / 2;
  }
  return { score: Math.round((got / max) * 100), passed: known.filter((c) => c.status === "pass").length, total: known.length };
}
