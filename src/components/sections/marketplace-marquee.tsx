"use client";
import { motion, useReducedMotion } from "framer-motion";
import { MARKETPLACES } from "@/data/marketplaces";
import { Reveal } from "@/components/layout/reveal";
import Image from "next/image";

const logoMap: Record<string, string> = {
  Amazon: "/photos/ic-amazon.png", Flipkart: "/photos/ic-flipkart.png", Myntra: "/photos/ic-myntra.png",
  Meesho: "/photos/ic-meesho-1.png", Shopify: "/photos/ic-shopify.png", Ajio: "/photos/ic-ajio.png",
  FirstCry: "/photos/ic-firstcry.png", "Tata Cliq": "/photos/ic-tatacliq.png", Snapdeal: "/photos/ic-snapdeal-1.png", Etsy: "/photos/ic-etsy.png",   Nykaa: "/photos/ic-nykka.png",
};

function LogoChip({ name }: { name: string }) {
  const src = logoMap[name];
  return <div className="flex h-14 min-w-[140px] items-center justify-center rounded-2xl border border-border bg-background/70 px-5 grayscale transition-colors duration-150 hover:grayscale-0 hover:border-primary/20 sm:h-16 sm:min-w-[160px] sm:px-6">{src ? <Image src={src} alt={`${name} logo`} width={120} height={40} className="h-7 w-auto object-contain sm:h-8" /> : <span className="text-sm font-semibold text-muted-foreground">{name}</span>}</div>;
}

export function MarketplaceMarquee() {
  const reduce = useReducedMotion();
  return (
    <section className="section-padding overflow-hidden bg-muted/30">
      <div className="container-site"><Reveal><p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground text-balance">Trusted Integration with Leading Marketplaces</p></Reveal></div>
      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--background)] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--background)] to-transparent sm:w-24" />
        {reduce ? (
          <div className="container-site"><div className="flex flex-wrap justify-center gap-3 sm:gap-4">{MARKETPLACES.map((name) => <LogoChip key={name} name={name} />)}</div></div>
        ) : (
          <div className="group flex overflow-hidden w-full max-w-full" tabIndex={0} aria-label="Marketplace integrations carousel">
            <motion.div className="flex min-w-max gap-3 px-2 sm:gap-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 50, ease: "linear", repeat: Infinity }}>
              {MARKETPLACES.map((name, i) => <LogoChip key={`a-${name}-${i}`} name={name} />)}
              <div aria-hidden="true" className="flex gap-3 sm:gap-4">{MARKETPLACES.map((name, i) => <LogoChip key={`b-${name}-${i}`} name={name} />)}</div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}


