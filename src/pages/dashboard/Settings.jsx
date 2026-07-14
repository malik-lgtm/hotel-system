import React, { useState } from "react";

export default function Settings() {
  const [form, setForm] = useState({ name: "Aisha Kelleher", email: "aisha@adamsbutler.com", notifications: true });

  return (
    <section style={{ padding: "32px 40px", boxSizing: "border-box", maxWidth: "640px" }}>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#211B17", marginBottom: "24px" }}>
        Settings
      </h1>

      <div style={{ backgroundColor: "#FBF9F4", border: "1px solid rgba(122,59,54,0.12)", borderRadius: "12px", padding: "28px" }}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
            Full Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ width: "100%", padding: "12px 16px", border: "1px solid rgba(122,59,54,0.2)", borderRadius: "6px", fontSize: "14px", color: "#211B17", boxSizing: "border-box", outline: "none" }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#7A3B36", marginBottom: "8px" }}>
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ width: "100%", padding: "12px 16px", border: "1px solid rgba(122,59,54,0.2)", borderRadius: "6px", fontSize: "14px", color: "#211B17", boxSizing: "border-box", outline: "none" }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
          <span style={{ fontSize: "13px", color: "#4A423C" }}>Email notifications</span>
          <button
            onClick={() => setForm({ ...form, notifications: !form.notifications })}
            style={{
              width: "44px",
              height: "24px",
              borderRadius: "9999px",
              border: "none",
              cursor: "pointer",
              backgroundColor: form.notifications ? "#7A3B36" : "rgba(122,59,54,0.2)",
              position: "relative",
              transition: "background-color 0.25s ease",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "3px",
                left: form.notifications ? "23px" : "3px",
                width: "18px",
                height: "18px",
                borderRadius: "9999px",
                backgroundColor: "#FBF9F4",
                transition: "left 0.25s ease",
              }}
            />
          </button>
        </div>

        <button
          style={{ padding: "12px 28px", backgroundColor: "#7A3B36", color: "#FBF9F4", border: "none", borderRadius: "6px", fontSize: "12px", textTransform: "uppercase", cursor: "pointer" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5E2C28")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7A3B36")}
        >
          Save Changes
        </button>
      </div>
    </section>
  );
}