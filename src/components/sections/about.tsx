"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, Share2, LineChart, Megaphone } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

const chips = [
  { icon: Layers, label: "End-to-end e-commerce management" },
  { icon: Share2, label: "Multi-platform integration" },
  { icon: LineChart, label: "Data-driven strategies" },
  { icon: Megaphone, label: "Advertising & promotion" },
];

export function About() {
  return (
    <section id="about" className="section-padding scroll-mt-24">
      <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/10 to-cyan/10 blur-2xl" aria-hidden="true" />
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-border shadow-[var(--shadow-md)] aspect-[4/5]"><Image src="/images/about-office.webp" alt="E-commerce team collaborating in a modern office" fill className="object-cover" sizes="(max-width: 1024px) 45vw, 22vw" /></div>
                <div className="rounded-2xl bg-gradient-to-r from-primary to-cyan p-4 text-white shadow-[var(--shadow-glow)]"><p className="font-heading text-2xl font-bold">{siteConfig.claims.sellers}</p><p className="text-sm text-white/85">{siteConfig.claims.sellersLabel}</p></div>
              </div>
              <div className="space-y-3 pt-6 sm:space-y-4 sm:pt-8">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-border shadow-[var(--shadow-md)] aspect-[4/3]"><Image src="/images/about-analytics.webp" alt="Analytics dashboard on laptop screen" fill className="object-cover" sizes="(max-width: 1024px) 45vw, 22vw" /></div>
                <div className="relative overflow-hidden rounded-[1.5rem] border border-border shadow-[var(--shadow-md)] aspect-[4/4]"><Image src="/images/about-team.webp" alt="Team reviewing e-commerce growth strategy" fill className="object-cover" sizes="(max-width: 1024px) 45vw, 22vw" /></div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <SectionHeading eyebrow="About Us" title="Your Trusted E-Commerce Growth Partner" align="left" />
          <p className="mt-6 max-w-[65ch] text-base leading-[1.65] text-muted-foreground break-words">We empower businesses with advanced and flexible order management solutions designed to simplify and strengthen e-commerce operations. Our software helps brands manage sales, inventory, and return data with accuracy and real-time insights.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {chips.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 p-3 min-h-[44px]">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5 shrink-0" width={20} height={20} aria-hidden="true" /></span><span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-muted-foreground max-w-[65ch]">We continuously innovate to bring the most essential features to our clients — helping them transform operations and scale faster.</p>
          <Button asChild className="mt-8 w-full sm:w-auto"><Link href="/#contact">Get Started <ArrowRight className="h-4 w-4 shrink-0" width={16} height={16} aria-hidden="true" /></Link></Button>
        </Reveal>
      </div>
    </section>
  );
}
