"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Destination = { id: string; name: string; slug: string; neighbourhoods: { id: string; name: string; tag: string; description: string }[] };

export default function NeighbourhoodMatcherPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [destinationId, setDestinationId] = useState("");
  const [tag, setTag] = useState("all");

  useEffect(() => {
    fetch("/api/destinations").then((r) => r.json()).then((d) => {
      setDestinations(d.items ?? []);
      if (d.items?.[0]) setDestinationId(d.items[0].id);
    });
  }, []);

  const destination = destinations.find((d) => d.id === destinationId);
  const tags = [...new Set((destination?.neighbourhoods ?? []).map((n) => n.tag))];
  const filtered = (destination?.neighbourhoods ?? []).filter((n) => tag === "all" || n.tag === tag);

  return (
    <ToolShell eyebrow="Tool" title="Neighbourhood Matcher"
      description="Same neighbourhood data as the destination guides (Gaps §5.8) — filter by vibe to find where to base yourself.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>City</label>
          <select value={destinationId} onChange={(e) => { setDestinationId(e.target.value); setTag("all"); }}>
            {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div className="tool-field">
          <label>Vibe</label>
          <select value={tag} onChange={(e) => setTag(e.target.value)}>
            <option value="all">Any</option>
            {tags.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        {destinations.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No destinations seeded yet.</div>}
      </div>

      <div className="tool-output">
        {filtered.map((n) => (
          <div key={n.id} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--amber-500)" }}>{n.tag}</div>
            <div style={{ fontWeight: 600 }}>{n.name}</div>
            <div style={{ fontSize: 12.5, opacity: 0.75 }}>{n.description}</div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ opacity: 0.6 }}>No neighbourhoods for this filter yet.</div>}
      </div>
    </ToolShell>
  );
}
