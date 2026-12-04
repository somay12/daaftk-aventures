export type Service = {
  title: string;
  description: string;
  icon: string;
  featured?: boolean;
};

export const FEATURED_SERVICES: Service[] = [
  {
    title: "E-Commerce Management",
    description:
      "Complete account management on Amazon, Flipkart, Meesho, Myntra, Ajio, Shopify and more — every single day.",
    icon: "Store",
    featured: true,
  },
  {
    title: "OMS Software",
    description:
      "Powerful Order Management System that syncs orders, inventory, and product data from all major platforms in one dashboard.",
    icon: "LayoutDashboard",
    featured: true,
  },
];

export const SERVICES: Service[] = [
  {
    title: "Inventory Management",
    description:
      "Real-time syncing to avoid stockouts and overselling with automated alerts across every channel.",
    icon: "Boxes",
  },
  {
    title: "Catalogue & Listings",
    description:
      "SEO-optimized titles, keyword-rich descriptions, A+ content, and image enhancement that convert.",
    icon: "FileText",
  },
  {
    title: "Analytics & Reporting",
    description:
      "Deep insights on sales performance, returns, and growth so you can make confident decisions.",
    icon: "BarChart3",
  },
  {
    title: "Returns & Reconciliation",
    description:
      "Automated return tracking and payment reconciliation across marketplaces, without the spreadsheet chaos.",
    icon: "RefreshCcw",
  },
];
