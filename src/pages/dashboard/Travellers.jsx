import React from "react";
import { Mail, Phone } from "lucide-react";

const TRAVELLERS = [
  { name: "Eleanor Haas", email: "eleanor.h@email.com", phone: "+1 917 555 0134", trips: 3, initials: "EH" },
  { name: "Julian Marsh", email: "julian.marsh@email.com", phone: "+44 20 7946 0192", trips: 5, initials: "JM" },
  { name: "Priya Nair", email: "priya.nair@email.com", phone: "+65 9123 4567", trips: 2, initials: "PN" },
  { name: "Marcus Webb", email: "marcus.webb@email.com", phone: "+1 415 555 0110", trips: 1, initials: "MW" },
  { name: "Sofia Reyes", email: "sofia.reyes@email.com", phone: "+34 91 555 0123", trips: 4, initials: "SR" },
];

export default function Travellers() {
  return (
    <section style={{ padding: "32px 40px", boxSizing: "border-box" }}>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#211B17", marginBottom: "24px" }}>
        Travellers
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {TRAVELLERS.map((t) => (
          <div
            key={t.email}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#FBF9F4",
              border: "1px solid rgba(122,59,54,0.12)",
              borderRadius: "12px",
              padding: "16px 24px",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "9999px",
                  backgroundColor: "#7A3B36",
                  color: "#FBF9F4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "14px",
                }}
              >
                {t.initials}
              </div>
              <div>
                <p style={{ color: "#211B17", fontSize: "14px" }}>{t.name}</p>
                <p style={{ color: "#867C6E", fontSize: "12px" }}>{t.trips} trips booked</p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "24px", fontSize: "13px", color: "#4A423C" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Mail size={13} style={{ color: "#7A3B36" }} /> {t.email}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Phone size={13} style={{ color: "#7A3B36" }} /> {t.phone}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}