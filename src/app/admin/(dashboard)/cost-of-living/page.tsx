import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function CostOfLivingAdminPage() {
  return (
    <AdminEntityTable
      title="Cost of Living Data"
      apiBase="/api/cost-of-living"
      fields={[
        { key: "city", label: "City", type: "text" },
        { key: "housingType", label: "Housing type", type: "select", options: ["share", "studio", "serviced"] },
        { key: "rentYen", label: "Rent (¥/mo)", type: "number" },
        { key: "utilitiesYen", label: "Utilities (¥/mo)", type: "number" },
        { key: "transportYen", label: "Transport (¥/mo)", type: "number" },
        { key: "coworkingYen", label: "Coworking (¥/mo)", type: "number" },
        { key: "foodYenByTier", label: "Food by tier (JSON)", type: "json", hideInTable: true },
        { key: "miscYenByTier", label: "Misc by tier (JSON)", type: "json", hideInTable: true },
      ]}
    />
  );
}
