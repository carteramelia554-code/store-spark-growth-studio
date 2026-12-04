import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-mint px-6 py-14 text-center sm:px-12">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-primary/15 blur-3xl" />
        <h2 className="relative mx-auto max-w-2xl text-3xl font-extrabold text-forest sm:text-4xl">Your Website Has More Potential. Let's Unlock It.</h2>
        <p className="relative mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">Discover opportunities to improve your website, reach more customers and build a stronger eCommerce business with Audit WebEcom.</p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="rounded-full font-semibold"><Link to="/free-audit">Get Your Free Website Audit <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline" className="rounded-full border-forest/20 bg-background font-semibold text-forest"><Link to="/contact">Book a Strategy Consultation</Link></Button>
        </div>
      </div>
    </section>
  );
}
