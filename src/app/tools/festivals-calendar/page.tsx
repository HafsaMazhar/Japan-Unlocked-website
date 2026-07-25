"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Festival = { id: string; name: string; month: number; location: string; category: string; description: string };

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function FestivalsCalendarPage() {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [month, setMonth] = useState(0);

  useEffect(() => {
    fetch("/api/festivals").then((r) => r.json()).then((d) => setFestivals(d.items ?? []));
  }, []);

  const filtered = month === 0 ? festivals : festivals.filter((f) => f.month === month);

  return (
    <ToolShell eyebrow="Tool" title="Festivals Calendar"
      description="Matsuri, fireworks, and seasonal events by month — filter to whenever you're visiting.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Month</label>
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            <option value={0}>All months</option>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
        </div>
        {festivals.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No festivals seeded yet.</div>}
      </div>

      <div className="tool-output">
        <div className="tool-result-label" style={{ marginBottom: 12 }}>{filtered.length} festivals</div>
        {filtered.map((f) => (
          <div key={f.id} style={{ padding: "10px 0", borderTop: "1px solid rgba(246,243,236,0.15)" }}>
            <div style={{ fontWeight: 600 }}>{f.name}</div>
            <div style={{ fontSize: 12.5, opacity: 0.7 }}>{MONTHS[f.month - 1]} · {f.location} · {f.category}</div>
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
