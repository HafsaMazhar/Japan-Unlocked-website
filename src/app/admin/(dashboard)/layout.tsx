import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import "../admin.css";

// TODO: redirect to /admin/login server-side if admin_session cookie is
// missing/invalid — needs a small middleware or a session check here once
// we're ready to enforce auth on every route in this group.
export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="app" className="visible">
      <AdminSidebar />
      <div className="main">
        <AdminTopbar />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
