"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  {
    label: "Lives Touched",
    value: 12500,
    linear: "from-indigo-500 to-pink-500",
  },
  {
    label: "Petitions Signed",
    value: 8300,
    linear: "from-green-400 to-blue-500",
  },
  {
    label: "Volunteers Engaged",
    value: 4200,
    linear: "from-yellow-400 to-orange-500",
  },
  {
    label: "Projects Completed",
    value: 115,
    linear: "from-purple-400 to-pink-500",
  },
];

const ImpactStats = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000; // animation duration in ms
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const newCounts = stats.map((stat, i) => {
        const progress = Math.min(elapsed / duration, 1);
        return Math.floor(progress * stat.value);
      });
      setCounts(newCounts);
      if (elapsed < duration) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, []);

  return (
    <section className="relative py-20 bg-gray-950 overflow-hidden">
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
            Our Impact in Numbers
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Every number tells a story. See the difference we’ve made together.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ label, linear }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col items-center justify-center p-8 rounded-3xl bg-black/60 backdrop-blur-md shadow-xl hover:scale-105 transition-transform duration-300`}
            >
              <h3
                className={`text-4xl md:text-5xl font-extrabold bg-linear-to-tr ${linear} bg-clip-text text-transparent`}
              >
                {counts[i].toLocaleString()}
              </h3>
              <p className="mt-3 text-gray-300 text-lg font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
