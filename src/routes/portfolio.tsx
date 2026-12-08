import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { FinalCta } from "@/components/site/FinalCta";
import { PortfolioGrid } from "@/components/site/Portfolio";
import { PageHero } from "@/components/site/Section";
import { portfolio, portfolioCategories } from "@/lib/portfolio";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => pageHead("eCommerce Portfolio", "Explore eCommerce websites across fashion, lifestyle, specialty retail, home products and more."),
  component: PortfolioPage,
});

function PortfolioPage() {
  const { category = "All" } = Route.useSearch();
  const nav = Route.useNavigate();
  const items = category === "All" ? portfolio : portfolio.filter((p) => p.category === category);
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Explore Our eCommerce Portfolio" description="Explore a selection of eCommerce websites across fashion, lifestyle, specialty retail, home products and other industries." />
      <section className="container-x py-12">
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {portfolioCategories.map((c) => (
            <button key={c} type="button" aria-pressed={c === category} onClick={() => nav({ to: ".", search: c === "All" ? {} : { category: c } })}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${c === category ? "border-primary bg-primary text-forest" : "border-border bg-background hover:bg-mint"}`}>{c}</button>
          ))}
        </div>
        <PortfolioGrid items={items} />
        <p className="mt-8 text-center text-xs text-muted-foreground">Screenshots show each website's public homepage as captured at 1440 × 900.</p>
      </section>
      <FinalCta />
    </>
  );
}
