import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  Users,
  Award,
  Quote,
  Heart,
  ShieldCheck,
  Gem,
} from "lucide-react";

const IMAGES = [
  "https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1547970810-dc1eac37d174?q=80&w=1200&auto=format&fit=crop",
];

const STATS = [
  { icon: Compass, value: "38", label: "Years crafting journeys" },
  { icon: Users, value: "12k+", label: "Travellers guided" },
  { icon: Award, value: "94", label: "Countries covered" },
];

/* ---------- NEW DATA FOR ADDITIONAL SECTIONS ---------- */

const TIMELINE = [
  { year: "1987", title: "The First Journey", text: "Founded in Dublin with a single guide and a single promise: no two trips would ever be the same." },
  { year: "1998", title: "Beyond Ireland", text: "Expanded into mainland Europe and East Africa, building the guide relationships we still rely on today." },
  { year: "2010", title: "A Design-First Approach", text: "Moved away from packaged itineraries entirely, designing every trip from a blank page." },
  { year: "2024", title: "94 Countries", text: "Our network now spans nearly every continent, guided by people who live in the places we send you." },
];

const VALUES = [
  { icon: Heart, title: "Genuine Care", text: "Every itinerary is shaped around a real conversation, not a form you fill in once." },
  { icon: ShieldCheck, title: "Total Reliability", text: "A direct line to your designer, day or night, for as long as you're travelling." },
  { icon: Gem, title: "Considered Detail", text: "The small things — a table by the window, a guide who knows your interests — are never left to chance." },
];

