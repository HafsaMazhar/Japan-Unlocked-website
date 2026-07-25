import { AdminTabs } from "@/components/admin/AdminTabs";
import { AdminEntityTable } from "@/components/admin/AdminEntityTable";

export default function AboutAdminPage() {
  return (
    <div className="panel active">
      <div className="panel-header">
        <div>
          <div className="panel-title">About Page</div>
          <div className="panel-sub">Team, values, timeline, and stats sections</div>
        </div>
      </div>

      <AdminTabs
        tabs={[
          {
            key: "team",
            label: "Team",
            content: (
              <AdminEntityTable
                title=""
                apiBase="/api/team-members"
                fields={[
                  { key: "name", label: "Name", type: "text" },
                  { key: "role", label: "Role", type: "text" },
                  { key: "bio", label: "Bio", type: "textarea", hideInTable: true },
                  { key: "orderIndex", label: "Order", type: "number" },
                ]}
              />
            ),
          },
          {
            key: "values",
            label: "Values",
            content: (
              <AdminEntityTable
                title=""
                apiBase="/api/company-values"
                fields={[
                  { key: "title", label: "Title", type: "text" },
                  { key: "description", label: "Description", type: "textarea" },
                  { key: "icon", label: "Icon", type: "text" },
                  { key: "orderIndex", label: "Order", type: "number" },
                ]}
              />
            ),
          },
          {
            key: "timeline",
            label: "Timeline",
            content: (
              <AdminEntityTable
                title=""
                apiBase="/api/company-timeline"
                fields={[
                  { key: "year", label: "Year", type: "number" },
                  { key: "text", label: "Text", type: "textarea" },
                  { key: "orderIndex", label: "Order", type: "number" },
                ]}
              />
            ),
          },
          {
            key: "stats",
            label: "Stats",
            content: (
              <AdminEntityTable
                title=""
                subtitle="Gaps §5.6 — confirm hand-typed vs. auto-computed from live table counts"
                apiBase="/api/company-stats"
                fields={[
                  { key: "statNumber", label: "Number", type: "text" },
                  { key: "statLabel", label: "Label", type: "text" },
                  { key: "isAutoComputed", label: "Auto-computed", type: "boolean" },
                  { key: "autoComputeSource", label: "Source (e.g. tool_count)", type: "text", hideInTable: true },
                  { key: "orderIndex", label: "Order", type: "number" },
                ]}
              />
            ),
          },
        ]}
      />
    </div>
  );
}
