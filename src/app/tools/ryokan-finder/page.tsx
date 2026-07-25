"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Ryokan = {
  id: string; name: string; region: string; tier: string;
  pricePerPersonPerNight: number; tattooFriendly: boolean; description: string;
};

export default function RyokanFinderPage() {
  const [ryokans, setRyokans] = useState<Ryokan[]>([]);
  const [region, setRegion] = useState("all");
  const [tattooOnly, setTattooOnly] = useState(false);

  useEffect(() => {
    fetch("/api/ryokan").then((r) => r.json()).then((d) => setRyokans(d.items ?? []));
  }, []);

  const filtered = ryokans.filter(
    (r) => (region === "all" || r.region === region) && (!tattooOnly || r.tattooFriendly)
  );
  const regions = [...new Set(ryokans.map((r) => r.region))];

  return (
    <ToolShell eyebrow="Tool" title="Ryokan Finder"
      description="Filter by region, budget tier, and tattoo policy — a lot of ryokan onsen still restrict visible tattoos.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Region</label>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <label style={{ display: "flex", gap: 8, fontSize: 13.5 }}>
          <input type="checkbox" checked={tattooOnly} onChange={(e) => setTattooOnly(e.target.checked)} />
          Tattoo-friendly only
        </label>
      </div>

      <div className="tool-output">
        <div className="tool-result-label" style={{ marginBottom: 12 }}>{filtered.length} matching properties</div>
        {filtered.map((r) => (
          <div key={r.id} style={{ padding: "12px 0", borderTop: "1px solid rgba(246,243,236,0.15)" }}>
            <div style={{ fontWeight: 600 }}>{r.name}</div>
            <div style={{ fontSize: 12.5, opacity: 0.7 }}>{r.region} · {r.tier} · ¥{r.pricePerPersonPerNight.toLocaleString()}/night</div>
          </div>
        ))}
        {ryokans.length === 0 && <div style={{ opacity: 0.6 }}>No ryokan seeded yet — add some in Admin → Ryokan Properties.</div>}
      </div>
    </ToolShell>
  );
}
