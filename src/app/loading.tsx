export default function Loading() {
  return (
    <main className="container-site py-24 sm:py-28" aria-busy="true" aria-live="polite">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="h-6 w-28 animate-pulse rounded-full bg-muted" />
        <div className="h-12 w-3/4 animate-pulse rounded-xl bg-muted" />
        <div className="h-5 w-full animate-pulse rounded-lg bg-muted" />
        <div className="h-5 w-5/6 animate-pulse rounded-lg bg-muted" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="h-40 animate-pulse rounded-2xl bg-muted" />
          <div className="h-40 animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
    </main>
  );
}
