import React from "react";
import { ArrowRight } from "lucide-react";

export default function HotelsCTA() {
  return (
    <section
      style={{
        backgroundColor: "#211B17",
        paddingTop: "96px",
        paddingBottom: "96px",
        paddingLeft: "24px",
        paddingRight: "24px",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "20px" }}>
          Can't Decide?
        </p>
        <h2 style={{ color: "#FBF9F4", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 500, marginBottom: "20px", lineHeight: "1.2" }}>
          Tell us how you like to travel, we'll shortlist the rest
        </h2>
        <p style={{ color: "#B9AFA2", fontSize: "15px", marginBottom: "40px", lineHeight: "1.7" }}>
          A short conversation with a travel designer, no obligation, just a shortlist of
          stays built around what actually matters to you.
        </p>
        <a
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            padding: "18px 36px",
            backgroundColor: "#7A3B36",
            color: "#FBF9F4",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#C9A873")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7A3B36")}
        >
          Start the Conversation <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}