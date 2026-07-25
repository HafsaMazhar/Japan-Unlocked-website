"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

export type FieldType = "text" | "number" | "textarea" | "boolean" | "select" | "date" | "json";

export type FieldConfig = {
  key: string;
  label: string;
  type: FieldType;
  options?: string[]; // for "select"
  hideInTable?: boolean;
};

export type AdminEntityTableProps = {
  title: string;
  subtitle?: string;
  apiBase: string; // e.g. "/api/rail-routes"
  fields: FieldConfig[];
};

type Row = Record<string, any>;

function emptyDraft(fields: FieldConfig[]): Row {
  const draft: Row = {};
  for (const f of fields) {
    draft[f.key] = f.type === "boolean" ? false : "";
  }
  return draft;
}

/**
 * One reusable admin table: list + inline edit + create + delete.
 * Config drives everything — this is the "same sidebar/list/form/
 * live-preview pattern" the admin mockup establishes, applied generically
 * instead of copy-pasted per entity (Layer5 spec §4).
 */
export function AdminEntityTable({ title, subtitle, apiBase, fields }: AdminEntityTableProps) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Row>({});
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch(apiBase);
      if (!res.ok) throw new Error("Failed to load");
      const data = await res.json();
      setRows(data.items ?? []);
    } catch (err) {
      console.error(err);
      setError("Could not load data");
    }
  }, [apiBase]);

  useEffect(() => {
    load();
  }, [load]);

  function startEdit(row: Row) {
    setEditingId(row.id);
    setDraft({ ...row });
    setCreating(false);
  }

  function startCreate() {
    setCreating(true);
    setEditingId(null);
    setDraft(emptyDraft(fields));
  }

  function cancelEdit() {
    setEditingId(null);
    setCreating(false);
    setDraft({});
  }

  async function saveEdit() {
    const url = creating ? apiBase : `${apiBase}/${editingId}`;
    const method = creating ? "POST" : "PUT";

    // Coerce number fields — inputs give strings
    const payload = { ...draft };
    for (const f of fields) {
      if (f.type === "number" && payload[f.key] !== "") {
        payload[f.key] = Number(payload[f.key]);
      }
    }

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      cancelEdit();
      load();
    } catch (err) {
      console.error(err);
      setError("Save failed — check required fields");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this row? This can't be undone.")) return;
    try {
      const res = await fetch(`${apiBase}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      load();
    } catch (err) {
      console.error(err);
      setError("Delete failed");
    }
  }

  const visibleFields = fields.filter((f) => !f.hideInTable);

  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">{title}</div>
          {subtitle && <div className="panel-sub">{subtitle}</div>}
        </div>
        <button className="btn-primary" onClick={startCreate}>
          <Plus /> Add new
        </button>
      </div>

      {error && (
        <div style={{ color: "var(--shu-500)", marginBottom: 16, fontSize: 13.5 }}>{error}</div>
      )}

      <table className="data-table">
        <thead>
          <tr>
            {visibleFields.map((f) => (
              <th key={f.key}>{f.label}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {creating && (
            <EditRow fields={visibleFields} draft={draft} setDraft={setDraft} onSave={saveEdit} onCancel={cancelEdit} />
          )}
          {rows === null && (
            <tr>
              <td colSpan={visibleFields.length + 1}>Loading…</td>
            </tr>
          )}
          {rows?.length === 0 && !creating && (
            <tr>
              <td colSpan={visibleFields.length + 1} style={{ opacity: 0.6 }}>
                Nothing here yet — add the first row.
              </td>
            </tr>
          )}
          {rows?.map((row) =>
            editingId === row.id ? (
              <EditRow
                key={row.id}
                fields={visibleFields}
                draft={draft}
                setDraft={setDraft}
                onSave={saveEdit}
                onCancel={cancelEdit}
              />
            ) : (
              <tr key={row.id}>
                {visibleFields.map((f) => (
                  <td key={f.key}>{formatValue(row[f.key], f.type)}</td>
                ))}
                <td style={{ display: "flex", gap: 8 }}>
                  <button className="row-edit-btn" onClick={() => startEdit(row)}>
                    <Pencil size={13} />
                  </button>
                  <button
                    className="row-edit-btn"
                    style={{ color: "var(--shu-500)" }}
                    onClick={() => remove(row.id)}
                  >
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

function formatValue(value: any, type: FieldType) {
  if (value == null) return "—";
  if (type === "boolean") return value ? "Yes" : "No";
  if (type === "json") return typeof value === "string" ? value : JSON.stringify(value);
  if (type === "date") return new Date(value).toLocaleDateString();
  return String(value);
}

function EditRow({
  fields,
  draft,
  setDraft,
  onSave,
  onCancel,
}: {
  fields: FieldConfig[];
  draft: Row;
  setDraft: (r: Row) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <tr>
      {fields.map((f) => (
        <td key={f.key}>
          <FieldInput field={f} value={draft[f.key]} onChange={(v) => setDraft({ ...draft, [f.key]: v })} />
        </td>
      ))}
      <td style={{ display: "flex", gap: 8 }}>
        <button className="row-save-btn" onClick={onSave}>
          <Check size={13} />
        </button>
        <button className="row-edit-btn" onClick={onCancel}>
          <X size={13} />
        </button>
      </td>
    </tr>
  );
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldConfig;
  value: any;
  onChange: (v: any) => void;
}) {
  if (field.type === "boolean") {
    return (
      <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
    );
  }
  if (field.type === "select") {
    return (
      <select className="inline-input" value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
        <option value="" disabled>
          Select…
        </option>
        {field.options?.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }
  if (field.type === "textarea" || field.type === "json") {
    return (
      <textarea
        className="inline-input"
        style={{ height: "auto", minHeight: 32 }}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }
  return (
    <input
      className="inline-input"
      type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
