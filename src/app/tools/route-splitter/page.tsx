"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Template = { id: string; visitorType: string; title: string; tagline: string; whyNote: string; stops: { name: string; note: string; pct: number; order: number }[] };

export default function RouteSplitterPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [visitorType, setVisitorType] = useState<"firsttimer" | "repeat">("firsttimer");
  const [totalDays, setTotalDays] = useState(10);

  useEffect(() => {
    fetch("/api/route-templates").then((r) => r.json()).then((d) => setTemplates(d.items ?? []));
  }, []);

  const template = templates.find((t) => t.visitorType === visitorType);
  const stops = (template?.stops ?? []).slice().sort((a, b) => a.order - b.order);

  return (
    <ToolShell eyebrow="Tool" title="Route Splitter"
      description="How to split your days across a route — different split for first-timers vs. repeat visitors.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Visitor type</label>
          <select value={visitorType} onChange={(e) => setVisitorType(e.target.value as "firsttimer" | "repeat")}>
            <option value="firsttimer">First-timer</option>
            <option value="repeat">Repeat visitor</option>
          </select>
        </div>
        <div className="tool-field">
          <label>Total days</label>
          <input type="number" value={totalDays} onChange={(e) => setTotalDays(Number(e.target.value))} />
        </div>
        {template && <p style={{ fontSize: 13, opacity: 0.7 }}>{template.whyNote}</p>}
        {templates.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No route templates seeded yet.</div>}
      </div>

      <div className="tool-output">
        {stops.map((s) => (
          <div key={s.name} style={{ marginBottom: 16 }}>
            <div className="tool-result-label">{s.name}</div>
            <div className="tool-result-num">{Math.round((s.pct / 100) * totalDays)} days</div>
            <div style={{ fontSize: 12.5, opacity: 0.7 }}>{s.note}</div>
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
