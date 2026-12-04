export const siteConfig = {
  name: "DAAFK Ventures",
  tagline: "E-Commerce OMS & Growth Partner",
  description:
    "Real-time tracking, automated order management, and expert e-commerce support — everything you need to manage and grow your online business is right here.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://daafkventures.com",
  email: "support@daafkventures.com",
  phone: "+91 96600 60486",
  phoneHref: "tel:+919660060486",
  whatsapp: "https://wa.me/919660060486",
  whatsappExpert:
    "https://wa.me/919660060486?text=Hi%20DAAFK%20Ventures,%20I%20would%20like%20to%20talk%20to%20an%20expert.",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  socials: {
    instagram: "https://www.instagram.com/the_afk_elite/",
    linkedin: "https://www.linkedin.com/company/daafk-ventures/",
    youtube: "https://www.youtube.com/@AFKelite",
    facebook: "https://www.facebook.com/profile.php?id=61572238816002",
  },
  claims: {
    sellers: "500+",
    sellersLabel: "Active Sellers",
    brands: "500+",
    brandsLabel: "Brands",
    marketplaces: "18+",
    marketplacesLabel: "Marketplaces",
    supportHours: "Mon–Sat, 10am–7pm IST",
    supportShort: "Mon–Sat, 10am–7pm IST support",
  },
} as const;

export type SiteConfig = typeof siteConfig;
