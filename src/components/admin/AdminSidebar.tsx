"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  MapPin,
  Home,
  Train,
  Receipt,
  Flower2,
  CalendarDays,
  PartyPopper,
  DollarSign,
  Map,
  Wallet,
  Backpack,
  Route,
  Handshake,
  Users,
  Mail,
  UserCog,
  History,
} from "lucide-react";

type NavItem = { href: string; label: string; icon: React.ElementType; badge?: string };
type NavGroup = { label: string; items: NavItem[] };

// Structure matches Layer5 spec §4 Admin Dashboard Panel List, grouped
// roughly the way the mockup groups nav-group sections.
const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/pages", label: "Pages", icon: FileText },
      { href: "/admin/media", label: "Media Library", icon: ImageIcon },
      { href: "/admin/destinations", label: "Destinations", icon: MapPin },
      { href: "/admin/about", label: "About Page", icon: Home },
    ],
  },
  {
    label: "Tool data",
    items: [
      { href: "/admin/ryokan", label: "Ryokan Properties", icon: Home },
      { href: "/admin/rail", label: "Rail & Pass Data", icon: Train },
      { href: "/admin/tourist-tax", label: "Tourist Tax Rules", icon: Receipt, badge: "!" },
      { href: "/admin/seasonal", label: "Seasonal Forecasts", icon: Flower2, badge: "!" },
      { href: "/admin/holidays", label: "Holiday Periods", icon: CalendarDays, badge: "!" },
      { href: "/admin/festivals", label: "Festivals & Events", icon: PartyPopper },
      { href: "/admin/currency", label: "Currency Rates", icon: DollarSign },
      { href: "/admin/day-trips", label: "Day Trips", icon: Map },
      { href: "/admin/cost-of-living", label: "Cost of Living", icon: Wallet },
      { href: "/admin/packing-lists", label: "Packing Lists", icon: Backpack },
      { href: "/admin/templates", label: "Itinerary & Route Templates", icon: Route },
      { href: "/admin/affiliate-partners", label: "Affiliate Partners", icon: Handshake },
    ],
  },
  {
    label: "System",
    items: [
      { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
      { href: "/admin/users", label: "Users", icon: UserCog },
      { href: "/admin/versions", label: "Version History", icon: History },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>⛩</span>
        JapanUnlocked
        <span>CMS</span>
      </div>

      {NAV_GROUPS.map((group) => (
        <div className="nav-group" key={group.label}>
          <div className="nav-group-label">{group.label}</div>
          {group.items.map(({ href, label, icon: Icon, badge }) => (
            <Link
              key={href}
              href={href}
              className={`nav-item${pathname === href ? " active" : ""}`}
            >
              <Icon />
              {label}
              {/* badge marks the 3 data types flagged as credibility-critical
                  on the dashboard's freshness panel (spec §4) */}
              {badge && <span className="nav-badge">{badge}</span>}
            </Link>
          ))}
        </div>
      ))}
    </aside>
  );
}
