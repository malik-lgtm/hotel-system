
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Star, MapPin, ArrowUpRight } from "lucide-react";
import { HOTELS } from "./hotelsData";

function RevealCard({ hotel }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0)"
          : "translateY(30px)",
        transition:
          "opacity .7s ease, transform .7s ease",
      }}
    >
      {/* Image */}

      <div
        style={{
          position: "relative",
          overflow: "hidden",
          height: "260px",
        }}
      >
        <img
          src={hotel.img}
          alt={hotel.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "1s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "scale(1.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "scale(1)";
          }}
        />

        {/* Rating */}

        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            background: "rgba(251,249,244,.95)",
            padding: "5px 10px",
            borderRadius: "999px",
          }}
        >
          <Star
            size={12}
            fill="#7A3B36"
            color="#7A3B36"
          />

          <span
            style={{
              fontSize: "11px",
              color: "#211B17",
            }}
          >
            {hotel.rating}
          </span>
        </div>
      </div>

      {/* Content */}

      <div style={{ paddingTop: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3
            style={{
              color: "#211B17",
              fontSize: "22px",
            }}
          >
            {hotel.name}
          </h3>

          <Link
            to={`/hotels/${hotel.id}`}
            style={{ color: "#7A3B36" }}
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <p
          style={{
            display: "flex",
            gap: "6px",
            alignItems: "center",
            color: "#867C6E",
            marginTop: "8px",
            fontSize: "13px",
          }}
        >
          <MapPin size={13} />
          {hotel.location}
        </p>

        <p
          style={{
            color: "#7A3B36",
            marginTop: "14px",
            fontSize: "12px",
            textTransform: "uppercase",
          }}
        >
          From {hotel.price}

          <span
            style={{
              color: "#867C6E",
              textTransform: "none",
            }}
          >
            {" "}
            / night
          </span>
        </p>
      </div>
    </div>
  );
}

export default function HotelsGrid({
  activeCategory,
  query,
}) {
  const location = useLocation();

  const params = new URLSearchParams(location.search);

  const destination =
    params.get("destination") || "";

  const [columns, setColumns] = useState(3);

  useEffect(() => {
    function resize() {
      if (window.innerWidth < 640) {
        setColumns(1);
      } else if (window.innerWidth < 1024) {
        setColumns(2);
      } else {
        setColumns(3);
      }
    }

    resize();

    window.addEventListener("resize", resize);

    return () =>
      window.removeEventListener(
        "resize",
        resize
      );
  }, []);

  const filtered = HOTELS.filter((hotel) => {
    const categoryMatch =
      activeCategory === "All Stays" ||
      hotel.category === activeCategory;

    const searchText =
      destination || query || "";

    const searchMatch =
      searchText === "" ||
      hotel.name
        .toLowerCase()
        .includes(searchText.toLowerCase()) ||
      hotel.location
        .toLowerCase()
        .includes(searchText.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <section
      style={{
        background: "#FBF9F4",
        padding: "60px 24px 100px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            color: "#867C6E",
            marginBottom: "30px",
          }}
        >
          {filtered.length}{" "}
          {filtered.length === 1
            ? "stay"
            : "stays"}
        </p>

        {filtered.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${columns},1fr)`,
              gap: "32px",
            }}
          >
            {filtered.map((hotel) => (
              <RevealCard
                key={hotel.id}
                hotel={hotel}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "80px 0",
              color: "#867C6E",
            }}
          >
            No hotels found.
          </div>
        )}
      </div>
    </section>
  );
}