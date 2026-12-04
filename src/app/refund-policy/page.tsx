import { LegalLayout, legalMetadata, Confirm } from "@/components/page/legal-layout";
import { SITE } from "@/lib/constants";

export const metadata = legalMetadata("Refund Policy", "Refund and cancellation terms for DAAFK Ventures services.", "/refund-policy");

const toc = [
  { id: "service-engagements", label: "1. Service Engagements" },
  { id: "cancellations", label: "2. Cancellations" },
  { id: "refund-eligibility", label: "3. Refund Eligibility" },
  { id: "refund-processing", label: "4. Refund Processing" },
  { id: "sla-exceptions", label: "5. Service-Level / SLA Exceptions" },
  { id: "disputes-contact", label: "6. Disputes and Contact" },
];

const h2 = "scroll-mt-28 font-heading text-2xl font-semibold tracking-tight text-foreground mt-12 mb-4 first:mt-0";
const p = "text-base leading-7 text-muted-foreground mb-4 max-w-[70ch]";
const ul = "mb-4 ml-6 list-disc space-y-2 text-base leading-7 text-muted-foreground max-w-[70ch]";
const a = "font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:text-primary/80 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Refund Policy" intro="General refund and cancellation information for DAAFK Ventures services. Business-specific terms must be confirmed before publication." updated="November 28, 2026" toc={toc}>
      <section aria-labelledby="service-engagements">
        <h2 id="service-engagements" className={h2}>1. Service Engagements</h2>
        <p className={p}>DAAFK Ventures services are typically customized for each business. Refund eligibility depends on the agreed scope, work completed, third-party costs, and the written service agreement or proposal.</p>
      </section>

      <section aria-labelledby="cancellations">
        <h2 id="cancellations" className={h2}>2. Cancellations</h2>
        <p className={p}>Clients may request cancellation by written notice to <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a>. Any work already completed, committed resources, or third-party charges may be billed as agreed.</p>
        <ul className={ul}>
          <li><strong className="text-foreground">Cancellation notice period:</strong> <Confirm /></li>
          <li><strong className="text-foreground">Early termination charges (if any):</strong> <Confirm /></li>
        </ul>
      </section>

      <section aria-labelledby="refund-eligibility">
        <h2 id="refund-eligibility" className={h2}>3. Refund Eligibility</h2>
        <p className={p}>Refunds, if applicable, are assessed based on the service agreement, delivery status, and approved cancellation request. No business-specific refund window or guarantee is stated here until confirmed.</p>
        <ul className={ul}>
          <li><strong className="text-foreground">Refund window / eligibility period:</strong> <Confirm /></li>
          <li><strong className="text-foreground">Non-refundable fees or setup charges:</strong> <Confirm /></li>
        </ul>
      </section>

      <section aria-labelledby="refund-processing">
        <h2 id="refund-processing" className={h2}>4. Refund Processing</h2>
        <p className={p}>Approved refunds, if any, are processed to the original payment method after internal review and confirmation.</p>
        <ul className={ul}>
          <li><strong className="text-foreground">Refund processing timeline:</strong> <Confirm /></li>
          <li><strong className="text-foreground">Payment gateway / processing fees deducted from refunds:</strong> <Confirm /></li>
        </ul>
      </section>

      <section aria-labelledby="sla-exceptions">
        <h2 id="sla-exceptions" className={h2}>5. Service-Level / SLA Exceptions</h2>
        <p className={p}>Any service credits, SLA commitments, or performance-based remedies must be explicitly defined in the applicable agreement.</p>
        <ul className={ul}>
          <li><strong className="text-foreground">SLA / service-credit terms:</strong> <Confirm /></li>
        </ul>
      </section>

      <section aria-labelledby="disputes-contact">
        <h2 id="disputes-contact" className={h2}>6. Disputes and Contact</h2>
        <p className={p}>If you have a billing concern, contact us promptly so we can review and resolve it fairly. For refund or billing questions, email <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a className={a} href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      </section>
    </LegalLayout>
  );
}
