import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, ScanSearch } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuditReport } from "@/components/site/AuditReport";
import { analyzeSite } from "@/lib/analyzer.functions";

export function Analyzer({ initialUrl = "", focus = "all" }: { initialUrl?: string; focus?: string }) {
  const [url, setUrl] = useState(initialUrl);
  const fn = useServerFn(analyzeSite);
  const m = useMutation({ mutationFn: (u: string) => fn({ data: { url: u } }) });
  const started = useRef(false);
  useEffect(() => { if (initialUrl && !started.current) { started.current = true; m.mutate(initialUrl); } }, [initialUrl, m]);
  return (
    <div>
      <form className="no-print flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (url.trim()) m.mutate(url.trim()); }}>
        <label htmlFor="analyze-url" className="sr-only">Website URL</label>
        <Input id="analyze-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourstore.com" className="h-14 rounded-full px-6 text-base" required />
        <Button type="submit" size="lg" disabled={m.isPending} className="h-14 rounded-full px-8 font-semibold">{m.isPending ? <Loader2 className="animate-spin" /> : <ScanSearch />} Analyze My Website</Button>
      </form>
      <div className="mt-10" aria-live="polite">
        {m.isPending && <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-soft"><Loader2 className="mx-auto size-8 animate-spin text-primary" /><p className="mt-4 font-semibold text-forest">Scanning the website…</p><p className="text-sm text-muted-foreground">Fetching the page, robots.txt, sitemap and a sample of links. This can take up to a minute.</p></div>}
        {m.data && !m.data.ok && <div role="alert" className="rounded-3xl border border-destructive/30 bg-destructive/5 p-6 text-destructive">{m.data.error}</div>}
        {m.isError && <div role="alert" className="rounded-3xl border border-destructive/30 bg-destructive/5 p-6 text-destructive">The analysis service is unavailable right now. Please try again.</div>}
        {m.data?.ok && <AuditReport r={m.data.result} focus={focus} />}
      </div>
    </div>
  );
}

export function Competitor() {
  const [a, setA] = useState(""); const [b, setB] = useState("");
  const fn = useServerFn(analyzeSite);
  const m = useMutation({ mutationFn: async () => Promise.all([fn({ data: { url: a } }), fn({ data: { url: b } })]) });
  const res = m.data;
  return (
    <div>
      <form className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); m.mutate(); }}>
        <Input aria-label="Your website" value={a} onChange={(e) => setA(e.target.value)} placeholder="https://yourstore.com" className="h-12 rounded-full" required />
        <Input aria-label="Competitor website" value={b} onChange={(e) => setB(e.target.value)} placeholder="https://competitor.com" className="h-12 rounded-full" required />
        <Button type="submit" disabled={m.isPending} className="h-12 rounded-full font-semibold">{m.isPending && <Loader2 className="animate-spin" />} Compare</Button>
      </form>
      {m.isPending && <p className="mt-6 text-muted-foreground">Scanning both websites…</p>}
      {res && (
        <div className="mt-8 overflow-x-auto rounded-3xl border border-border bg-card shadow-soft">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-secondary text-left"><th className="p-3">Metric</th>{res.map((r, i) => <th key={i} className="p-3">{r.ok ? new URL(r.result.finalUrl).hostname : i === 0 ? a : b}</th>)}</tr></thead>
            <tbody>
              {res.some((r) => !r.ok) && <tr><td className="p-3 text-destructive" colSpan={3}>{res.filter((r) => !r.ok).map((r) => (r.ok ? "" : r.error)).join(" ")}</td></tr>}
              {["Overall", ...(res.find((r) => r.ok)?.ok ? (res.find((r) => r.ok) as { ok: true; result: { scores: { label: string }[] } }).result.scores.map((s) => s.label) : [])].map((label) => (
                <tr key={label} className="border-b border-border">
                  <td className="p-3 font-semibold text-forest">{label}</td>
                  {res.map((r, i) => <td key={i} className="p-3">{r.ok ? (label === "Overall" ? r.result.overall : r.result.scores.find((s) => s.label === label)?.score) ?? "—" : "—"}</td>)}
                </tr>
              ))}
              <tr className="border-b border-border"><td className="p-3 font-semibold text-forest">Platform</td>{res.map((r, i) => <td key={i} className="p-3">{r.ok ? r.result.platform : "—"}</td>)}</tr>
              <tr><td className="p-3 font-semibold text-forest">Server response</td>{res.map((r, i) => <td key={i} className="p-3">{r.ok ? `${r.result.responseMs} ms` : "—"}</td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
