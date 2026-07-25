import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TOOL_ROUTES, TOOL_META } from "@/lib/toolRoutes";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
import "./public.css";

export default async function HomePage() {
  const [destinations, partners] = await Promise.all([
    prisma.destination.findMany({
      where: { guideStatus: "published" },
      take: 4,
      orderBy: { name: "asc" },
    }),
    prisma.affiliatePartner.findMany({ where: { active: true }, orderBy: { orderIndex: "asc" } }),
  ]);

  const featuredTools = TOOL_ROUTES.slice(0, 6);

  return (
    <>
      <SiteHeader />
      <main>
        {/* ===== Hero ===== */}
        <section style={{ background: "var(--mist-200)" }}>
          <div className="container section">
            <div className="eyebrow">22 tools · kept current, not left to rot</div>
            <h1 className="h1">Japan travel, run on real numbers.</h1>
            <p className="lede" style={{ marginTop: 16 }}>
              Every calculator here reads from a database someone actually updates —
              not a spreadsheet copied once in 2019. Rail fares, tourist tax, cherry
              blossom forecasts, ryokan pricing: current, not evergreen-and-wrong.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 12 }}>
              <Link href="/tools" className="btn btn-shu">
                Browse all tools
              </Link>
              <Link href="/destinations" className="btn btn-outline">
                Explore destinations
              </Link>
            </div>
          </div>
        </section>

        {/* ===== Featured tools ===== */}
        <section className="container section">
          <h2 className="h2">Start with one of these</h2>
          <p className="lede" style={{ marginBottom: 32 }}>
            The rail cluster and tourist tax calculator are the most-used — most trips start there.
          </p>
          <div className="grid grid-3">
            {featuredTools.map((route) => {
              const meta = TOOL_META[route];
              return (
                <Link key={route} href={route} className="card">
                  <div style={{ fontWeight: 600, color: "var(--ink-900)", marginBottom: 6 }}>
                    {meta.title}
                  </div>
                  <div style={{ fontSize: 13.5, opacity: 0.7 }}>{meta.description}</div>
                </Link>
              );
            })}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link href="/tools" style={{ fontSize: 14, fontWeight: 600, color: "var(--shu-500)" }}>
              See all 22 tools →
            </Link>
          </div>
        </section>

        {/* ===== Destinations ===== */}
        {destinations.length > 0 && (
          <section className="container section" style={{ paddingTop: 0 }}>
            <h2 className="h2">Destination guides</h2>
            <div className="grid grid-4">
              {destinations.map((d) => (
                <Link key={d.id} href={`/destinations/${d.slug}`} className="card">
                  <div style={{ fontWeight: 600, color: "var(--ink-900)" }}>{d.name}</div>
                  <div style={{ fontSize: 12.5, opacity: 0.6, marginTop: 4 }}>{d.region}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ===== Trust strip ===== */}
        {partners.length > 0 && (
          <section style={{ borderTop: "1px solid var(--mist-300)", borderBottom: "1px solid var(--mist-300)" }}>
            <div className="container section-narrow">
              <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", opacity: 0.5, marginBottom: 16, textTransform: "uppercase" }}>
                We link out to
              </div>
              <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
                {partners.map((p) => (
                  <a key={p.id} href={p.url} style={{ fontSize: 14, fontWeight: 600, color: "var(--ink-900)" }}>
                    {p.name}
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
