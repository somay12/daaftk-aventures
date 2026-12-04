import { LegalLayout, legalMetadata } from "@/components/page/legal-layout";
import { SITE } from "@/lib/constants";

export const metadata = legalMetadata("Terms & Conditions", "Terms and conditions for using DAAFK Ventures services and website.", "/terms");

const toc = [
  { id: "services", label: "1. Services" },
  { id: "website-information-use", label: "2. Website and Information Use" },
  { id: "client-responsibilities", label: "3. Client Responsibilities" },
  { id: "fees-payments", label: "4. Fees and Payments" },
  { id: "confidentiality-ip", label: "5. Confidentiality and Intellectual Property" },
  { id: "limitation-liability", label: "6. Limitation of Liability" },
  { id: "third-party-platforms", label: "7. Third-Party Platforms" },
  { id: "contact", label: "8. Contact" },
];

const h2 = "scroll-mt-28 font-heading text-2xl font-semibold tracking-tight text-foreground mt-12 mb-4 first:mt-0";
const p = "text-base leading-7 text-muted-foreground mb-4 max-w-[70ch]";
const a = "font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:text-primary/80 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" intro="Please read these terms carefully before using DAAFK Ventures services and website." updated="November 28, 2026" toc={toc}>
      <section aria-labelledby="services">
        <h2 id="services" className={h2}>1. Services</h2>
        <p className={p}>DAAFK Ventures provides e-commerce management, OMS software, and related marketplace operations services. Service scope, timelines, deliverables, and commercial terms are defined in the applicable proposal, statement of work, or service agreement.</p>
      </section>

      <section aria-labelledby="website-information-use">
        <h2 id="website-information-use" className={h2}>2. Website and Information Use</h2>
        <p className={p}>Content on this website is for general business information. You agree not to misuse the website, attempt unauthorized access, submit false information, or interfere with site security or availability.</p>
      </section>

      <section aria-labelledby="client-responsibilities">
        <h2 id="client-responsibilities" className={h2}>3. Client Responsibilities</h2>
        <p className={p}>Clients must provide accurate business information, required marketplace access, and timely approvals. You are responsible for ensuring your products, listings, and business practices comply with applicable laws and marketplace policies.</p>
      </section>

      <section aria-labelledby="fees-payments">
        <h2 id="fees-payments" className={h2}>4. Fees and Payments</h2>
        <p className={p}>Fees, billing cycles, taxes, and payment terms are agreed in writing. Late payments may result in suspension of services until the account is brought current, as permitted by the applicable agreement.</p>
      </section>

      <section aria-labelledby="confidentiality-ip">
        <h2 id="confidentiality-ip" className={h2}>5. Confidentiality and Intellectual Property</h2>
        <p className={p}>Both parties agree to protect confidential business information shared during the engagement, except where disclosure is required by law. Each party retains ownership of its pre-existing intellectual property unless otherwise agreed in writing.</p>
      </section>

      <section aria-labelledby="limitation-liability">
        <h2 id="limitation-liability" className={h2}>6. Limitation of Liability</h2>
        <p className={p}>To the maximum extent permitted by law, DAAFK Ventures is not liable for indirect, incidental, special, or consequential damages. Liability, where applicable, is limited to fees paid for the relevant service period, unless otherwise required by law or agreed in writing.</p>
      </section>

      <section aria-labelledby="third-party-platforms">
        <h2 id="third-party-platforms" className={h2}>7. Third-Party Platforms</h2>
        <p className={p}>Marketplace platforms, payment providers, and third-party tools are governed by their own terms and policies. DAAFK Ventures is not responsible for changes, outages, or decisions made by third-party platforms.</p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact" className={h2}>8. Contact</h2>
        <p className={p}>For questions about these terms, contact <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </section>
    </LegalLayout>
  );
}
