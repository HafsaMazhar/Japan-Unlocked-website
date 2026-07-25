import Link from "next/link";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export default async function DestinationsHubPage() {
  const destinations = await prisma.destination.findMany({
    where: { guideStatus: "published" },
    orderBy: [{ isGoldenRoute: "desc" }, { name: "asc" }],
  });

  const comingSoon = await prisma.destination.findMany({
    where: { guideStatus: "coming_soon" },
    orderBy: { name: "asc" },
  });

  return (
    <div className="container section">
      <div className="eyebrow">Destinations</div>
      <h1 className="h1">Where to go, and what's actually there.</h1>
      <p className="lede" style={{ marginTop: 16, marginBottom: 40 }}>
        Each guide shares its neighbourhood data with the Neighbourhood Matcher tool —
        one source of truth, not two lists that drift apart.
      </p>

      <div className="grid grid-4">
        {destinations.map((d) => (
          <Link key={d.id} href={`/destinations/${d.slug}`} className="card">
            {d.isGoldenRoute && (
              <div style={{ fontSize: 10.5, fontWeight: 600, color: "var(--shu-500)", marginBottom: 6, textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                Golden Route
              </div>
            )}
            <div style={{ fontWeight: 600, color: "var(--ink-900)" }}>{d.name}</div>
            <div style={{ fontSize: 12.5, opacity: 0.6, margin: "4px 0 10px" }}>{d.region}</div>
            <div style={{ fontSize: 13.5, opacity: 0.75 }}>{d.shortDescription}</div>
          </Link>
        ))}
      </div>

      {comingSoon.length > 0 && (
        <div style={{ marginTop: 48 }}>
          <h2 className="h2" style={{ fontSize: 20 }}>
            Coming soon
          </h2>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
            {comingSoon.map((d) => (
              <span
                key={d.id}
                style={{
                  fontSize: 13,
                  padding: "8px 14px",
                  border: "1px solid var(--mist-300)",
                  borderRadius: "var(--radius-sm)",
                  opacity: 0.6,
                }}
              >
                {d.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
