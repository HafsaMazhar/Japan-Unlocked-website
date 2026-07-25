import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function SeasonalAdminPage() {
  return (
    <AdminEntityTable
      title="Seasonal Forecasts"
      subtitle="Sakura and koyo forecasts share one table — filter by type. Needs annual re-entry."
      apiBase="/api/seasonal-forecasts"
      fields={[
        { key: "type", label: "Type", type: "select", options: ["sakura", "koyo"] },
        { key: "city", label: "City", type: "text" },
        { key: "startDate", label: "Start date", type: "date" },
        { key: "peakDate", label: "Peak date", type: "date" },
        { key: "year", label: "Year", type: "number" },
        { key: "lastVerifiedAt", label: "Last verified", type: "date" },
      ]}
    />
  );
}
