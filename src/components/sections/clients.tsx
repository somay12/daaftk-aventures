"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { CLIENTS } from "@/data/clients";

export function Clients() {
  return (
    <section id="clients" className="section-padding scroll-mt-24 bg-muted/30">
      <div className="container-site">
        <Reveal><SectionHeading eyebrow="Our Clients" title="Brands That Trust Us" subtitle="We support brands and sellers across India with e-commerce operations and OMS solutions." /></Reveal>
        <Reveal delay={0.05}>
          <div className={`mt-12 grid gap-4 sm:gap-6 ${CLIENTS.length < 3 ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"}`}>
            {CLIENTS.map((c) => (
              <div key={c.name} className="group flex min-h-[120px] items-center justify-center rounded-2xl border border-border bg-card px-6 py-8 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[var(--shadow-md)]">
                {c.logo ? (
                  <Image src={c.logo} alt={`${c.name} logo`} width={180} height={56} className="h-10 w-auto object-contain grayscale transition duration-200 group-hover:grayscale-0 sm:h-12" />
                ) : (
                  <span className="font-heading text-xl font-bold tracking-tight text-muted-foreground transition-colors duration-200 group-hover:text-foreground sm:text-2xl">{c.name}</span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">Want your brand here? <span className="font-medium text-foreground">Book a free demo.</span></p>
            <Button asChild className="mt-4"><Link href="/#contact">Book Free Demo</Link></Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
