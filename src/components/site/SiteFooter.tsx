import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/audit-webecom-logo.png.asset.json";

type L = { label: string; to: string; params?: Record<string, string> };
const cols: { title: string; links: L[] }[] = [
  { title: "Company", links: [{ label: "About Us", to: "/about" }, { label: "Portfolio", to: "/portfolio" }, { label: "Case Studies", to: "/case-studies" }, { label: "Contact", to: "/contact" }] },
  { title: "Services", links: [
    { label: "Website Design", to: "/services/$slug", params: { slug: "shopify-website-design" } },
    { label: "Shopify Optimization", to: "/services/$slug", params: { slug: "shopify-ai-optimization" } },
    { label: "SEO", to: "/services/$slug", params: { slug: "seo" } },
    { label: "Email Marketing", to: "/services/$slug", params: { slug: "email-marketing" } },
    { label: "Paid Advertising", to: "/services/$slug", params: { slug: "paid-advertising" } },
    { label: "Sales Funnel Management", to: "/services/$slug", params: { slug: "sales-funnels" } },
  ] },
  { title: "Free Tools", links: [
    { label: "Website Analyzer", to: "/tools/$slug", params: { slug: "website-analyzer" } },
    { label: "SEO Analyzer", to: "/tools/$slug", params: { slug: "seo-analyzer" } },
    { label: "Shopify Store Grader", to: "/tools/$slug", params: { slug: "shopify-store-grader" } },
    { label: "Revenue Calculator", to: "/tools/$slug", params: { slug: "revenue-calculator" } },
    { label: "AI Growth Advisor", to: "/ai-advisor" },
  ] },
  { title: "Resources", links: [{ label: "Blog", to: "/blog" }, { label: "FAQs", to: "/faq" }, { label: "Client Portal", to: "/client-portal" }, { label: "Privacy Policy", to: "/privacy" }, { label: "Terms of Service", to: "/terms" }, { label: "Cookie Policy", to: "/cookies" }] },
];

const emailSchema = z.string().trim().email().max(255);

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) { toast.error("Please enter a valid email address."); return; }
    setBusy(true);
    const { error } = await supabase.from("newsletter_subscribers").insert({ email: parsed.data.toLowerCase() });
    setBusy(false);
    if (error && error.code !== "23505") { toast.error("We couldn't subscribe you right now. Please try again."); return; }
    toast.success("You're subscribed. Thanks for joining!");
    setEmail("");
  }
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_3fr]">
        <div>
          <img src={logo.url} alt="Audit WebEcom" className="h-11 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">Shopify optimization, website auditing, eCommerce growth and AI-powered marketing for ambitious online brands.</p>
          <form onSubmit={subscribe} className="mt-6 max-w-sm">
            <label htmlFor="newsletter" className="text-sm font-semibold text-forest">Get growth insights by email</label>
            <div className="mt-2 flex gap-2">
              <Input id="newsletter" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-full bg-background" required />
              <Button type="submit" disabled={busy} className="rounded-full font-semibold">Subscribe</Button>
            </div>
          </form>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-bold text-forest">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} params={l.params as never} className="text-sm text-muted-foreground hover:text-forest">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x py-6 text-sm text-muted-foreground">© Audit WebEcom. All rights reserved.</div>
      </div>
    </footer>
  );
}
