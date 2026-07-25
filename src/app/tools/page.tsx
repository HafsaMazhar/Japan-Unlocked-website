import Link from "next/link";
import { TOOL_ROUTES, TOOL_META } from "@/lib/toolRoutes";

export default function ToolsIndexPage() {
  return (
    <div className="container section">
      <div className="eyebrow">All tools</div>
      <h1 className="h1">22 tools, one database each keeps honest.</h1>
      <p className="lede" style={{ marginTop: 16, marginBottom: 40 }}>
        Every tool below pulls from the same admin-managed data the freshness
        panel tracks — nothing here is a static one-time calculation.
      </p>

      <div className="grid grid-3">
        {TOOL_ROUTES.map((route) => {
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
    </div>
  );
}
