
import React, { useState } from "react";
import { MapPin, Calendar, Users, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SearchBox() {
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const handleSearch = () => {
    navigate(
      `/hotelss?destination=${encodeURIComponent(
        destination
      )}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`
    );
  };

  return (
    <section
      style={{
        paddingTop: "80px",
        paddingBottom: "56px",
        paddingLeft: "24px",
        paddingRight: "24px",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <h2
        className="font-display font-medium text-center mb-10"
        style={{
          color: "#7A3B36",
          fontSize: "clamp(2rem,4vw,3rem)",
        }}
      >
        Search Here
      </h2>

      <div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr_auto]"
        style={{
          backgroundColor: "#FBF9F4",
          border: "1px solid rgba(122,59,54,0.12)",
        }}
      >
        {/* Destination */}
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            padding: "24px",
            borderRight: "1px solid rgba(122,59,54,0.12)",
          }}
        >
          <span
            className="font-utility text-[10px] uppercase"
            style={{ color: "#7A3B36" }}
          >
            Destination
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <MapPin size={15} style={{ color: "#C9A873" }} />

            <input
              type="text"
              placeholder="Where to next?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="font-body text-sm bg-transparent outline-none w-full placeholder:opacity-60"
              style={{ color: "#211B17" }}
            />
          </div>
        </label>

        {/* Check In */}
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            padding: "24px",
            borderRight: "1px solid rgba(122,59,54,0.12)",
          }}
        >
          <span
            className="font-utility text-[10px] uppercase"
            style={{ color: "#7A3B36" }}
          >
            Check In
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Calendar size={15} style={{ color: "#C9A873" }} />

            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="font-body text-sm bg-transparent outline-none w-full"
              style={{ color: "#211B17" }}
            />
          </div>
        </label>

        {/* Check Out */}
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            padding: "24px",
            borderRight: "1px solid rgba(122,59,54,0.12)",
          }}
        >
          <span
            className="font-utility text-[10px] uppercase"
            style={{ color: "#7A3B36" }}
          >
            Check Out
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Calendar size={15} style={{ color: "#C9A873" }} />

            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="font-body text-sm bg-transparent outline-none w-full"
              style={{ color: "#211B17" }}
            />
          </div>
        </label>

        {/* Guests */}
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            padding: "24px",
            borderRight: "1px solid rgba(122,59,54,0.12)",
          }}
        >
          <span
            className="font-utility text-[10px] uppercase"
            style={{ color: "#7A3B36" }}
          >
            Guests
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Users size={15} style={{ color: "#C9A873" }} />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#211B17",
              }}
            >
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(33,27,23,0.25)",
                  cursor: "pointer",
                }}
              >
                −
              </button>

              <span>{guests}</span>

              <button
                type="button"
                onClick={() => setGuests((g) => g + 1)}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(33,27,23,0.25)",
                  cursor: "pointer",
                }}
              >
                +
              </button>
            </div>
          </div>
        </label>

        {/* Search Button */}
<button
  type="button"
  onClick={handleSearch}
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "24px 32px",
    backgroundColor: "#7A3B36",
    color: "#FBF9F4",
    cursor: "pointer",
  }}
  className="font-utility text-[11px] uppercase"
  onMouseEnter={(e) =>
    (e.currentTarget.style.backgroundColor = "#5E2C28")
  }
  onMouseLeave={(e) =>
    (e.currentTarget.style.backgroundColor = "#7A3B36")
  }
>
  <Search size={14} />
  Search
</button>
      </div>
    </section>
  );
}