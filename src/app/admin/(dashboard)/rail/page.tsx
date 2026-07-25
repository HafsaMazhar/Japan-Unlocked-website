import { AdminTabs } from "@/components/admin/AdminTabs";
import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function RailAdminPage() {
  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Rail & Pass Data</div>
          <div className="panel-sub">Shinkansen routes, JR Pass tiers, regional passes</div>
        </div>
      </div>

      <AdminTabs
        tabs={[
          {
            key: "shinkansen",
            label: "Shinkansen Routes",
            content: (
              <AdminEntityTable
                title=""
                apiBase="/api/rail-routes"
                fields={[
                  { key: "cityFrom", label: "From", type: "text" },
                  { key: "cityTo", label: "To", type: "text" },
                  { key: "unreservedFare", label: "Unreserved fare (¥)", type: "number" },
                  { key: "greenCarSurcharge", label: "Green car surcharge (¥)", type: "number" },
                  { key: "nozomiMinutes", label: "Nozomi (min)", type: "number" },
                  { key: "hikariMinutes", label: "Hikari (min)", type: "number" },
                  { key: "kodamaMinutes", label: "Kodama (min)", type: "number" },
                ]}
              />
            ),
          },
          {
            key: "jrpass",
            label: "JR Pass Tiers",
            content: (
              <AdminEntityTable
                title=""
                subtitle="Critical — this is the '70% price hike' data point"
                apiBase="/api/jr-pass-tiers"
                fields={[
                  { key: "durationDays", label: "Duration (days)", type: "number" },
                  { key: "class", label: "Class", type: "select", options: ["ordinary", "green"] },
                  { key: "priceYen", label: "Price (¥)", type: "number" },
                ]}
              />
            ),
          },
          {
            key: "regional",
            label: "Regional Passes",
            content: (
              <AdminEntityTable
                title=""
                apiBase="/api/regional-passes"
                fields={[
                  { key: "name", label: "Name", type: "text" },
                  { key: "region", label: "Region", type: "text" },
                  { key: "coverageDescription", label: "Coverage", type: "textarea" },
                  { key: "priceByDuration", label: "Price by duration (JSON)", type: "json" },
                  {
                    key: "typicalTicketCostByDuration",
                    label: "Typical ticket cost by duration (JSON)",
                    type: "json",
                    hideInTable: true,
                  },
                ]}
              />
            ),
          },
        ]}
      />
    </div>
  );
}
