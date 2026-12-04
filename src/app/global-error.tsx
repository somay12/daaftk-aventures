"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  console.error(error);
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0B1220", color: "#fff" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
          <div>
            <h1 style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>Something went wrong</h1>
            <p style={{ color: "#cbd5e1", marginBottom: "1.5rem" }}>An unexpected error occurred.</p>
            <button onClick={reset} style={{ padding: "0.75rem 1.25rem", borderRadius: "999px", border: 0, background: "#c2410c", color: "#fff", fontWeight: 600, cursor: "pointer" }}>Try again</button>
          </div>
        </main>
      </body>
    </html>
  );
}
