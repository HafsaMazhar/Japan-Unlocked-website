import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function RyokanAdminPage() {
  return (
    <AdminEntityTable
      title="Ryokan Properties"
      subtitle="Feeds the Ryokan Finder and Ryokan Cost Calculator"
      apiBase="/api/ryokan"
      fields={[
        { key: "name", label: "Name", type: "text" },
        {
          key: "region",
          label: "Region",
          type: "select",
          options: ["Kanto", "Kansai", "Chubu", "Tohoku", "Kyushu", "Hokkaido", "Shikoku"],
        },
        { key: "tier", label: "Tier", type: "select", options: ["budget", "mid", "luxury"] },
        { key: "pricePerPersonPerNight", label: "Price / person / night (¥)", type: "number" },
        { key: "tattooFriendly", label: "Tattoo friendly", type: "boolean" },
        { key: "description", label: "Description", type: "textarea", hideInTable: true },
      ]}
    />
  );
}
