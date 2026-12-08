import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/site/Blocks";
import { FinalCta } from "@/components/site/FinalCta";
import { PageHero } from "@/components/site/Section";
import { getService, services } from "@/lib/services";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? getService(loaderData.slug) : undefined;
    if (!s) return { meta: [{ title: "Service not found | Audit WebEcom" }, { name: "robots", content: "noindex" }] };
    const h = pageHead(s.name, `${s.short} ${s.intro}`.slice(0, 158));
    return {
      ...h,
      scripts: [{ type: "application/ld+json", children: JSON.stringify([
        { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.intro, provider: { "@type": "Organization", name: "Audit WebEcom" } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "/" }, { "@type": "ListItem", position: 2, name: "Services", item: "/services" }, { "@type": "ListItem", position: 3, name: s.name } ] },
      ]) }],
    };
  },
  notFoundComponent: () => (
    <div className="container-x py-24 text-center"><h1 className="text-3xl font-bold text-forest">Service not found</h1><Link to="/services" className="mt-4 inline-block text-forest underline">See all services</Link></div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const s = getService(slug)!;
  return (
    <>
      <PageHero eyebrow="Service" title={s.name} description={s.intro}>
        <nav aria-label="Breadcrumb" className="mt-4 text-sm text-muted-foreground"><Link to="/" className="hover:text-forest">Home</Link> / <Link to="/services" className="hover:text-forest">Services</Link> / <span className="text-forest">{s.name}</span></nav>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full font-semibold"><Link to="/contact" search={{ service: s.name }}>Book a Consultation <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline" className="rounded-full bg-background"><Link to="/free-audit">Get a Free Audit</Link></Button>
        </div>
      </PageHero>
      <section className="container-x grid gap-8 py-16 lg:grid-cols-3">
        {[{ t: "What's included", l: s.features }, { t: "Benefits", l: s.benefits }, { t: "Deliverables", l: s.deliverables }].map((b) => (
          <div key={b.t} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
            <h2 className="text-xl font-bold text-forest">{b.t}</h2>
            <ul className="mt-5 space-y-3">{b.l.map((x) => <li key={x} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{x}</li>)}</ul>
          </div>
        ))}
      </section>
      <section className="container-x pb-8">
        <h2 className="mb-8 text-center text-3xl font-extrabold text-forest">Frequently asked questions</h2>
        <FaqList items={s.faqs} />
      </section>
      <section className="container-x py-12">
        <h2 className="text-xl font-bold text-forest">Related services</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {services.filter((x) => x.slug !== s.slug).slice(0, 6).map((x) => <Link key={x.slug} to="/services/$slug" params={{ slug: x.slug }} className="rounded-full border border-border px-4 py-2 text-sm hover:bg-mint">{x.name}</Link>)}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
