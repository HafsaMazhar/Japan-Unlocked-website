export function ToolShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="tool-header">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--amber-500)" }}>{eyebrow}</div>
          <h1 className="h1" style={{ color: "var(--paper-100)", fontSize: 34 }}>
            {title}
          </h1>
          <p style={{ opacity: 0.85, marginTop: 10, maxWidth: 560 }}>{description}</p>
        </div>
      </div>
      <div className="container">
        <div className="tool-layout">{children}</div>
      </div>
      <div style={{ height: 64 }} />
    </div>
  );
}
