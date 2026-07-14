import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');
        h1, h2 { font-family: 'Cormorant Garamond', serif; }
        body, p, a, span, input, button { font-family: 'Jost', sans-serif; }
      `}</style>

      {/* left — image panel */}
      <div style={{ flex: "1 1 45%", position: "relative", display: window.innerWidth < 900 ? "none" : "block" }}>
        <img
          src="https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=1200&auto=format&fit=crop"
          alt="Aurora over an icy shoreline"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(11,20,27,0.4)" }} />
        <div style={{ position: "absolute", bottom: "48px", left: "48px", right: "48px" }}>
          <span style={{ color: "#FBF9F4", fontSize: "28px" }}>A&amp;B</span>
          <p style={{ color: "#EDE6DA", fontSize: "15px", marginTop: "16px", lineHeight: "1.6" }}>
            Journeys designed around how you actually want to see the world.
          </p>
        </div>
      </div>

      {/* right — form panel */}
      <div style={{ flex: "1 1 55%", backgroundColor: "#F6F2E9", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "380px" }}>
          <p style={{ color: "#C9A873", letterSpacing: "0.18em", fontSize: "11px", textTransform: "uppercase", marginBottom: "16px" }}>
            Welcome Back
          </p>
          <h1 style={{ color: "#211B17", fontSize: "2.2rem", fontWeight: 500, marginBottom: "12px" }}>
            Sign in to your account
          </h1>
          <p style={{ color: "#867C6E", fontSize: "14px", marginBottom: "36px" }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#7A3B36" }}>
              Create one
            </Link>
          </p>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
              Email
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", border: "1px solid rgba(122,59,54,0.2)", borderRadius: "6px", padding: "12px 16px", backgroundColor: "#FBF9F4" }}>
              <Mail size={16} style={{ color: "#7A3B36" }} />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                style={{ border: "none", outline: "none", background: "transparent", fontSize: "14px", color: "#211B17", width: "100%" }}
              />
            </div>
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
              Password
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", border: "1px solid rgba(122,59,54,0.2)", borderRadius: "6px", padding: "12px 16px", backgroundColor: "#FBF9F4" }}>
              <Lock size={16} style={{ color: "#7A3B36" }} />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                style={{ border: "none", outline: "none", background: "transparent", fontSize: "14px", color: "#211B17", width: "100%" }}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                {showPassword ? <EyeOff size={16} style={{ color: "#867C6E" }} /> : <Eye size={16} style={{ color: "#867C6E" }} />}
              </button>
            </div>
          </div>

          <div style={{ textAlign: "right", marginBottom: "28px" }}>
            <a href="#" style={{ color: "#7A3B36", fontSize: "12px", textDecoration: "none" }}>
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            style={{ width: "100%", padding: "15px", backgroundColor: "#7A3B36", color: "#FBF9F4", border: "none", borderRadius: "6px", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em", cursor: "pointer" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5E2C28")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7A3B36")}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}