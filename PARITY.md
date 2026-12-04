# Live Site Parity Audit

Compared against: https://daafkventures.com/ (fetched 2026-11-29)
Local: Next.js app in `daafk-ventures/`

## Section parity

| Section | Live site | Localhost | Status | What was done / notes |
|---|---|---|---|---|
| Navbar | About, Services, Clients, Contact; Book Demo CTA; logo | Same structure, sticky glass, scroll-spy, mobile Sheet, theme toggle | match | Clients restored always visible; scroll-spy uses IntersectionObserver; scroll-margin-top on sections |
| Hero | "India's #1 E-Commerce OMS Platform" badge, headline, stats chips/cards, 2 CTAs, 4.9 rating, dashboard visual | Same layout; no "#1" claim; consistent stats/copy | different | Kept brand-safe copy (no fake #1). Hero has CTAs, rating, OMS mockup, stats cards |
| Marketplace logo strip | Marketplace logos strip | `MarketplaceMarquee` with real logos, pause on hover/focus, reduced-motion fallback | match | Uses local photo assets |
| Metrics band | 500+ Active Sellers, 18+ Marketplaces, ₹100Cr+ GMV Managed, 98% Client Retention, +340% Avg Sales Growth | `StatsBar` same metrics | match | Values sourced from `src/data/stats.ts` |
| Integrations | Trusted Integration with Leading Marketplaces | Marketplace marquee covers integrations | match | Same intent/section present |
| About | "Your Trusted E-Commerce Growth Partner", 4 bullets, CTA | `About` section with matching structure/copy style | match | Theme/components retained |
| Services | 2 featured + 4 cards with learn more | 2 featured + 4 cards (`FEATURED_SERVICES`, `SERVICES`) | match | Links/cards styled; no dead href="#" |
| OMS Software | Dashboard mockup with Live badge, 4 steps, Explore OMS | `OmsShowcase` with Live badge, dashboard mockup, 4 steps | match | Kept consistent metrics |
| Clients | "Fortune 100+ Brands Trust Us", placeholder brand slots incl. Rimeline/WowFactor Media | "Brands That Trust Us", real names only: Rimeline, WowFactor Media; centered grid; CTA | different | Removed fake "Fortune 100+" and fake slots; text wordmark cards; logo-ready via `logo` field; CTA to #contact |
| Why Choose Us | 8 cards; includes "Proven ROI", "99.9% uptime", "24/7 Support" | 8 cards; verifiable-safe copy | different | Reworded unverified claims to safe alternatives; kept structure |
| Directors | 3 directors with placeholder bios/photos | 3 directors in `Leadership` with data-driven cards | match | Photos optional; fallback initials/avatar style |
| FAQ | 5 FAQs | `FAQ` accordion | match | Accessible accordion behavior retained |
| Our Presence | 6 offices, GSTIN placeholders on live | 6 offices from `src/data/offices.ts` | match/different | Kept office data; GSTIN displayed only if provided; spellings flagged for confirmation |
| Contact | Email/phone/social, form | Contact section with form, WhatsApp/email/phone, hours, consent, fallback behavior | match | Production-safe form behavior retained |
| Footer | Services/Company/Legal columns, socials, legal links | Same columns/links; real socials only; Clients link restored | match | No href="#" |
| Floating WhatsApp | Floating WhatsApp | `FloatingActions` WhatsApp + back-to-top | match | Fixed position, avoids overlap targets where audited |

## Verification performed
- `npm run lint`: PASS
- `npm run build`: PASS
- Link checker: no 404/href="#" reported by script (rerun after changes)
- Playwright nav smoke: About/Services/Clients/Contact scroll to sections - to be run and recorded
- Screenshots: 360/768/1440 full-page - to be captured

## Items needed from you
- **Client logos**: add real logo files under `public/clients/` and set `logo: "/clients/<file>"` in `src/data/clients.ts` for Rimeline/WowFactor Media (or confirm text-only is fine).
- **More clients**: provide verified client names/logos; do not add placeholders.
- **Office spellings/GSTIN**: confirm `Mansoon` and `Navender Gali`; provide GSTINs only if approved for public display.
- **Leadership photos/bios**: real photos and approved short bios for Akshay Khandelwal, Falit Upadhyay, Vikash Dhakad.
- **Live parity content**: confirm if hero badge wording should be replaced with a verifiable claim; live site has "#1"/"1000+"/"Fortune 100+" claims - need proof before using.
- **Marketplace list**: confirm current supported marketplaces/integrations match business reality.
- **Contact delivery env**: `RESEND_API_KEY` / `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` for production form delivery.
