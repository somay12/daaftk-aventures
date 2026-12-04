import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { ImageTextSection } from "@/components/page/image-text-section";
import { Contact } from "@/components/sections/contact";
import { Presence } from "@/components/sections/presence";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with DAAFK Ventures for OMS software, e-commerce management, demos, and support.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Us | DAAFK Ventures", description: "Get in touch with DAAFK Ventures for OMS software, e-commerce management, demos, and support.", url: "/contact", images: [{ url: "/og.png", width: 1200, height: 630, alt: "DAAFK Ventures" }] },
  twitter: { card: "summary_large_image", title: "Contact Us | DAAFK Ventures", description: "Get in touch with DAAFK Ventures for OMS software, e-commerce management, demos, and support.", images: ["/og.png"] },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero title="Let’s Talk About Your Growth" subtitle="Book a free demo, request an OMS walkthrough, or speak with our e-commerce experts about managing and scaling your marketplace operations." image="/images/contact-office.webp" imageAlt="DAAFK Ventures contact and support office" crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <Contact />
      <div className="bg-muted/30"><ImageTextSection title="Support That Understands E-Commerce" body="Whether you need help with OMS onboarding, marketplace operations, or growth strategy, our team is ready to guide you with practical next steps." image="/images/contact-support.webp" imageAlt="Customer support team assisting e-commerce sellers" reverse /></div>
      <Presence />
    </main>
  );
}
