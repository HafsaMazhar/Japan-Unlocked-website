import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export default async function AboutPage() {
  const [team, values, timeline, stats] = await Promise.all([
    prisma.teamMember.findMany({ orderBy: { orderIndex: "asc" } }),
    prisma.companyValue.findMany({ orderBy: { orderIndex: "asc" } }),
    prisma.companyTimelineEntry.findMany({ orderBy: { orderIndex: "asc" } }),
    prisma.companyStat.findMany({ orderBy: { orderIndex: "asc" } }),
  ]);

  return (
    <div>
      <section style={{ background: "var(--mist-200)" }}>
        <div className="container section">
          <div className="eyebrow">About</div>
          <h1 className="h1">Why this exists</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            Most Japan travel content is written once and never touched again.
            The tourist tax changes, the JR Pass gets a 70% price hike, and the
            "definitive guide" from 2019 quietly becomes wrong. We built the
            opposite: tools backed by data someone is responsible for keeping current.
          </p>
        </div>
      </section>

      {stats.length > 0 && (
        <section className="container section">
          <div className="grid grid-4">
            {stats.map((s) => (
              <div className="card" key={s.id} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 32, fontWeight: 600, color: "var(--ink-900)" }}>
                  {s.statNumber}
                </div>
                <div style={{ fontSize: 13, opacity: 0.7, marginTop: 6 }}>{s.statLabel}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {values.length > 0 && (
        <section className="container section" style={{ paddingTop: 0 }}>
          <h2 className="h2">What we care about</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {values.map((v) => (
              <div className="card" key={v.id}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{v.icon}</div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{v.title}</div>
                <div style={{ fontSize: 13.5, opacity: 0.7 }}>{v.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {timeline.length > 0 && (
        <section className="container section" style={{ paddingTop: 0 }}>
          <h2 className="h2">How we got here</h2>
          <div style={{ marginTop: 24 }}>
            {timeline.map((t) => (
              <div key={t.id} style={{ display: "flex", gap: 24, padding: "16px 0", borderTop: "1px solid var(--mist-300)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--shu-500)", minWidth: 60 }}>
                  {t.year}
                </div>
                <div style={{ fontSize: 14.5 }}>{t.text}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="container section" style={{ paddingTop: 0 }}>
          <h2 className="h2">Who's behind it</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {team.map((m) => (
              <div className="card" key={m.id}>
                <div style={{ fontWeight: 600 }}>{m.name}</div>
                <div style={{ fontSize: 12.5, color: "var(--shu-500)", fontWeight: 600, marginBottom: 8 }}>{m.role}</div>
                <div style={{ fontSize: 13.5, opacity: 0.7 }}>{m.bio}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
