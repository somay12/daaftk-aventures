export type PageSection = { title: string; body: string; image: string; imageAlt: string };
export type PageContent = {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  sections: PageSection[];
  ctaTitle: string;
  ctaBody: string;
};

export const PAGES: Record<string, PageContent> = {
  "ecommerce-management": {
    slug: "ecommerce-management",
    eyebrow: "E-Commerce Services",
    title: "End-to-End E-Commerce Management",
    subtitle: "From catalogue to reconciliation, we manage your marketplace operations so your brand can focus on growth.",
    heroImage: "/images/hero-packing.webp",
    heroImageAlt: "E-commerce team preparing orders for dispatch",
    sections: [
      { title: "Marketplace Account Management", body: "We handle daily operations across Amazon, Flipkart, Meesho, Myntra, Ajio, Shopify and more. Our team manages listings, pricing, promotions, and account health with precision.", image: "/images/about-office.webp", imageAlt: "Team managing marketplace operations in an office" },
      { title: "Listings, Inventory & Returns", body: "Optimized product listings, real-time inventory control, and automated return tracking keep your channels healthy and your customers satisfied.", image: "/images/service-inventory.webp", imageAlt: "Warehouse shelves representing inventory management" },
      { title: "Growth Built on Data", body: "We use performance insights, advertising strategy, and operational discipline to improve visibility, conversion, and profitability across every channel.", image: "/images/service-analytics.webp", imageAlt: "Analytics dashboard showing business growth" },
    ],
    ctaTitle: "Ready to Scale Your E-Commerce Operations?",
    ctaBody: "Let our experts manage your marketplaces while you focus on building your brand.",
  },
  "oms-software": {
    slug: "oms-software",
    eyebrow: "OMS Software",
    title: "One Dashboard for Every Marketplace",
    subtitle: "DAAFK OMS syncs orders, inventory, and product data across major platforms in real time.",
    heroImage: "/images/oms-team.webp",
    heroImageAlt: "Team reviewing order management dashboard",
    sections: [
      { title: "Centralized Order Management", body: "View and manage orders from Amazon, Flipkart, Meesho, Shopify and more in one place. Reduce manual work and eliminate seller-panel chaos.", image: "/images/pages/oms-dashboard.svg", imageAlt: "Illustration of centralized order management dashboard" },
      { title: "Real-Time Inventory & Returns", body: "Automatically sync stock across platforms to prevent stockouts and overselling. Track returns, refunds, and reconciliation with clarity.", image: "/images/service-inventory.webp", imageAlt: "Inventory shelves representing stock sync" },
      { title: "Smart Analytics & Insights", body: "Understand sales trends, channel performance, and growth opportunities with actionable reporting built for e-commerce teams.", image: "/images/service-analytics.webp", imageAlt: "Business analytics charts and reports" },
    ],
    ctaTitle: "See DAAFK OMS in Action",
    ctaBody: "Get a walkthrough tailored to your channels, order volume, and workflow.",
  },
  "catalogue-management": {
    slug: "catalogue-management",
    eyebrow: "Catalogue Management",
    title: "Product Listings That Convert",
    subtitle: "SEO-optimized titles, rich descriptions, and high-quality catalogue presentation across every marketplace.",
    heroImage: "/images/service-catalogue.webp",
    heroImageAlt: "Product catalogue and listing preparation",
    sections: [
      { title: "SEO-Optimized Listings", body: "We create keyword-rich titles, descriptions, and attributes that improve discoverability and help your products rank on marketplace search.", image: "/images/pages/catalogue-grid.svg", imageAlt: "Illustration of product catalogue grid" },
      { title: "A+ Content & Presentation", body: "High-quality images, structured content, and marketplace-compliant listings build trust and increase conversion rates.", image: "/images/about-analytics.webp", imageAlt: "Laptop showing product content and analytics" },
      { title: "Multi-Channel Consistency", body: "Keep your catalogue accurate and consistent across Amazon, Flipkart, Myntra, Meesho, and other channels from one process.", image: "/images/about-office.webp", imageAlt: "Team managing multi-channel product listings" },
    ],
    ctaTitle: "Upgrade Your Product Catalogue",
    ctaBody: "Let DAAFK Ventures create listings that get found and convert.",
  },
  "inventory-management": {
    slug: "inventory-management",
    eyebrow: "Inventory Management",
    title: "Real-Time Inventory Control",
    subtitle: "Prevent stockouts and overselling with synchronized inventory across every sales channel.",
    heroImage: "/images/service-inventory.webp",
    heroImageAlt: "Warehouse shelves with organized inventory boxes",
    sections: [
      { title: "Multi-Channel Stock Sync", body: "Automatically update inventory levels across marketplaces in real time so every channel reflects accurate stock availability.", image: "/images/pages/inventory-warehouse.svg", imageAlt: "Illustration of warehouse inventory management" },
      { title: "Alerts & Stock Planning", body: "Get low-stock alerts, avoid overselling, and plan replenishment with confidence using operational visibility.", image: "/images/hero-warehouse.webp", imageAlt: "Warehouse operations and stock management" },
      { title: "Fewer Errors, Faster Fulfillment", body: "Accurate inventory data reduces cancellations, improves fulfillment rates, and protects your marketplace account health.", image: "/images/hero-packing.webp", imageAlt: "Packing orders for fast fulfillment" },
    ],
    ctaTitle: "Take Control of Your Inventory",
    ctaBody: "Sync stock across channels and eliminate costly inventory errors.",
  },
  "analytics-reporting": {
    slug: "analytics-reporting",
    eyebrow: "Analytics & Reporting",
    title: "Insights That Drive Growth",
    subtitle: "Deep visibility into sales, returns, channel performance, and growth opportunities.",
    heroImage: "/images/service-analytics.webp",
    heroImageAlt: "Analytics dashboard with charts and reports",
    sections: [
      { title: "Sales & Channel Performance", body: "Track revenue, orders, and channel-wise performance to understand what drives growth and where to optimize.", image: "/images/pages/analytics-charts.svg", imageAlt: "Illustration of analytics charts and growth metrics" },
      { title: "Returns & Reconciliation Visibility", body: "Monitor returns, refunds, and payment reconciliation with clear reporting so nothing slips through the cracks.", image: "/images/service-returns.webp", imageAlt: "Returns and reconciliation workflow" },
      { title: "Actionable Business Decisions", body: "Turn data into action with reports designed for operators, founders, and growth teams.", image: "/images/about-analytics.webp", imageAlt: "Team reviewing business analytics on laptop" },
    ],
    ctaTitle: "Make Data-Driven Decisions",
    ctaBody: "Get clear reporting across every marketplace and growth channel.",
  },
};
