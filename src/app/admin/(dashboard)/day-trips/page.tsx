import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function DayTripsAdminPage() {
  return (
    <AdminEntityTable
      title="Day Trips"
      subtitle="Feeds Tokyo Day Trips and Kansai Day Trips"
      apiBase="/api/day-trips"
      fields={[
        { key: "baseCity", label: "Base city", type: "select", options: ["Tokyo", "Kyoto", "Osaka"] },
        { key: "destinationName", label: "Destination", type: "text" },
        { key: "travelTimeMinutes", label: "Travel time (min)", type: "number" },
        { key: "interestCategory", label: "Interest category", type: "text" },
        { key: "description", label: "Description", type: "textarea", hideInTable: true },
      ]}
    />
  );
}
