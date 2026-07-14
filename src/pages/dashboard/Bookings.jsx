import React, { useState } from "react";
import { Search, Filter, MoreHorizontal } from "lucide-react";

const BOOKINGS = [
  { guest: "Eleanor Haas", trip: "Serengeti Safari, 7 nights", date: "Aug 14, 2026", amount: "$8,240", status: "Confirmed" },
  { guest: "Julian Marsh", trip: "Patagonia Trek, 10 nights", date: "Aug 22, 2026", amount: "$11,600", status: "Pending" },
  { guest: "Priya Nair", trip: "Bhutan Retreat, 5 nights", date: "Sep 02, 2026", amount: "$6,050", status: "Confirmed" },
  { guest: "Marcus Webb", trip: "Irish Countryside, 6 nights", date: "Sep 09, 2026", amount: "$4,320", status: "Confirmed" },
  { guest: "Sofia Reyes", trip: "Sumba Private Villa, 8 nights", date: "Sep 18, 2026", amount: "$9,870", status: "Cancelled" },
  { guest: "Daniel Osei", trip: "Cape Town & Winelands, 6 nights", date: "Sep 25, 2026", amount: "$5,410", status: "Pending" },
];

const STATUS_STYLES = {
  Confirmed: { bg: "rgba(94,138,110,0.12)", color: "#5E8A6E" },
  Pending: { bg: "rgba(201,168,115,0.18)", color: "#9A7B3F" },
  Cancelled: { bg: "rgba(122,59,54,0.1)", color: "#7A3B36" },
};

export default function Bookings() {
  const [query, setQuery] = useState("");

  const filtered = BOOKINGS.filter(
    (b) =>
      b.guest.toLowerCase().includes(query.toLowerCase()) ||
      b.trip.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section style={{ padding: "32px 40px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "16px" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#211B17" }}>
          All Bookings
        </h1>

        <div style={{ display: "flex", gap: "12px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 16px",
              border: "1px solid rgba(122,59,54,0.2)",
              borderRadius: "9999px",
              backgroundColor: "#FBF9F4",
            }}
          >
            <Search size={15} style={{ color: "#7A3B36" }} />
            <input
              type="text"
              placeholder="Search guest or trip..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ border: "none", outline: "none", background: "transparent", fontSize: "13px", color: "#211B17", width: "180px" }}
            />
          </div>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(122,59,54,0.2)",
              backgroundColor: "#FBF9F4",
              color: "#7A3B36",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            <Filter size={14} /> Filter
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: "#FBF9F4", border: "1px solid rgba(122,59,54,0.12)", borderRadius: "12px", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(122,59,54,0.1)" }}>
                {["Guest", "Trip", "Date", "Amount", "Status", ""].map((h) => (
                  <th key={h} style={{ textAlign: "left", padding: "16px 24px", fontSize: "11px", textTransform: "uppercase", color: "#867C6E" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, i) => {
                const style = STATUS_STYLES[b.status];
                return (
                  <tr
                    key={i}
                    style={{ borderBottom: i < filtered.length - 1 ? "1px solid rgba(122,59,54,0.08)" : "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(122,59,54,0.03)")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <td style={{ padding: "16px 24px", fontSize: "13px", color: "#211B17" }}>{b.guest}</td>
                    <td style={{ padding: "16px 24px", fontSize: "13px", color: "#4A423C" }}>{b.trip}</td>
                    <td style={{ padding: "16px 24px", fontSize: "13px", color: "#867C6E" }}>{b.date}</td>
                    <td style={{ padding: "16px 24px", fontSize: "13px", color: "#211B17" }}>{b.amount}</td>
                    <td style={{ padding: "16px 24px" }}>
                      <span style={{ fontSize: "11px", padding: "5px 12px", borderRadius: "9999px", backgroundColor: style.bg, color: style.color }}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: "16px 24px" }}>
                      <button style={{ background: "none", border: "none", cursor: "pointer" }}>
                        <MoreHorizontal size={16} style={{ color: "#867C6E" }} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ padding: "40px", textAlign: "center", color: "#867C6E", fontSize: "13px" }}>
                    No bookings match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}