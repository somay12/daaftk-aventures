# TODO - DAAFK Ventures

## Content / data to confirm
- [ ] **Office address spellings (confirm with client):** `Mansoon` and `Navender Gali` in `src/data/offices.ts` were flagged as possible typos; kept as-is pending confirmation. Duplicate "New Delhi" in Delhi address was removed.
- [ ] **Client logos:** Clients section is hidden when `src/data/clients.ts` has no items. Add real client logos/names (and logo files in `public/logos/clients/` or approved assets) before enabling. Do not use placeholder "Brand Partner" labels.
- [ ] **Verifiable claims:** "India's #1", "Fortune 100+ Brands", "99.9% uptime", and "Proven ROI" were removed/reworded. Replace with verifiable proof/certifications only when available.

## Integrations
- [ ] Confirm current supported marketplace list matches actual integrations; FAQ and marketplace strip should stay in sync.

## Legal / trust (Step 7 - [TO CONFIRM])
- [ ] **Refund window / eligibility period:** define exact refund window in `src/app/refund-policy/page.tsx` (replace `[TO CONFIRM]`).
- [ ] **Cancellation notice period:** define required written notice period before cancellation.
- [ ] **Early termination charges:** define any early termination/setup/resource charges.
- [ ] **Non-refundable fees:** list setup/onboarding/third-party charges that are non-refundable.
- [ ] **Refund processing timeline:** define business days/timeline after approval.
- [ ] **Payment gateway / processing fees:** clarify whether gateway/processing fees are deducted.
- [ ] **SLA / service-credit terms:** define any SLA, uptime, or service-credit commitments, or explicitly state none.
- [ ] **Legal review:** have Privacy Policy, Terms, and Refund Policy reviewed by qualified legal counsel before treating as final.

## Social / analytics
- [ ] **Social URLs:** Footer currently renders only configured real http(s) social URLs from `src/data/site.ts`. Confirm all active brand profiles; remove or replace placeholders before launch.
- [ ] **Analytics/cookies:** No GA/Pixel/tracking added. If analytics/marketing pixels are added later, implement cookie consent/banner and update Privacy Policy before enabling tracking.
