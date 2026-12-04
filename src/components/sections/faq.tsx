"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQS } from "@/data/faqs";
import { cn } from "@/lib/utils";

export function FAQ() {
  const uid = useId();
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section-padding scroll-mt-24">
      <div className="container-site">
        <Reveal><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" subtitle="Clear answers for brands evaluating e-commerce management and OMS solutions." align="center" /></div></Reveal>
        <Reveal delay={0.05} className="mt-12 w-full">
          <ul className="mx-auto mt-0 w-full space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              const buttonId = `${uid}-faq-btn-${i}`;
              const panelId = `${uid}-faq-panel-${i}`;
              return (
                <li key={i} className="w-full rounded-2xl border border-border bg-card">
                  <button
                    suppressHydrationWarning
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-semibold text-foreground">{faq.question}</span>
                    <ChevronDown className={cn("h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-180")} width={20} height={20} aria-hidden="true" />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn("grid w-full transition-[grid-template-rows] duration-300 motion-reduce:transition-none", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                  >
                    <div className="w-full overflow-hidden">
                      <p className="w-full max-w-none px-5 pb-5 text-base leading-7 text-muted-foreground break-words sm:px-6">{faq.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}


