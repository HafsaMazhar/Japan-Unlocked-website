"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type Pass = {
  id: string; name: string; region: string; coverageDescription: string;
  priceByDuration: Record<string, number>; typicalTicketCostByDuration: Record<string, number>;
};

export default function RegionalPassComparisonPage() {
  const [passes, setPasses] = useState<Pass[]>([]);
  const [passId, setPassId] = useState("");
  const [duration, setDuration] = useState("3");

  useEffect(() => {
    fetch("/api/regional-passes").then((r) => r.json()).then((d) => {
      setPasses(d.items ?? []);
      if (d.items?.[0]) setPassId(d.items[0].id);
    });
  }, []);

  const pass = passes.find((p) => p.id === passId);
  const passPrice = pass?.priceByDuration?.[duration] ?? 0;
  const ticketCost = pass?.typicalTicketCostByDuration?.[duration] ?? 0;
  const savings = ticketCost - passPrice;

  return (
    <ToolShell eyebrow="Tool" title="Regional Pass Comparison"
      description="Regional passes (Kansai, JR East, etc.) often beat individual tickets — see by how much for your trip length.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Pass</label>
          <select value={passId} onChange={(e) => setPassId(e.target.value)}>
            {passes.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="tool-field">
          <label>Days</label>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            {["1", "3", "5", "7"].map((d) => <option key={d} value={d}>{d} days</option>)}
          </select>
        </div>
        {pass && <p style={{ fontSize: 13, opacity: 0.7 }}>{pass.coverageDescription}</p>}
        {passes.length === 0 && (
          <div style={{ fontSize: 13, opacity: 0.6 }}>No passes seeded yet — add some in Admin → Rail & Pass Data.</div>
        )}
      </div>

      <div className="tool-output">
        <div className="tool-result-label">Pass price</div>
        <div className="tool-result-num"><FlipValue value={`¥${passPrice.toLocaleString()}`} /></div>
        <div style={{ height: 20 }} />
        <div className="tool-result-label">Typical individual ticket cost</div>
        <div className="tool-result-num"><FlipValue value={`¥${ticketCost.toLocaleString()}`} /></div>
        <div style={{ borderTop: "1px solid rgba(246,243,236,0.15)", marginTop: 20, paddingTop: 16 }}>
          <div className="tool-result-label">{savings >= 0 ? "Pass saves you" : "Tickets save you"}</div>
          <div className="tool-result-num" style={{ color: savings >= 0 ? "var(--moss-500)" : "var(--amber-500)" }}>
            <FlipValue value={`¥${Math.abs(savings).toLocaleString()}`} />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
