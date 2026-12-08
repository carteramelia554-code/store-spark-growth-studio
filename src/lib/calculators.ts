export function projectRevenue(visitors: number, currentRatePct: number, aov: number, targetRatePct: number) {
  if (![visitors, currentRatePct, aov, targetRatePct].every((n) => Number.isFinite(n) && n >= 0) || visitors === 0 || aov === 0) return null;
  const current = visitors * (currentRatePct / 100) * aov;
  const projected = visitors * (targetRatePct / 100) * aov;
  return { current, projected, monthlyGain: projected - current, annualGain: (projected - current) * 12 };
}

export function roi(spend: number, revenue: number) {
  if (!Number.isFinite(spend) || !Number.isFinite(revenue) || spend <= 0 || revenue < 0) return null;
  return { roiPct: ((revenue - spend) / spend) * 100, roas: revenue / spend };
}
