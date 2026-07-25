import { AdminTabs } from "@/components/admin/AdminTabs";
import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function TemplatesAdminPage() {
  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">Itinerary & Route Templates</div>
          <div className="panel-sub">
            Gaps §5.5 — the &quot;AI&quot; Itinerary Builder is template-based, not an LLM call
          </div>
        </div>
      </div>

      <AdminTabs
        tabs={[
          {
            key: "itinerary",
            label: "Itinerary Style Templates",
            content: (
              <AdminEntityTable
                title=""
                apiBase="/api/itinerary-templates"
                fields={[
                  { key: "styleKey", label: "Style key", type: "text" },
                  { key: "label", label: "Label", type: "text" },
                  { key: "cityRoute", label: "City route", type: "text" },
                  { key: "activityPool", label: "Activity pool (JSON array)", type: "json", hideInTable: true },
                ]}
              />
            ),
          },
          {
            key: "route",
            label: "Route Splitter Templates",
            content: (
              <AdminEntityTable
                title=""
                apiBase="/api/route-templates"
                fields={[
                  { key: "visitorType", label: "Visitor type", type: "select", options: ["firsttimer", "repeat"] },
                  { key: "title", label: "Title", type: "text" },
                  { key: "tagline", label: "Tagline", type: "text" },
                  { key: "whyNote", label: "Why note", type: "textarea", hideInTable: true },
                  { key: "stops", label: "Stops (JSON array)", type: "json", hideInTable: true },
                ]}
              />
            ),
          },
        ]}
      />
    </div>
  );
}
