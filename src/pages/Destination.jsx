
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe2,
  Plane,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

/* ---------- DATA ---------- */

const FEATURED_IMAGES = [
  "https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=1400&auto=format&fit=crop",
];

const STATS = [
  { icon: Globe2, value: "94", label: "Countries covered" },
  { icon: Compass, value: "38", label: "Years of expertise" },
  { icon: Plane, value: "12k+", label: "Journeys designed" },
];

const REGIONS = ["All", "Europe", "Africa", "Americas", "Asia", "Islands", "Polar"];

const DESTINATION = [
  { name: "Ireland", region: "Europe", img: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?q=80&w=900&auto=format&fit=crop", span: "wide" },
  { name: "United Kingdom", region: "Europe", img: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=900&auto=format&fit=crop", span: "wide" },
  { name: "Classic Europe", region: "Europe", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=900&auto=format&fit=crop", span: "normal" },
  { name: "Africa", region: "Africa", img: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?q=80&w=900&auto=format&fit=crop", span: "normal" },
  { name: "Latin America", region: "Americas", img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=900&auto=format&fit=crop", span: "normal" },
  { name: "Asia", region: "Asia", img: "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=700&auto=format&fit=crop", span: "small" },
  { name: "Exotic Islands", region: "Islands", img: "https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=700&auto=format&fit=crop", span: "small" },
  { name: "Polar Regions", region: "Polar", img: "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=700&auto=format&fit=crop", span: "small" },
  { name: "Oceania", region: "Islands", img: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=700&auto=format&fit=crop", span: "small" },
];

const JOURNEYS = [
  { name: "The Wild Atlantic Way", location: "Ireland", days: "8 days", img: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?q=80&w=900&auto=format&fit=crop" },
  { name: "Safari & Stars", location: "Tanzania", days: "10 days", img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=900&auto=format&fit=crop" },
  { name: "Andes to Atacama", location: "Chile", days: "12 days", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=900&auto=format&fit=crop" },
  { name: "Temples of Bhutan", location: "Bhutan", days: "9 days", img: "https://images.unsplash.com/photo-1600264472522-0d3f3b73a7a3?q=80&w=900&auto=format&fit=crop" },
];

/* ---------- SCROLL REVEAL WRAPPER ---------- */

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */

export default function Destination() {
  const [isDesktop, setIsDesktop] = useState(true);
  const [featuredImg, setFeaturedImg] = useState(0);
  const [activeRegion, setActiveRegion] = useState("All");
  const [journeyIndex, setJourneyIndex] = useState(0);
  const featuredPaused = useRef(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (!featuredPaused.current) setFeaturedImg((i) => (i + 1) % FEATURED_IMAGES.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const filteredDestinations =
    activeRegion === "All" ? DESTINATION : DESTINATION.filter((d) => d.region === activeRegion);

  const journeysVisible = isDesktop ? 3 : 1;
  const journeysMax = Math.max(0, JOURNEYS.length - journeysVisible);
  const nextJourney = () => setJourneyIndex((i) => (i >= journeysMax ? 0 : i + 1));
  const prevJourney = () => setJourneyIndex((i) => (i <= 0 ? journeysMax : i - 1));

  return (
    <div style={{ backgroundColor: "#F6F2E9" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');
        h1, h2, h3, h4 { font-family: 'Cormorant Garamond', serif; }
        body, p, a, span, li, input, button { font-family: 'Jost', sans-serif; }

        @keyframes driftGlow {
          0% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.45; }
          50% { transform: translate(4%, 3%) scale(1.15); opacity: 0.7; }
          100% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.45; }
        }
        .dest-glow { animation: driftGlow 18s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .dest-glow { animation: none; } }

        .dest-card img { transition: transform 1.1s cubic-bezier(0.16,1,0.3,1); }
        .dest-card:hover img { transform: scale(1.08); }
        .dest-card .dest-line { transition: width 0.5s ease; }
        .dest-card:hover .dest-line { width: 2.5rem; }

        .journey-card img { transition: transform 1s cubic-bezier(0.16,1,0.3,1); }
        .journey-card:hover img { transform: scale(1.07); }
      `}</style>


      {/* ============ SECTION 1 — HERO ============ */}
      <section style={{ position: "relative", height: isDesktop ? "88vh" : "60vh", minHeight: "460px", width: "100%", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=1920&auto=format&fit=crop"
          alt="Aurora over an icy northern shoreline"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(6,12,17,0.4)" }} />
        <div
          className="dest-glow"
          style={{
            position: "absolute",
            inset: "-80px",
            background: "radial-gradient(45% 35% at 60% 30%, rgba(60,180,150,0.35), transparent 70%)",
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
            Explore The World
          </p>
          <h1
            style={{
              color: "#FBF9F4",
              fontWeight: 500,
              lineHeight: "1.08",
              fontSize: "clamp(2.4rem, 6vw, 4.4rem)",
              maxWidth: "760px",
              marginBottom: "36px",
            }}
          >
            Every corner of the earth,
            <br />
            considered
          </h1>
          <a href="#regions" style={{ display: "inline-flex", alignItems: "center", gap: "14px", width: "fit-content", textDecoration: "none" }}>
            <span style={{ color: "#FBF9F4", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Browse Destinations</span>
            <span
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "9999px",
                border: "1px solid #FBF9F4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowRight size={14} style={{ color: "#FBF9F4" }} />
            </span>
          </a>
        </div>
      </section>

      {/* ============ SECTION 2 — STATS STRIP ============ */}
      <section style={{ padding: isDesktop ? "56px 40px" : "40px 20px", boxSizing: "border-box", maxWidth: "1400px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
            gap: "32px",
            textAlign: "center",
          }}
        >
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <Reveal key={label} delay={i * 0.1}>
              <div>
                <Icon size={22} strokeWidth={1.4} style={{ color: "#7A3B36", margin: "0 auto 12px" }} />
                <h3 style={{ color: "#211B17", fontSize: "2.2rem" }}>{value}</h3>
                <p style={{ color: "#867C6E", fontSize: "13px", marginTop: "6px" }}>{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ SECTION 3 — FEATURED DESTINATION (crossfade) ============ */}
      <section style={{ backgroundColor: "#FBF9F4", padding: isDesktop ? "80px 40px" : "56px 20px", boxSizing: "border-box" }}>
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isDesktop ? "0.9fr 1.1fr" : "1fr",
            gap: isDesktop ? "64px" : "36px",
            alignItems: "center",
          }}
          onMouseEnter={() => (featuredPaused.current = true)}
          onMouseLeave={() => (featuredPaused.current = false)}
        >
          <div style={{ position: "relative", height: isDesktop ? "460px" : "300px", overflow: "hidden" }}>
            {FEATURED_IMAGES.map((src, i) => (
              <img
                key={src}
                src={src}
                alt="Featured destination"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: i === featuredImg ? 1 : 0,
                  transition: "opacity 1.1s ease",
                }}
              />
            ))}
            <div style={{ position: "absolute", inset: 0, border: "1px solid rgba(251,249,244,0.3)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "18px", left: "18px", display: "flex", gap: "8px" }}>
              {FEATURED_IMAGES.map((_, i) => (
                <span
                  key={i}
                  style={{
                    height: "6px",
                    width: i === featuredImg ? "24px" : "8px",
                    borderRadius: "9999px",
                    backgroundColor: i === featuredImg ? "#C9A873" : "rgba(251,249,244,0.5)",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>

          <div>
            <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
              Destination Of The Season
            </p>
            <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 500, marginBottom: "20px", lineHeight: "1.2" }}>
              Iceland, in the season of the northern lights
            </h2>
            <p style={{ color: "#4A423C", fontSize: "15px", lineHeight: "1.8", marginBottom: "32px", maxWidth: "540px" }}>
              Glacial lagoons, black sand coastlines, and skies that turn green after dark.
              We build private itineraries around the aurora forecast itself, so you're never
              chasing the lights — just waiting for them, somewhere beautiful.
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
              Explore Iceland <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ============ SECTION 4 — REGION TABS + BENTO GRID ============ */}
      <section id="regions" style={{ padding: isDesktop ? "80px 40px" : "56px 20px", boxSizing: "border-box", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 40px" }}>
          <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
            Where To Next
          </p>
          <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 500 }}>
            Luxury Destinations
          </h2>
        </div>

        {/* region tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginBottom: "40px" }}>
          {REGIONS.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              style={{
                padding: "9px 20px",
                borderRadius: "9999px",
                fontSize: "12px",
                letterSpacing: "0.04em",
                border: activeRegion === region ? "1px solid #7A3B36" : "1px solid rgba(122,59,54,0.25)",
                backgroundColor: activeRegion === region ? "#7A3B36" : "transparent",
                color: activeRegion === region ? "#FBF9F4" : "#7A3B36",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {region}
            </button>
          ))}
        </div>

        {/* bento grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(12, 1fr)" : "1fr",
            gap: "20px",
          }}
        >
          {filteredDestinations.map((d, i) => {
            const colSpan = !isDesktop ? 12 : d.span === "wide" ? 6 : d.span === "normal" ? 4 : 3;
            const height = d.span === "wide" ? "320px" : d.span === "normal" ? "260px" : "220px";
            return (
              <Reveal key={d.name} delay={(i % 4) * 0.08} style={{ gridColumn: `span ${colSpan}` }}>
                <div className="dest-card" style={{ position: "relative", overflow: "hidden", height, cursor: "pointer" }}>
                  <img src={d.img} alt={d.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, rgba(11,20,27,0) 40%, rgba(11,20,27,0.65) 100%)",
                    }}
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, padding: "18px" }}>
                    <span style={{ color: "#FBF9F4", fontSize: "1.3rem" }}>{d.name}</span>
                    <div className="dest-line" style={{ height: "1px", width: "24px", marginTop: "6px", backgroundColor: "#C9A873" }} />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============ SECTION 5 — SIGNATURE JOURNEYS CAROUSEL ============ */}
      <section style={{ backgroundColor: "#FBF9F4", padding: isDesktop ? "80px 40px" : "56px 20px", boxSizing: "border-box" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", marginBottom: "40px" }}>
            <div>
              <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
                Signature Journeys
              </p>
              <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500 }}>
                Itineraries Worth Repeating
              </h2>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={prevJourney}
                aria-label="Previous journeys"
                style={{ width: "40px", height: "40px", borderRadius: "9999px", border: "1px solid rgba(122,59,54,0.3)", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <ChevronLeft size={16} style={{ color: "#7A3B36" }} />
              </button>
              <button
                onClick={nextJourney}
                aria-label="Next journeys"
                style={{ width: "40px", height: "40px", borderRadius: "9999px", border: "1px solid rgba(122,59,54,0.3)", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <ChevronRight size={16} style={{ color: "#7A3B36" }} />
              </button>
            </div>
          </div>

          <div style={{ overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                gap: "24px",
                transform: `translateX(-${journeyIndex * (100 / journeysVisible)}%)`,
                transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              {JOURNEYS.map((j) => (
                <div
                  key={j.name}
                  className="journey-card"
                  style={{
                    flex: `0 0 calc(${100 / journeysVisible}% - ${(24 * (journeysVisible - 1)) / journeysVisible}px)`,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ height: "230px", overflow: "hidden" }}>
                    <img src={j.img} alt={j.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ paddingTop: "18px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h3 style={{ color: "#211B17", fontSize: "1.2rem" }}>{j.name}</h3>
                      <ArrowUpRight size={15} style={{ color: "#7A3B36" }} />
                    </div>
                    <p style={{ display: "flex", alignItems: "center", gap: "6px", color: "#867C6E", fontSize: "12px", marginTop: "6px" }}>
                      <MapPin size={12} /> {j.location} &middot; {j.days}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 6 — WHY EXPLORE WITH US ============ */}
      <section style={{ padding: isDesktop ? "80px 40px" : "56px 20px", boxSizing: "border-box", maxWidth: "1400px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: isDesktop ? "64px" : "36px",
            alignItems: "center",
          }}
        >
          <Reveal>
            <div style={{ position: "relative", height: isDesktop ? "420px" : "280px", overflow: "hidden" }}>
              <img
                src="https://images.unsplash.com/photo-1547970810-dc1eac37d174?q=80&w=1200&auto=format&fit=crop"
                alt="Safari landscape"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div>
              <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
                Why Explore With Us
              </p>
              <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500, marginBottom: "20px", lineHeight: "1.2" }}>
                We know the difference between visiting and belonging, briefly
              </h2>
              <p style={{ color: "#4A423C", fontSize: "15px", lineHeight: "1.8", marginBottom: "16px", maxWidth: "520px" }}>
                Every destination on this page has been walked by someone on our team —
                not just researched. That's the difference between a recommended
                restaurant and one that's actually still good.
              </p>
              <p style={{ color: "#4A423C", fontSize: "15px", lineHeight: "1.8", maxWidth: "520px" }}>
                We design around the place, not a template — the pace of a Kyoto morning
                looks nothing like the pace of a Patagonian trek, and neither should your
                itinerary.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SECTION 7 — CTA ============ */}
      <section
        style={{
          backgroundColor: "#211B17",
          padding: isDesktop ? "96px 40px" : "64px 20px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "20px" }}>
            Ready When You Are
          </p>
          <h2 style={{ color: "#FBF9F4", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 500, marginBottom: "20px", lineHeight: "1.2" }}>
            Not sure which destination is right for you?
          </h2>
          <p style={{ color: "#B9AFA2", fontSize: "15px", marginBottom: "40px", lineHeight: "1.7" }}>
            Tell us how you like to travel and we'll narrow the world down to a
            shortlist worth considering.
          </p>
          <Link
            to="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: "18px 38px",
              backgroundColor: "#7A3B36",
              color: "#FBF9F4",
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontSize: "12px",
              transition: ".3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#C9A873")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#7A3B36")
            }
          >
            Start the Conversation
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

    </div>
  );
}