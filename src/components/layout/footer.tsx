import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

function IconLi() { return <svg viewBox="0 0 24 24" width="20" height="20" className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" focusable="false"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>; }
function IconIg() { return <svg viewBox="0 0 24 24" width="20" height="20" className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" focusable="false"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm4.25 4a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5Zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm5.4-2.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" /></svg>; }
function IconFb() { return <svg viewBox="0 0 24 24" width="20" height="20" className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" focusable="false"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" /></svg>; }
function IconYt() { return <svg viewBox="0 0 24 24" width="20" height="20" className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" focusable="false"><path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.53 3.56 12 3.56 12 3.56s-7.53 0-9.39.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.13c1.86.5 9.39.5 9.39.5s7.53 0 9.39-.5a3 3 0 0 0 2.11-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.56 15.57V8.43L15.82 12l-6.26 3.57Z" /></svg>; }

const socials = [
  { href: SITE.socials.instagram, label: "Instagram", icon: IconIg },
  { href: SITE.socials.linkedin, label: "LinkedIn", icon: IconLi },
  { href: SITE.socials.youtube, label: "YouTube", icon: IconYt },
  { href: SITE.socials.facebook, label: "Facebook", icon: IconFb },
].filter((s) => typeof s.href === "string" && s.href.startsWith("http"));

export function Footer() {
  const companyLinks = [["About Us", "/#about"], ["Our Clients", "/#clients"], ["Contact Us", "/#contact"]];
  return (
    <footer className="border-t border-white/10 bg-navy text-slate-300">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="logo-glow inline-flex items-center rounded-lg bg-white p-1">
              <Image src="/logo.png" alt="DAAFK Ventures" width={180} height={48} className="h-10 w-auto sm:h-11" sizes="160px" />
            </Link>
            <p className="mt-4 max-w-[65ch] text-sm leading-6 text-slate-400 break-words">One-click solution for e-commerce businesses. Advanced OMS and expert e-commerce services for brands that want to grow faster.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-cyan/40 hover:text-white"><Icon /></a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-heading font-semibold text-white">Services</p>
            <ul className="mt-4 space-y-1 text-sm">
              {[["E-Commerce Services", "/ecommerce-management"], ["OMS Software", "/oms-software"], ["Catalogue Management", "/catalogue-management"], ["Inventory Management", "/inventory-management"], ["Analytics & Reporting", "/analytics-reporting"]].map(([l, h]) => <li key={h}><Link href={h} className="inline-flex min-h-[44px] items-center hover:text-white transition-colors">{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="font-heading font-semibold text-white">Company</p>
            <ul className="mt-4 space-y-1 text-sm">
              {companyLinks.map(([l, h]) => <li key={h}><Link href={h} className="inline-flex min-h-[44px] items-center hover:text-white transition-colors">{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="font-heading font-semibold text-white">Legal</p>
            <ul className="mt-4 space-y-1 text-sm">
              {[["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy-policy"], ["Refund Policy", "/refund-policy"]].map(([l, h]) => <li key={h}><Link href={h} className="inline-flex min-h-[44px] items-center hover:text-white transition-colors">{l}</Link></li>)}
            </ul>
            <div className="mt-6 space-y-2 text-sm">
              <a href={`mailto:${SITE.email}`} className="flex gap-3 hover:text-white min-h-[44px] items-center break-all"><Mail className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" /><span className="min-w-0">{SITE.email}</span></a>
              <a href={SITE.phoneHref} className="flex gap-3 hover:text-white min-h-[44px] items-center"><Phone className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />{SITE.phone}</a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>� 2024�2026 DAAFK Ventures. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-2 gap-y-1"><Link href="/terms" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 hover:text-white">Terms</Link><Link href="/privacy-policy" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 hover:text-white">Privacy</Link><Link href="/refund-policy" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 hover:text-white">Refund</Link></div>
        </div>
      </div>
    </footer>
  );
}

