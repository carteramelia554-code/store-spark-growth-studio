import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-mint px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
      <span className="size-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, description, center = true }: { eyebrow?: string; title: ReactNode; description?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 text-3xl font-extrabold text-forest sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">{title}</h2>
      {description && <p className="mt-4 text-lg text-muted-foreground">{description}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, description, children }: { eyebrow?: string; title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <section className="bg-hero border-b border-border">
      <div className="container-x py-16 sm:py-20">
        <div className="max-w-3xl animate-rise">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 text-4xl font-extrabold text-forest sm:text-5xl">{title}</h1>
          {description && <p className="mt-5 text-lg text-muted-foreground">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
