"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type CostData = {
  id: string; city: string; housingType: string; rentYen: number; utilitiesYen: number;
  transportYen: number; coworkingYen: number; foodYenByTier: Record<string, number>; miscYenByTier: Record<string, number>;
};

export default function RegionCostComparisonPage() {
  const [data, setData] = useState<CostData[]>([]);
  const [tier, setTier] = useState("mid");

  useEffect(() => {
    fetch("/api/cost-of-living").then((r) => r.json()).then((d) => setData(d.items ?? []));
  }, []);

  const cities = [...new Set(data.map((d) => d.city))];

  function totalFor(city: string) {
    const entry = data.find((d) => d.city === city);
    if (!entry) return 0;
    return entry.rentYen + entry.utilitiesYen + entry.transportYen + entry.coworkingYen + (entry.foodYenByTier?.[tier] ?? 0) + (entry.miscYenByTier?.[tier] ?? 0);
  }

  const ranked = cities.map((c) => ({ city: c, total: totalFor(c) })).sort((a, b) => a.total - b.total);

  return (
    <ToolShell eyebrow="Tool" title="Region Cost Comparison"
      description="Every city in Cost of Living Data, ranked side by side for a given lifestyle tier.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Lifestyle tier</label>
          <select value={tier} onChange={(e) => setTier(e.target.value)}>
            <option value="budget">Budget</option>
            <option value="mid">Mid-range</option>
            <option value="comfortable">Comfortable</option>
          </select>
        </div>
        {data.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No cost data seeded yet.</div>}
      </div>

      <div className="tool-output">
        {ranked.map((r, i) => (
          <div key={r.city} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderTop: i > 0 ? "1px solid rgba(246,243,236,0.15)" : "none" }}>
            <span>{i + 1}. {r.city}</span>
            <span style={{ fontFamily: "var(--font-mono)" }}>¥{r.total.toLocaleString()}/mo</span>
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
