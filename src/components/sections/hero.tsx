"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";
import { siteConfig } from "@/data/site";

const chips = ["Amazon", "Myntra", "Nykaa", "Ajio"];

function DashboardMockup() {
  const orders = [
    { id: "AMZ-20847 · Amazon", status: "Delivered", color: "text-emerald-500 bg-emerald-500/10" },
    { id: "FLK-93821 · Flipkart", status: "Shipped", color: "text-blue-500 bg-blue-500/10" },
    { id: "MSH-47201 · Meesho", status: "Processing", color: "text-amber-500 bg-amber-500/10" },
    { id: "MNT-58301 · Myntra", status: "Delivered", color: "text-emerald-500 bg-emerald-500/10" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-primary/20 via-cyan/10 to-accent/20 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[1.5rem] border border-white/20 bg-white/80 p-3 shadow-[var(--shadow-lg)] backdrop-blur-xl dark:bg-navy-soft/80 dark:border-white/10 sm:p-5" aria-hidden="true">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
          <div className="min-w-0"><p className="text-sm font-semibold">DAAFK OMS Dashboard</p><p className="text-xs text-muted-foreground">Multi-channel overview</p></div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" /> Live</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
          {[{ l: "Today's Orders", v: "1,284" }, { l: "Revenue Today", v: "₹8.4L" }, { l: "Fulfillment Rate", v: "98.2%" }, { l: "Platforms Active", v: "14" }].map((k) => (
            <div key={k.l} className="rounded-xl border border-border bg-muted/20 p-3"><p className="text-[11px] text-muted-foreground">{k.l}</p><p className="mt-1 font-heading text-base font-bold sm:text-lg">{k.v}</p></div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-border bg-background/60 p-3">
          <div className="mb-2 flex items-center justify-between text-xs"><span className="font-medium">Recent Orders</span><span className="text-muted-foreground">Real-time</span></div>
          <div className="space-y-2">{orders.map((o) => (<div key={o.id} className="flex items-center justify-between gap-3 rounded-lg bg-muted/40 px-3 py-2 text-xs"><span className="min-w-0 truncate font-medium">{o.id}</span><span className={`shrink-0 rounded-full px-2 py-0.5 font-medium ${o.color}`}>{o.status}</span></div>))}</div>
        </div>
      </div>
      <div className="absolute -left-2 top-16 hidden rounded-2xl border border-border bg-background/90 p-3 shadow-xl backdrop-blur lg:-left-8 lg:block"><p className="text-[11px] text-muted-foreground">Avg Sales Growth</p><p className="font-heading text-lg font-bold text-emerald-500">+340%</p></div>
      <div className="absolute -right-2 bottom-20 hidden rounded-2xl border border-border bg-background/90 p-3 shadow-xl backdrop-blur lg:-right-6 lg:block"><p className="text-[11px] text-muted-foreground">Active Sellers</p><p className="font-heading text-lg font-bold text-primary">{siteConfig.claims.sellers}</p></div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">{chips.map((c) => <span key={c} className="rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">{c}</span>)}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-24 scroll-mt-24">
      <div className="absolute inset-0 -z-20" aria-hidden="true"><Image src="/images/hero-warehouse.webp" alt="" fill priority className="object-cover opacity-[0.12] dark:opacity-[0.08]" sizes="100vw" /><div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" /></div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.10),transparent_45%)]" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-40 [mask-image:linear-gradient(to_bottom,white,transparent)]" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"><span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" /> Trusted by {siteConfig.claims.sellers} sellers across India</div>
          <h1 className="font-heading text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-balance">
            One Platform.<br />One Team.<br /><span className="gradient-text">Scale Your Online Business.</span>
          </h1>
          <p className="mt-6 max-w-[65ch] text-base leading-[1.65] text-muted-foreground sm:text-lg break-words">Real-time tracking, automated order management, and expert e-commerce support — everything you need to manage and grow your online business is right here.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto"><Link href="/#contact">Book Free Demo <ArrowRight className="h-4 w-4 shrink-0" width={16} height={16} aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto"><a href={SITE.whatsappExpert} target="_blank" rel="noopener noreferrer">Talk to an Expert</a></Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <div className="flex gap-0.5 text-amber-400" role="img" aria-label="Rated 4.9 out of 5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 shrink-0 fill-current" width={16} height={16} aria-hidden="true" />)}</div>
            <span><span className="font-semibold text-foreground">4.9</span> · Trusted by <span className="font-semibold text-foreground">{siteConfig.claims.sellers} sellers</span> across India</span>
          </div>
        </div>
        <div><DashboardMockup /></div>
      </div>
    </section>
  );
}
