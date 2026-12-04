"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/layout/reveal";

export function CtaBand() {
  return (
    <section className="py-8 sm:py-12">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-5 py-10 text-white shadow-2xl sm:px-10 sm:py-14 lg:px-16 lg:py-16">
            <Image src="/images/cta-bg.webp" alt="" fill className="object-cover opacity-30" sizes="100vw" aria-hidden="true" />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,18,32,0.92),rgba(11,18,32,0.72),rgba(79,70,229,0.35))]" />
            <div className="relative mx-auto max-w-3xl text-center">
              <h2 className="font-heading text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-balance">Ready to Scale Your E-Commerce Business?</h2>
              <p className="mt-5 max-w-[65ch] mx-auto text-base leading-[1.65] text-slate-300 sm:text-lg break-words">Join {siteConfig.claims.brands} brands using DAAFK Ventures to streamline operations and accelerate growth across every marketplace.</p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/25 w-full sm:w-auto"><Link href="/#contact">Book Free Demo <ArrowRight className="h-4 w-4 shrink-0" width={16} height={16} aria-hidden="true" /></Link></Button>
                <Button asChild variant="outline" size="lg" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white w-full sm:w-auto"><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Us</a></Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
