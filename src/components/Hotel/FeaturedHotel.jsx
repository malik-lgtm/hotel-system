import React, { useState, useEffect, useRef } from "react";
import { MapPin, Star, ArrowRight } from "lucide-react";

const IMAGES = [
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200&auto=format&fit=crop",
];

export default function FeaturedHotel() {
  const [active, setActive] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const pausedRef = useRef(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) setActive((i) => (i + 1) % IMAGES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      style={{
        backgroundColor: "#F6F2E9",
        paddingTop: "96px",
        paddingBottom: "96px",
        paddingLeft: "24px",
        paddingRight: "24px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
          Featured This Month
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "0.9fr 1.1fr" : "1fr",
            gap: isDesktop ? "56px" : "32px",
            alignItems: "center",
          }}
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
        >
          {/* image stack */}
          <div style={{ position: "relative", height: isDesktop ? "460px" : "320px", overflow: "hidden" }}>
            {IMAGES.map((src, i) => (
              <img
                key={src}
                src={src}
                alt="Singita Sabora suite"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: i === active ? 1 : 0,
                  transition: "opacity 1.1s ease",
                }}
              />
            ))}
            <div style={{ position: "absolute", inset: 0, border: "1px solid rgba(251,249,244,0.3)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "20px", left: "20px", display: "flex", gap: "8px" }}>
              {IMAGES.map((_, i) => (
                <span
                  key={i}
                  style={{
                    height: "6px",
                    width: i === active ? "24px" : "8px",
                    borderRadius: "9999px",
                    backgroundColor: i === active ? "#C9A873" : "rgba(251,249,244,0.5)",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>

          {/* text */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <Star size={14} fill="#7A3B36" style={{ color: "#7A3B36" }} />
              <span style={{ fontSize: "13px", color: "#7A3B36" }}>4.9 · Exceptional</span>
            </div>

            <h2 style={{ color: "#211B17", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500, marginBottom: "16px", lineHeight: "1.2" }}>
              Singita Sabora Tented Lodge
            </h2>

            <p style={{ display: "flex", alignItems: "center", gap: "6px", color: "#867C6E", fontSize: "14px", marginBottom: "24px" }}>
              <MapPin size={14} /> Serengeti National Park, Tanzania
            </p>

            <p style={{ color: "#4A423C", fontSize: "15px", lineHeight: "1.8", marginBottom: "32px", maxWidth: "540px" }}>
              Twelve canvas suites set on a private concession where the plains stretch
              uninterrupted to the horizon. Days built around the migration, evenings around
              a fire that never quite goes out.
            </p>

            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 28px",
                backgroundColor: "#7A3B36",
                color: "#FBF9F4",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5E2C28")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7A3B36")}
            >
              View This Stay <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}