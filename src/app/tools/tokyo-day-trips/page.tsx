"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Trip = { id: string; destinationName: string; travelTimeMinutes: number; interestCategory: string; description: string };

export default function TokyoDayTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [maxMinutes, setMaxMinutes] = useState(120);

  useEffect(() => {
    fetch("/api/day-trips").then((r) => r.json()).then((d) =>
      setTrips((d.items ?? []).filter((t: any) => t.baseCity === "Tokyo"))
    );
  }, []);

  const filtered = trips.filter((t) => t.travelTimeMinutes <= maxMinutes).sort((a, b) => a.travelTimeMinutes - b.travelTimeMinutes);

  return (
    <ToolShell eyebrow="Tool" title="Tokyo Day Trips"
      description="Day trips from Tokyo, sorted by travel time — set your max and see what's actually reachable.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Max one-way travel time: {maxMinutes} min</label>
          <input type="range" min={30} max={240} step={15} value={maxMinutes} onChange={(e) => setMaxMinutes(Number(e.target.value))} style={{ width: "100%" }} />
        </div>
        {trips.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No day trips seeded yet.</div>}
      </div>

      <div className="tool-output">
        <div className="tool-result-label" style={{ marginBottom: 12 }}>{filtered.length} reachable</div>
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
