import React, { useEffect, useRef, useState } from "react";

const DATA = [
  { month: "Jan", value: 62 },
  { month: "Feb", value: 74 },
  { month: "Mar", value: 58 },
  { month: "Apr", value: 88 },
  { month: "May", value: 96 },
  { month: "Jun", value: 71 },
  { month: "Jul", value: 108 },
  { month: "Aug", value: 121 },
];

export default function RevenueChart() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const max = Math.max(...DATA.map((d) => d.value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ padding: "24px 40px", boxSizing: "border-box" }}>
      <div
        ref={ref}
        style={{
          backgroundColor: "#FBF9F4",
          border: "1px solid rgba(122,59,54,0.12)",
          borderRadius: "12px",
          padding: "32px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}>
          <div>
            <p style={{ color: "#C9A873", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>
              Performance
            </p>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", color: "#211B17" }}>
              Revenue, Last 8 Months
            </h3>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "9999px", backgroundColor: "#7A3B36" }} />
            <span style={{ fontSize: "12px", color: "#867C6E" }}>Monthly revenue ($k)</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: "20px", height: "220px" }}>
          {DATA.map(({ month, value }, i) => (
            <div key={month} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <div style={{ display: "flex", alignItems: "flex-end", height: "180px", width: "100%", justifyContent: "center" }}>
                <div
                  style={{
                    width: "60%",
                    maxWidth: "36px",
                    borderRadius: "6px 6px 0 0",
                    backgroundColor: i === DATA.length - 1 ? "#7A3B36" : "rgba(122,59,54,0.35)",
                    height: visible ? `${(value / max) * 100}%` : "0%",
                    transition: `height 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
                  }}
                />
              </div>
              <span style={{ fontSize: "11px", color: "#867C6E", marginTop: "12px" }}>{month}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}