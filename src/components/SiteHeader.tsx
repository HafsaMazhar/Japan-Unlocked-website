"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { href: "/destinations", label: "Destinations" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
];

/**
 * Original design — no public-site mockup was supplied (only the admin
 * dashboard mockup was), so this uses the same real token system
 * (ink-900 / shu-500 / paper-100 / Zen Kaku Gothic) applied to a public
 * header rather than guessed defaults.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "var(--paper-white)",
        borderBottom: "1px solid var(--mist-300)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 68,
          display: "flex",
          alignItems: "center",
          gap: 32,
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 19,
            color: "var(--ink-900)",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>⛩</span> JapanUnlocked
        </Link>

        <nav style={{ display: "flex", gap: 24, marginLeft: "auto" }} className="site-nav-desktop">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ fontSize: 14, fontWeight: 500, color: "var(--graphite-800)" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/newsletter"
            style={{
              background: "var(--shu-500)",
              color: "var(--paper-100)",
              padding: "8px 16px",
              borderRadius: "var(--radius-md)",
              fontSize: 13.5,
              fontWeight: 600,
            }}
          >
            Get the newsletter
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          style={{ marginLeft: "auto", display: "none" }}
          className="site-nav-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            padding: 16,
            gap: 12,
            borderTop: "1px solid var(--mist-300)",
          }}
        >
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <style>{`
        @media (max-width: 720px) {
          .site-nav-desktop { display: none !important; }
          .site-nav-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}
