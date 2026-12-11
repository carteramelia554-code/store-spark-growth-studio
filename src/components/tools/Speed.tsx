import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { pageSpeed } from "@/lib/pagespeed.functions";

export function SpeedCheck() {
  const [url, setUrl] = useState("");
  const fn = useServerFn(pageSpeed);
  const m = useMutation({ mutationFn: () => fn({ data: { url } }) });
  const d = m.data;
  return (
    <div>
      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); m.mutate(); }}>
        <Input aria-label="Website URL" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourstore.com" className="h-12 rounded-full" required />
        <Button type="submit" disabled={m.isPending} className="h-12 rounded-full font-semibold">{m.isPending && <Loader2 className="animate-spin" />} Check speed</Button>
      </form>
      {m.isPending && <p className="mt-6 text-muted-foreground">Running Google PageSpeed Insights on mobile and desktop — this usually takes 20–50 seconds.</p>}
      {d && !d.ok && <div role="alert" className="mt-6 rounded-2xl border border-dashed border-border bg-secondary p-5 text-sm">{d.error}</div>}
      {d?.ok && (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {d.results.map((p) => (
            <div key={p.strategy} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <p className="text-sm font-semibold capitalize text-muted-foreground">{p.strategy}</p>
              <p className="font-display text-5xl font-extrabold text-forest">{p.performance ?? "—"}</p>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <li>LCP: {p.lcp ?? "Unknown"}</li><li>CLS: {p.cls ?? "Unknown"}</li><li>TBT: {p.tbt ?? "Unknown"}</li><li>INP: {p.inp ?? "Not enough field data"}</li>
                <li>Accessibility: {p.accessibility ?? "—"}</li><li>SEO: {p.seo ?? "—"}</li>
              </ul>
              {p.opportunities.length > 0 && <ul className="mt-4 space-y-1 text-sm">{p.opportunities.map((o) => <li key={o.title}>• {o.title} (~{o.savings})</li>)}</ul>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
