import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function PackingListsAdminPage() {
  return (
    <AdminEntityTable
      title="Packing List Items"
      apiBase="/api/packing-items"
      fields={[
        { key: "categoryKey", label: "Category (season/activity)", type: "text" },
        { key: "itemText", label: "Item", type: "text" },
        { key: "orderIndex", label: "Order", type: "number" },
      ]}
    />
  );
}
