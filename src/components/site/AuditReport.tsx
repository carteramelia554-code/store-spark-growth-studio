import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, CircleHelp, Download, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AuditResult, Check, Priority } from "@/lib/analyzer-types";

const tone = (s: number | null) => (s == null ? "text-muted-foreground" : s >= 80 ? "text-forest" : s >= 50 ? "text-warning" : "text-destructive");

function Ring({ value, label, size = 120 }: { value: number | null; label: string; size?: number }) {
  const r = size / 2 - 8; const c = 2 * Math.PI * r; const pct = value ?? 0;
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label}: ${value ?? "unknown"}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--mint)" strokeWidth="10" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--primary)" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
        <text x="50%" y="52%" textAnchor="middle" dominantBaseline="middle" className="fill-forest font-display text-2xl font-extrabold">{value ?? "—"}</text>
      </svg>
      <span className="mt-1 text-sm font-semibold text-forest">{label}</span>
    </div>
  );
}

const groups: { key: Priority | "passed"; label: string }[] = [
  { key: "critical", label: "Critical" }, { key: "high", label: "High priority" }, { key: "medium", label: "Medium priority" }, { key: "low", label: "Low priority" }, { key: "passed", label: "Passed checks" },
];

function Finding({ c }: { c: Check }) {
  const Icon = c.status === "pass" ? CheckCircle2 : c.status === "fail" ? XCircle : c.status === "warn" ? AlertTriangle : CircleHelp;
  const col = c.status === "pass" ? "text-primary" : c.status === "fail" ? "text-destructive" : c.status === "warn" ? "text-warning" : "text-muted-foreground";
  return (
    <details className="group rounded-2xl border border-border bg-card p-4 shadow-soft [&_summary::-webkit-details-marker]:hidden" open={c.status === "fail" && c.priority === "critical"}>
      <summary className="flex cursor-pointer items-start gap-3">
        <Icon className={`mt-0.5 size-5 shrink-0 ${col}`} />
        <div className="min-w-0 flex-1"><p className="font-semibold text-forest">{c.title}</p><p className="truncate text-sm text-muted-foreground">{c.evidence}</p></div>
        <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-xs capitalize">{c.category}</span>
      </summary>
      <dl className="mt-4 grid gap-3 pl-8 text-sm">
        <div><dt className="font-semibold text-forest">Evidence</dt><dd className="text-muted-foreground">{c.evidence}</dd></div>
        <div><dt className="font-semibold text-forest">Why it matters</dt><dd className="text-muted-foreground">{c.explanation}</dd></div>
        {c.status !== "pass" && <div><dt className="font-semibold text-forest">Recommended action</dt><dd className="text-muted-foreground">{c.recommendation}</dd></div>}
        {c.status !== "pass" && c.benefit !== "—" && <div><dt className="font-semibold text-forest">Expected benefit</dt><dd className="text-muted-foreground">{c.benefit} (results vary and are not guaranteed)</dd></div>}
      </dl>
    </details>
  );
}

