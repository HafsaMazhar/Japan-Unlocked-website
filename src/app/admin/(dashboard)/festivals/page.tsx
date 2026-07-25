import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function FestivalsAdminPage() {
  return (
    <AdminEntityTable
      title="Festivals & Events"
      apiBase="/api/festivals"
      fields={[
        { key: "name", label: "Name", type: "text" },
        { key: "month", label: "Month", type: "number" },
        { key: "location", label: "Location", type: "text" },
        {
          key: "category",
          label: "Category",
          type: "select",
          options: ["matsuri", "fireworks", "food", "traditional", "modern"],
        },
        { key: "description", label: "Description", type: "textarea", hideInTable: true },
      ]}
    />
  );
}
