import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { FloatingActions } from "@/components/layout/floating-actions";
import { HashScroll } from "@/components/layout/hash-scroll";
import { SITE } from "@/lib/constants";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta", display: "swap" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1220" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "DAAFK Ventures – One-Click Solution for E-Commerce Businesses", template: "%s | DAAFK Ventures" },
  description: SITE.description,
  keywords: ["e-commerce OMS", "order management system", "e-commerce management", "marketplace integration", "DAAFK Ventures", "India e-commerce"],
  openGraph: {
    type: "website", locale: "en_IN", url: SITE.url, siteName: SITE.name,
    title: "DAAFK Ventures – One-Click Solution for E-Commerce Businesses",
    description: SITE.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "DAAFK Ventures" }],
  },
  twitter: { card: "summary_large_image", title: "DAAFK Ventures – One-Click Solution for E-Commerce Businesses", description: SITE.description, images: ["/og.png"] },
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  email: SITE.email,
  telephone: SITE.phone,
  sameAs: Object.values(SITE.socials),
  contactPoint: [{ "@type": "ContactPoint", telephone: SITE.phone, email: SITE.email, contactType: "customer support", areaServed: "IN", availableLanguage: ["en", "hi"] }],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} ${plusJakarta.variable} antialiased`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <HashScroll />
          <ScrollProgress />
          <Navbar />
          <div id="main-content">{children}</div>
          <Footer />
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
