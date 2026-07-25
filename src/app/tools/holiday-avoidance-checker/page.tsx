"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Holiday = { id: string; name: string; startDate: string; endDate: string; impactLevel: string; note: string | null };

export default function HolidayAvoidanceCheckerPage() {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [tripStart, setTripStart] = useState("");
  const [tripEnd, setTripEnd] = useState("");

  useEffect(() => {
    fetch("/api/holiday-periods").then((r) => r.json()).then((d) => setHolidays(d.items ?? []));
  }, []);

  const overlaps = holidays.filter((h) => {
    if (!tripStart || !tripEnd) return false;
    return new Date(h.startDate) <= new Date(tripEnd) && new Date(h.endDate) >= new Date(tripStart);
  });

  return (
    <ToolShell eyebrow="Tool" title="Holiday Avoidance Checker"
      description="Golden Week and Obon can double hotel prices and pack every train — check your dates against Japan's holiday calendar first.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Trip start</label>
          <input type="date" value={tripStart} onChange={(e) => setTripStart(e.target.value)} />
        </div>
        <div className="tool-field">
          <label>Trip end</label>
          <input type="date" value={tripEnd} onChange={(e) => setTripEnd(e.target.value)} />
        </div>
        {holidays.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No holiday periods seeded yet.</div>}
      </div>

      <div className="tool-output">
        {!tripStart || !tripEnd ? (
          <div style={{ opacity: 0.6 }}>Pick your trip dates</div>
        ) : overlaps.length === 0 ? (
          <div style={{ color: "var(--moss-500)", fontWeight: 600 }}>No major holiday overlap — good timing.</div>
        ) : (
          overlaps.map((h) => (
            <div key={h.id} style={{ marginBottom: 16 }}>
              <div className="tool-result-label">{h.name} ({h.impactLevel} impact)</div>
              <div style={{ fontSize: 14 }}>
                {new Date(h.startDate).toLocaleDateString()} – {new Date(h.endDate).toLocaleDateString()}
              </div>
              {h.note && <div style={{ fontSize: 12.5, opacity: 0.7, marginTop: 4 }}>{h.note}</div>}
            </div>
          ))
        )}
      </div>
    </ToolShell>
  );
}
