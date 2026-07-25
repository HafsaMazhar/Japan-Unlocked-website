"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type Ryokan = { id: string; name: string; pricePerPersonPerNight: number };

export default function RyokanCostCalculatorPage() {
  const [ryokans, setRyokans] = useState<Ryokan[]>([]);
  const [ryokanId, setRyokanId] = useState("");
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    fetch("/api/ryokan").then((r) => r.json()).then((d) => {
      setRyokans(d.items ?? []);
      if (d.items?.[0]) setRyokanId(d.items[0].id);
    });
  }, []);

  const ryokan = ryokans.find((r) => r.id === ryokanId);
  const total = (ryokan?.pricePerPersonPerNight ?? 0) * nights * guests;

  return (
    <ToolShell eyebrow="Tool" title="Ryokan Cost Calculator"
      description="Ryokan pricing is per person, per night, usually including breakfast and dinner — easy to underestimate for a group.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Property</label>
          <select value={ryokanId} onChange={(e) => setRyokanId(e.target.value)}>
            {ryokans.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>
        <div className="tool-field">
          <label>Nights</label>
          <input type="number" value={nights} onChange={(e) => setNights(Number(e.target.value))} />
        </div>
        <div className="tool-field">
          <label>Guests</label>
          <input type="number" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
        </div>
        {ryokans.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No ryokan seeded yet.</div>}
      </div>

      <div className="tool-output">
        <div className="tool-result-label">Total for the stay</div>
        <div className="tool-result-num"><FlipValue value={`¥${total.toLocaleString()}`} /></div>
      </div>
    </ToolShell>
  );
}
