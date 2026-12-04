import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ScanSearch } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaqList, PricingCards, Process, ServicesGrid, WhyUs } from "@/components/site/Blocks";
import { FinalCta } from "@/components/site/FinalCta";
import { HeroDashboard } from "@/components/site/HeroDashboard";
import { PortfolioGrid } from "@/components/site/Portfolio";
import { Eyebrow, SectionHeading } from "@/components/site/Section";
import { generalFaqs } from "@/lib/faqs";
import { portfolio } from "@/lib/portfolio";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Audit WebEcom — Shopify Website Audit, SEO & eCommerce Growth Agency", "Shopify website audits, eCommerce SEO, conversion optimization, digital marketing and AI-powered growth. Run a free website analysis or request a professional audit."),
  component: Index,
});

const platforms = ["Shopify", "WooCommerce", "WordPress", "Google Analytics", "Google Search Console", "Google Ads", "Meta Ads", "Klaviyo", "Mailchimp", "TikTok Ads", "Google Business Profile", "Semrush"];

function AnalyzerTeaser() {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();
  return (
    <section id="analyzer" className="container-x py-20">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift">
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Eyebrow>Free AI Website Analyzer</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-forest sm:text-4xl">Discover What's Holding Your Website Back</h2>
            <p className="mt-4 text-lg text-muted-foreground">Get actionable insights into your website's performance, search visibility, user experience and conversion opportunities.</p>
            <form className="mt-8 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); navigate({ to: "/tools/$slug", params: { slug: "website-analyzer" }, search: { url: url.trim() } }); }}>
              <label htmlFor="teaser-url" className="sr-only">Website URL</label>
              <Input id="teaser-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourstore.com" className="h-14 rounded-full px-6 text-base" required />
              <Button type="submit" size="lg" className="h-14 rounded-full px-8 font-semibold"><ScanSearch /> Analyze My Website</Button>
            </form>
            <p className="mt-3 text-sm text-muted-foreground">Works with Shopify, WooCommerce, WordPress and other public websites.</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {["Website performance", "Technical SEO", "Shopify store signals", "Conversion readiness", "Marketing readiness", "Prioritized fixes"].map((t) => (
              <li key={t} className="rounded-2xl bg-mint px-4 py-3 font-medium text-forest">{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <section className="bg-hero overflow-hidden">
        <div className="container-x grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-rise">
            <Eyebrow>Your eCommerce Growth & Optimization Partner</Eyebrow>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-forest sm:text-5xl xl:text-6xl">
              Build Better Stores. Convert More Customers. <span className="text-gradient">Grow Your Business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">Audit WebEcom helps Shopify and eCommerce businesses improve website performance, increase conversions, strengthen search visibility and build sustainable growth through intelligent design, digital marketing and AI-powered optimization.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-13 rounded-full px-7 font-semibold"><Link to="/free-audit">Get Your Free Website Audit <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-forest/20 bg-background px-7 font-semibold text-forest"><Link to="/portfolio">Explore Our Portfolio</Link></Button>
            </div>
          </div>
          <div className="animate-rise [animation-delay:150ms]"><HeroDashboard /></div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-12">
        <div className="container-x">
          <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Powered by the Tools That Drive Modern eCommerce</h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {platforms.map((p) => <li key={p} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-forest">{p}</li>)}
          </ul>
          <p className="mt-4 text-center text-xs text-muted-foreground">Platforms we work with. Names are trademarks of their owners; no partnership is implied.</p>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHeading eyebrow="Our services" title="Everything Your eCommerce Business Needs to Grow" description="From website design and technical optimization to customer acquisition and retention, we deliver connected solutions designed around your business goals." />
        <div className="mt-12"><ServicesGrid /></div>
      </section>

      <AnalyzerTeaser />

      <section className="bg-secondary py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Portfolio" title="Explore Our eCommerce Portfolio" description="Explore a selection of eCommerce websites across fashion, lifestyle, specialty retail, home products and other industries." />
          <div className="mt-12"><PortfolioGrid items={portfolio.slice(0, 6)} /></div>
          <div className="mt-10 text-center"><Button asChild size="lg" variant="outline" className="rounded-full bg-background font-semibold text-forest"><Link to="/portfolio">View All Projects <ArrowRight /></Link></Button></div>
        </div>
      </section>

      <WhyUs />
      <Process />

      <section className="bg-secondary py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Pricing" title="Flexible Packages for Every Stage" description="Every business is different, so every package is quoted to fit your scope and goals." />
          <div className="mt-12"><PricingCards /></div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-10"><FaqList items={generalFaqs} /></div>
      </section>

      <FinalCta />
    </>
  );
}
