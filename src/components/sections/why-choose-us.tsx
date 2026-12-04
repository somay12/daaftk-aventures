"use client";
import { Plug, Zap, Users, TrendingUp, ShieldCheck, Headphones, BadgeIndianRupee, Sparkles } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { WHY_US } from "@/data/why-us";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Plug, Zap, Users, TrendingUp, ShieldCheck, Headphones, BadgeIndianRupee, Sparkles,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding scroll-mt-24">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why DAAFK Ventures?"
            subtitle=""
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:mt-14">
          {WHY_US.map((item, i) => {
            const Icon = icons[item.icon] ?? Sparkles;
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="group h-full rounded-[1.25rem] border border-border bg-card p-5 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary/20 sm:p-6">
                  <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-150 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5 shrink-0" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-balance">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground break-words">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

