"use client";
import { motion } from "framer-motion";
import { Lightbulb, Globe, Heart } from "lucide-react";

const AboutMission = () => {
  const missionPoints = [
    {
      icon: Lightbulb,
      title: "Educate & Inspire",
      description:
        "We empower people with knowledge about their rights, creating a world where everyone can stand up for themselves and others.",
      color: "from-indigo-500 via-violet-500 to-pink-500",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description:
        "Our initiatives cross borders — advocating equality and dignity for all, regardless of nationality, race, or gender.",
      color: "from-green-400 via-cyan-400 to-blue-500",
    },
    {
      icon: Heart,
      title: "Compassion in Action",
      description:
        "Every action matters. From volunteering to policy advocacy, we translate empathy into tangible change.",
      color: "from-red-400 via-rose-500 to-pink-500",
    },
  ];

  return (
    <section className="relative py-28 overflow-hidden bg-[#030014] text-white">
      {/* ---- Layered linear Glow Background ---- */}
      <div className="absolute inset-0 -z-10 bg-[radial-linear(circle_at_20%_20%,rgba(99,102,241,0.2),transparent_70%),radial-linear(circle_at_80%_80%,rgba(236,72,153,0.15),transparent_70%)] blur-[120px]" />

      {/* ---- Subtle Ambient linear Pulse ---- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[60vw] h-[60vw] bg-[conic-linear(from_180deg_at_50%_50%,#6366f1_0%,#ec4899_40%,#facc15_80%,#6366f1_100%)] blur-[200px] rounded-full opacity-30 -z-10"
      />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        {/* ---- Section Heading ---- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
            Our Mission & Vision
          </h2>
          <p className="mt-5 text-gray-300/90 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
            We believe every human deserves dignity, freedom, and equality.
            Together, we educate, inspire, and take meaningful action.
          </p>
        </motion.div>

        {/* ---- Mission Cards ---- */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          {missionPoints.map(({ icon: Icon, title, description, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative group flex flex-col items-center text-center p-10 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.05)] hover:shadow-[0_0_60px_rgba(255,255,255,0.1)] transition-all duration-500"
            >
              {/* ---- Soft linear aura behind icon ---- */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-700 rounded-3xl bg-linear-to-br ${color} blur-2xl`}
              ></div>

              {/* ---- Icon Container ---- */}
              <div
                className={`relative z-10 p-5 rounded-2xl mb-6 bg-linear-to-tr ${color} shadow-[0_0_25px_rgba(255,255,255,0.15)]`}
              >
                <Icon size={36} className="text-white drop-shadow-lg" />
              </div>

              {/* ---- Title ---- */}
              <h3 className="text-2xl font-bold mb-3 tracking-tight relative z-10">
                {title}
              </h3>

              {/* ---- Description ---- */}
              <p className="text-gray-300 font-light leading-relaxed relative z-10">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---- Noise Texture for Depth ---- */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-linears.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>
    </section>
  );
};

export default AboutMission;
