// PopularHotels.jsx
import React, { useState, useEffect, useRef } from "react";
import { Star, MapPin, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const HOTELS = [
  { name: "The Merrion", location: "Dublin, Ireland", price: "$620", rating: 4.9, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=900&auto=format&fit=crop" },
  { name: "Ashford Castle", location: "Mayo, Ireland", price: "$890", rating: 5.0, img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=900&auto=format&fit=crop" },
  { name: "Singita Sabora", location: "Serengeti, Tanzania", price: "$1,240", rating: 4.8, img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=900&auto=format&fit=crop" },
  { name: "Explora Patagonia", location: "Torres del Paine, Chile", price: "$980", rating: 4.9, img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=900&auto=format&fit=crop" },
  { name: "Amankora", location: "Paro, Bhutan", price: "$1,450", rating: 4.9, img: "https://images.unsplash.com/photo-1600264472522-0d3f3b73a7a3?q=80&w=900&auto=format&fit=crop" },
];

const GAP = 24;
const AUTO_MS = 3000;

export default function PopularHotels() {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateView = () => {
      const w = window.innerWidth;
      setCardsPerView(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const maxIndex = Math.max(0, HOTELS.length - cardsPerView);

  const scrollToIndex = (i) => {
    const clamped = Math.min(Math.max(i, 0), maxIndex);
    const track = trackRef.current;
    if (!track) return;
    const cardEl = track.children[clamped];
    if (cardEl) {
      track.scrollTo({ left: cardEl.offsetLeft, behavior: "smooth" });
    }
    setActiveIndex(clamped);
  };

  const next = () => scrollToIndex(activeIndex >= maxIndex ? 0 : activeIndex + 1);
  const prev = () => scrollToIndex(activeIndex <= 0 ? maxIndex : activeIndex - 1);

  // autoplay
  useEffect(() => {
    const id = setInterval(() => {
      if (pausedRef.current) return;
      setActiveIndex((i) => {
        const nextI = i >= maxIndex ? 0 : i + 1;
        const track = trackRef.current;
        const cardEl = track?.children[nextI];
        if (cardEl) track.scrollTo({ left: cardEl.offsetLeft, behavior: "smooth" });
        return nextI;
      });
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [maxIndex]);

  const cardWidth = `calc((100% - ${GAP * (cardsPerView - 1)}px) / ${cardsPerView})`;

  return (
    <section
      style={{
        backgroundColor: "#F6F2E9",
        paddingTop: "80px",
        paddingBottom: "112px",
        paddingLeft: "24px",
        paddingRight: "24px",
        boxSizing: "border-box",
      }}
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", marginBottom: "40px" }}>
          <div>
            <p className="font-utility text-[10px] uppercase" style={{ color: "#7A3B36", marginBottom: "16px" }}>Handpicked Stays</p>
            <h2 className="font-display font-medium" style={{ color: "#7A3B36", fontSize: "clamp(2rem, 4vw, 3rem)" }}>Popular Hotels</h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <p className="font-body text-sm" style={{ color: "#4A423C", maxWidth: "320px" }}>
              A shortlist of the properties our travellers return to again and again.
            </p>
            <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
              <button
                aria-label="Previous hotels"
                onClick={prev}
                style={{ width: "40px", height: "40px", borderRadius: "9999px", border: "1px solid rgba(122,59,54,0.3)", backgroundColor: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <ChevronLeft size={16} style={{ color: "#7A3B36" }} />
              </button>
              <button
                aria-label="Next hotels"
                onClick={next}
                style={{ width: "40px", height: "40px", borderRadius: "9999px", border: "1px solid rgba(122,59,54,0.3)", backgroundColor: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <ChevronRight size={16} style={{ color: "#7A3B36" }} />
              </button>
            </div>
          </div>
        </div>

        {/* scrollable track — native scroll, no transform math */}
        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: `${GAP}px`,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
            // hide scrollbar visually while keeping it scrollable
            scrollbarWidth: "none",
          }}
        >
          {HOTELS.map((hotel) => (
            <div
              key={hotel.name}
              style={{
                flex: `0 0 ${cardWidth}`,
                scrollSnapAlign: "start",
                cursor: "pointer",
              }}
              className="group"
            >
              <div style={{ position: "relative", overflow: "hidden", height: "256px" }}>
                <img
                  src={hotel.img}
                  alt={hotel.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 1.1s cubic-bezier(0.16,1,0.3,1)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div style={{ position: "absolute", top: "16px", left: "16px", display: "flex", alignItems: "center", gap: "4px", padding: "4px 10px", borderRadius: "9999px", backgroundColor: "rgba(251,249,244,0.92)" }}>
                  <Star size={12} fill="#7A3B36" style={{ color: "#7A3B36" }} />
                  <span className="font-utility text-[10px]" style={{ color: "#211B17" }}>{hotel.rating}</span>
                </div>
              </div>

              <div style={{ paddingTop: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <h3 className="font-display" style={{ color: "#211B17", fontSize: "1.25rem" }}>{hotel.name}</h3>
                  <ArrowUpRight size={16} style={{ color: "#7A3B36" }} />
                </div>
                <p style={{ display: "flex", alignItems: "center", gap: "6px", color: "#867C6E", marginTop: "4px" }} className="font-body text-xs">
                  <MapPin size={12} /> {hotel.location}
                </p>
                <p className="font-utility text-[11px] uppercase" style={{ color: "#7A3B36", marginTop: "12px" }}>
                  From {hotel.price} <span className="normal-case font-body text-xs" style={{ color: "#867C6E" }}>/ night</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "40px" }}>
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              style={{ height: "6px", borderRadius: "9999px", border: "none", cursor: "pointer", width: i === activeIndex ? "28px" : "8px", backgroundColor: i === activeIndex ? "#7A3B36" : "rgba(122,59,54,0.25)", transition: "all 0.3s ease" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}