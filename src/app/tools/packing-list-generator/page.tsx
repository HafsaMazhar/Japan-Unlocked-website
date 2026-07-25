"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";

type Item = { id: string; categoryKey: string; itemText: string; orderIndex: number };

export default function PackingListGeneratorPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [category, setCategory] = useState("");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/api/packing-items").then((r) => r.json()).then((d) => {
      setItems(d.items ?? []);
      if (d.items?.[0]) setCategory(d.items[0].categoryKey);
    });
  }, []);

  const categories = [...new Set(items.map((i) => i.categoryKey))];
  const filtered = items.filter((i) => i.categoryKey === category).sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <ToolShell eyebrow="Tool" title="Packing List Generator"
      description="A checklist built from your season/activity category — check items off as you pack.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {items.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No packing items seeded yet.</div>}
      </div>

      <div className="tool-output">
        {filtered.map((i) => (
          <label key={i.id} style={{ display: "flex", gap: 10, padding: "8px 0", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={!!checked[i.id]}
              onChange={(e) => setChecked({ ...checked, [i.id]: e.target.checked })}
            />
            <span style={{ textDecoration: checked[i.id] ? "line-through" : "none", opacity: checked[i.id] ? 0.5 : 1 }}>
              {i.itemText}
            </span>
          </label>
        ))}
      </div>
    </ToolShell>
  );
}
