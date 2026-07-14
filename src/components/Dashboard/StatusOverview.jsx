import React, { useEffect, useState, useRef } from "react";
import { CalendarCheck, Users, Building2, TrendingUp } from "lucide-react";

const STATS = [
  { icon: CalendarCheck, label: "Active Bookings", value: 142, suffix: "", change: "+8.2%" },
  { icon: Users, label: "Travellers This Month", value: 386, suffix: "", change: "+12.4%" },
  { icon: Building2, label: "Partner Hotels", value: 214, suffix: "", change: "+3.1%" },
  { icon: TrendingUp, label: "Revenue (MTD)", value: 486, suffix: "k", change: "+15.7%", prefix: "$" },
];

function CountUp({ target, duration = 1200, prefix = "", suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function StatusOverview() {
  return (
    <section style={{ padding: "32px 40px 8px", boxSizing: "border-box" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "24px",
        }}
      >
        {STATS.map(({ icon: Icon, label, value, suffix, prefix, change }) => (
          <div
            key={label}
            style={{
              backgroundColor: "#FBF9F4",
              border: "1px solid rgba(122,59,54,0.12)",
              borderRadius: "12px",
              padding: "24px",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 12px 28px rgba(33,27,23,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "10px",
                backgroundColor: "rgba(122,59,54,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
              }}
            >
              <Icon size={19} strokeWidth={1.6} style={{ color: "#7A3B36" }} />
            </div>
            <p style={{ color: "#867C6E", fontSize: "12px", marginBottom: "8px" }}>{label}</p>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", color: "#211B17" }}>
                <CountUp target={value} prefix={prefix} suffix={suffix} />
              </h3>
              <span style={{ fontSize: "12px", color: "#5E8A6E" }}>{change}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}