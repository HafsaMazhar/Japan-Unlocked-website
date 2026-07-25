import Link from "next/link";

// Legal/utility pages (Privacy, Terms, Affiliate Disclosure, Editorial
// Policy, Contact) are linked from every mockup footer per the spec, but
// per Gaps §5.7 none of them have been designed yet. Links point somewhere
// real (an /about anchor) rather than a 404 until those pages exist.
export function SiteFooter() {
  return (
    <footer
      style={{
        background: "var(--ink-900)",
        color: "var(--paper-100)",
        marginTop: 80,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "48px 24px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div style={{ maxWidth: 320 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, marginBottom: 8 }}>
            ⛩ JapanUnlocked
          </div>
          <p style={{ fontSize: 13, opacity: 0.7, lineHeight: 1.6 }}>
            24 tools for planning a Japan trip, built on numbers that are actually kept current.
          </p>
        </div>

        <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 11.5, fontFamily: "var(--font-mono)", opacity: 0.5, marginBottom: 12, textTransform: "uppercase" }}>
              Site
            </div>
            <FooterLink href="/destinations">Destinations</FooterLink>
            <FooterLink href="/tools">Tools</FooterLink>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/newsletter">Newsletter</FooterLink>
          </div>
          <div>
            <div style={{ fontSize: 11.5, fontFamily: "var(--font-mono)", opacity: 0.5, marginBottom: 12, textTransform: "uppercase" }}>
              Legal
            </div>
            {/* Not designed yet — Gaps §5.7 — pointing at /about until real pages exist */}
            <FooterLink href="/about">Privacy</FooterLink>
            <FooterLink href="/about">Terms</FooterLink>
            <FooterLink href="/about">Affiliate Disclosure</FooterLink>
            <FooterLink href="/about">Editorial Policy</FooterLink>
            <FooterLink href="/about">Contact</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <Link href={href} style={{ fontSize: 13.5, opacity: 0.85 }}>
        {children}
      </Link>
    </div>
  );
}
