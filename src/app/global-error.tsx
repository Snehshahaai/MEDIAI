"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#05080f", color: "#f4f7fb", margin: 0 }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>MedLearn 2.0 encountered a critical error</h1>
          <p style={{ color: "#a8b6cc", marginBottom: "1.5rem", maxWidth: "28rem" }}>
            Please reload the page or try again shortly.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{ background: "#2dd4bf", color: "#041312", border: "none", borderRadius: "0.75rem", padding: "0.65rem 1.25rem", fontWeight: 700, cursor: "pointer" }}
          >
            Reload App
          </button>
        </div>
      </body>
    </html>
  );
}
