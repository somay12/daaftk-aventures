import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { StatsBar } from "@/components/sections/stats-bar";
import { MarketplaceMarquee } from "@/components/sections/marketplace-marquee";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { OmsShowcase } from "@/components/sections/oms-showcase";
import { Clients } from "@/components/sections/clients";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Leadership } from "@/components/sections/leadership";
import { FAQ } from "@/components/sections/faq";
import { Presence } from "@/components/sections/presence";
import { Contact } from "@/components/sections/contact";
import { CtaBand } from "@/components/sections/cta-band";
import { FAQS } from "@/data/faqs";
import { OFFICES } from "@/data/offices";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "One-Click Solution for E-Commerce Businesses",
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "DAAFK Ventures – One-Click Solution for E-Commerce Businesses",
    description: SITE.description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "DAAFK Ventures" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DAAFK Ventures – One-Click Solution for E-Commerce Businesses",
    description: SITE.description,
    images: ["/og.png"],
  },
};

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.phone,
      image: `${SITE.url}/og.png`,
      address: OFFICES.map((o) => ({
        "@type": "PostalAddress",
        streetAddress: o.address,
        addressLocality: o.city,
        addressRegion: o.state,
        addressCountry: "IN",
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <main>
        <Hero />
        <StatsBar />
        <MarketplaceMarquee />
        <About />
        <Services />
        <OmsShowcase />
        <Clients />
        <WhyChooseUs />
        <Leadership />
        <FAQ />
        <Presence />
        <Contact />
        <CtaBand />
      </main>
    </>
  );
}
