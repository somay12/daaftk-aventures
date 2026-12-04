import { siteConfig } from "@/data/site";

export const STATS = [
  { value: parseInt(siteConfig.claims.sellers), suffix: "+", label: siteConfig.claims.sellersLabel },
  { value: parseInt(siteConfig.claims.marketplaces), suffix: "+", label: siteConfig.claims.marketplacesLabel },
  { value: 100, prefix: "₹", suffix: "Cr+", label: "GMV Managed" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 340, prefix: "+", suffix: "%", label: "Avg Sales Growth" },
] as const;
