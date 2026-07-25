import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function TouristTaxAdminPage() {
  return (
    <AdminEntityTable
      title="Tourist Tax Rules"
      subtitle="The site's single most time-sensitive dataset — Kyoto's 2026 tax is the flagship differentiator"
      apiBase="/api/tourist-tax-rules"
      fields={[
        { key: "city", label: "City", type: "text" },
        {
          key: "ruleType",
          label: "Rule type",
          type: "select",
          options: ["tiered", "flat", "flat_threshold", "none"],
        },
        {
          key: "ruleConfig",
          label: "Rule config (JSON — tier breakpoints & amounts)",
          type: "json",
        },
      ]}
    />
  );
}
