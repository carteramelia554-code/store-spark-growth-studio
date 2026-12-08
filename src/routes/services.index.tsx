import { createFileRoute } from "@tanstack/react-router";
import { ServicesGrid } from "@/components/site/Blocks";
import { FinalCta } from "@/components/site/FinalCta";
import { PageHero } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => pageHead("Shopify & eCommerce Growth Services", "Shopify website design, SEO, conversion optimization, email marketing, paid advertising, AI optimization and store management services."),
  component: () => (
    <>
      <PageHero eyebrow="Services" title="Everything Your eCommerce Business Needs to Grow" description="From website design and technical optimization to customer acquisition and retention, we deliver connected solutions designed around your business goals." />
      <section className="container-x py-16"><ServicesGrid /></section>
      <FinalCta />
    </>
  ),
});
