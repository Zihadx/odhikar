"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const newsArticles = [
  {
    title: "Global Awareness Campaign Launched",
    description:
      "Our international campaign reached over 50,000 people, educating communities about their rights.",
    image: "https://i.ibb.co.com/39ch37yJ/campaign.jpg",
    date: "Oct 15, 2025",
  },
  {
    title: "Legal Aid Program Expands",
    description:
      "We now provide free legal support in 5 more regions, empowering more individuals to claim justice.",
    image: "https://i.ibb.co.com/tw2gW6HQ/legal-aid.jpg",
    date: "Oct 10, 2025",
  },
  {
    title: "Volunteer Network Growth",
    description:
      "Our volunteer community has grown by 30%, enabling more hands in humanitarian efforts.",
    image: "https://i.ibb.co.com/Mk0r4yZC/V-network.jpg",
    date: "Oct 5, 2025",
  },
];

const LatestNews = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleItems = showAll ? newsArticles : newsArticles.slice(0, 2);

  return (
    <section className="relative py-28 bg-black text-white overflow-hidden">
      {/* Background Bokeh Lights */}
      <div className="absolute -top-40 -left-20 w-[600px] h-[600px] bg-purple-800/20 rounded-full blur-[140px]"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-[140px]"></div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-24"
      >
        <h2 className="text-4xl md:text-6xl font-black bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
          News That Inspires Change
        </h2>
        <p className="text-gray-300 max-w-3xl mx-auto mt-4 text-lg font-light">
          Explore impactful stories, milestones, and initiatives shaping a
          better world.
        </p>
      </motion.div>

      {/* Cinematic News Items */}
      <div className="relative max-w-7xl mx-auto px-6 space-y-36">
        <AnimatePresence>
          {visibleItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row gap-14 items-center 
              ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}
            `}
            >
              {/* Image */}
              <div className="relative group rounded-3xl overflow-hidden shadow-2xl">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                  className="w-[420px] h-80 object-cover brightness-[0.95] group-hover:brightness-110 duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"></div>
                <div className="absolute bottom-4 left-4 px-4 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs border border-white/20">
                  {item.date}
                </div>
              </div>

              {/* Content */}
              <div className="max-w-lg text-center md:text-left">
                <h3 className="text-3xl font-bold mb-4 leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Fancy Button */}
      {!showAll && (
        <div className="mt-20 text-center">
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAll(true)}
            className="px-10 py-4 text-lg font-semibold rounded-full
              bg-linear-to-r from-indigo-500 via-pink-400 to-pink-700 text-white
              shadow-xl shadow-indigo-500/20
              hover:shadow-yellow-300/30 transition-all"
          >
            Show All News ↓
          </motion.button>
        </div>
      )}
    </section>
  );
};

export default LatestNews;
