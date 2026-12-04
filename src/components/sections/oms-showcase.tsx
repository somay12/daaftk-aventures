"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const steps = [
  { n: "01", title: "Centralized Order Management", desc: "All orders from Amazon, Flipkart, Meesho, Shopify and more — in one place." },
  { n: "02", title: "Real-Time Inventory Sync", desc: "Prevent stockouts and overselling with automated cross-platform inventory updates." },
  { n: "03", title: "Automated Return Tracking", desc: "Track returns, manage refunds, and reconcile payments without manual effort." },
  { n: "04", title: "Smart Analytics Dashboard", desc: "Deep insights on sales trends, channel performance, and growth metrics." },
];

const orders = [
  { id: "AJI-44021 · Ajio", status: "Packed", color: "text-violet-500 bg-violet-500/10" },
  { id: "NYK-77310 · Nykaa", status: "Shipped", color: "text-blue-500 bg-blue-500/10" },
  { id: "SHP-11902 · Shopify", status: "Delivered", color: "text-emerald-500 bg-emerald-500/10" },
  { id: "TCL-66214 · Tata Cliq", status: "Processing", color: "text-amber-500 bg-amber-500/10" },
];

export function OmsShowcase() {
  return (
    <section id="oms" className="section-padding scroll-mt-24 bg-navy text-white">
      <div className="container-site">
        <Reveal><SectionHeading eyebrow="OMS Software" title="Manage Your Entire Business from One Dashboard" subtitle="Instead of juggling multiple seller panels, our OMS automatically syncs everything from all major platforms in real time." className="[&_.eyebrow]:border-cyan-300/30 [&_.eyebrow]:bg-cyan-400/10 [&_.eyebrow]:text-cyan-200 [&_.section-subtitle]:text-slate-200" light /></Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-10 sm:mt-14">
          <div className="space-y-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
                  <div className="flex gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cyan font-heading text-sm font-bold text-white">{s.n}</span>
                    <div className="min-w-0"><h3 className="font-heading text-base font-semibold sm:text-lg text-balance">{s.title}</h3><p className="mt-1 text-sm leading-6 text-slate-300 break-words">{s.desc}</p></div>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}><Button asChild className="mt-2 w-full sm:w-auto"><Link href="/oms-software">Explore OMS <ArrowRight className="h-4 w-4 shrink-0" width={16} height={16} aria-hidden="true" /></Link></Button></Reveal>
          </div>
          <Reveal delay={0.05}>
            <div className="relative min-w-0">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-primary/20 to-cyan/20 blur-2xl" aria-hidden="true" />
              <div className="relative rounded-[1.5rem] border border-white/10 bg-navy-soft/90 p-4 shadow-2xl sm:p-6" aria-hidden="true">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4"><div><p className="font-heading font-semibold">DAAFK OMS Dashboard</p><p className="text-xs text-slate-400">Channel performance snapshot</p></div><span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" /> Live</span></div>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 sm:grid-cols-4">{[{ l: "Orders Synced", v: "2,140" }, { l: "Channels", v: "18+" }, { l: "Return Rate", v: "2.1%" }, { l: "Pending Actions", v: "12" }].map((k) => (<div key={k.l} className="rounded-xl border border-white/10 bg-white/5 p-3 min-w-0"><p className="text-[11px] text-slate-400 break-words">{k.l}</p><p className="mt-1 font-heading text-base font-bold">{k.v}</p></div>))}</div>
                <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between gap-2 text-xs"><span className="font-medium">Recent channel activity</span><span className="text-slate-400">Updated just now</span></div>
                  <div className="space-y-2">{orders.map((o) => (<div key={o.id} className="flex items-center justify-between gap-3 rounded-lg bg-black/10 px-3 py-2 text-xs"><span className="min-w-0 truncate font-medium">{o.id}</span><span className={`shrink-0 rounded-full px-2 py-0.5 font-medium ${o.color}`}>{o.status}</span></div>))}</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
