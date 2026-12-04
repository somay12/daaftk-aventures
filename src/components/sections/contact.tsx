"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Clock, CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Reveal } from "@/components/layout/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/lib/constants";
import { siteConfig } from "@/data/site";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
  consent: z.boolean().refine((v) => v === true, { message: "You must agree to the Privacy Policy" }),
  companyWebsite: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [unavailable, setUnavailable] = useState(false);
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { name: "", email: "", phone: "", message: "", consent: false as unknown as true, companyWebsite: "" } });

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    setErrorMsg("");
    setUnavailable(false);
    if (values.companyWebsite) { form.reset(); setStatus("success"); return; }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const isUnavailable = data?.unavailable === true;
        setErrorMsg(typeof data?.error === "string" ? data.error : "Unable to send message. Please try again.");
        setUnavailable(isUnavailable);
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrorMsg("Unable to send message right now. Please try again.");
      setStatus("error");
    }
  };
  const err = form.formState.errors;
  const submitting = form.formState.isSubmitting;

  return (
    <section id="contact" className="section-padding scroll-mt-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true"><Image src="/images/contact-workspace.webp" alt="" fill className="object-cover opacity-[0.05] dark:opacity-[0.07]" sizes="100vw" /><div className="absolute inset-0 bg-background/92" /></div>
      <div className="container-site">
        <Reveal><SectionHeading eyebrow="Contact Us" title="Get in Touch for Support & Queries" subtitle="Whether you have a question, need a demo, or want to partner with us — our team is ready to help." /></Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
          <Reveal className="min-w-0">
            <div className="flex h-full flex-col rounded-[1.5rem] border border-border bg-gradient-to-br from-navy to-navy-soft p-5 text-white shadow-2xl sm:p-7 lg:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Contact</p>
              <h3 className="mt-3 font-heading text-2xl font-bold">Speak with DAAFK Ventures</h3>
              <div className="mt-8 space-y-5 text-sm">
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-slate-200 hover:text-white min-h-[44px] break-all"><span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10"><Mail className="h-5 w-5 shrink-0 text-cyan-200" width={20} height={20} aria-hidden="true" /></span><span className="min-w-0">{SITE.email}</span></a>
                <a href={SITE.phoneHref} className="flex items-center gap-3 text-slate-200 hover:text-white min-h-[44px]"><span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10"><Phone className="h-5 w-5 shrink-0 text-cyan-200" width={20} height={20} aria-hidden="true" /></span><span>{SITE.phone}</span></a>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-200 hover:text-white min-h-[44px]"><span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10"><MessageCircle className="h-5 w-5 shrink-0 text-cyan-200" width={20} height={20} aria-hidden="true" /></span><span>WhatsApp Us</span></a>
                <div className="flex items-center gap-3 text-slate-200 min-h-[44px]"><span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10"><Clock className="h-5 w-5 shrink-0 text-cyan-200" width={20} height={20} aria-hidden="true" /></span><span>{siteConfig.claims.supportHours}</span></div>
              </div>
              <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 min-h-[180px] sm:min-h-[220px] lg:mt-auto">
                <Image src="/images/contact-support.webp" alt="Customer support team assisting e-commerce sellers" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="min-w-0">
            <form onSubmit={form.handleSubmit(onSubmit)} className="h-full rounded-[1.5rem] border border-border bg-card p-5 shadow-[var(--shadow-md)] sm:p-7 lg:p-8" noValidate>
              <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...form.register("companyWebsite")} />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" required error={err.name?.message} id="contact-name"><Input id="contact-name" aria-invalid={!!err.name} aria-describedby={err.name ? "contact-name-error" : undefined} placeholder="Your name" autoComplete="name" {...form.register("name")} /></Field>
                <Field label="Email" required error={err.email?.message} id="contact-email"><Input id="contact-email" type="email" aria-invalid={!!err.email} aria-describedby={err.email ? "contact-email-error" : undefined} placeholder="you@company.com" autoComplete="email" {...form.register("email")} /></Field>
              </div>
              <div className="mt-5"><Field label="Phone" required error={err.phone?.message} id="contact-phone" hint="+91 and 10-digit mobile number"><Input id="contact-phone" aria-invalid={!!err.phone} aria-describedby={err.phone ? "contact-phone-error contact-phone-hint" : "contact-phone-hint"} placeholder="+91 98765 43210" autoComplete="tel" inputMode="tel" {...form.register("phone")} /></Field></div>
              <div className="mt-5"><Field label="Message" required error={err.message?.message} id="contact-message"><Textarea id="contact-message" aria-invalid={!!err.message} aria-describedby={err.message ? "contact-message-error" : undefined} placeholder="Tell us about your requirement..." {...form.register("message")} /></Field></div>
              <div className="mt-5">
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center">
                    <input type="checkbox" className="h-5 w-5 rounded border-input" aria-invalid={!!err.consent} aria-describedby={err.consent ? "contact-consent-error" : undefined} {...form.register("consent")} />
                  </span>
                  <span className="pt-2.5">I agree to the <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center text-primary underline underline-offset-2">Privacy Policy</Link>. <span className="text-destructive">*</span></span>
                </label>
                {err.consent?.message && <p id="contact-consent-error" className="mt-2 text-xs text-destructive">{err.consent.message}</p>}
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>{submitting ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...</> : "Send Message"}</Button>
                {status === "error" && <Button type="button" variant="outline" size="lg" className="w-full sm:w-auto" onClick={form.handleSubmit(onSubmit)} disabled={submitting}>Retry</Button>}
              </div>
              {status === "success" && <p className="mt-4 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400" role="status"><CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" /> Thanks! We&apos;ll get back to you within 24 hours.</p>}
              {status === "error" && (
                <p className="mt-4 flex flex-col gap-2 text-sm text-destructive" role="alert">
                  <span className="flex items-start gap-2"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span>{errorMsg}</span></span>
                  {unavailable && (
                    <span className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                      <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center font-medium text-primary underline underline-offset-2">WhatsApp karein</a>
                      <a href={`mailto:${SITE.email}`} className="inline-flex min-h-[44px] items-center font-medium text-primary underline underline-offset-2">{SITE.email}</a>
                    </span>
                  )}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children, id, required, hint }: { label: string; error?: string; children: React.ReactNode; id: string; required?: boolean; hint?: string }) {
  return <div className="block space-y-2"><label htmlFor={id} className="text-sm font-medium">{label}{required && <span className="text-destructive"> *</span>}</label>{children}{hint && !error && <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p>}{error && <p id={`${id}-error`} className="text-xs text-destructive">{error}</p>}</div>;
}
