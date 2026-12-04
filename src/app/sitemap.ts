import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const routes = [
    "",
    "/about",
    "/clients",
    "/contact",
    "/oms-software",
    "/ecommerce-management",
    "/catalogue-management",
    "/inventory-management",
    "/analytics-reporting",
    "/terms",
    "/privacy-policy",
    "/refund-policy",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
