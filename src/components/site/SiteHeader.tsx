import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";
import { tools } from "@/lib/tools";
import { Logo } from "./Logo";

const simple = [
  { to: "/portfolio", label: "Portfolio" },
  { to: "/ai-advisor", label: "AI Advisor" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

const linkCls = "rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-mint hover:text-forest";
const activeCls = { className: "text-forest bg-mint" };

function Dropdown({ label, to, children }: { label: string; to: "/services" | "/growth-tools"; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <Link to={to} className={`${linkCls} inline-flex items-center gap-1`} activeProps={activeCls}>
        {label} <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="w-[38rem] rounded-2xl border border-border bg-popover p-3 shadow-lift">{children}</div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Logo className="h-9 sm:h-10" />
        <nav aria-label="Main" className="hidden items-center xl:flex">
          <Link to="/" className={linkCls} activeProps={activeCls} activeOptions={{ exact: true }}>Home</Link>
          <Dropdown label="Services" to="/services">
            <div className="grid grid-cols-2 gap-1">
              {services.map((s) => (
                <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="flex gap-3 rounded-xl p-2.5 hover:bg-mint">
                  <s.icon className="mt-0.5 size-4 shrink-0 text-forest" />
                  <span className="text-sm font-medium text-foreground">{s.name}</span>
                </Link>
              ))}
            </div>
          </Dropdown>
          <Link to="/portfolio" className={linkCls} activeProps={activeCls}>Portfolio</Link>
          <Dropdown label="Growth Tools" to="/growth-tools">
            <div className="grid grid-cols-2 gap-1">
              {tools.map((t) => (
                <Link key={t.slug} to="/tools/$slug" params={{ slug: t.slug }} className="rounded-xl p-2.5 hover:bg-mint">
                  <span className="block text-sm font-medium text-foreground">{t.name}</span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">{t.description}</span>
                </Link>
              ))}
            </div>
          </Dropdown>
          {simple.slice(1).map((l) => (
            <Link key={l.to} to={l.to} className={linkCls} activeProps={activeCls}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/client-portal" className="hidden text-sm font-medium text-forest hover:underline 2xl:inline">Client Portal</Link>
          <Button asChild className="hidden rounded-full font-semibold sm:inline-flex"><Link to="/free-audit">Get Free Audit</Link></Button>
          <button type="button" className="rounded-full p-2 text-forest hover:bg-mint xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background xl:hidden">
          <div className="container-x grid gap-1 py-4" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
            <Link to="/" className={linkCls}>Home</Link>
            <Link to="/services" className={linkCls}>Services</Link>
            <Link to="/portfolio" className={linkCls}>Portfolio</Link>
            <Link to="/growth-tools" className={linkCls}>Growth Tools</Link>
            {simple.slice(1).map((l) => <Link key={l.to} to={l.to} className={linkCls}>{l.label}</Link>)}
            <Link to="/client-portal" className={linkCls}>Client Portal</Link>
            <Button asChild className="mt-2 rounded-full font-semibold"><Link to="/free-audit">Get Free Audit</Link></Button>
          </div>
        </nav>
      )}
    </header>
  );
}
