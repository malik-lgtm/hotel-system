import React, { useState } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section
      style={{
        backgroundColor: "#7A3B36",
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "24px",
        paddingRight: "24px",
        boxSizing: "border-box",
      }}
    >
      <motion.div
        style={{
          maxWidth: "640px",
          margin: "0 auto",
          textAlign: "center",
        }}
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
      >
        {/* Small Heading */}
        <motion.p
          className="font-utility text-[10px] uppercase"
          style={{
            color: "#EFD9C0",
            marginBottom: "16px",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          Stay In The Know
        </motion.p>

        {/* Main Heading */}
        <motion.h2
          className="font-display font-medium"
          style={{
            color: "#FBF9F4",
            fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
            marginBottom: "16px",
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Journeys, before they're announced
        </motion.h2>

        {/* Description */}
        <motion.p
          className="font-body text-sm"
          style={{
            color: "#E9D9CE",
            marginBottom: "40px",
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          New destinations, private-rental releases, and the occasional
          invitation — straight to your inbox, nothing else.
        </motion.p>

        {submitted ? (
          <motion.p
            className="font-utility text-xs uppercase"
            style={{ color: "#FBF9F4" }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            You're on the list — thank you.
          </motion.p>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            viewport={{ once: true }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "stretch",
              gap: "12px",
              maxWidth: "420px",
              margin: "0 auto",
            }}
          >
            <motion.input
              whileFocus={{
                scale: 1.02,
                boxShadow: "0 0 18px rgba(255,255,255,.25)",
              }}
              transition={{ duration: 0.2 }}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="font-body text-sm"
              style={{
                flex: "1 1 200px",
                padding: "16px 20px",
                backgroundColor: "#FBF9F4",
                color: "#211B17",
                border: "none",
                outline: "none",
              }}
            />

            <motion.button
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{
                scale: 0.95,
              }}
              type="submit"
              className="font-utility text-[11px] uppercase"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "16px 24px",
                backgroundColor: "#211B17",
                color: "#FBF9F4",
                border: "none",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#0B141B")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#211B17")
              }
            >
              <motion.div
                animate={{
                  x: [0, 4, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                }}
              >
                <Send size={13} />
              </motion.div>

              Subscribe
            </motion.button>
          </motion.form>
        )}
      </motion.div>
    </section>
  );
}