"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const locations = [
  { name: "moscow , Russia", x: 70, y: 40 },
  { name: "London, UK", x: 50, y: 35 },
  { name: "Bangladesh", x: 65, y: 70 },
  { name: "Auckland, New Zealand", x: 90, y: 80 },
  { name: "Tokyo, Japan", x: 85, y: 45 },
];

const GlobalReach = () => {
  return (
    <section className="relative py-24 bg-gray-950 overflow-hidden">
      {/* Background Aura */}
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-indigo-900/20 via-pink-900/10 to-yellow-900/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
            Our Global Reach
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Empowering communities across the globe. See where our initiatives
            are making a difference.
          </p>
        </motion.div>

        {/* Map */}
        <div className="relative w-full h-[500px] md:h-[600px] bg-black/60 rounded-3xl backdrop-blur-md shadow-xl overflow-hidden">
          {/* SVG World Map */}
          <Image
          width={800}
          height={500}
            src="https://i.ibb.co.com/3yJy7YVj/68624387-sl-070722-51460-02.jpg"
            alt="World Map"
            className="w-full h-full  opacity-20"
          />

          {/* Markers */}
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.3, type: "spring", stiffness: 120 }}
              viewport={{ once: true }}
              className="absolute"
              style={{
                top: `${loc.y}%`,
                left: `${loc.x}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="relative">
                <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-linear-to-tr from-indigo-400 via-pink-400 to-yellow-300 shadow-lg animate-pulse"></div>
                <span className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/70 text-white text-xs px-2 py-1 rounded-md shadow-lg">
                  {loc.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalReach;
