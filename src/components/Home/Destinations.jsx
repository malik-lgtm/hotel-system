import React from "react";
import { motion } from "framer-motion";

const DESTINATIONS = [
  {
    name: "Ireland",
    img: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "UK",
    img: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Classic Europe",
    img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Africa",
    img: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Latin America",
    img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Asia",
    img: "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=700&auto=format&fit=crop",
  },
  {
    name: "Exotic Islands",
    img: "https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=700&auto=format&fit=crop",
  },
  {
    name: "Polar Regions",
    img: "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=700&auto=format&fit=crop",
  },
  {
    name: "Oceania",
    img: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=700&auto=format&fit=crop",
  },
];

export default function Destinations() {
  return (
    <section
      id="destinations"
      className="py-20 md:py-28 flex justify-center"
    >
      <div className="w-full max-w-5xl mx-auto px-6 md:px-10">

        {/* Title */}
        <motion.div
          className="w-full flex justify-center mb-16"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <div className="w-full max-w-3xl text-center">
            <h2
              className="text-4xl md:text-5xl font-medium mb-6"
              style={{ color: "#7A3B36" }}
            >
              Luxury Destinations
            </h2>

            <p
              className="text-[15px] leading-7 mx-auto"
              style={{ color: "#4A423C" }}
            >
              Let Adams &amp; Butler open up a world of wonders and create
              magical memories that will stay with you far beyond your travels.
              Whatever your travel preference may be, we create seamless
              experiences while handcrafting your bespoke journey.
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-8
          place-items-center
          "
        >
          {DESTINATIONS.map((destination, index) => (
            <motion.div
              key={destination.name}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="
                relative
                overflow-hidden
                group
                cursor-pointer
                w-[300px]
                h-[240px]
                rounded-sm
              "
            >
              <motion.img
                src={destination.img}
                alt={destination.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.7 }}
              />

              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg,transparent 35%,rgba(11,20,27,0.75) 100%)",
                }}
              />

              {/* Text */}
              <motion.div
                className="absolute bottom-0 left-0 p-5"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1 + 0.3,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
              >
                <h3
                  className="text-xl"
                  style={{ color: "#FBF9F4" }}
                >
                  {destination.name}
                </h3>

                <motion.div
                  className="h-[1px] mt-2"
                  style={{ backgroundColor: "#C9A873" }}
                  initial={{ width: 0 }}
                  whileInView={{ width: 32 }}
                  transition={{
                    delay: index * 0.1 + 0.5,
                    duration: 0.5,
                  }}
                  viewport={{ once: true }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}