import { ExternalLink, ImageOff, Maximize2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { PortfolioItem } from "@/lib/portfolio";

function BrowserFrame({ item, children }: { item: PortfolioItem; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background">
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-3 py-2">
        <span className="size-2.5 rounded-full bg-destructive/60" />
        <span className="size-2.5 rounded-full bg-warning/70" />
        <span className="size-2.5 rounded-full bg-primary" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-background px-3 py-0.5 text-[11px] text-muted-foreground">{item.domain}</span>
      </div>
      {children}
    </div>
  );
}

export function PortfolioCard({ item, onExpand }: { item: PortfolioItem; onExpand: () => void }) {
  return (
    <article className="group rounded-3xl border border-border bg-card p-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <BrowserFrame item={item}>
        <div className="aspect-[16/10] overflow-hidden bg-muted">
          {item.screenshot ? (
            <img src={item.screenshot} alt={`Homepage screenshot of ${item.name} (${item.domain})`} loading="lazy" decoding="async" width={1440} height={900} className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground"><ImageOff className="size-6" /><span className="text-sm">Preview unavailable</span></div>
          )}
        </div>
      </BrowserFrame>
      <div className="px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-forest">{item.name}</h3>
            <p className="text-sm text-muted-foreground">{item.domain}</p>
          </div>
          <span className="shrink-0 rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-forest">{item.category}</span>
        </div>
        <div className="mt-4 flex gap-2">
          <Button asChild size="sm" className="flex-1 rounded-full font-semibold">
            <a href={item.url} target="_blank" rel="noopener noreferrer">View Live Website <ExternalLink /></a>
          </Button>
          <Button size="sm" variant="outline" className="rounded-full" onClick={onExpand} disabled={!item.screenshot} aria-label={`Expand preview of ${item.name}`}>
            <Maximize2 /> Expand
          </Button>
        </div>
      </div>
    </article>
  );
}

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState<PortfolioItem | null>(null);
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <PortfolioCard key={p.domain} item={p} onExpand={() => setActive(p)} />)}
      </div>
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-5xl p-3 sm:p-4">
          {active && (
            <>
              <DialogTitle className="px-1">{active.name}</DialogTitle>
              <DialogDescription className="px-1">Homepage of {active.domain}, captured at 1440 × 900.</DialogDescription>
              <BrowserFrame item={active}>
                {active.screenshot && <img src={active.screenshot} alt={`Full homepage screenshot of ${active.name}`} className="w-full" />}
              </BrowserFrame>
              <Button asChild className="rounded-full font-semibold"><a href={active.url} target="_blank" rel="noopener noreferrer">Visit {active.domain} <ExternalLink /></a></Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
