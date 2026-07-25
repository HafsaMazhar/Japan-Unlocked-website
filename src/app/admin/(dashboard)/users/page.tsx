"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

type UserRow = { id: string; email: string; role: string; createdAt: string };

export default function UsersAdminPage() {
  const [users, setUsers] = useState<UserRow[] | null>(null);
  const [creating, setCreating] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function load() {
    fetch("/api/users")
      .then((r) => r.json())
      .then((d) => setUsers(d.items ?? []))
      .catch(() => setUsers([]));
  }

  useEffect(load, []);

  async function handleCreate() {
    setError(null);
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Could not create user");
      return;
    }
    setEmail("");
    setPassword("");
    setCreating(false);
    load();
  }

  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Users</div>
          <div className="panel-sub">Single admin role per Gaps §5.2 — no role picker until that's confirmed</div>
        </div>
        <button className="btn-primary" onClick={() => setCreating(true)}>
          <Plus size={15} /> Add admin
        </button>
      </div>

      {creating && (
        <div className="freshness-panel" style={{ marginBottom: 24 }}>
          <h3>New admin account</h3>
          <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
            <input
              className="inline-input"
              style={{ maxWidth: 240 }}
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="inline-input"
              style={{ maxWidth: 240 }}
              placeholder="Temporary password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="row-save-btn" onClick={handleCreate}>
              Create
            </button>
            <button className="row-edit-btn" onClick={() => setCreating(false)}>
              Cancel
            </button>
          </div>
          {error && <div style={{ color: "var(--shu-500)", marginTop: 10, fontSize: 13 }}>{error}</div>}
        </div>
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {users === null && (
            <tr>
              <td colSpan={3}>Loading…</td>
            </tr>
          )}
          {users?.map((u) => (
            <tr key={u.id}>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{new Date(u.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
