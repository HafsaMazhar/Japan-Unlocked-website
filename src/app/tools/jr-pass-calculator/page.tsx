"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type Route = { id: string; cityFrom: string; cityTo: string; unreservedFare: number; greenCarSurcharge: number };
type PassTier = { id: string; durationDays: number; class: string; priceYen: number };

export default function JrPassCalculatorPage() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [passTiers, setPassTiers] = useState<PassTier[]>([]);
  const [selectedRouteIds, setSelectedRouteIds] = useState<string[]>([]);
  const [days, setDays] = useState(7);
  const [passClass, setPassClass] = useState<"ordinary" | "green">("ordinary");

  useEffect(() => {
    fetch("/api/rail-routes").then((r) => r.json()).then((d) => setRoutes(d.items ?? []));
    fetch("/api/jr-pass-tiers").then((r) => r.json()).then((d) => setPassTiers(d.items ?? []));
  }, []);

  const totalFare = selectedRouteIds.reduce((sum, id) => {
    const route = routes.find((r) => r.id === id);
    if (!route) return sum;
    return sum + route.unreservedFare + (passClass === "green" ? route.greenCarSurcharge : 0);
  }, 0);

  const matchingPass = passTiers.find((p) => p.durationDays === days && p.class === passClass);
  const passPrice = matchingPass?.priceYen ?? 0;
  const savings = totalFare - passPrice;

  function toggleRoute(id: string) {
    setSelectedRouteIds((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
  }

  return (
    <ToolShell
      eyebrow="Tool"
      title="JR Pass Calculator"
      description="Add every long-distance leg of your trip and see whether a pass actually beats paying per-ticket."
    >
      <div className="tool-panel">
        <div className="tool-field">
          <label>Pass duration</label>
          <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
            {[...new Set(passTiers.map((p) => p.durationDays))].sort((a, b) => a - b).map((d) => (
              <option key={d} value={d}>{d} days</option>
            ))}
            {passTiers.length === 0 && <option value={7}>7 days</option>}
          </select>
        </div>
        <div className="tool-field">
          <label>Class</label>
          <select value={passClass} onChange={(e) => setPassClass(e.target.value as "ordinary" | "green")}>
            <option value="ordinary">Ordinary</option>
            <option value="green">Green Car</option>
          </select>
        </div>
        <div className="tool-field">
          <label>Legs of your trip</label>
          {routes.length === 0 && (
            <div style={{ fontSize: 13, opacity: 0.6 }}>
              No rail routes seeded yet — add some in Admin → Rail & Pass Data.
            </div>
          )}
          {routes.map((r) => (
            <label key={r.id} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, marginBottom: 6 }}>
              <input type="checkbox" checked={selectedRouteIds.includes(r.id)} onChange={() => toggleRoute(r.id)} />
              {r.cityFrom} → {r.cityTo} (¥{r.unreservedFare.toLocaleString()})
            </label>
          ))}
        </div>
      </div>

      <div className="tool-output">
        <div className="tool-result-label">Buying individual tickets</div>
        <div className="tool-result-num"><FlipValue value={`¥${totalFare.toLocaleString()}`} /></div>

        <div style={{ height: 24 }} />

        <div className="tool-result-label">{days}-day {passClass} pass</div>
        <div className="tool-result-num"><FlipValue value={`¥${passPrice.toLocaleString()}`} /></div>

        <div style={{ height: 24, borderTop: "1px solid rgba(246,243,236,0.15)" }} />

        <div style={{ marginTop: 20 }}>
          <div className="tool-result-label">{savings >= 0 ? "The pass saves you" : "Individual tickets save you"}</div>
          <div className="tool-result-num" style={{ color: savings >= 0 ? "var(--moss-500)" : "var(--amber-500)" }}>
            <FlipValue value={`¥${Math.abs(savings).toLocaleString()}`} />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
