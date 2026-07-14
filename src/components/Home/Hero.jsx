import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative h-screen min-h-[560px] w-full overflow-hidden"
    >
      {/* Background Image */}
      <motion.img
        src="https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=1920&auto=format&fit=crop"
        alt="Luxury travel destination"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "rgba(6,12,17,0.45)",
        }}
      />

      {/* Glow Effect */}
      <motion.div
        className="absolute -inset-20"
        style={{
          background:
            "radial-gradient(45% 35% at 60% 30%, rgba(60,180,150,0.25), transparent 70%)",
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Bottom Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,12,17,0.15) 0%, rgba(6,12,17,0.65) 100%)",
        }}
      />

      {/* Center Content */}
      <div
        className="
          relative
          z-10
          h-full
          max-w-7xl
          mx-auto
          px-6
          md:px-10
          flex
          flex-col
          items-center
          justify-center
          text-center
        "
      >
        <motion.h1
          className="font-light leading-[1.05]"
          style={{
            color: "#FBF9F4",
            fontSize: "clamp(2.4rem,6vw,4.5rem)",
          }}
          initial={{
            opacity: 0,
            y: 60,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
        >
          A world of wonders
          <br />
          awaits you...
        </motion.h1>

        <motion.a
          href="#destinations"
          className="mt-10 inline-flex items-center gap-4 group"
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.4,
          }}
          whileHover={{
            scale: 1.05,
          }}
        >
          <span
            className="text-xs uppercase tracking-widest"
            style={{
              color: "#FBF9F4",
            }}
          >
            Plan Your Journey
          </span>

          <motion.span
            className="
              w-10
              h-10
              rounded-full
              flex
              items-center
              justify-center
              border
              group-hover:bg-white/10
            "
            style={{
              borderColor: "#FBF9F4",
            }}
            whileHover={{
              rotate: 45,
            }}
            transition={{
              duration: 0.3,
            }}
          >
            <ArrowRight
              size={15}
              style={{
                color: "#FBF9F4",
              }}
            />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}