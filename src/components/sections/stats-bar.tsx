"use client";
import { STATS } from "@/data/stats";
import { Counter } from "@/components/ui/counter";
import { cn } from "@/lib/utils";

export function StatsBar() {
  return (
    <section className="border-y border-border bg-background/70 py-10 backdrop-blur">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 sm:gap-8">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={cn("text-center", i === STATS.length - 1 && "col-span-2 sm:col-span-1")}>
              <p className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"><Counter value={stat.value} prefix={"prefix" in stat ? stat.prefix : ""} suffix={stat.suffix} /></p>
              <p className="mt-2 text-sm text-muted-foreground break-words">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
