"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type Route = {
  id: string; cityFrom: string; cityTo: string;
  unreservedFare: number; greenCarSurcharge: number;
  nozomiMinutes: number | null; hikariMinutes: number | null; kodamaMinutes: number | null;
};

export default function ShinkansenFareComparisonPage() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [routeId, setRouteId] = useState("");

  useEffect(() => {
    fetch("/api/rail-routes").then((r) => r.json()).then((d) => {
      setRoutes(d.items ?? []);
      if (d.items?.[0]) setRouteId(d.items[0].id);
    });
  }, []);

  const route = routes.find((r) => r.id === routeId);

  return (
    <ToolShell eyebrow="Tool" title="Shinkansen Fare Comparison"
      description="Nozomi is fastest but not covered by the JR Pass — see the actual time/cost trade-off per train type.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Route</label>
          <select value={routeId} onChange={(e) => setRouteId(e.target.value)}>
            {routes.map((r) => <option key={r.id} value={r.id}>{r.cityFrom} → {r.cityTo}</option>)}
          </select>
        </div>
        {routes.length === 0 && (
          <div style={{ fontSize: 13, opacity: 0.6 }}>No routes seeded yet — add some in Admin → Rail & Pass Data.</div>
        )}
      </div>

      <div className="tool-output">
        {!route && <div style={{ opacity: 0.6 }}>Select a route</div>}
        {route && (
          <>
            {[
              { label: "Nozomi (fastest, no JR Pass)", minutes: route.nozomiMinutes },
              { label: "Hikari", minutes: route.hikariMinutes },
              { label: "Kodama (all-stops)", minutes: route.kodamaMinutes },
            ].filter((t) => t.minutes != null).map((t) => (
              <div key={t.label} style={{ marginBottom: 20 }}>
                <div className="tool-result-label">{t.label}</div>
                <div className="tool-result-num"><FlipValue value={`${t.minutes} min`} /></div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(246,243,236,0.15)", paddingTop: 16, marginTop: 8 }}>
              <div className="tool-result-label">Unreserved fare</div>
              <div className="tool-result-num"><FlipValue value={`¥${route.unreservedFare.toLocaleString()}`} /></div>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  );
}
