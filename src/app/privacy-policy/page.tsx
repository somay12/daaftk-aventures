import { LegalLayout, legalMetadata } from "@/components/page/legal-layout";
import { SITE } from "@/lib/constants";

export const metadata = legalMetadata("Privacy Policy", "How DAAFK Ventures collects, uses, and protects your information.", "/privacy-policy");

const toc = [
  { id: "information-we-collect", label: "1. Information We Collect" },
  { id: "how-we-use-information", label: "2. How We Use Information" },
  { id: "third-party-services", label: "3. Third-Party Services" },
  { id: "cookies", label: "4. Cookies" },
  { id: "data-sharing", label: "5. Data Sharing" },
  { id: "data-retention-security", label: "6. Data Retention and Security" },
  { id: "your-rights", label: "7. Your Rights" },
  { id: "contact", label: "8. Contact" },
];

const h2 = "scroll-mt-28 font-heading text-2xl font-semibold tracking-tight text-foreground mt-12 mb-4 first:mt-0";
const p = "text-base leading-7 text-muted-foreground mb-4 max-w-[70ch]";
const ul = "mb-4 ml-6 list-disc space-y-2 text-base leading-7 text-muted-foreground max-w-[70ch]";
const a = "font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:text-primary/80 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" intro="How DAAFK Ventures collects, uses, and protects information shared through our website and services." updated="November 28, 2026" toc={toc}>
      <section aria-labelledby="information-we-collect">
        <h2 id="information-we-collect" className={h2}>1. Information We Collect</h2>
        <p className={p}>We may collect information you provide directly, including:</p>
        <ul className={ul}>
          <li>Name, email address, phone number, and business name.</li>
          <li>Marketplace requirements and service inquiries.</li>
          <li>Message content submitted through contact forms, email, WhatsApp, or service onboarding.</li>
        </ul>
        <p className={p}>We may also collect basic technical data such as browser type, device information, IP address, and pages visited when you use our website, as typically captured by hosting and security logs.</p>
      </section>

      <section aria-labelledby="how-we-use-information">
        <h2 id="how-we-use-information" className={h2}>2. How We Use Information</h2>
        <p className={p}>We use information to:</p>
        <ul className={ul}>
          <li>Respond to inquiries, provide demos, and deliver requested services.</li>
          <li>Improve operations and communicate service updates.</li>
          <li>Maintain website security and prevent misuse.</li>
          <li>Comply with legal and regulatory obligations.</li>
        </ul>
      </section>

      <section aria-labelledby="third-party-services">
        <h2 id="third-party-services" className={h2}>3. Third-Party Services</h2>
        <p className={p}>We may use trusted third-party providers to operate our website and communications, such as hosting/platform providers, email delivery providers, form/webhook endpoints, and communication tools. These providers process data only as needed to deliver their services.</p>
      </section>

      <section aria-labelledby="cookies">
        <h2 id="cookies" className={h2}>4. Cookies</h2>
        <p className={p}>Our website may use essential cookies required for basic functionality, security, and performance. We do not currently add analytics/advertising tracking cookies without updating this policy and providing appropriate notice where required.</p>
      </section>

      <section aria-labelledby="data-sharing">
        <h2 id="data-sharing" className={h2}>5. Data Sharing</h2>
        <p className={p}>We do not sell personal information. We may share information with service providers, marketplace platforms, or professional advisors only when necessary to provide services, protect rights, or comply with law.</p>
      </section>

      <section aria-labelledby="data-retention-security">
        <h2 id="data-retention-security" className={h2}>6. Data Retention and Security</h2>
        <p className={p}>We retain information only as long as reasonably necessary for business, legal, or operational purposes. We apply reasonable administrative and technical safeguards, but no method of transmission or storage is completely secure.</p>
      </section>

      <section aria-labelledby="your-rights">
        <h2 id="your-rights" className={h2}>7. Your Rights</h2>
        <p className={p}>Subject to applicable law, you may request access, correction, or deletion of your personal information, or object to certain processing. To make a request, contact us at <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact" className={h2}>8. Contact</h2>
        <p className={p}>For privacy questions or requests, email <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a className={a} href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      </section>
    </LegalLayout>
  );
}
