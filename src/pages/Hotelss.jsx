import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import HotelsHero from "../components/Hotel/HotelsHero";
import HotelsFilterBar from "../components/Hotel/HotelsFilterBar";
import HotelsGrid from "../components/Hotel/HotelsGrid";

export default function Hotelss() {
  const [activeCategory, setActiveCategory] = useState("All Stays");
  const [query, setQuery] = useState("");

  return (
    <div
      style={{
        backgroundColor: "#F6F2E9",
        minHeight: "100vh",
      }}
    >
      {/* Hero Section */}
      <HotelsHero />

      {/* Filter Section */}
      <HotelsFilterBar
        active={activeCategory}
        onChange={setActiveCategory}
        query={query}
        onQueryChange={setQuery}
      />

      {/* Hotels Grid */}
      <HotelsGrid
        activeCategory={activeCategory}
        query={query}
      />

      {/* CTA Section */}
      <section
        style={{
          backgroundColor: "#211B17",
          padding: "96px 24px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          <p
            style={{
              color: "#C9A873",
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Can't Decide?
          </p>

          <h2
            style={{
              color: "#FBF9F4",
              fontSize: "clamp(2rem,4vw,3rem)",
              lineHeight: "1.2",
              marginBottom: "30px",
              fontWeight: "500",
            }}
          >
            Tell us how you like to travel,
            <br />
            we'll shortlist the rest.
          </h2>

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