import { Copy, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAiStream } from "@/lib/useStream";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function MetaGen() {
  const [f, setF] = useState({ title: "", brand: "", desc: "", url: "", image: "" });
  const t = f.brand && f.title ? `${f.title} | ${f.brand}` : f.title;
  const code = [
    `<title>${esc(t)}</title>`,
    `<meta name="description" content="${esc(f.desc)}">`,
    f.url && `<link rel="canonical" href="${esc(f.url)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${esc(t)}">`,
    `<meta property="og:description" content="${esc(f.desc)}">`,
    f.url && `<meta property="og:url" content="${esc(f.url)}">`,
    f.image && `<meta property="og:image" content="${esc(f.image)}">`,
    `<meta name="twitter:card" content="${f.image ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${esc(t)}">`,
    `<meta name="twitter:description" content="${esc(f.desc)}">`,
  ].filter(Boolean).join("\n");
  const len = (n: number, min: number, max: number) => <span className={n === 0 ? "text-muted-foreground" : n < min || n > max ? "text-warning" : "text-forest"}>{n} chars (aim {min}–{max})</span>;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div><Label htmlFor="mt">Page title</Label><Input id="mt" maxLength={120} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className="mt-1.5" /><p className="mt-1 text-xs">{len(t.length, 30, 60)}</p></div>
        <div><Label htmlFor="mb">Brand name</Label><Input id="mb" maxLength={60} value={f.brand} onChange={(e) => setF({ ...f, brand: e.target.value })} className="mt-1.5" /></div>
        <div><Label htmlFor="md">Meta description</Label><Textarea id="md" maxLength={300} value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} className="mt-1.5" /><p className="mt-1 text-xs">{len(f.desc.length, 120, 155)}</p></div>
        <div><Label htmlFor="mu">Page URL</Label><Input id="mu" type="url" value={f.url} onChange={(e) => setF({ ...f, url: e.target.value })} className="mt-1.5" /></div>
        <div><Label htmlFor="mi">Social image URL</Label><Input id="mi" type="url" value={f.image} onChange={(e) => setF({ ...f, image: e.target.value })} className="mt-1.5" /></div>
      </div>
      <div className="space-y-4">
        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <p className="text-xs text-muted-foreground">Search preview</p>
          <p className="mt-2 truncate text-sm text-muted-foreground">{f.url || "https://yourstore.com"}</p>
          <p className="truncate text-lg font-medium text-forest">{t || "Your page title"}</p>
          <p className="line-clamp-2 text-sm text-muted-foreground">{f.desc || "Your meta description will appear here."}</p>
        </div>
        <pre className="overflow-x-auto rounded-3xl bg-forest p-5 text-xs text-forest-foreground">{code}</pre>
        <Button variant="outline" className="rounded-full" onClick={() => { void navigator.clipboard.writeText(code); toast.success("Copied to clipboard"); }}><Copy /> Copy tags</Button>
      </div>
    </div>
  );
}

export function Markdown({ text }: { text: string }) {
  return <div className="prose-sm max-w-none space-y-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-forest [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-forest [&_h3]:mt-4 [&_h3]:font-bold [&_h3]:text-forest [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-forest"><ReactMarkdown>{text}</ReactMarkdown></div>;
}

export function ProductGen() {
  const [f, setF] = useState({ name: "", details: "", audience: "", keywords: "", tone: "Professional" });
  const s = useAiStream();
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form className="grid gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft" onSubmit={(e) => { e.preventDefault(); void s.run({ kind: "product", ...f }); }}>
        <div><Label htmlFor="pn">Product name *</Label><Input id="pn" required maxLength={200} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className="mt-1.5" /></div>
        <div><Label htmlFor="pd">Features, materials, sizes *</Label><Textarea id="pd" required minLength={5} maxLength={2000} rows={5} value={f.details} onChange={(e) => setF({ ...f, details: e.target.value })} className="mt-1.5" /></div>
        <div><Label htmlFor="pa">Target customer</Label><Input id="pa" maxLength={400} value={f.audience} onChange={(e) => setF({ ...f, audience: e.target.value })} className="mt-1.5" /></div>
        <div><Label htmlFor="pk">Keywords</Label><Input id="pk" maxLength={400} value={f.keywords} onChange={(e) => setF({ ...f, keywords: e.target.value })} className="mt-1.5" /></div>
        <div><Label htmlFor="pt">Tone</Label><Input id="pt" maxLength={60} value={f.tone} onChange={(e) => setF({ ...f, tone: e.target.value })} className="mt-1.5" /></div>
        <Button type="submit" disabled={s.loading} className="rounded-full font-semibold">{s.loading ? <Loader2 className="animate-spin" /> : <Sparkles />} Generate description</Button>
      </form>
      <div className="rounded-3xl bg-mint p-6" aria-live="polite">
        {s.error && <p role="alert" className="text-destructive">{s.error}</p>}
        {!s.text && !s.error && <p className="text-muted-foreground">{s.loading ? "Writing…" : "Your description will appear here. Review it for accuracy before publishing."}</p>}
        {s.text && <Markdown text={s.text} />}
      </div>
    </div>
  );
}
