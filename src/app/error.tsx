"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container-site flex min-h-[70dvh] flex-col items-center justify-center py-24 text-center sm:py-28">
      <p className="eyebrow">Error</p>
      <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">Something went wrong</h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">An unexpected error occurred. Please try again.</p>
      <div className="mt-8 flex gap-3">
        <Button onClick={reset} size="lg">Try again</Button>
        <Button asChild variant="outline" size="lg"><Link href="/">Go home</Link></Button>
      </div>
    </main>
  );
}
