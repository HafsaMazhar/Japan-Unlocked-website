"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type Ryokan = { id: string; name: string; pricePerPersonPerNight: number };
type Holiday = { name: string; startDate: string; endDate: string; impactLevel: string };
type Forecast = { city: string; peakDate: string };

// No real pricing-surge dataset was supplied — this uses a documented
// heuristic (not verified market data): severe holiday overlap = +60%,
// moderate = +30%, within 5 days of a seasonal peak = +40%. Replace with
// real observed pricing data if/when that's available.
function estimateSurgeMultiplier(date: Date, holidays: Holiday[], forecasts: Forecast[]) {
  const overlappingHoliday = holidays.find((h) => date >= new Date(h.startDate) && date <= new Date(h.endDate));
  if (overlappingHoliday?.impactLevel === "severe") return { multiplier: 1.6, reason: `${overlappingHoliday.name} (severe)` };
  if (overlappingHoliday?.impactLevel === "moderate") return { multiplier: 1.3, reason: `${overlappingHoliday.name} (moderate)` };

  const nearPeak = forecasts.find((f) => Math.abs(date.getTime() - new Date(f.peakDate).getTime()) < 5 * 24 * 60 * 60 * 1000);
  if (nearPeak) return { multiplier: 1.4, reason: `near ${nearPeak.city} seasonal peak` };

  return { multiplier: 1, reason: "no major surge factor" };
}

export default function PriceSurgeCalculatorPage() {
  const [ryokans, setRyokans] = useState<Ryokan[]>([]);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [ryokanId, setRyokanId] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetch("/api/ryokan").then((r) => r.json()).then((d) => {
      setRyokans(d.items ?? []);
      if (d.items?.[0]) setRyokanId(d.items[0].id);
    });
    fetch("/api/holiday-periods").then((r) => r.json()).then((d) => setHolidays(d.items ?? []));
    fetch("/api/seasonal-forecasts").then((r) => r.json()).then((d) => setForecasts(d.items ?? []));
  }, []);

  const ryokan = ryokans.find((r) => r.id === ryokanId);
  const surge = date ? estimateSurgeMultiplier(new Date(date), holidays, forecasts) : null;
  const basePrice = ryokan?.pricePerPersonPerNight ?? 0;
  const surgedPrice = surge ? Math.round(basePrice * surge.multiplier) : basePrice;

  return (
    <ToolShell eyebrow="Tool" title="Price Surge Calculator"
      description="Estimates how much accommodation prices rise around peak dates — a documented heuristic, not scraped real-time pricing.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Property</label>
          <select value={ryokanId} onChange={(e) => setRyokanId(e.target.value)}>
            {ryokans.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>
        <div className="tool-field">
          <label>Check-in date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>

      <div className="tool-output">
        <div className="tool-result-label">Base price</div>
        <div className="tool-result-num"><FlipValue value={`¥${basePrice.toLocaleString()}`} /></div>
        <div style={{ height: 20 }} />
        <div className="tool-result-label">Estimated price for this date</div>
        <div className="tool-result-num"><FlipValue value={`¥${surgedPrice.toLocaleString()}`} /></div>
        {surge && surge.multiplier > 1 && (
          <div style={{ fontSize: 12.5, opacity: 0.7, marginTop: 8 }}>+{Math.round((surge.multiplier - 1) * 100)}% — {surge.reason}</div>
        )}
      </div>
    </ToolShell>
  );
}
