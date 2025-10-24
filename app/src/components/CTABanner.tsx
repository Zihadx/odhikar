"use client";
import { motion } from "framer-motion";

const CTABanner = () => {
  return (
    <section className="relative py-24 bg-gray-950 overflow-hidden">
      {/* Background Aura */}
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-indigo-900/30 via-pink-900/10 to-yellow-900/20 blur-3xl"></div>
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-indigo-700/10 via-pink-700/10 to-yellow-700/10"></div>

      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Motion Title */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent"
        >
          Take Action. Change Lives.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-6 text-gray-300 text-lg md:text-xl font-light max-w-2xl mx-auto"
        >
          Every voice counts, every action matters. Join our movement and help
          empower communities around the world.
        </motion.p>

        {/* Buttons / CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col md:flex-row justify-center gap-6"
        >
          <a
            href="#GetInvolved"
            className="px-6 py-4 text-lg font-semibold rounded-full
              bg-linear-to-r from-indigo-500 via-pink-400 to-pink-700 text-white
              shadow-xl shadow-indigo-500/20
              hover:shadow-yellow-300/30 transition-all"
          >
            Join the Movement
          </a>
          <a
            href="#Newsletter"
            className="px-8 py-4 rounded-full bg-black/60 backdrop-blur-md border border-gray-700 text-white font-bold text-lg shadow-lg hover:bg-linear-to-r hover:from-indigo-400 hover:via-pink-400 hover:to-yellow-300 transition-all duration-300"
          >
            Subscribe Now
          </a>
        </motion.div>

        {/* Small Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          viewport={{ once: true }}
          className="mt-6 text-gray-400 text-sm"
        >
          Your engagement creates ripples of change. Be part of something
          bigger.
        </motion.p>
      </div>
    </section>
  );
};

export default CTABanner;
