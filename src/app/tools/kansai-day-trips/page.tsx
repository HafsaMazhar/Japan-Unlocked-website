"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Trip = { id: string; destinationName: string; travelTimeMinutes: number; interestCategory: string; baseCity: string };

export default function KansaiDayTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [base, setBase] = useState<"Kyoto" | "Osaka">("Kyoto");

  useEffect(() => {
    fetch("/api/day-trips").then((r) => r.json()).then((d) =>
      setTrips((d.items ?? []).filter((t: any) => t.baseCity === "Kyoto" || t.baseCity === "Osaka"))
    );
  }, []);

  const filtered = trips.filter((t) => t.baseCity === base).sort((a, b) => a.travelTimeMinutes - b.travelTimeMinutes);

  return (
    <ToolShell eyebrow="Tool" title="Kansai Day Trips"
      description="Day trips from Kyoto or Osaka — the two most common Kansai bases.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Base city</label>
          <select value={base} onChange={(e) => setBase(e.target.value as "Kyoto" | "Osaka")}>
            <option value="Kyoto">Kyoto</option>
            <option value="Osaka">Osaka</option>
          </select>
        </div>
        {trips.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No day trips seeded yet.</div>}
      </div>

      <div className="tool-output">
        <div className="tool-result-label" style={{ marginBottom: 12 }}>{filtered.length} trips from {base}</div>
        {filtered.map((t) => (
          <div key={t.id} style={{ padding: "10px 0", borderTop: "1px solid rgba(246,243,236,0.15)" }}>
            <div style={{ fontWeight: 600 }}>{t.destinationName} — {t.travelTimeMinutes} min</div>
            <div style={{ fontSize: 12.5, opacity: 0.7 }}>{t.interestCategory}</div>
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
