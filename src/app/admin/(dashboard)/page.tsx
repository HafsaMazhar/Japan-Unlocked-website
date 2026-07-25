import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

function daysAgo(date: Date | null) {
  if (!date) return null;
  return Math.floor((Date.now() - date.getTime()) / (24 * 60 * 60 * 1000));
}

function freshnessStatus(mostRecentUpdate: Date | null) {
  if (!mostRecentUpdate) return "stale";
  const age = Date.now() - mostRecentUpdate.getTime();
  if (age > NINETY_DAYS_MS) return "stale";
  if (age > NINETY_DAYS_MS / 2) return "aging";
  return "fresh";
}

export default async function AdminDashboardHome() {
  // Spec §4: dashboard home flags tourist tax, seasonal forecasts, and
  // holiday periods specifically — "these three are the site's credibility
  // backbone." Pull the most recent updatedAt per table to check.
  const [
    taxRules,
    seasonalForecasts,
    holidayPeriods,
    destinationCount,
    ryokanCount,
    subscriberCount,
  ] = await Promise.all([
    prisma.touristTaxRule.findFirst({ orderBy: { updatedAt: "desc" } }),
    prisma.seasonalForecast.findFirst({ orderBy: { updatedAt: "desc" } }),
    prisma.holidayPeriod.findFirst({ orderBy: { updatedAt: "desc" } }),
    prisma.destination.count(),
    prisma.ryokanProperty.count(),
    prisma.newsletterSubscriber.count({ where: { status: "active" } }),
  ]);

  const freshnessRows = [
    { name: "Tourist Tax Rules", updatedAt: taxRules?.updatedAt ?? null, href: "/admin/tourist-tax" },
    { name: "Seasonal Forecasts", updatedAt: seasonalForecasts?.updatedAt ?? null, href: "/admin/seasonal" },
    { name: "Holiday Periods", updatedAt: holidayPeriods?.updatedAt ?? null, href: "/admin/holidays" },
  ];

  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Dashboard</div>
          <div className="panel-sub">Content freshness at a glance</div>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="num">{destinationCount}</div>
          <div className="label">Destinations published</div>
        </div>
        <div className="stat-card">
          <div className="num">24</div>
          <div className="label">Tools live</div>
        </div>
        <div className="stat-card">
          <div className="num">{ryokanCount}</div>
          <div className="label">Ryokan listings</div>
        </div>
        <div className="stat-card">
          <div className="num">{subscriberCount}</div>
          <div className="label">Newsletter subscribers</div>
        </div>
      </div>

      <div className="freshness-panel">
        <h3>Data freshness</h3>
        <div className="sub">
          Flagging anything not updated in 90+ days — these three datasets are the site&apos;s credibility backbone.
        </div>

        {freshnessRows.map((row) => {
          const age = daysAgo(row.updatedAt);
          const status = freshnessStatus(row.updatedAt);
          return (
            <div className="freshness-row" key={row.name}>
              <div className={`freshness-dot ${status}`} />
              <div className="freshness-name">{row.name}</div>
              <div className="freshness-detail">
                {age === null ? "no data yet" : `updated ${age}d ago`}
              </div>
              <a className="freshness-action" href={row.href}>
                Review →
              </a>
            </div>
          );
        })}
      </div>

      <div className="activity-panel">
        <h3>Recent activity</h3>
        {/* TODO: wire to ContentVersion once versioning (§7, build last) exists */}
        <div className="activity-row">
          <div className="activity-time">—</div>
          <div>Version history not wired up yet</div>
        </div>
      </div>
    </div>
  );
}
