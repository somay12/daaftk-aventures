import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };
export function PageHero({
  title, subtitle, image, imageAlt, crumbs, priority = true,
}: { title: string; subtitle: string; image: string; imageAlt: string; crumbs: Crumb[]; priority?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="absolute inset-0">
        <Image src={image} alt="" fill priority={priority} className="object-cover opacity-20" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/60" />
      </div>
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-sm text-slate-300">
            {crumbs.map((c, i) => (
              <span key={`${c.label}-${i}`} className="inline-flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" width={16} height={16} aria-hidden="true" />}
                {c.href ? <Link href={c.href} className="hover:text-white transition-colors">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{subtitle}</p>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Image src={image} alt={imageAlt} fill priority={priority} className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
