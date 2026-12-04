import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container-site flex min-h-[70dvh] flex-col items-center justify-center py-24 text-center sm:py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">Page not found</h1>
      <p className="mt-4 w-full max-w-xl text-base leading-7 text-muted-foreground break-words">
        The page you’re looking for doesn’t exist or has moved. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg"><Link href="/">Back to Home</Link></Button>
        <Button asChild variant="outline" size="lg"><Link href="/contact">Contact Us</Link></Button>
      </div>
    </main>
  );
}


