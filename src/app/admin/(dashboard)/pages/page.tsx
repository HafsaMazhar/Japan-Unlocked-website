"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

type PageRow = { id: string; slug: string; title: string; status: string; updatedAt: string };

export default function PagesAdminPage() {
  const [pages, setPages] = useState<PageRow[] | null>(null);
  const [creating, setCreating] = useState(false);
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");

  function load() {
    fetch("/api/pages")
      .then((r) => r.json())
      .then((d) => setPages(d.items ?? []))
      .catch(() => setPages([]));
  }

  useEffect(load, []);

  async function handleCreate() {
    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, title, status: "draft" }),
    });
    if (res.ok) {
      setSlug("");
      setTitle("");
      setCreating(false);
      load();
    }
  }

  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Pages</div>
          <div className="panel-sub">
            TODO: block builder UI (drag-reorder, block type picker) — API is ready at
            /api/pages/:id/blocks, this screen only manages page-level metadata so far
          </div>
        </div>
        <button className="btn-primary" onClick={() => setCreating(true)}>
          <Plus size={15} /> New page
        </button>
      </div>

      {creating && (
        <div className="freshness-panel" style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <input className="inline-input" style={{ maxWidth: 200 }} placeholder="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
            <input className="inline-input" style={{ maxWidth: 240 }} placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <button className="row-save-btn" onClick={handleCreate}>Create</button>
            <button className="row-edit-btn" onClick={() => setCreating(false)}>Cancel</button>
          </div>
        </div>
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Slug</th>
            <th>Status</th>
            <th>Updated</th>
          </tr>
        </thead>
        <tbody>
          {pages === null && (
            <tr><td colSpan={4}>Loading…</td></tr>
          )}
          {pages?.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.slug}</td>
              <td>
                <span className={`status-pill status-${p.status === "published" ? "published" : "draft"}`}>
                  {p.status}
                </span>
              </td>
              <td>{new Date(p.updatedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