const TEAM = [
  { name: "Aisha Kelleher", role: "Founder & Creative Director", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=500&auto=format&fit=crop" },
  { name: "Marcus Webb", role: "Head of Private Travel", img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=500&auto=format&fit=crop" },
  { name: "Priya Nair", role: "Lead Travel Designer, Asia", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=500&auto=format&fit=crop" },
  { name: "Julian Marsh", role: "Lead Travel Designer, Africa", img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=500&auto=format&fit=crop" },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1590523278191-995cbcda646b?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600264472522-0d3f3b73a7a3?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=700&auto=format&fit=crop",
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

export default function About() {
  const [activeImg, setActiveImg] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const pausedRef = useRef(false);

  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth >= 1024);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pausedRef.current) {
        setActiveImg((prev) => (prev + 1) % IMAGES.length);
      }
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ backgroundColor: "#F6F2E9" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');
        h1, h2, h3, h4 { font-family: 'Cormorant Garamond', serif; }
        body, p, a, span, li, button { font-family: 'Jost', sans-serif; }

        @keyframes driftGlow {
          0% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.45; }
          50% { transform: translate(4%, 3%) scale(1.15); opacity: 0.7; }
          100% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.45; }
        }
        .about-glow { animation: driftGlow 18s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .about-glow { animation: none; } }

        .team-card img { transition: transform 1s cubic-bezier(0.16,1,0.3,1); }
        .team-card:hover img { transform: scale(1.06); }

        .gallery-item img { transition: transform 1.1s cubic-bezier(0.16,1,0.3,1); }
        .gallery-item:hover img { transform: scale(1.08); }
      `}</style>

      {/* ============ SECTION 1 — HERO ============ */}
      <section style={{ position: "relative", height: isDesktop ? "70vh" : "50vh", minHeight: "420px", width: "100%", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1920&auto=format&fit=crop"
          alt="Rolling green countryside"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(11,20,27,0.45)" }} />
        <div
          className="about-glow"
          style={{
            position: "absolute",
            inset: "-80px",
            background: "radial-gradient(45% 35% at 65% 30%, rgba(201,168,115,0.3), transparent 70%)",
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
            Our Story
          </p>
          <h1
            style={{
              color: "#FBF9F4",
              fontWeight: 500,
              lineHeight: "1.1",
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              maxWidth: "700px",
            }}
          >
            Four decades of designing journeys, not selling trips
          </h1>
        </div>
      </section>

      {/* ============ SECTION 2 — ORIGINAL "OUR STORY" BLOCK (UNCHANGED) ============ */}
      <section
        style={{
          backgroundColor: "#F6F2E9",
          paddingTop: "128px",
          paddingBottom: "112px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

          {/* ROW 1 — TEXT | IMAGE, side by side via inline grid-template-columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isDesktop ? "1.1fr 0.9fr" : "1fr",
              gap: isDesktop ? "80px" : "48px",
              alignItems: "center",
              marginBottom: "64px",
            }}
          >

            {/* LEFT — TEXT */}
            <div style={{ paddingLeft: isDesktop ? "72px" : "16px", boxSizing: "border-box" }}>
              <p
                style={{ color: "#C9A873", letterSpacing: "0.18em", marginBottom: "24px", fontSize: "11px", textTransform: "uppercase" }}
              >
                ABOUT ADAMS &amp; BUTLER
              </p>

              <h2
                style={{
                  color: "#7A3B36",
                  lineHeight: "1.15",
                  marginBottom: "32px",
                  fontSize: isDesktop ? "3rem" : "2.2rem",
                  fontWeight: 500,
                }}
              >
                Journeys built around
                <br />
                how you actually travel
              </h2>

              <p style={{ color: "#4A423C", maxWidth: "640px", marginBottom: "24px", fontSize: "15px", lineHeight: "1.8" }}>
                For almost four decades, Adams &amp; Butler has designed private journeys
                for travellers who know exactly what a good trip feels like, even if they
                can't always name what makes it so. We start with a blank page, not a
                template — matching the pace, the access, and the people you meet to the
                way you actually want to see the world.
              </p>

              <p style={{ color: "#4A423C", maxWidth: "640px", fontSize: "15px", lineHeight: "1.8" }}>
                From a single-guide day in the Irish countryside to a six-week itinerary
                across three continents, every detail is handled by a small team that
                answers the phone personally — before you leave, and every day you're away.
              </p>
            </div>

            {/* RIGHT — IMAGE */}
            <div
              style={{ maxWidth: "580px", width: "100%", margin: isDesktop ? "0" : "0 auto" }}
              onMouseEnter={() => (pausedRef.current = true)}
              onMouseLeave={() => (pausedRef.current = false)}
            >
              <div style={{ position: "relative", overflow: "hidden", height: "480px" }}>
                {IMAGES.map((img, index) => (
                  <img
                    key={img}
                    src={img}
                    alt="Luxury travel"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: index === activeImg ? 1 : 0,
                      transition: "opacity 1s ease",
                    }}
                  />
                ))}

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    border: "1px solid rgba(251,249,244,0.3)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* SLIDER DOTS */}
              <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "24px" }}>
                {IMAGES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImg(index)}
                    style={{
                      height: "8px",
                      borderRadius: "9999px",
                      border: "none",
                      cursor: "pointer",
                      width: index === activeImg ? "32px" : "10px",
                      backgroundColor: index === activeImg ? "#7A3B36" : "rgba(122,59,54,0.25)",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* ROW 2 — STATS, FULL WIDTH */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "32px",
              paddingTop: "40px",
              paddingBottom: "40px",
              marginBottom: "40px",
              borderTop: "1px solid rgba(122,59,54,0.18)",
              borderBottom: "1px solid rgba(122,59,54,0.18)",
            }}
          >
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <Icon size={22} style={{ color: "#7A3B36", margin: "0 auto" }} />
                <h3 style={{ color: "#211B17", marginTop: "12px", fontSize: "1.75rem" }}>
                  {value}
                </h3>
                <p style={{ color: "#867C6E", marginTop: "8px", fontSize: "12px" }}>
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* ROW 3 — BUTTON, CENTERED */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <a
              href="#Contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "16px",
                padding: "16px 32px",
                background: "#7A3B36",
                color: "#FBF9F4",
                fontSize: "11px",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#5E2C28")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#7A3B36")}
            >
              Meet the Team
              <ArrowRight size={15} />
            </a>
          </div>

        </div>
      </section>

      {/* ============ SECTION 3 — OUR VALUES ============ */}
      <section
        style={{
          backgroundColor: "#FBF9F4",
          paddingTop: isDesktop ? "96px" : "56px",
          paddingBottom: isDesktop ? "96px" : "56px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 56px" }}>
            <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
              What Guides Us
            </p>
            <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500 }}>
              Our Values
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
              gap: "32px",
            }}
          >
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div style={{ textAlign: "center", padding: "0 16px" }}>
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "9999px",
                      backgroundColor: "rgba(122,59,54,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 24px",
                    }}
                  >
                    <Icon size={22} strokeWidth={1.4} style={{ color: "#7A3B36" }} />
                  </div>
                  <h3 style={{ color: "#211B17", fontSize: "1.25rem", marginBottom: "12px" }}>{title}</h3>
                  <p style={{ color: "#4A423C", fontSize: "14px", lineHeight: "1.7" }}>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 4 — TIMELINE ============ */}
      <section
        style={{
          paddingTop: isDesktop ? "96px" : "56px",
          paddingBottom: isDesktop ? "96px" : "56px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 56px" }}>
          <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
            Our Journey So Far
          </p>
          <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500 }}>
            Milestones
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : "1fr",
            gap: "32px",
          }}
        >
          {TIMELINE.map(({ year, title, text }, i) => (
            <Reveal key={year} delay={i * 0.12}>
              <div
                style={{
                  borderTop: "2px solid #7A3B36",
                  paddingTop: "20px",
                }}
              >
                <p style={{ color: "#7A3B36", fontSize: "1.75rem", fontFamily: "'Cormorant Garamond', serif", marginBottom: "10px" }}>
                  {year}
                </p>
                <h3 style={{ color: "#211B17", fontSize: "1.1rem", marginBottom: "10px" }}>{title}</h3>
                <p style={{ color: "#867C6E", fontSize: "13px", lineHeight: "1.7" }}>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ SECTION 5 — QUOTE / PHILOSOPHY ============ */}
      <section
        style={{
          backgroundColor: "#211B17",
          paddingTop: isDesktop ? "96px" : "64px",
          paddingBottom: isDesktop ? "96px" : "64px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <Quote size={28} style={{ color: "#C9A873", margin: "0 auto 32px", display: "block" }} />
          <p
            style={{
              color: "#FBF9F4",
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(1.4rem, 3vw, 2.1rem)",
              lineHeight: "1.5",
              marginBottom: "32px",
            }}
          >
            "We don't sell destinations. We spend time understanding how someone actually
            wants to feel on a trip, then we go and build that, piece by piece."
          </p>
          <p style={{ color: "#C9A873", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Aisha Kelleher
          </p>
          <p style={{ color: "#B9AFA2", fontSize: "12px", marginTop: "4px" }}>Founder &amp; Creative Director</p>
        </div>
      </section>

      {/* ============ SECTION 6 — MEET THE TEAM ============ */}
      <section
        style={{
          backgroundColor: "#FBF9F4",
          paddingTop: isDesktop ? "96px" : "56px",
          paddingBottom: isDesktop ? "96px" : "56px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 56px" }}>
            <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
              The People Behind It
            </p>
            <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500 }}>
              Meet the Team
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
              gap: "24px",
            }}
          >
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.1}>
                <div className="team-card" style={{ cursor: "pointer" }}>
                  <div style={{ height: "220px", overflow: "hidden", marginBottom: "16px" }}>
                    <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <h3 style={{ color: "#211B17", fontSize: "1.05rem", marginBottom: "4px" }}>{member.name}</h3>
                  <p style={{ color: "#867C6E", fontSize: "12px" }}>{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 7 — GALLERY ============ */}
      <section
        style={{
          paddingTop: isDesktop ? "96px" : "56px",
          paddingBottom: isDesktop ? "96px" : "56px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 56px" }}>
          <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
            Moments From The Road
          </p>
          <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500 }}>
            Life, Between Destinations
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
            gap: "20px",
          }}
        >
          {GALLERY.map((src) => (
            <div key={src} className="gallery-item" style={{ height: isDesktop ? "260px" : "180px", overflow: "hidden", cursor: "pointer" }}>
              <img src={src} alt="Travel moment" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </section>

      {/* ============ SECTION 8 — CTA ============ */}
      <section
        style={{
          backgroundColor: "#7A3B36",
          paddingTop: isDesktop ? "96px" : "64px",
          paddingBottom: isDesktop ? "96px" : "64px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <p style={{ color: "#EFD9C0", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "20px" }}>
            Ready To Begin
          </p>
          <h2 style={{ color: "#FBF9F4", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 500, marginBottom: "20px", lineHeight: "1.2" }}>
            Let's design your next journey together
          </h2>
          <p style={{ color: "#E9D9CE", fontSize: "15px", marginBottom: "40px", lineHeight: "1.7" }}>
            A short conversation is all it takes to start — no templates, no obligation,
            just a team that listens.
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