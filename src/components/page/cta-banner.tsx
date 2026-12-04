import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner({ title, body }: { title: string; body: string }) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-cyan p-8 text-white shadow-xl sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.18),transparent_45%)]" aria-hidden="true" />
          <div className="relative max-w-3xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl text-balance">{title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90">{body}</p>
            <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-white/90">
              <Link href="/contact">Book Free Demo <ArrowRight className="h-4 w-4 shrink-0" width={16} height={16} aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
