import Image from "next/image";
import { cn } from "@/lib/utils";

export function ImageTextSection({
  eyebrow, title, body, image, imageAlt, reverse = false, bullets,
}: {
  eyebrow?: string; title: string; body: string; image: string; imageAlt: string; reverse?: boolean; bullets?: string[];
}) {
  const isSvg = image.toLowerCase().endsWith(".svg");
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className={cn(reverse && "lg:order-2")}>
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">{title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{body}</p>
          {bullets && bullets.length > 0 && (
            <ul className="mt-6 space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={cn("relative", reverse && "lg:order-1")}>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-border bg-muted shadow-lg">
            <Image src={image} alt={imageAlt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" unoptimized={isSvg} />
          </div>
        </div>
      </div>
    </section>
  );
}
