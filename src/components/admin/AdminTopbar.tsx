"use client";

import { Search, Bell } from "lucide-react";

type AdminTopbarProps = {
  adminName?: string;
  adminRole?: string;
};

export function AdminTopbar({ adminName = "Admin", adminRole = "admin" }: AdminTopbarProps) {
  const initials = adminName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="topbar">
      <div className="search-box">
        <Search />
        <input placeholder="Search…" />
      </div>

      <div className="topbar-right">
        <div className="topbar-icon">
          <Bell />
          {/* TODO: wire real "3 datasets aging" notification count from dashboard freshness check */}
          <span className="notif-dot" />
        </div>

        <div className="admin-profile">
          <div className="avatar-circle">{initials}</div>
          <div>
            <div className="admin-name">{adminName}</div>
            <div className="admin-role">{adminRole}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
