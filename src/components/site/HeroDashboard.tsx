import { Activity, ArrowUpRight, CheckCircle2, Gauge, Search, ShoppingCart } from "lucide-react";

const bars = [38, 52, 46, 61, 58, 72, 68, 84, 79, 92];

export function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-xl" aria-label="Illustrative dashboard using sample data">
      <div className="rounded-[1.75rem] border border-border bg-card p-5 shadow-lift">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Growth overview</p>
            <p className="font-display text-lg font-bold text-forest">yourstore.com</p>
          </div>
          <span className="rounded-full border border-warning/40 bg-warning/10 px-2.5 py-1 text-[11px] font-semibold text-foreground">Sample data</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[{ l: "Performance", v: 86, i: Gauge }, { l: "SEO health", v: 92, i: Search }, { l: "Conversion", v: 74, i: ShoppingCart }].map((m) => (
            <div key={m.l} className="rounded-2xl bg-mint p-3">
              <m.i className="size-4 text-forest" />
              <p className="mt-2 font-display text-2xl font-extrabold text-forest">{m.v}</p>
              <p className="text-[11px] text-muted-foreground">{m.l}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-border p-4">
          <div className="flex items-center justify-between text-xs"><span className="font-semibold text-forest">Website traffic trend</span><span className="text-muted-foreground">Last 10 weeks</span></div>
          <div className="mt-3 flex h-24 items-end gap-1.5">
            {bars.map((h, i) => <div key={i} className="flex-1 rounded-t-md bg-linear-to-t from-primary/50 to-primary" style={{ height: `${h}%` }} />)}
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <p className="text-xs font-semibold text-forest">Prioritized recommendations</p>
          {["Compress hero images on product pages", "Add shipping info near Add to Cart", "Launch abandoned cart email flow"].map((r, i) => (
            <div key={r} className="flex items-center gap-2 rounded-xl bg-secondary px-3 py-2 text-xs">
              <span className={`size-2 rounded-full ${i === 0 ? "bg-destructive" : i === 1 ? "bg-warning" : "bg-primary"}`} />{r}
            </div>
          ))}
        </div>
      </div>
      <div className="animate-floaty absolute -left-6 top-24 hidden rounded-2xl border border-border bg-card p-3 shadow-lift sm:block">
        <div className="flex items-center gap-2"><Activity className="size-4 text-forest" /><span className="text-xs font-semibold">Customer retention</span></div>
        <p className="mt-1 font-display text-xl font-extrabold text-forest">+18% <span className="text-[10px] font-medium text-muted-foreground">sample</span></p>
      </div>
      <div className="animate-floaty absolute -right-4 bottom-16 hidden rounded-2xl border border-border bg-card p-3 shadow-lift [animation-delay:1.5s] sm:block">
        <div className="flex items-center gap-2"><ArrowUpRight className="size-4 text-forest" /><span className="text-xs font-semibold">Marketing ROAS</span></div>
        <p className="mt-1 font-display text-xl font-extrabold text-forest">3.4× <span className="text-[10px] font-medium text-muted-foreground">sample</span></p>
        <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground"><CheckCircle2 className="size-3 text-primary" /> Illustrative only</p>
      </div>
    </div>
  );
}
