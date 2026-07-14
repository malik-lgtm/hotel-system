import React from "react";
import { ArrowUpRight } from "lucide-react";

const DESTINATIONS = [
  { name: "Ireland", trips: 24, img: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?q=80&w=400&auto=format&fit=crop" },
  { name: "Tanzania", trips: 18, img: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?q=80&w=400&auto=format&fit=crop" },
  { name: "Chile", trips: 11, img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=400&auto=format&fit=crop" },
  { name: "Bhutan", trips: 9, img: "https://images.unsplash.com/photo-1600264472522-0d3f3b73a7a3?q=80&w=400&auto=format&fit=crop" },
  { name: "Indonesia", trips: 14, img: "https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?q=80&w=400&auto=format&fit=crop" },
  { name: "India", trips: 20, img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=400&auto=format&fit=crop" },
];

export default function Destinations() {
  return (
    <section style={{ padding: "32px 40px", boxSizing: "border-box" }}>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#211B17", marginBottom: "24px" }}>
        Destinations
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
        {DESTINATIONS.map((d) => (
          <div key={d.name} style={{ position: "relative", height: "180px", borderRadius: "12px", overflow: "hidden", cursor: "pointer" }}>
            <img src={d.img} alt={d.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,20,27,0) 40%, rgba(11,20,27,0.7) 100%)" }} />
            <div style={{ position: "absolute", bottom: "14px", left: "16px", right: "16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <p style={{ color: "#FBF9F4", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}>{d.name}</p>
                <p style={{ color: "#C9A873", fontSize: "11px" }}>{d.trips} active trips</p>
              </div>
              <ArrowUpRight size={16} style={{ color: "#FBF9F4" }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}