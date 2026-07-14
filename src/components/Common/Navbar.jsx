import React, { useState, useEffect } from "react";
import { Search, Heart, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Destinations", path: "/destination" },
  { name: "Hotels", path: "/Hotelss" },
  { name: "About Us", path: "/about" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Contact Us", path: "/contact" },
  { name: "Login", path: "/Login"},
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md" : ""
      }`}
      style={{
        backgroundColor: scrolled ? "rgba(11,20,27,0.92)" : "transparent",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "40px",
          paddingRight: "40px",
          boxSizing: "border-box",
        }}
        className="flex items-center justify-between h-20"
      >
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold"
          style={{ color: "#FBF9F4" }}
        >
          A&amp;B
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="text-[11px] uppercase relative group tracking-wider"
              style={{ color: "#FBF9F4" }}
            >
              {item.name}
              <span
                className="absolute left-0 -bottom-1 h-[1px] w-0 group-hover:w-full transition-all duration-300"
                style={{ backgroundColor: "#C9A873" }}
              />
            </Link>
          ))}
        </nav>

        {/* Icons */}
        <div
          style={{ paddingLeft: "8px" }}
          className="flex items-center gap-5 text-white"
        >
          <button style={{ cursor: "pointer" }}>
            <Search size={18} />
          </button>

          <button className="relative" style={{ cursor: "pointer" }}>
            <Heart size={18} />
            <span
              className="absolute -top-2 -right-2 text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#7A3B36" }}
            >
              0
            </span>
          </button>

          <button
            className="lg:hidden"
            style={{ cursor: "pointer" }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            paddingLeft: "40px",
            paddingRight: "40px",
            paddingBottom: "24px",
            backgroundColor: "#0B141B",
          }}
          className="lg:hidden flex flex-col gap-4"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="text-xs uppercase"
              style={{ color: "#FBF9F4" }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;