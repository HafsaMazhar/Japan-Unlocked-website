"use client";

import { useState } from "react";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState(""); // bots fill this, humans don't see it
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, honeypot }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="container section" style={{ maxWidth: 560 }}>
      <div className="eyebrow">Newsletter</div>
      <h1 className="h1" style={{ fontSize: 34 }}>
        One email when something changes.
      </h1>
      <p className="lede" style={{ marginTop: 16, marginBottom: 32 }}>
        Fare changes, new tourist tax rules, seasonal forecast updates — not a
        weekly digest, just when the data actually moves.
      </p>

      {status === "done" ? (
        <div className="card" style={{ borderColor: "var(--moss-500)" }}>
          You&apos;re on the list. Check your inbox to confirm.
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              minWidth: 220,
              height: 48,
              border: "1px solid var(--mist-300)",
              borderRadius: "var(--radius-md)",
              padding: "0 16px",
              fontSize: 14,
            }}
          />
          {/* Honeypot — hidden from real users via CSS, bots fill it in */}
          <input
            type="text"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
            aria-hidden="true"
          />
          <button type="submit" className="btn btn-shu" disabled={status === "sending"}>
            {status === "sending" ? "Subscribing…" : "Subscribe"}
          </button>
        </form>
      )}

      {status === "error" && (
        <div style={{ color: "var(--shu-500)", marginTop: 12, fontSize: 13.5 }}>
          Something went wrong — try again.
        </div>
      )}
    </div>
  );
}
