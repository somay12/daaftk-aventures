import { siteConfig } from "@/data/site";

export type WhyUsItem = { icon: string; title: string; desc: string };

export const WHY_US: WhyUsItem[] = [
  { icon: "Plug", title: "18+ Platform Integrations", desc: "Seamlessly connected with major Indian and global marketplaces." },
  { icon: "Zap", title: "Real-Time Sync", desc: "Orders, inventory, and product data updated in real time to reduce delays and manual errors." },
  { icon: "Users", title: "Dedicated Expert Team", desc: "Experienced professionals managing your accounts with precision and care." },
  { icon: "TrendingUp", title: "Growth-Focused Execution", desc: "Strategies and operations designed to improve efficiency and support measurable business growth." },
  { icon: "ShieldCheck", title: "Secure & Reliable", desc: "Process discipline and operational controls designed to keep your business data and workflows secure." },
  { icon: "Headphones", title: "Responsive Support", desc: `${siteConfig.claims.supportShort} for your e-commerce operations.` },
  { icon: "BadgeIndianRupee", title: "Affordable Plans", desc: "Flexible pricing designed for startups, SMBs, and enterprise sellers alike." },
  { icon: "Sparkles", title: "Continuous Innovation", desc: "We continuously update our platform with the latest marketplace features." },
];
