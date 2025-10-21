"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Header = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center min-h-screen overflow-hidden bg-linear-to-b from-gray-900 via-black to-gray-950 px-6">
      {/* Subtle linear aura */}
      <div className="absolute inset-0 bg-linear-to-t from-indigo-900/20 via-transparent to-transparent blur-3xl"></div>

      {/* Hero Text */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg">
          Every{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300">
            Human
          </span>{" "}
          Deserves
          <br /> to Fulfill Their Rights
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300 font-light">
          Equality, freedom, and dignity — not privileges, but promises we all
          must protect.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-full bg-linear-to-r from-indigo-500 to-pink-500 text-white font-semibold shadow-lg shadow-pink-500/30 transition"
          >
            Join the Movement
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-full border border-gray-500 text-gray-200 font-medium flex items-center gap-2 hover:bg-gray-800/40 transition"
          >
            Learn More <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Background Icons / Symbol */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 1 }}
        className="absolute -bottom-10 -right-10 text-[20rem] font-black text-white/5 select-none"
      >
        ✦
      </motion.div>
    </section>
  );
};

export default Header;
