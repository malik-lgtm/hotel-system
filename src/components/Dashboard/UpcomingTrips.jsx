import React, { useEffect, useState } from "react";
import { MapPin, Calendar } from "lucide-react";

const TRIPS = [
  { name: "Ashford Castle", location: "Mayo, Ireland", date: "Aug 14", img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=700&auto=format&fit=crop" },
  { name: "Singita Sabora", location: "Serengeti, Tanzania", date: "Aug 22", img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=700&auto=format&fit=crop" },
  { name: "Explora Patagonia", location: "Torres del Paine, Chile", date: "Sep 02", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=700&auto=format&fit=crop" },
  { name: "Amankora", location: "Paro, Bhutan", date: "Sep 09", img: "https://images.unsplash.com/photo-1600264472522-0d3f3b73a7a3?q=80&w=700&auto=format&fit=crop" },
];

export default function UpcomingTrips() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section style={{ padding: "24px 40px 56px", boxSizing: "border-box" }}>
      <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", color: "#211B17", marginBottom: "20px" }}>
        Upcoming Departures
      </h3>

      <div style={{ display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "8px" }}>
        {TRIPS.map((trip, i) => (
          <div
            key={trip.name}
            style={{
              flex: "0 0 260px",
              backgroundColor: "#FBF9F4",
              border: "1px solid rgba(122,59,54,0.12)",
              borderRadius: "12px",
              overflow: "hidden",
              opacity: shown ? 1 : 0,
              transform: shown ? "translateY(0)" : "translateY(20px)",
              transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
            }}
          >
            <div style={{ height: "140px", overflow: "hidden" }}>
              <img src={trip.img} alt={trip.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: "16px" }}>
              <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", color: "#211B17", marginBottom: "8px" }}>
                {trip.name}
              </h4>
              <p style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#867C6E", marginBottom: "6px" }}>
                <MapPin size={12} /> {trip.location}
              </p>
              <p style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#7A3B36" }}>
                <Calendar size={12} /> Departs {trip.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}