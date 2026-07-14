import React, { useState, useEffect } from "react";
import { MapPin, DollarSign, Sparkles, Search } from "lucide-react";

const CATEGORIES = ["All Stays", "Beach", "Safari", "City", "Mountain", "Private Island"];

export default function HotelsFilterBar({ active, onChange, query, onQueryChange }) {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        backgroundColor: "#FBF9F4",
        borderBottom: "1px solid rgba(122,59,54,0.15)",
        boxShadow: stuck ? "0 6px 20px rgba(33,27,23,0.08)" : "none",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "20px",
          paddingBottom: "20px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        {/* search input */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: "220px", flex: "1 1 220px" }}>
          <Search size={16} style={{ color: "#7A3B36" }} />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by hotel or destination"
            style={{
              border: "none",
              outline: "none",
              backgroundColor: "transparent",
              fontSize: "14px",
              color: "#211B17",
              width: "100%",
            }}
          />
        </div>

        {/* category pills — now controlled by the parent page */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onChange(cat)}
              style={{
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: "12px",
                letterSpacing: "0.04em",
                border: active === cat ? "1px solid #7A3B36" : "1px solid rgba(122,59,54,0.25)",
                backgroundColor: active === cat ? "#7A3B36" : "transparent",
                color: active === cat ? "#FBF9F4" : "#7A3B36",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* secondary filters (display-only for now) */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#4A423C", fontSize: "13px" }}>
            <MapPin size={14} style={{ color: "#C9A873" }} /> Any location
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#4A423C", fontSize: "13px" }}>
            <DollarSign size={14} style={{ color: "#C9A873" }} /> Any budget
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#4A423C", fontSize: "13px" }}>
            <Sparkles size={14} style={{ color: "#C9A873" }} /> Top rated
          </div>
        </div>
      </div>
    </div>
  );
}