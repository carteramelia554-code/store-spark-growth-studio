import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot } from "lucide-react";
import { FinalCta } from "@/components/site/FinalCta";
import { PageHero } from "@/components/site/Section";
import { tools } from "@/lib/tools";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/growth-tools")({
  head: () => pageHead("Free eCommerce Growth Tools", "Free website analyzer, SEO analyzer, Shopify store grader, page speed checker, revenue and ROI calculators and more."),
  component: () => (
    <>
      <PageHero eyebrow="Free tools" title="Free eCommerce Growth Tools" description="Practical tools to understand your website and plan your next move — powered by real data, never made-up scores." />
      <section className="container-x grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link key={t.slug} to="/tools/$slug" params={{ slug: t.slug }} className="group rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
            <h2 className="text-lg font-bold text-forest">{t.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest">Open tool <ArrowRight className="size-4" /></span>
          </Link>
        ))}
        <Link to="/ai-advisor" className="rounded-3xl border border-primary bg-mint p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
          <Bot className="size-6 text-forest" />
          <h2 className="mt-2 text-lg font-bold text-forest">AI Growth Advisor</h2>
          <p className="mt-2 text-sm text-muted-foreground">Personalized growth strategies from your audit findings and goals.</p>
        </Link>
      </section>
      <FinalCta />
    </>
  ),
});