export function AuditReport({ r, focus = "all" }: { r: AuditResult; focus?: string }) {
  const catMap: Record<string, string[]> = { seo: ["seo", "accessibility"], shopify: ["shopify", "conversion"], conversion: ["conversion"], marketing: ["marketing"] };
  const cats = catMap[focus];
  const checks = cats ? r.checks.filter((c) => cats.includes(c.category)) : r.checks;
  const scores = cats ? r.scores.filter((s) => cats.includes(s.category)) : r.scores;
  const issues = checks.filter((c) => c.status === "fail" || c.status === "warn");
  return (
    <div className="space-y-8" id="audit-report">
      <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-lift sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <Ring value={r.overall} label="Overall health" size={150} />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-2xl font-extrabold text-forest">{r.pageTitle ?? r.finalUrl}</h2>
            <p className="truncate text-sm text-muted-foreground">{r.finalUrl}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-mint px-3 py-1 font-semibold text-forest">Platform: {r.platform}</span>
              <span className="rounded-full bg-secondary px-3 py-1">HTTP {r.status}</span>
              <span className="rounded-full bg-secondary px-3 py-1">Scanned {new Date(r.fetchedAt).toLocaleString()}</span>
              <span className="rounded-full bg-secondary px-3 py-1">{issues.length} issues · {checks.filter((c) => c.status === "pass").length} passed</span>
            </div>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {scores.map((s) => (
            <div key={s.category} className="rounded-2xl bg-secondary p-3 text-center">
              <p className={`font-display text-3xl font-extrabold ${tone(s.score)}`}>{s.score ?? "—"}</p>
              <p className="text-xs font-semibold text-forest">{s.label}</p>
            </div>
          ))}
        </div>
        <details className="mt-6 rounded-2xl bg-mint p-4 text-sm">
          <summary className="cursor-pointer font-semibold text-forest">How these scores are calculated</summary>
          <ul className="mt-3 space-y-1 text-muted-foreground">
            {scores.map((s) => <li key={s.category}><strong className="text-forest">{s.label}:</strong> {s.source}{s.total ? ` (${s.passed}/${s.total} passed)` : ""}.</li>)}
            <li>Check weights: critical 4, high 3, medium 2, low 1. Warnings earn half credit. Checks marked Unknown are excluded. The overall score is the average of the available category scores.</li>
          </ul>
        </details>
      </div>

      <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-soft">
        <h3 className="text-lg font-bold text-forest">Performance (Google PageSpeed Insights)</h3>
        {r.pagespeed.status === "ok" ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[r.pagespeed.mobile, r.pagespeed.desktop].map((p) => p && (
              <div key={p.strategy} className="rounded-2xl bg-secondary p-4">
                <p className="font-semibold capitalize text-forest">{p.strategy}: {p.performance ?? "—"}/100</p>
                <ul className="mt-2 grid grid-cols-2 gap-1 text-sm text-muted-foreground">
                  <li>LCP: {p.lcp ?? "Unknown"}</li><li>CLS: {p.cls ?? "Unknown"}</li><li>TBT: {p.tbt ?? "Unknown"}</li><li>INP: {p.inp ?? "Not enough field data"}</li>
                </ul>
                {p.opportunities.length > 0 && <ul className="mt-3 space-y-1 text-sm">{p.opportunities.map((o) => <li key={o.title}>• {o.title} <span className="text-muted-foreground">(~{o.savings})</span></li>)}</ul>}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">{r.pagespeed.status === "not_configured" ? "Configuration required: " : ""}{r.pagespeed.message} Core Web Vitals (LCP, CLS, INP) are shown as Unknown until it is available. Other checks below use real data collected from the page.</p>
        )}
      </div>

      {groups.map((g) => {
        const list = g.key === "passed" ? checks.filter((c) => c.status === "pass") : checks.filter((c) => c.status !== "pass" && c.priority === g.key && c.status !== "unknown");
        if (!list.length) return null;
        return (
          <section key={g.key}>
            <h3 className="mb-3 text-lg font-bold text-forest">{g.label} <span className="text-muted-foreground">({list.length})</span></h3>
            <div className="space-y-3">{list.map((c) => <Finding key={c.id} c={c} />)}</div>
          </section>
        );
      })}
      {checks.some((c) => c.status === "unknown") && (
        <section>
          <h3 className="mb-3 text-lg font-bold text-forest">Unknown / Requires Account Access</h3>
          <div className="space-y-3">{checks.filter((c) => c.status === "unknown").map((c) => <Finding key={c.id} c={c} />)}</div>
        </section>
      )}

      <div className="no-print flex flex-wrap gap-3 rounded-[1.75rem] bg-mint p-6">
        <Button className="rounded-full font-semibold" onClick={() => window.print()}><Download /> Download Audit Report</Button>
        <Button asChild variant="outline" className="rounded-full bg-background"><Link to="/free-audit" search={{ url: r.finalUrl }}>Request Professional Audit</Link></Button>
        <Button asChild variant="outline" className="rounded-full bg-background"><Link to="/contact" search={{ service: "Website Audit & Conversion Rate Optimization" }}>Get Help Fixing These Issues</Link></Button>
        <Button asChild variant="outline" className="rounded-full bg-background"><Link to="/contact" search={{ service: "Strategy consultation" }}>Book a Strategy Consultation</Link></Button>
      </div>
    </div>
  );
}
