import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await prisma.destination.findUnique({
    where: { slug },
    include: {
      neighbourhoods: { orderBy: { orderIndex: "asc" } },
      highlights: { orderBy: { orderIndex: "asc" } },
    },
  });

  if (!destination) notFound();

  return (
    <div>
      <section style={{ background: "var(--ink-900)", color: "var(--paper-100)" }}>
        <div className="container section-narrow">
          <div className="eyebrow" style={{ color: "var(--amber-500)" }}>{destination.region}</div>
          <h1 className="h1" style={{ color: "var(--paper-100)", fontSize: 40 }}>
            {destination.name}
          </h1>
          <p style={{ marginTop: 12, opacity: 0.85, maxWidth: 600 }}>{destination.shortDescription}</p>
        </div>
      </section>

      {destination.highlights.length > 0 && (
        <section className="container section">
          <h2 className="h2">Highlights</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {destination.highlights.map((h) => (
              <div className="card" key={h.id}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{h.title}</div>
                <div style={{ fontSize: 13.5, opacity: 0.75 }}>{h.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {destination.neighbourhoods.length > 0 && (
        <section className="container section" style={{ paddingTop: 0 }}>
          <h2 className="h2">Neighbourhoods</h2>
          <p style={{ fontSize: 13, opacity: 0.6, marginBottom: 24 }}>
            Same list the Neighbourhood Matcher tool draws from.
          </p>
          <div className="grid grid-3">
            {destination.neighbourhoods.map((n) => (
              <div className="card" key={n.id}>
                <div
                  style={{
                    fontSize: 10.5,
                    fontFamily: "var(--font-mono)",
                    textTransform: "uppercase",
                    color: "var(--shu-500)",
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  {n.tag}
                </div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{n.name}</div>
                <div style={{ fontSize: 13.5, opacity: 0.75 }}>{n.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
