// Contact.jsx
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  ChevronDown,
 
} from "lucide-react";

const CONTACT_CARDS = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (212) 555-0148",
    sub: "Mon–Fri, 9am–7pm EST",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "journeys@adamsbutler.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "12 Merrion Row",
    sub: "Dublin 2, Ireland",
  },
  {
    icon: Clock,
    label: "On The Ground",
    value: "24/7 Support",
    sub: "For travellers already away",
  },
];

const OFFICES = [
  {
    city: "Dublin",
    address: "12 Merrion Row, Dublin 2, Ireland",
    phone: "+353 1 555 0148",
    img: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?q=80&w=700&auto=format&fit=crop",
  },
  {
    city: "New York",
    address: "220 Fifth Avenue, New York, NY",
    phone: "+1 212 555 0148",
    img: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=700&auto=format&fit=crop",
  },
  {
    city: "Cape Town",
    address: "45 Kloof Street, Cape Town, ZA",
    phone: "+27 21 555 0148",
    img: "https://images.unsplash.com/photo-1580060839134-75a50c7dfc59?q=80&w=700&auto=format&fit=crop",
  },
];

const FAQS = [
  {
    q: "How far in advance should I start planning?",
    a: "For most tailored trips, three to six months gives us room to secure the right guides, tables, and rooms. For peak-season travel or multi-country itineraries, closer to nine months is ideal.",
  },
  {
    q: "Do you charge a planning fee?",
    a: "A planning fee applies once we move into full itinerary design, credited back against your final trip cost. The initial conversation and shortlist are always complimentary.",
  },
  {
    q: "Can you help with travel already booked elsewhere?",
    a: "Yes — we regularly step in to refine or extend itineraries booked independently, and can add private guides, upgrades, or on-the-ground support to an existing trip.",
  },
  {
    q: "What happens if something goes wrong while I'm away?",
    a: "Every traveller has a direct line to their designer and our 24/7 on-the-ground team, so changes, delays, or emergencies are handled in real time, not the next business day.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", travelDate: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  React.useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: "#F6F2E9" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');
        h1, h2, h3, h4 { font-family: 'Cormorant Garamond', serif; }
        body, p, a, span, li, input, textarea, button { font-family: 'Jost', sans-serif; }

        @keyframes driftGlow {
          0% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.45; }
          50% { transform: translate(4%, 3%) scale(1.15); opacity: 0.7; }
          100% { transform: translate(-6%, -4%) scale(1.05); opacity: 0.45; }
        }
        .contact-glow { animation: driftGlow 18s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .contact-glow { animation: none; } }

        .contact-card:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(33,27,23,0.08); }
        .office-card img { transition: transform 1s cubic-bezier(0.16,1,0.3,1); }
        .office-card:hover img { transform: scale(1.06); }
      `}</style>

      {/* ============ SECTION 1 — HERO ============ */}
      <section
        style={{
          position: "relative",
          height: isDesktop ? "56vh" : "44vh",
          minHeight: "380px",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=1920&auto=format&fit=crop"
          alt="Aurora over an icy shoreline"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(11,20,27,0.5)" }} />
        <div
          className="contact-glow"
          style={{
            position: "absolute",
            inset: "-80px",
            background: "radial-gradient(45% 35% at 65% 30%, rgba(60,180,150,0.3), transparent 70%)",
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
            Get In Touch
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
            Let's start planning your next journey
          </h1>
        </div>
      </section>

      {/* ============ SECTION 2 — CONTACT INFO CARDS ============ */}
      <section
        style={{
          padding: isDesktop ? "72px 40px" : "56px 20px",
          boxSizing: "border-box",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : "1fr",
            gap: "24px",
          }}
        >
          {CONTACT_CARDS.map(({ icon: Icon, label, value, sub }) => (
            <div
              key={label}
              className="contact-card"
              style={{
                backgroundColor: "#FBF9F4",
                border: "1px solid rgba(122,59,54,0.12)",
                borderRadius: "12px",
                padding: "28px",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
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
              <p style={{ color: "#C9A873", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>
                {label}
              </p>
              <p style={{ color: "#211B17", fontSize: "16px", marginBottom: "6px" }}>{value}</p>
              <p style={{ color: "#867C6E", fontSize: "12px" }}>{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SECTION 3 — FORM + IMAGE ============ */}
      <section
        style={{
          backgroundColor: "#FBF9F4",
          padding: isDesktop ? "80px 40px" : "56px 20px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: isDesktop ? "64px" : "40px",
            alignItems: "center",
          }}
        >
          {/* image */}
          <div style={{ order: isDesktop ? 0 : 1 }}>
            <div style={{ position: "relative", height: isDesktop ? "560px" : "320px", overflow: "hidden" }}>
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
                alt="Irish countryside"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{ position: "absolute", inset: 0, border: "1px solid rgba(122,59,54,0.15)", pointerEvents: "none" }} />
            </div>
          </div>

          {/* form */}
          <div>
            <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
              Start A Conversation
            </p>
            <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500, marginBottom: "16px", lineHeight: "1.2" }}>
              Tell us about the trip you're imagining
            </h2>
            <p style={{ color: "#4A423C", fontSize: "15px", lineHeight: "1.7", marginBottom: "32px", maxWidth: "480px" }}>
              No obligation, no templates — just a short conversation with a travel
              designer who'll shape a shortlist around what actually matters to you.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: "24px",
                  backgroundColor: "rgba(94,138,110,0.1)",
                  borderRadius: "8px",
                  color: "#3F6B4D",
                  fontSize: "14px",
                }}
              >
                Thank you — your message has been sent. A travel designer will be in touch within 24 hours.
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
                    gap: "18px",
                  }}
                >
                  <div>
                    <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        border: "1px solid rgba(122,59,54,0.2)",
                        borderRadius: "6px",
                        fontSize: "14px",
                        color: "#211B17",
                        outline: "none",
                        boxSizing: "border-box",
                        backgroundColor: "#F6F2E9",
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        border: "1px solid rgba(122,59,54,0.2)",
                        borderRadius: "6px",
                        fontSize: "14px",
                        color: "#211B17",
                        outline: "none",
                        boxSizing: "border-box",
                        backgroundColor: "#F6F2E9",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
                    Preferred Travel Date
                  </label>
                  <input
                    type="text"
                    name="travelDate"
                    value={form.travelDate}
                    onChange={handleChange}
                    placeholder="e.g. October 2026"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "1px solid rgba(122,59,54,0.2)",
                      borderRadius: "6px",
                      fontSize: "14px",
                      color: "#211B17",
                      outline: "none",
                      boxSizing: "border-box",
                      backgroundColor: "#F6F2E9",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
                    Tell Us More
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Where would you like to go, and what does a great trip look like for you?"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "1px solid rgba(122,59,54,0.2)",
                      borderRadius: "6px",
                      fontSize: "14px",
                      color: "#211B17",
                      outline: "none",
                      boxSizing: "border-box",
                      backgroundColor: "#F6F2E9",
                      resize: "vertical",
                      fontFamily: "'Jost', sans-serif",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    padding: "16px 32px",
                    backgroundColor: "#7A3B36",
                    color: "#FBF9F4",
                    border: "none",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    cursor: "pointer",
                    marginTop: "8px",
                    width: isDesktop ? "fit-content" : "100%",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5E2C28")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7A3B36")}
                >
                  <Send size={14} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ============ SECTION 4 — OFFICE LOCATIONS ============ */}
      <section
        style={{
          padding: isDesktop ? "80px 40px" : "56px 20px",
          boxSizing: "border-box",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 48px" }}>
          <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
            Find Us
          </p>
          <h2 style={{ color: "#7A3B36", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500 }}>
            Our Offices
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
            gap: "28px",
          }}
        >
          {OFFICES.map((office) => (
            <div key={office.city} className="office-card" style={{ cursor: "pointer" }}>
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src={office.img}
                  alt={office.city}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ paddingTop: "20px" }}>
                <h3 style={{ color: "#211B17", fontSize: "1.3rem", marginBottom: "10px" }}>{office.city}</h3>
                <p style={{ display: "flex", alignItems: "flex-start", gap: "8px", color: "#4A423C", fontSize: "13px", marginBottom: "8px" }}>
                  <MapPin size={13} style={{ marginTop: "2px", flexShrink: 0, color: "#7A3B36" }} /> {office.address}
                </p>
                <p style={{ display: "flex", alignItems: "center", gap: "8px", color: "#4A423C", fontSize: "13px" }}>
                  <Phone size={13} style={{ color: "#7A3B36" }} /> {office.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SECTION 5 — FAQ + SOCIAL ============ */}
      <section
        style={{
          backgroundColor: "#211B17",
          padding: isDesktop ? "80px 40px" : "56px 20px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
              Questions
            </p>
            <h2 style={{ color: "#FBF9F4", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 500 }}>
              Frequently Asked
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1px", backgroundColor: "rgba(251,249,244,0.1)" }}>
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={faq.q} style={{ backgroundColor: "#211B17" }}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "24px 8px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span style={{ color: "#FBF9F4", fontSize: "15px", paddingRight: "24px" }}>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        color: "#C9A873",
                        flexShrink: 0,
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                      }}
                    />
                  </button>
                  <div
                    style={{
                      maxHeight: isOpen ? "200px" : "0px",
                      overflow: "hidden",
                      transition: "max-height 0.4s ease",
                    }}
                  >
                    <p style={{ color: "#B9AFA2", fontSize: "14px", lineHeight: "1.7", padding: "0 8px 24px" }}>
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              marginTop: "56px",
              paddingTop: "40px",
              borderTop: "1px solid rgba(251,249,244,0.1)",
            }}
          >
            <a href="#" style={{ color: "#B9AFA2" }}><Mail size={18} /></a>
            <a href="#" style={{ color: "#B9AFA2" }}><Phone size={18} /></a>
            <a href="#" style={{ color: "#B9AFA2" }}><MapPin size={18} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}