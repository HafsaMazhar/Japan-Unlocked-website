"use client";

import { useEffect, useState } from "react";

type VersionRow = {
  id: string;
  entityType: string;
  entityId: string;
  createdAt: string;
  editedBy: { email: string } | null;
};

const ENTITY_TYPES = ["page", "destination", "ryokanProperty", "touristTaxRule", "seasonalForecast", "holidayPeriod"];

export default function VersionsAdminPage() {
  const [filter, setFilter] = useState<string | null>(null);
  const [versions, setVersions] = useState<VersionRow[] | null>(null);

  useEffect(() => {
    const url = filter ? `/api/versions?entityType=${filter}` : "/api/versions";
    fetch(url)
      .then((r) => r.json())
      .then((d) => setVersions(d.items ?? []))
      .catch(() => setVersions([]));
  }, [filter]);

  async function rollback(v: VersionRow) {
    if (!confirm(`Roll back this ${v.entityType} to this version?`)) return;
    const res = await fetch(`/api/versions/${v.entityType}/${v.entityId}/rollback/${v.id}`, {
      method: "POST",
    });
    if (!res.ok) alert("Rollback failed");
  }

  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Version History</div>
          <div className="panel-sub">
            Only wired for a subset of entities so far — see ENTITY_TYPES in this file to extend
          </div>
        </div>
      </div>

      <div className="table-toolbar">
        <button className={`filter-pill${filter === null ? " active" : ""}`} onClick={() => setFilter(null)}>
          All
        </button>
        {ENTITY_TYPES.map((t) => (
          <button key={t} className={`filter-pill${filter === t ? " active" : ""}`} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </div>

      {versions?.map((v) => (
        <div className="version-row" key={v.id}>
          <div className="version-time">{new Date(v.createdAt).toLocaleString()}</div>
          <div>
            {v.entityType} · {v.entityId} · edited by {v.editedBy?.email ?? "unknown"}
          </div>
          <button className="version-rollback" onClick={() => rollback(v)}>
            Roll back
          </button>
        </div>
      ))}
      {versions?.length === 0 && <div style={{ opacity: 0.6, padding: "20px 0" }}>No version history yet.</div>}
    </div>
  );
}
