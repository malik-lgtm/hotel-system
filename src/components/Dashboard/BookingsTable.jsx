import React from "react";
import { MoreHorizontal } from "lucide-react";

const BOOKINGS = [
  { guest: "Eleanor Haas", trip: "Serengeti Safari, 7 nights", date: "Aug 14, 2026", amount: "$8,240", status: "Confirmed" },
  { guest: "Julian Marsh", trip: "Patagonia Trek, 10 nights", date: "Aug 22, 2026", amount: "$11,600", status: "Pending" },
  { guest: "Priya Nair", trip: "Bhutan Retreat, 5 nights", date: "Sep 02, 2026", amount: "$6,050", status: "Confirmed" },
  { guest: "Marcus Webb", trip: "Irish Countryside, 6 nights", date: "Sep 09, 2026", amount: "$4,320", status: "Confirmed" },
  { guest: "Sofia Reyes", trip: "Sumba Private Villa, 8 nights", date: "Sep 18, 2026", amount: "$9,870", status: "Cancelled" },
];

const STATUS_STYLES = {
  Confirmed: { bg: "rgba(94,138,110,0.12)", color: "#5E8A6E" },
  Pending: { bg: "rgba(201,168,115,0.18)", color: "#9A7B3F" },
  Cancelled: { bg: "rgba(122,59,54,0.1)", color: "#7A3B36" },
};

export default function BookingsTable() {
  return (
    <section style={{ padding: "24px 40px", boxSizing: "border-box" }}>
      <div
        style={{
          backgroundColor: "#FBF9F4",
          border: "1px solid rgba(122,59,54,0.12)",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "28px 28px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", color: "#211B17" }}>
            Recent Bookings
          </h3>
          <button style={{ fontSize: "12px", color: "#7A3B36", background: "none", border: "none", cursor: "pointer" }}>
            View All
          </button>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderTop: "1px solid rgba(122,59,54,0.1)", borderBottom: "1px solid rgba(122,59,54,0.1)" }}>
                {["Guest", "Trip", "Date", "Amount", "Status", ""].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: "left",
                      padding: "14px 28px",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "#867C6E",
                      fontWeight: 500,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BOOKINGS.map((b, i) => {
                const style = STATUS_STYLES[b.status];
                return (
                  <tr
                    key={i}
                    style={{
                      borderBottom: i < BOOKINGS.length - 1 ? "1px solid rgba(122,59,54,0.08)" : "none",
                      transition: "background-color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(122,59,54,0.03)")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <td style={{ padding: "16px 28px", fontSize: "13px", color: "#211B17" }}>{b.guest}</td>
                    <td style={{ padding: "16px 28px", fontSize: "13px", color: "#4A423C" }}>{b.trip}</td>
                    <td style={{ padding: "16px 28px", fontSize: "13px", color: "#867C6E" }}>{b.date}</td>
                    <td style={{ padding: "16px 28px", fontSize: "13px", color: "#211B17" }}>{b.amount}</td>
                    <td style={{ padding: "16px 28px" }}>
                      <span
                        style={{
                          fontSize: "11px",
                          padding: "5px 12px",
                          borderRadius: "9999px",
                          backgroundColor: style.bg,
                          color: style.color,
                        }}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: "16px 28px" }}>
                      <button style={{ background: "none", border: "none", cursor: "pointer" }}>
                        <MoreHorizontal size={16} style={{ color: "#867C6E" }} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}