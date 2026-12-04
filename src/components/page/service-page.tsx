import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES } from "@/data/pages";
import { PageHero } from "@/components/page/page-hero";
import { ImageTextSection } from "@/components/page/image-text-section";
import { CtaBanner } from "@/components/page/cta-banner";

type Props = { slug: string };

export function getPage(slug: string) { return PAGES[slug]; }

export function buildPageMetadata(slug: string): Metadata {
  const page = PAGES[slug];
  if (!page) return {};
  const title = `${page.title} | DAAFK Ventures`;
  const url = `/${slug}`;
  return {
    title: page.title,
    description: page.subtitle,
    alternates: { canonical: url },
    openGraph: { title, description: page.subtitle, url, images: [{ url: "/og.png", width: 1200, height: 630, alt: page.title }] },
    twitter: { card: "summary_large_image", title, description: page.subtitle, images: ["/og.png"] },
  };
}

export function ServicePage({ slug }: Props) {
  const page = getPage(slug);
  if (!page) notFound();
  return (
    <main>
      <PageHero title={page.title} subtitle={page.subtitle} image={page.heroImage} imageAlt={page.heroImageAlt} crumbs={[{ label: "Home", href: "/" }, { label: page.title }]} />
      {page.sections.map((s, i) => (
        <div key={s.title} className={i % 2 === 1 ? "bg-muted/30" : ""}>
          <ImageTextSection eyebrow={i === 0 ? page.eyebrow : undefined} title={s.title} body={s.body} image={s.image} imageAlt={s.imageAlt} reverse={i % 2 === 1} />
        </div>
      ))}
      <CtaBanner title={page.ctaTitle} body={page.ctaBody} />
    </main>
  );
}
