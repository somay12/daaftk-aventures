# QA Report - DAAFK Ventures (Step 6)

## What changed
- **Contact form safety**: /api/contact now enforces 10KB body limit, returns 503 with Hindi fallback message + unavailable:true when no delivery config is set in production. In NODE_ENV=development only, logs submission to console and returns success. Supports Resend (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL) or webhook/form endpoint fallback. Contact UI shows WhatsApp + email fallback when unavailable.
- **Stats consistency**: Confirmed +340% wording is consistent across src/data/stats.ts and hero card (Avg Sales Growth +340%).
- **SEO/metadata**: Root layout has canonical metadataBase, OG/Twitter image /og.png (1200x630, present in public/og.png), favicon + apple-touch-icon, Organization + WebSite JSON-LD. Per-page unique title/description/canonical/OG/Twitter added for home, about, clients, contact, service pages, legal pages. sitemap.ts and obots.ts use SITE.url.
- **Performance**: Converted large JPG images in public/images to WebP and updated references; removed unused public/photos/img.png (1.9MB) after conversion check (not referenced). Added images.formats=[avif,webp] in 
ext.config.ts. Fonts already use 
ext/font with display: swap. Removed unused deps sonner, @radix-ui/react-select. Lazy/priority image usage preserved via existing 
ext/image patterns.
- **Security/headers**: Added X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy, poweredByHeader:false in 
ext.config.ts; /api/contact has body size limit.
- **QA fixes**: Fixed Nykaa logo reference (/photos/ic-nykka.png), removed conflicting public/icon.png causing /icon.png 500 in dev, improved tap targets for footer legal links and contact consent checkbox, fixed hero star ARIA (ole="img"), fixed OMS eyebrow contrast and accent token contrast (#C2410C).

## Verification
- 
pm run lint: PASS
- 
pm run build: PASS (20 routes, /api/contact dynamic)
- Playwright screenshot audit rerun: no horizontal scroll; remaining flagged tap items are Skip to content (sr-only/focus element) and hidden honeypot checkbox input.
- Link checker rerun: [] (no 404/href issues reported by script)
- Smoke tests (prior run on dev): home load, counters present, contact invalid errors, contact valid success, mobile menu, FAQ toggle, clients hidden when empty - PASS.

## Lighthouse (mobile, production 
ext start -p 3010)
| Category | Before | After | Target |
|---|---:|---:|---:|
| Performance | 59 | 68 | 90+ |
| Accessibility | 93 | 100 | 90+ |
| Best Practices | 100 | 100 | 90+ |
| SEO | 100 | 100 | 90+ |

### Performance below 90 - reasons/fixes
- **Main-thread/JS execution/TBT** remain high (TBT ~520ms, bootup ~1.3s, main-thread ~3.5s). Main contributors are Next/React/Framer Motion chunks and client-hydrated sections.
- **LCP ~4.8s / render-blocking ~910ms** on local production audit; hero/background/media and CSS/chunk loading affect it.
- **Unused JS ~59KB, legacy JS ~12KB** reported by Lighthouse.
- **DOM size** 845 elements (Lighthouse warning).
- **Fixes attempted**: WebP conversion, image format config, removed unused deps, kept existing lazy/priority split. **Not done (would be redesign/risky refactor)**: reducing Framer Motion/client component footprint, section-level code splitting/redesign, aggressive DOM reduction, third-party/font strategy changes beyond existing next/font swap. Recommend auditing on deployed Vercel/real network and considering motion reduction/lazy section hydration if 90+ perf is required.

