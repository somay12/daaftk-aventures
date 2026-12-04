import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { ImageTextSection } from "@/components/page/image-text-section";
import { CtaBanner } from "@/components/page/cta-banner";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about DAAFK Ventures — your trusted e-commerce growth partner for OMS software and marketplace management across India.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Us | DAAFK Ventures", description: "Learn about DAAFK Ventures — your trusted e-commerce growth partner for OMS software and marketplace management across India.", url: "/about", images: [{ url: "/og.png", width: 1200, height: 630, alt: "DAAFK Ventures" }] },
  twitter: { card: "summary_large_image", title: "About Us | DAAFK Ventures", description: "Learn about DAAFK Ventures — your trusted e-commerce growth partner for OMS software and marketplace management across India.", images: ["/og.png"] },
};

export default function AboutPage() {
  return (
    <main>
      <PageHero title="Your Trusted E-Commerce Growth Partner" subtitle="We empower businesses with advanced and flexible order management solutions designed to simplify and strengthen e-commerce operations." image="/images/about-office.webp" imageAlt="DAAFK Ventures team collaborating in office" crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <div><ImageTextSection eyebrow="About Us" title="Built for Modern E-Commerce Operations" body="We help brands manage sales, inventory, and return data with accuracy and real-time insights. Our team combines technology, operations, and marketplace expertise to deliver measurable growth." image="/images/about-team.webp" imageAlt="Team reviewing e-commerce growth strategy" /></div>
      <div className="bg-muted/30"><ImageTextSection title="Data-Driven, Execution-Focused" body="From multi-platform integration to advertising and promotion, we bring end-to-end e-commerce management under one reliable team. We continuously innovate to bring the most essential features to our clients." image="/images/about-analytics.webp" imageAlt="Analytics dashboard and business reporting" reverse /></div>
      <CtaBanner title="Ready to Grow with DAAFK Ventures?" body="Let’s build a scalable e-commerce operation tailored to your business." />
    </main>
  );
}
