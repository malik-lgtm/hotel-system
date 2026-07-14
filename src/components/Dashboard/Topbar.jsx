import React from "react";
import { Search, Bell, ChevronDown } from "lucide-react";

export default function Topbar() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "24px 40px",
        backgroundColor: "#FBF9F4",
        borderBottom: "1px solid rgba(122,59,54,0.12)",
        boxSizing: "border-box",
      }}
    >
      <div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "#211B17" }}>
          Good morning, Aisha
        </h1>
        <p style={{ color: "#867C6E", fontSize: "13px", marginTop: "4px" }}>
          Here's what's happening across your itineraries today.
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 16px",
            border: "1px solid rgba(122,59,54,0.2)",
            borderRadius: "9999px",
            minWidth: "220px",
          }}
        >
          <Search size={15} style={{ color: "#7A3B36" }} />
          <input
            type="text"
            placeholder="Search bookings, guests..."
            style={{ border: "none", outline: "none", background: "transparent", fontSize: "13px", color: "#211B17", width: "100%" }}
          />
        </div>

        <button style={{ position: "relative", background: "none", border: "none", cursor: "pointer" }}>
          <Bell size={19} style={{ color: "#7A3B36" }} />
          <span
            style={{
              position: "absolute",
              top: "-4px",
              right: "-4px",
              width: "8px",
              height: "8px",
              borderRadius: "9999px",
              backgroundColor: "#7A3B36",
            }}
          />
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "9999px",
              backgroundColor: "#7A3B36",
              color: "#FBF9F4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "13px",
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            AK
          </div>
          <ChevronDown size={15} style={{ color: "#867C6E" }} />
        </div>
      </div>
    </header>
  );
}