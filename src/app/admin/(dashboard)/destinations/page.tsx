import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function DestinationsAdminPage() {
  return (
    <AdminEntityTable
      title="Destinations"
      subtitle="Neighbourhoods and highlights are managed from each destination's own edit view (TODO: nested editor)"
      apiBase="/api/destinations"
      fields={[
        { key: "slug", label: "Slug", type: "text" },
        { key: "name", label: "Name", type: "text" },
        {
          key: "region",
          label: "Region",
          type: "select",
          options: ["Kanto", "Kansai", "Chubu", "Tohoku", "Kyushu", "Hokkaido", "Shikoku"],
        },
        { key: "isGoldenRoute", label: "Golden route", type: "boolean" },
        {
          key: "guideStatus",
          label: "Status",
          type: "select",
          options: ["published", "coming_soon"],
        },
        { key: "shortDescription", label: "Short description", type: "textarea", hideInTable: true },
        { key: "metaTitle", label: "Meta title", type: "text", hideInTable: true },
        { key: "metaDescription", label: "Meta description", type: "textarea", hideInTable: true },
      ]}
    />
  );
}
