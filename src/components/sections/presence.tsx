"use client";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { OFFICES } from "@/data/offices";

export function Presence() {
  return (
    <section id="presence" className="section-padding scroll-mt-24 bg-muted/30">
      <div className="container-site">
        <Reveal><SectionHeading eyebrow="Our Presence" title="Our Offices Across India" subtitle="Connect with DAAFK Ventures through our offices across multiple locations." /></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:mt-14">
          {OFFICES.map((office, i) => (
            <Reveal key={`${office.city}-${office.address}`} delay={i * 0.04}>
              <article className="group h-full rounded-2xl border border-border bg-card p-5 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary/20 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><MapPin className="h-5 w-5 shrink-0" width={20} height={20} aria-hidden="true" /></div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-lg font-bold break-words">{office.city}</h3>
                      {office.type === "Head Office" && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">Head Office</span>}
                    </div>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground break-words">{office.address}</p>
                    {office.gstin ? <p className="mt-3 text-xs text-muted-foreground">GSTIN <span className="font-medium text-foreground">{office.gstin}</span></p> : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
