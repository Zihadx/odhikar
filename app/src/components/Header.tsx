"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Header = () => {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center bg-[#03030A] overflow-hidden text-white px-6 md:px-12 lg:px-24 text-center">
      
      {/* ==== Background Image Layer ==== */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.ibb.co.com/39ch37yJ/campaign.jpg" 
          alt="Background texture"
          className="w-full h-full object-cover opacity-10 blur-sm"
        />
      </div>

      {/* ==== linear + Animation Layers ==== */}
      <div className="absolute inset-0 z-0">
        {/* soft linears */}
        <div className="absolute inset-0 bg-[radial-linear(circle_at_bottom_left,rgba(236,72,153,0.15),transparent_60%)] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-linear(circle_at_top_right,rgba(99,102,241,0.15),transparent_60%)] blur-3xl" />

        {/* rotating aura */}
        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ opacity: [0.1, 0.25, 0.1], rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute w-[120vw] h-[120vw] rounded-full bg-[conic-linear(from_180deg_at_50%_50%,#6366f1_0%,#ec4899_35%,#facc15_70%,#6366f1_100%)] blur-[280px] opacity-25 -translate-x-1/2 left-1/2 top-1/3"
        />

        {/* floating light orbs */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/4 w-64 h-64 bg-pink-500/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-[130px]"
        />
      </div>

      {/* ==== Hero Content ==== */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="z-10 max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_0_25px_rgba(255,255,255,0.1)]">
          Empower Every{" "}
          <span className="relative text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300">
            Human
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-2 left-0 w-full h-0.5 bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 rounded-full"
            />
          </span>{" "}
          to Rise & Thrive
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300 font-light tracking-wide leading-relaxed">
          Where equality meets innovation — we design a future where freedom,
          dignity, and opportunity belong to all.
        </p>

        {/* ==== CTA Buttons ==== */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.06, boxShadow: "0 0 25px rgba(236,72,153,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-3 rounded-full bg-linear-to-r from-indigo-500 via-pink-400 to-pink-700 text-white font-semibold backdrop-blur-lg shadow-lg shadow-pink-500/20 transition-all"
          >
            Join the Movement
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(255,255,255,0.05)",
              boxShadow: "0 0 20px rgba(99,102,241,0.3)",
            }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 rounded-full border border-gray-500/60 text-gray-200 font-medium flex items-center gap-2 backdrop-blur-sm transition-all"
          >
            Learn More <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* ==== Symbol / Depth Layer ==== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1 }}
        className="absolute -bottom-16 -right-12 text-[22rem] font-black text-white/5 select-none pointer-events-none"
      >
        ✦
      </motion.div>
    </section>
  );
};

export default Header;
