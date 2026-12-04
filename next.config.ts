import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/ecommerce-management.html", destination: "/ecommerce-management", permanent: true },
      { source: "/oms-software.html", destination: "/oms-software", permanent: true },
      { source: "/oms-softwere", destination: "/oms-software", permanent: true },
      { source: "/oms-softwere/", destination: "/oms-software", permanent: true },
      { source: "/refundpolicy", destination: "/refund-policy", permanent: true },
      { source: "/refundpolicy/", destination: "/refund-policy", permanent: true },
    ];
  },
};

export default nextConfig;
