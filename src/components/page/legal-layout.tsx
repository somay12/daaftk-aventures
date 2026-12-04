import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/constants";

export type TocItem = { id: string; label: string };
type LegalLayoutProps = {
  title: string;
  intro: string;
  updated: string;
  toc: TocItem[];
  children: React.ReactNode;
};

export function LegalLayout({ title, intro, updated, toc, children }: LegalLayoutProps) {
  const isDev = process.env.NODE_ENV !== "production";
  return (
    <main className="bg-background pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl lg:mx-0 lg:max-w-none">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <Link href="/" className="rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Home</Link>
            <span className="mx-2 text-muted-foreground/60">/</span>
            <span className="text-foreground">{title}</span>
          </nav>
          <div className="max-w-3xl">
            <p className="eyebrow">Legal</p>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">{title}</h1>
            <p className="mt-3 text-sm text-muted-foreground">Last updated: {updated}</p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{intro}</p>
            {isDev && (
              <div className="mt-5 inline-flex rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200" role="note">
                Draft - legal review pending
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:gap-12">
          <div className="min-w-0">
            <article className="rounded-2xl border border-border bg-card px-5 py-7 shadow-sm sm:px-8 sm:py-10 lg:px-10 lg:py-12">
              <div className="mx-auto max-w-3xl text-foreground [overflow-wrap:anywhere]">
                <div className="space-y-12">{children}</div>
              </div>
            </article>

            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">Questions? Contact us</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">If you have questions about this policy, reach out to our team.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {SITE.email}
                </a>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-white transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">On this page</p>
              <nav aria-label="Table of contents" className="mt-4">
                <ul className="space-y-1">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="block rounded-md px-2 py-2 text-sm leading-5 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </div>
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

export function Confirm({ children = "[TO CONFIRM]" }: { children?: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900 align-baseline dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">{children}</span>;
}
