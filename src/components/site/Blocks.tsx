import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Bot, Check, Eye, Heart, LineChart, Smartphone, Sprout, Target } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";
import { SectionHeading } from "./Section";

export function ServicesGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <article key={s.slug} className="group flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-mint text-forest transition-colors group-hover:bg-primary"><s.icon className="size-6" /></div>
          <h3 className="mt-5 text-lg font-bold text-forest">{s.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
          <ul className="mt-4 space-y-1.5">
            {s.features.slice(0, 4).map((f) => <li key={f} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>)}
          </ul>
          <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-forest hover:gap-2 transition-all" aria-label={`Learn more about ${s.name}`}>Learn More <ArrowRight className="size-4" /></Link>
        </article>
      ))}
    </div>
  );
}

const why = [
  { t: "Data-driven optimization", d: "Decisions grounded in audit evidence and analytics, not guesswork.", i: BarChart3 },
  { t: "Customized business strategies", d: "Roadmaps built around your products, margins and goals.", i: Target },
  { t: "Conversion-focused design", d: "Every layout decision supports the path to purchase.", i: LineChart },
  { t: "Transparent reporting", d: "Clear reports on what we did and what changed.", i: Eye },
  { t: "AI-powered solutions", d: "Practical AI that speeds up research and personalization.", i: Bot },
  { t: "Customer-focused marketing", d: "Campaigns that respect and engage your customers.", i: Heart },
  { t: "Mobile-first development", d: "Built for the devices most of your shoppers use.", i: Smartphone },
  { t: "Sustainable growth", d: "Foundations that keep paying off long after launch.", i: Sprout },
];

export function WhyUs() {
  return (
    <section className="bg-mint/60 py-20">
      <div className="container-x">
        <SectionHeading eyebrow="Why Audit WebEcom" title={<>More Than a Website Agency. <span className="text-gradient">Your Growth Partner.</span></>} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.t} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <w.i className="size-6 text-forest" />
              <h3 className="mt-4 font-bold text-forest">{w.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { t: "Audit & Discover", d: "Understand the business, evaluate its website and identify improvement opportunities." },
  { t: "Strategy & Planning", d: "Develop a customized roadmap based on the business objectives and available evidence." },
  { t: "Implement & Optimize", d: "Execute website, SEO, marketing and conversion improvements." },
  { t: "Monitor & Grow", d: "Track measurable performance, refine strategies and identify additional opportunities." },
];

export function Process() {
  return (
    <section className="container-x py-20">
      <SectionHeading eyebrow="Our process" title="A Clear Path From Audit to Growth" />
      <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-6">
        <div className="absolute left-6 top-0 h-full w-px bg-border lg:left-0 lg:top-6 lg:h-px lg:w-full" aria-hidden />
        {steps.map((s, i) => (
          <li key={s.t} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-4 lg:block">
            <span className="relative z-10 flex size-12 items-center justify-center rounded-full border-4 border-background bg-primary font-display font-extrabold text-forest shadow-soft">0{i + 1}</span>
            <div className="lg:mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Step 0{i + 1}</p>
              <h3 className="mt-1 text-lg font-bold text-forest">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const plans = [
  { name: "Essential", d: "For businesses looking to establish a strong website and marketing foundation.", items: ["Website audit", "SEO assessment", "Conversion recommendations", "Growth strategy consultation"], cta: "Request a Quote" },
  { name: "Growth", d: "For businesses looking to improve acquisition, conversion and customer retention.", items: ["Website optimization", "SEO management", "Email marketing", "Conversion optimization", "Marketing strategy"], cta: "Discuss Your Project", featured: true },
  { name: "Advanced", d: "For businesses requiring comprehensive eCommerce growth management.", items: ["Website design or redesign", "Advanced SEO", "Paid advertising", "AI optimization", "Sales funnel management", "CRM and customer retention", "Performance reporting"], cta: "Get a Custom Proposal" },
];

export function PricingCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {plans.map((p) => (
        <div key={p.name} className={`relative flex flex-col rounded-[1.75rem] border p-8 ${p.featured ? "border-primary bg-mint shadow-lift ring-3 ring-primary/30" : "border-border bg-card shadow-soft"}`}>
          {p.featured && <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-bold text-forest">Most popular</span>}
          <h3 className="text-2xl font-extrabold text-forest">{p.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
          <p className="mt-6 font-display text-lg font-bold text-forest">Custom quote</p>
          <ul className="mt-6 space-y-3">
            {p.items.map((i) => <li key={i} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{i}</li>)}
          </ul>
          <Button asChild size="lg" variant={p.featured ? "default" : "outline"} className="mt-auto rounded-full font-semibold">
            <Link to="/contact" search={{ plan: p.name }} className="mt-8">{p.cta}</Link>
          </Button>
        </div>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="mx-auto max-w-3xl space-y-3">
      {items.map((f) => (
        <AccordionItem key={f.q} value={f.q} className="rounded-2xl border border-border bg-card px-5 shadow-soft">
          <AccordionTrigger className="text-left font-semibold text-forest hover:no-underline">{f.q}</AccordionTrigger>
          <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
