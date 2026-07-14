import React from "react";
import { Star } from "lucide-react";

export default function HotelsHero() {
  return (
    <section style={{ position: "relative", height: "70vh", minHeight: "480px", width: "100%", overflow: "hidden" }}>
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop"
        alt="Luxury hotel poolside at dusk"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(11,20,27,0.5)" }} />
      <div
        className="aurora-glow"
        style={{
          position: "absolute",
          inset: "-80px",
          background: "radial-gradient(45% 35% at 30% 30%, rgba(201,168,115,0.25), transparent 70%)",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          boxSizing: "border-box",
        }}
      >
        <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "20px" }}>
          Curated Stays
        </p>
        <h1
          style={{
            color: "#FBF9F4",
            fontWeight: 500,
            lineHeight: "1.1",
            fontSize: "clamp(2.2rem, 5vw, 4rem)",
            marginBottom: "24px",
            maxWidth: "760px",
          }}
        >
          Hotels chosen for character, not just star ratings
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Star size={16} fill="#C9A873" style={{ color: "#C9A873" }} />
          <span style={{ color: "#EDE6DA", fontSize: "14px" }}>
            120+ properties, personally visited by our travel designers
          </span>
        </div>
      </div>

      <style>{`
        @keyframes drift {
          0% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.5; }
          50% { transform: translate(4%, 3%) scale(1.15); opacity: 0.8; }
          100% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.5; }
        }
        .aurora-glow { animation: drift 16s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .aurora-glow { animation: none; } }
      `}</style>
    </section>
  );
}