## Files/assets added or changed (key)
- .env.example - added Resend/contact env vars.
- 
ext.config.ts - security headers, avif/webp, poweredByHeader false.
- src/app/api/contact/route.ts - body limit, delivery config, Resend/webhook, dev-only success fallback.
- src/components/sections/contact.tsx - unavailable fallback UI/WhatsApp/email.
- src/app/layout.tsx, src/app/page.tsx, page metadata files - SEO/canonical/OG/Twitter/JSON-LD.
- src/components/page/service-page.tsx, src/components/page/legal-page.tsx - metadata helpers.
- src/app/globals.css - accent contrast token.
- src/components/sections/hero.tsx, oms-showcase.tsx, ui/section-heading.tsx - a11y/contrast fixes.
- src/components/layout/footer.tsx - tap target fix.
- public/images/*.webp - converted from JPG; old JPGs removed.
- src/app/icon.png, src/app/apple-icon.png, public/apple-touch-icon.png - icon assets.

## Leftover console.log / TODO / unused-file candidates (NOT deleted)
- src/app/api/contact/route.ts:42-style behavior now uses console.log only in development when delivery is not configured; keep if desired for dev diagnostics, otherwise remove.
- src/data/clients.ts: comment // Hidden when empty... See TODO.md.
- TODO.md exists at project root (content not modified by this step).
- qa/* contains many ad-hoc audit scripts and screenshot artifacts; keep or clean manually.
- dev.out.log, dev.err.log, start.out.log, start.err.log created during local runs; can be deleted.
- public/og-image.svg, public/file.svg, public/globe.svg, public/next.svg, public/vercel.svg, public/window.svg appear unreferenced by app code; verify before deleting.
- public/photos/img.webp created from unused large PNG; unreferenced - verify before deleting.
- 
pm audit reports 3 vulnerabilities (2 high, 1 critical) in dependency chain; no force upgrade applied.

## Real info needed from you
1. **Contact delivery credentials**: provide RESEND_API_KEY and confirm CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL (or provide CONTACT_WEBHOOK_URL/auth). Without config, production form will intentionally show fallback (no fake success).
2. **Name spellings**: confirm Mansoon / Navender Gali in src/data/offices.ts.
3. **Clients proof**: real client names/logos/testimonials only after confirmation.
4. **Deploy URL confirmation**: set NEXT_PUBLIC_SITE_URL to final canonical domain in production env.## Step 7 addendum - Legal pages, error pages, trust polish

### What was built
- **Legal routes**: Added /privacy-policy (requested route) with standard India e-commerce SaaS/service structure (data collected, use, third-party services, cookies, sharing, retention/security, rights, contact). Updated /terms and /refund-policy with consistent structure and last-updated date. /privacy now redirects to /privacy-policy.
- **Refund [TO CONFIRM] markers**: Refund policy includes [TO CONFIRM] for cancellation notice period, early termination charges, refund window/eligibility, non-refundable fees/setup charges, refund processing timeline, gateway/processing fee deduction, SLA/service-credit terms. All listed in TODO.md.
- **Draft note**: Legal pages show Draft - legal review pending only when NODE_ENV !== "production".
- **Links**: Footer legal links, bottom bar links, and contact consent checkbox now point to /privacy-policy, /terms, /refund-policy. Sitemap includes /privacy-policy.
- **Error/loading pages**: Branded 
ot-found.tsx with Back to Home + Contact Us; error.tsx client boundary with Try again + Go home and console.error; global-error.tsx minimal fallback; loading.tsx skeleton with no layout-shift-prone dynamic sizing.
- **Trust polish**: Contact section includes clickable WhatsApp, email, phone, and support hours. Footer social icons render only real configured http(s) URLs from src/data/site.ts; missing/invalid socials hidden. No tracking/analytics added; TODO note added for future GA/Pixel + cookie banner requirement.

### Verification
- 
pm run lint: PASS
- 
pm run build: PASS (/privacy-policy, /terms, /refund-policy, /privacy redirect present)
- Step 7 smoke (qa/screenshots/step7-smoke.json): PASS - /privacy-policy 200, /terms 200, /refund-policy 200, /koi-galat-url branded 404, footer privacy link /privacy-policy, contact consent link /privacy-policy.
- Link checker: []
- Screenshots: qa/screenshots/privacy-policy-360.png, privacy-policy-1440.png, 	erms-360.png, 	erms-1440.png, efund-policy-360.png, efund-policy-1440.png, koi-galat-url-360.png, koi-galat-url-1440.png.

### [TO CONFIRM] items for you
- Refund policy: cancellation notice period; early termination charges; refund window/eligibility; non-refundable fees/setup charges; refund processing timeline; payment gateway/processing fee deduction; SLA/service-credit terms.
- Legal counsel review of Privacy/Terms/Refund before final publication.
- Confirm all social profile URLs in src/data/site.ts are final/real.
- Office spellings still pending: Mansoon, Navender Gali in src/data/offices.ts.
## Legal typography/layout polish

- **Reusable layout**: Added src/components/page/legal-layout.tsx used by /privacy-policy, /terms, /refund-policy. Includes H1, muted last-updated, intro, centered max-w-3xl content card, responsive padding (px-5 mobile, sm:px-8/py-10, lg:px-10/py-12), navbar-safe top padding (pt-24?lg:pt-32), no navbar overlap.
- **Semantic formatting**: Each section is <section aria-labelledby> with <h2> (	ext-2xl, semibold, scroll-mt-28). Paragraphs use 	ext-base leading-7 mb-4 max-w-[70ch] text-muted-foreground. Lists use <ul> with ml-6 list-disc space-y-2. Links have primary color, underline, hover/focus ring. Heading numbering preserved.
- **TOC**: Desktop lg+ sticky “On this page” sidebar with anchor links to h2 ids; hidden on mobile.
- **Contact block**: Bottom “Questions? Contact us” with mailto:support@daafkventures.com and WhatsApp button.
- **Refund markers**: [TO CONFIRM] rendered as amber badge via Confirm component.
- **Draft banner**: Dev-only Draft - legal review pending amber note above content; hidden in production (NODE_ENV !== "production").
- **Spacing/overflow check**: 360px check shows no horizontal scroll; section gap 48px (space-y-12).

## Verification
- 
pm run lint: PASS
- 
pm run build: PASS
- Screenshots: qa/screenshots/privacy-policy-360.png, privacy-policy-768.png, privacy-policy-1440.png, 	erms-360.png, 	erms-768.png, 	erms-1440.png, efund-policy-360.png, efund-policy-768.png, efund-policy-1440.png
- Dev server restarted foreground after build/clean (
pm run dev).
