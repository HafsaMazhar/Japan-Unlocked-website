"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Template = { id: string; styleKey: string; label: string; cityRoute: string; activityPool: string[] };

export default function ItineraryBuilderPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [styleKey, setStyleKey] = useState("");

  useEffect(() => {
    fetch("/api/itinerary-templates").then((r) => r.json()).then((d) => {
      setTemplates(d.items ?? []);
      if (d.items?.[0]) setStyleKey(d.items[0].styleKey);
    });
  }, []);

  const template = templates.find((t) => t.styleKey === styleKey);

  return (
    <ToolShell eyebrow="Tool" title="Itinerary Builder"
      description="Template-based, not an AI-generated plan (Gaps §5.5) — pick a travel style and get a starting route.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Travel style</label>
          <select value={styleKey} onChange={(e) => setStyleKey(e.target.value)}>
            {templates.map((t) => <option key={t.id} value={t.styleKey}>{t.label}</option>)}
          </select>
        </div>
        {templates.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No templates seeded yet.</div>}
      </div>

      <div className="tool-output">
        {!template ? (
          <div style={{ opacity: 0.6 }}>Pick a style</div>
        ) : (
          <>
            <div className="tool-result-label">Route</div>
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>{template.cityRoute}</div>
            <div className="tool-result-label" style={{ marginBottom: 8 }}>Suggested activities</div>
            {(template.activityPool ?? []).map((a, i) => (
              <div key={i} style={{ padding: "6px 0", fontSize: 14 }}>• {a}</div>
            ))}
          </>
        )}
      </div>
    </ToolShell>
  );
}
