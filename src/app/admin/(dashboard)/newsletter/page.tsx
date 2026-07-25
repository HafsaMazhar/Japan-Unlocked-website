"use client";

import { useEffect, useState } from "react";

type Subscriber = {
  id: string;
  email: string;
  subscribedAt: string;
  status: "active" | "unsubscribed";
  sourcePage: string | null;
};

export default function NewsletterAdminPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[] | null>(null);

  useEffect(() => {
    fetch("/api/newsletter/subscribers")
      .then((r) => r.json())
      .then((d) => setSubscribers(d.items ?? []))
      .catch(() => setSubscribers([]));
  }, []);

  function exportCsv() {
    if (!subscribers) return;
    const header = "email,status,subscribed_at,source_page\n";
    const rows = subscribers
      .map((s) => `${s.email},${s.status},${s.subscribedAt},${s.sourcePage ?? ""}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "newsletter-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const activeCount = subscribers?.filter((s) => s.status === "active").length ?? 0;

  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Newsletter</div>
          <div className="panel-sub">{activeCount} active subscribers</div>
        </div>
        <button className="btn-primary" onClick={exportCsv} disabled={!subscribers?.length}>
          Export CSV
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Status</th>
            <th>Subscribed</th>
            <th>Source page</th>
          </tr>
        </thead>
        <tbody>
          {subscribers === null && (
            <tr>
              <td colSpan={4}>Loading…</td>
            </tr>
          )}
          {subscribers?.length === 0 && (
            <tr>
              <td colSpan={4} style={{ opacity: 0.6 }}>
                No subscribers yet.
              </td>
            </tr>
          )}
          {subscribers?.map((s) => (
            <tr key={s.id}>
              <td>{s.email}</td>
              <td>
                <span className={s.status === "active" ? "status-pill status-published" : "status-pill status-draft"}>
                  {s.status}
                </span>
              </td>
              <td>{new Date(s.subscribedAt).toLocaleDateString()}</td>
              <td>{s.sourcePage ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
