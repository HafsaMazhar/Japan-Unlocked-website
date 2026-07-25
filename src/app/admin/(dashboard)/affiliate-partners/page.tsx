import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function AffiliatePartnersAdminPage() {
  return (
    <AdminEntityTable
      title="Affiliate Partners"
      subtitle="Homepage trust strip — Klook, Rakuten Travel, Agoda, Booking.com, Wise"
      apiBase="/api/affiliate-partners"
      fields={[
        { key: "name", label: "Name", type: "text" },
        { key: "url", label: "Link URL", type: "text" },
        { key: "active", label: "Active", type: "boolean" },
        { key: "orderIndex", label: "Order", type: "number" },
      ]}
    />
  );
}
