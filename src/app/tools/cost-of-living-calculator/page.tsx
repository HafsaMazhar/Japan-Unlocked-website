"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type CostData = {
  id: string; city: string; housingType: string; rentYen: number; utilitiesYen: number;
  transportYen: number; coworkingYen: number; foodYenByTier: Record<string, number>; miscYenByTier: Record<string, number>;
};

export default function CostOfLivingCalculatorPage() {
  const [data, setData] = useState<CostData[]>([]);
  const [city, setCity] = useState("");
  const [tier, setTier] = useState("mid");

  useEffect(() => {
    fetch("/api/cost-of-living").then((r) => r.json()).then((d) => {
      setData(d.items ?? []);
      if (d.items?.[0]) setCity(d.items[0].city);
    });
  }, []);

  const entry = data.find((d) => d.city === city);
  const food = entry?.foodYenByTier?.[tier] ?? 0;
  const misc = entry?.miscYenByTier?.[tier] ?? 0;
  const total = (entry?.rentYen ?? 0) + (entry?.utilitiesYen ?? 0) + (entry?.transportYen ?? 0) + (entry?.coworkingYen ?? 0) + food + misc;

  return (
    <ToolShell eyebrow="Tool" title="Cost of Living Calculator"
      description="Estimate a monthly budget for an extended stay — rent, utilities, food, transport, and coworking.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>City</label>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            {data.map((d) => <option key={d.id} value={d.city}>{d.city}</option>)}
          </select>
        </div>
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
        <div className="tool-result-label">Estimated monthly total</div>
        <div className="tool-result-num"><FlipValue value={`¥${total.toLocaleString()}`} /></div>
        {entry && (
          <div style={{ marginTop: 20, fontSize: 13, opacity: 0.8, lineHeight: 2 }}>
            <div>Rent: ¥{entry.rentYen.toLocaleString()}</div>
            <div>Utilities: ¥{entry.utilitiesYen.toLocaleString()}</div>
            <div>Food: ¥{food.toLocaleString()}</div>
            <div>Transport: ¥{entry.transportYen.toLocaleString()}</div>
            <div>Coworking: ¥{entry.coworkingYen.toLocaleString()}</div>
            <div>Misc: ¥{misc.toLocaleString()}</div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}
