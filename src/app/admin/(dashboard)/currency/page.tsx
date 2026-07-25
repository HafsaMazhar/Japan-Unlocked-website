import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function CurrencyAdminPage() {
  return (
    <AdminEntityTable
      title="Currency Rates"
      subtitle="Gaps §5.4: candidate to replace with a live FX API — confirm before relying on manual entry here"
      apiBase="/api/currency-rates"
      fields={[
        { key: "currencyCode", label: "Currency", type: "text" },
        { key: "jpyRate", label: "Rate to JPY", type: "number" },
      ]}
    />
  );
}
