"use client";

import { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { LEADERS, type Leader } from "@/data/leadership";

function LeaderPhoto({ leader }: { leader: Leader }) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = !!leader.photo && !imgError;
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl border-b border-white/10 bg-gradient-to-br from-navy via-navy-soft to-primary/30">
      {showPhoto ? (
        <Image src={leader.photo!} alt={`${leader.name}, ${leader.role} at DAAFK Ventures`} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 33vw" quality={85} onError={() => setImgError(true)} />
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.25),transparent_45%),radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.12),transparent_40%)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex size-28 items-center justify-center rounded-full border border-accent/40 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="absolute inset-1 rounded-full border border-accent/20" />
              <User className="size-14 text-slate-300/90" strokeWidth={1.25} aria-hidden />
            </div>
          </div>
          <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-navy/50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-200 backdrop-blur-sm">{leader.initials}</div>
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent p-5 pt-24 text-white">
        <p className="font-heading text-xl font-bold break-words">{leader.name}</p>
        <p className="text-sm text-cyan-200 break-words">{leader.role}</p>
      </div>
    </div>
  );
}

export function Leadership() {
  return (
    <section id="leadership" className="section-padding scroll-mt-24 bg-muted/30">
      <div className="container-site">
        <Reveal><SectionHeading eyebrow="Leadership" title="Meet Our Directors" subtitle="The minds behind DAAFK Ventures, driving innovation, growth, and e-commerce excellence." /></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3 sm:mt-14">
          {LEADERS.map((leader, i) => (
            <Reveal key={leader.name} delay={i * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary/20">
                <LeaderPhoto leader={leader} />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-sm leading-6 text-muted-foreground break-words">{leader.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
