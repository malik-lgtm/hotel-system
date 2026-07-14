import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  CalendarCheck,
  Building2,
  Users,
  MapPin,
  Settings as SettingsIcon,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutGrid, label: "Overview", path: "/dashboard" },
  { icon: CalendarCheck, label: "Bookings", path: "/dashboard/bookings" },
  { icon: Building2, label: "Hotels", path: "/dashboard/hotels" },
  { icon: MapPin, label: "Destinations", path: "/dashboard/destinations" },
  { icon: Users, label: "Travellers", path: "/dashboard/travellers" },
  { icon: SettingsIcon, label: "Settings", path: "/dashboard/settings" },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "260px",
        minWidth: "260px",
        backgroundColor: "#211B17",
        height: "100vh",
        position: "sticky",
        top: 0,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        padding: "32px 20px",
      }}
    >
      <div style={{ marginBottom: "48px", paddingLeft: "8px" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "#FBF9F4" }}>
          A&amp;B
        </span>
        <p style={{ color: "#867C6E", fontSize: "11px", letterSpacing: "0.1em", marginTop: "4px" }}>
          TRAVEL DESIGNER
        </p>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
        {NAV_ITEMS.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={label}
            to={path}
            end={path === "/dashboard"}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "12px 16px",
              borderRadius: "8px",
              textDecoration: "none",
              backgroundColor: isActive ? "rgba(122,59,54,0.25)" : "transparent",
              color: isActive ? "#C9A873" : "#B9AFA2",
              fontSize: "13px",
              position: "relative",
              transition: "background-color 0.25s ease, color 0.25s ease",
            })}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "20%",
                      height: "60%",
                      width: "3px",
                      backgroundColor: "#C9A873",
                      borderRadius: "0 4px 4px 0",
                    }}
                  />
                )}
                <Icon size={17} strokeWidth={1.6} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to="/login"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          padding: "12px 16px",
          color: "#867C6E",
          fontSize: "13px",
          textDecoration: "none",
        }}
      >
        <LogOut size={17} strokeWidth={1.6} />
        Sign Out
      </NavLink>
    </aside>
  );
}