import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { ImageTextSection } from "@/components/page/image-text-section";
import { CtaBanner } from "@/components/page/cta-banner";
import { Reveal } from "@/components/layout/reveal";
import { CLIENTS } from "@/data/clients";

export const metadata: Metadata = {
  title: "Our Clients",
  description: "Brands and sellers across India trust DAAFK Ventures for e-commerce OMS and marketplace management.",
  alternates: { canonical: "/clients" },
  openGraph: { title: "Our Clients | DAAFK Ventures", description: "Brands and sellers across India trust DAAFK Ventures for e-commerce OMS and marketplace management.", url: "/clients", images: [{ url: "/og.png", width: 1200, height: 630, alt: "DAAFK Ventures" }] },
  twitter: { card: "summary_large_image", title: "Our Clients | DAAFK Ventures", description: "Brands and sellers across India trust DAAFK Ventures for e-commerce OMS and marketplace management.", images: ["/og.png"] },
};

export default function ClientsPage() {
  return (
    <main>
      <PageHero title="Trusted by Growth-Focused Brands" subtitle="We support brands and sellers across India with e-commerce operations and OMS solutions." image="/images/about-team.webp" imageAlt="Business partnership and team collaboration" crumbs={[{ label: "Home", href: "/" }, { label: "Clients" }]} />
      {CLIENTS.length > 0 ? (
        <section className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Our Clients</p>
              <h2 className="section-title mt-5">Brands We Work With</h2>
              <p className="section-subtitle mx-auto">We support brands and sellers across India with e-commerce operations and OMS solutions.</p>
            </div>
            <Reveal delay={0.05}>
              <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
                {CLIENTS.map((c) => (
                  <div key={c.name} className="flex h-24 items-center justify-center rounded-2xl border border-border bg-card px-4 text-center text-sm font-semibold text-muted-foreground">
                    <span className="break-words">{c.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}
      <div className="bg-muted/30"><ImageTextSection title="Partnerships Built on Results" body="Our OMS and e-commerce management services help sellers scale with confidence. We focus on operational clarity, marketplace performance, and long-term growth." image="/images/hero-packing.webp" imageAlt="E-commerce operations team fulfilling orders" reverse /></div>
      <CtaBanner title="Become a DAAFK Ventures Partner" body="Join brands that trust us to manage and grow their e-commerce operations." />
    </main>
  );
}
