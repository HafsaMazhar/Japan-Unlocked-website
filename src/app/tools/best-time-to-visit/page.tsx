"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Forecast = { city: string; type: string; peakDate: string; year: number };
type Holiday = { name: string; startDate: string; endDate: string; impactLevel: string };
type Festival = { name: string; month: number; location: string };

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function BestTimeToVisitPage() {
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [month, setMonth] = useState(4);

  useEffect(() => {
    fetch("/api/seasonal-forecasts").then((r) => r.json()).then((d) => setForecasts(d.items ?? []));
    fetch("/api/holiday-periods").then((r) => r.json()).then((d) => setHolidays(d.items ?? []));
    fetch("/api/festivals").then((r) => r.json()).then((d) => setFestivals(d.items ?? []));
  }, []);

  const seasonalHighlights = forecasts.filter((f) => new Date(f.peakDate).getMonth() + 1 === month);
  const holidayOverlap = holidays.filter((h) => new Date(h.startDate).getMonth() + 1 === month || new Date(h.endDate).getMonth() + 1 === month);
  const festivalsInMonth = festivals.filter((f) => f.month === month);

  return (
    <ToolShell eyebrow="Tool" title="Best Time to Visit"
      description="Cross-references sakura/koyo peaks, holiday crowding, and festivals for a given month — not a single-source guess.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Month</label>
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="tool-output">
        <div style={{ marginBottom: 20 }}>
          <div className="tool-result-label">Seasonal peaks</div>
          {seasonalHighlights.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>None this month</div>}
          {seasonalHighlights.map((f, i) => <div key={i} style={{ fontSize: 14 }}>{f.city} — {f.type}</div>)}
        </div>
        <div style={{ marginBottom: 20 }}>
          <div className="tool-result-label">Holiday crowding</div>
          {holidayOverlap.length === 0 && <div style={{ color: "var(--moss-500)", fontSize: 14 }}>None — quieter month</div>}
          {holidayOverlap.map((h, i) => <div key={i} style={{ fontSize: 14 }}>{h.name} ({h.impactLevel})</div>)}
        </div>
        <div>
          <div className="tool-result-label">Festivals</div>
          {festivalsInMonth.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>None this month</div>}
          {festivalsInMonth.map((f, i) => <div key={i} style={{ fontSize: 14 }}>{f.name} — {f.location}</div>)}
        </div>
      </div>
    </ToolShell>
  );
}
