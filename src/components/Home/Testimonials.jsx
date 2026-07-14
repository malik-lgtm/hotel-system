import React, { useState } from "react";
import { Quote } from "lucide-react";

const REVIEWS = [
  {
    quote:
      "Every detail was considered before we even thought to ask. It felt less like a booked trip and more like being expected somewhere.",
    name: "Eleanor Haas",
    location: "New York, USA",
  },
  {
    quote:
      "We've used other agencies before, but nothing compares to how quietly well-run this was. Not one wasted afternoon in three weeks.",
    name: "Julian Marsh",
    location: "London, UK",
  },
  {
    quote:
      "Our guide in Patagonia knew the land the way most people know their own street. That's the kind of access you can't book yourself.",
    name: "Priya Nair",
    location: "Singapore",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const review = REVIEWS[active];

  return (
    <section
      style={{
        backgroundColor: "#211B17",
        paddingTop: "80px",
        paddingBottom: "112px",
        paddingLeft: "24px",
        paddingRight: "24px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "768px", margin: "0 auto", textAlign: "center" }}>
        <Quote size={28} style={{ color: "#C9A873", margin: "0 auto 32px auto", display: "block" }} />

        <p
          className="font-display italic"
          style={{
            color: "#FBF9F4",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            lineHeight: "1.5",
            marginBottom: "40px",
          }}
        >
          "{review.quote}"
        </p>

        <div style={{ marginBottom: "32px" }}>
          <p className="font-utility text-xs uppercase" style={{ color: "#C9A873" }}>
            {review.name}
          </p>
          <p className="font-body text-xs" style={{ color: "#B9AFA2", marginTop: "4px" }}>
            {review.location}
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setActive(i)}
              style={{
                height: "6px",
                borderRadius: "9999px",
                transition: "all 0.3s ease",
                width: i === active ? "28px" : "8px",
                backgroundColor: i === active ? "#C9A873" : "rgba(201,168,115,0.3)",
                border: "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}