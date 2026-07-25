import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function HolidaysAdminPage() {
  return (
    <AdminEntityTable
      title="Holiday Periods"
      subtitle="Dates shift yearly — re-confirm each year"
      apiBase="/api/holiday-periods"
      fields={[
        { key: "name", label: "Name", type: "text" },
        { key: "startDate", label: "Start", type: "date" },
        { key: "endDate", label: "End", type: "date" },
        { key: "impactLevel", label: "Impact", type: "select", options: ["severe", "moderate", "mild"] },
        { key: "year", label: "Year", type: "number" },
        { key: "note", label: "Note", type: "textarea", hideInTable: true },
      ]}
    />
  );
}
