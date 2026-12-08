import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { projectRevenue, roi } from "@/lib/calculators";

const money = (n: number) => n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Field({ id, label, value, onChange, step = "any" }: { id: string; label: string; value: string; onChange: (v: string) => void; step?: string }) {
  return <div><Label htmlFor={id}>{label}</Label><Input id={id} type="number" min="0" step={step} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} className="mt-1.5 h-11 rounded-xl" /></div>;
}

export function RevenueCalc() {
  const [v, setV] = useState({ visitors: "10000", cr: "1.5", aov: "60", target: "2.2" });
  const r = projectRevenue(Number(v.visitors), Number(v.cr), Number(v.aov), Number(v.target));
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
        <Field id="visitors" label="Monthly website visitors" value={v.visitors} onChange={(x) => setV({ ...v, visitors: x })} />
        <Field id="cr" label="Current conversion rate (%)" value={v.cr} onChange={(x) => setV({ ...v, cr: x })} />
        <Field id="aov" label="Average order value ($)" value={v.aov} onChange={(x) => setV({ ...v, aov: x })} />
        <Field id="target" label="Target conversion rate (%)" value={v.target} onChange={(x) => setV({ ...v, target: x })} />
      </div>
      <div className="rounded-3xl bg-mint p-6" aria-live="polite">
        {r ? (
          <dl className="grid grid-cols-2 gap-4">
            <div><dt className="text-sm text-muted-foreground">Current monthly revenue</dt><dd className="font-display text-2xl font-extrabold text-forest">{money(r.current)}</dd></div>
            <div><dt className="text-sm text-muted-foreground">Projected monthly revenue</dt><dd className="font-display text-2xl font-extrabold text-forest">{money(r.projected)}</dd></div>
            <div><dt className="text-sm text-muted-foreground">Monthly difference</dt><dd className="font-display text-2xl font-extrabold text-forest">{money(r.monthlyGain)}</dd></div>
            <div><dt className="text-sm text-muted-foreground">Annual difference</dt><dd className="font-display text-2xl font-extrabold text-forest">{money(r.annualGain)}</dd></div>
          </dl>
        ) : <p className="text-muted-foreground">Enter positive numbers to see a projection.</p>}
        <p className="mt-6 text-xs text-muted-foreground">Formula: visitors × conversion rate × average order value. A projection under your assumptions, not a guarantee.</p>
      </div>
    </div>
  );
}

export function RoiCalc() {
  const [rows, setRows] = useState([{ name: "Paid advertising", spend: "2000", revenue: "6000" }, { name: "Email marketing", spend: "300", revenue: "2500" }, { name: "Other", spend: "", revenue: "" }]);
  const set = (i: number, k: "spend" | "revenue", val: string) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: val } : r)));
  const total = rows.reduce((a, r) => ({ s: a.s + (Number(r.spend) || 0), v: a.v + (Number(r.revenue) || 0) }), { s: 0, v: 0 });
  const t = roi(total.s, total.v);
  return (
    <div className="overflow-x-auto rounded-3xl border border-border bg-card p-6 shadow-soft">
      <table className="w-full text-sm">
        <thead><tr className="text-left"><th className="p-2">Channel</th><th className="p-2">Spend ($)</th><th className="p-2">Attributed revenue ($)</th><th className="p-2">ROI</th><th className="p-2">ROAS</th></tr></thead>
        <tbody>
          {rows.map((r, i) => { const x = roi(Number(r.spend), Number(r.revenue)); return (
            <tr key={r.name} className="border-t border-border">
              <td className="p-2 font-semibold text-forest">{r.name}</td>
              <td className="p-2"><Input aria-label={`${r.name} spend`} type="number" min="0" value={r.spend} onChange={(e) => set(i, "spend", e.target.value)} className="h-10" /></td>
              <td className="p-2"><Input aria-label={`${r.name} revenue`} type="number" min="0" value={r.revenue} onChange={(e) => set(i, "revenue", e.target.value)} className="h-10" /></td>
              <td className="p-2">{x ? `${x.roiPct.toFixed(0)}%` : "—"}</td><td className="p-2">{x ? `${x.roas.toFixed(2)}×` : "—"}</td>
            </tr>); })}
          <tr className="border-t-2 border-forest/20 font-bold text-forest"><td className="p-2">Total</td><td className="p-2">{money(total.s)}</td><td className="p-2">{money(total.v)}</td><td className="p-2">{t ? `${t.roiPct.toFixed(0)}%` : "—"}</td><td className="p-2">{t ? `${t.roas.toFixed(2)}×` : "—"}</td></tr>
        </tbody>
      </table>
      <p className="mt-4 text-xs text-muted-foreground">ROI = (revenue − spend) ÷ spend. ROAS = revenue ÷ spend. Uses your numbers only; profit margin is not included.</p>
    </div>
  );
}
