"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Forecast = { id: string; city: string; startDate: string; peakDate: string; year: number; lastVerifiedAt: string | null };

export default function SakuraForecastPage() {
  const [forecasts, setForecasts] = useState<Forecast[]>([]);

  useEffect(() => {
    fetch("/api/seasonal-forecasts").then((r) => r.json()).then((d) =>
      setForecasts((d.items ?? []).filter((f: any) => f.type === "sakura"))
    );
  }, []);

  return (
    <ToolShell eyebrow="Tool" title="Sakura Forecast"
      description="Cherry blossom peak dates shift every year — this is re-entered annually, not a fixed calendar date.">
      <div className="tool-panel" style={{ gridColumn: "1 / -1" }}>
        {forecasts.length === 0 && (
          <div style={{ opacity: 0.6, fontSize: 13.5 }}>No forecasts seeded yet — add some in Admin → Seasonal Forecasts.</div>
        )}
        <table className="data-table">
          <thead><tr><th>City</th><th>Bloom start</th><th>Peak</th><th>Year</th></tr></thead>
          <tbody>
            {forecasts.map((f) => (
              <tr key={f.id}>
                <td>{f.city}</td>
                <td>{new Date(f.startDate).toLocaleDateString()}</td>
                <td>{new Date(f.peakDate).toLocaleDateString()}</td>
                <td>{f.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div />
    </ToolShell>
  );
}
