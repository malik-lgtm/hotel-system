import React from "react";
import { Star, MapPin, MoreHorizontal } from "lucide-react";

const HOTELS = [
  { name: "The Merrion", location: "Dublin, Ireland", rooms: 142, rating: 4.9, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=400&auto=format&fit=crop" },
  { name: "Ashford Castle", location: "Mayo, Ireland", rooms: 82, rating: 5.0, img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=400&auto=format&fit=crop" },
  { name: "Singita Sabora", location: "Serengeti, Tanzania", rooms: 12, rating: 4.8, img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=400&auto=format&fit=crop" },
  { name: "Explora Patagonia", location: "Torres del Paine, Chile", rooms: 50, rating: 4.9, img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=400&auto=format&fit=crop" },
  { name: "Amankora", location: "Paro, Bhutan", rooms: 24, rating: 4.9, img: "https://images.unsplash.com/photo-1600264472522-0d3f3b73a7a3?q=80&w=400&auto=format&fit=crop" },
];

export default function Hotels() {
  return (
    <section style={{ padding: "32px 40px", boxSizing: "border-box" }}>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#211B17", marginBottom: "24px" }}>
        Partner Hotels
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
        {HOTELS.map((hotel) => (
          <div key={hotel.name} style={{ backgroundColor: "#FBF9F4", border: "1px solid rgba(122,59,54,0.12)", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ height: "150px", overflow: "hidden" }}>
              <img src={hotel.img} alt={hotel.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", color: "#211B17" }}>{hotel.name}</h3>
                <button style={{ background: "none", border: "none", cursor: "pointer" }}>
                  <MoreHorizontal size={16} style={{ color: "#867C6E" }} />
                </button>
              </div>
              <p style={{ display: "flex", alignItems: "center", gap: "6px", color: "#867C6E", fontSize: "12px", marginTop: "6px" }}>
                <MapPin size={12} /> {hotel.location}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "14px" }}>
                <span style={{ fontSize: "12px", color: "#4A423C" }}>{hotel.rooms} rooms</span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#7A3B36" }}>
                  <Star size={12} fill="#7A3B36" /> {hotel.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}