import React from "react";
import { Compass, ShieldCheck, Headset, Gem } from "lucide-react";

const FEATURES = [
  {
    icon: Compass,
    title: "Bespoke Itineraries",
    text: "Every journey is designed from a blank page around what you actually want to see and do.",
  },
  {
    icon: Gem,
    title: "Curated Access",
    text: "Private guides, reserved tables, and stays selected for character, not just star ratings.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Since 1987",
    text: "Four decades of building relationships with the people who make travel feel effortless.",
  },
  {
    icon: Headset,
    title: "24/7 On The Ground",
    text: "A direct line to your travel designer, wherever you are, for as long as you're away.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      style={{
        backgroundColor: "#FBF9F4",
        paddingTop: "80px",
        paddingBottom: "112px",
        paddingLeft: "24px",
        paddingRight: "24px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto 64px auto", textAlign: "center" }}>
          <p className="font-utility text-[10px] uppercase" style={{ color: "#C9A873", marginBottom: "16px" }}>
            Why Adams &amp; Butler
          </p>
          <h2
            className="font-display font-medium"
            style={{ color: "#7A3B36", fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Travel, Considered
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "40px",
          }}
        >
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "0 12px",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "9999px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                  backgroundColor: "rgba(122,59,54,0.08)",
                }}
              >
                <Icon size={22} strokeWidth={1.4} style={{ color: "#7A3B36" }} />
              </div>
              <h3
                className="font-display"
                style={{ color: "#211B17", fontSize: "1.25rem", marginBottom: "12px" }}
              >
                {title}
              </h3>
              <p className="font-body text-sm" style={{ color: "#4A423C", lineHeight: "1.6" }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}