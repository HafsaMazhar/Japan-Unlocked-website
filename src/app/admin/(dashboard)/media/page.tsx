"use client";

import { useEffect, useState, useRef } from "react";
import { ImageIcon, Upload } from "lucide-react";

type MediaItem = {
  id: string;
  filename: string;
  url: string;
  altText: string | null;
  format: string;
};

export default function MediaAdminPage() {
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function load() {
    fetch("/api/media")
      .then((r) => r.json())
      .then((d) => setItems(d.items ?? []))
      .catch(() => setItems([]));
  }

  useEffect(load, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("altText", "");

    try {
      const res = await fetch("/api/media/upload", { method: "POST", body: formData });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error ?? "Upload failed");
      }
      load();
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Media Library</div>
          <div className="panel-sub">
            Requires SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY in .env — see README
          </div>
        </div>
        <button className="btn-primary" onClick={() => fileRef.current?.click()} disabled={uploading}>
          <Upload size={15} /> {uploading ? "Uploading…" : "Upload"}
        </button>
        <input ref={fileRef} type="file" hidden onChange={handleUpload} accept="image/*" />
      </div>

      <div className="media-grid">
        {items === null && <div>Loading…</div>}
        {items?.length === 0 && <div style={{ opacity: 0.6 }}>No media uploaded yet.</div>}
        {items?.map((item) => (
          <div className="media-tile" key={item.id}>
            <div className="media-thumb">
              {item.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.url} alt={item.altText ?? ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <ImageIcon />
              )}
            </div>
            <div className="media-info">
              <div className="media-name">{item.filename}</div>
              <div className="media-alt">{item.altText || "no alt text"}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
