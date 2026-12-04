"use client";
import { Store, LayoutDashboard, Boxes, FileText, BarChart3, RefreshCcw } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FEATURED_SERVICES, SERVICES } from "@/data/services";

const icons: Record<string, React.ComponentType<{ className?: string }>> = { Store, LayoutDashboard, Boxes, FileText, BarChart3, RefreshCcw };

export function Services() {
  return (
    <section id="services" className="section-padding scroll-mt-24 bg-muted/30">
      <div className="container-site">
        <Reveal><SectionHeading eyebrow="Our Services" title="Comprehensive E-Commerce Solutions" subtitle="From product catalogue creation to inventory management, order processing, reconciliation, analytics, and OMS support." /></Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2 sm:mt-14">
          {FEATURED_SERVICES.map((s, i) => { const Icon = icons[s.icon]; return (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="group relative h-full overflow-hidden rounded-[1.5rem] border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-primary/20 sm:p-6 lg:p-8">
                <div className="relative">
                  <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-cyan text-white shadow-[var(--shadow-glow)]"><Icon className="h-7 w-7 shrink-0" aria-hidden="true" /></div>
                  <h3 className="mt-6 font-heading text-xl font-bold sm:text-2xl text-balance">{s.title}</h3>
                  <p className="mt-3 max-w-[65ch] text-base leading-[1.65] text-muted-foreground break-words">{s.description}</p>
                </div>
              </div>
            </Reveal>
          ); })}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((s, i) => { const Icon = icons[s.icon]; return (
            <Reveal key={s.title} delay={i * 0.05}>
              <article className="group h-full overflow-hidden rounded-[1.25rem] border border-border bg-card p-5 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary/20 sm:p-6">
                <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-150 group-hover:bg-primary group-hover:text-white"><Icon className="h-5 w-5 shrink-0" aria-hidden="true" /></div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-balance">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground break-words">{s.description}</p>
              </article>
            </Reveal>
          ); })}
        </div>
      </div>
    </section>
  );
}


