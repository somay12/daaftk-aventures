import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Shield, RotateCcw, ArrowRight } from "lucide-react";

type LegalPageProps = { title: string; subtitle: string; updated: string; icon: "file" | "shield" | "refund"; children: React.ReactNode };

const icons = { file: FileText, shield: Shield, refund: RotateCcw };

export function LegalPage({ title, subtitle, updated, icon, children }: LegalPageProps) {
  const Icon = icons[icon];
  const isDev = process.env.NODE_ENV !== "production";
  return (
    <main>
      <section className="relative overflow-hidden bg-navy pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.12),transparent_45%)]" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-300"><Link href="/" className="hover:text-white">Home</Link><span className="mx-2 text-slate-500">/</span><span className="text-white">{title}</span></nav>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow border-white/20 bg-white/10 text-cyan">Legal</p>
              <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl text-balance">{title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">{subtitle}</p>
              <p className="mt-4 text-sm text-slate-400">Last updated: {updated}</p>
              {isDev && <p className="mt-3 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">Draft - legal review pending</p>}
            </div>
            <div className="inline-flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan shadow-xl sm:h-28 sm:w-28">
              <Icon className="h-12 w-12 shrink-0" width={48} height={48} aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
            <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-heading prose-headings:tracking-tight prose-p:leading-relaxed prose-li:leading-relaxed">
              {children}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link href="/terms" className="inline-flex min-h-[44px] items-center rounded-full border border-border px-4 hover:bg-muted">Terms</Link>
            <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center rounded-full border border-border px-4 hover:bg-muted">Privacy Policy</Link>
            <Link href="/refund-policy" className="inline-flex min-h-[44px] items-center rounded-full border border-border px-4 hover:bg-muted">Refund Policy</Link>
            <Link href="/contact" className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90">Contact Us <ArrowRight className="h-4 w-4 shrink-0" width={16} height={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export function legalMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | DAAFK Ventures`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og.png"] },
  };
}
