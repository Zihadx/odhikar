"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // For demo: just show a success message
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="relative py-24 bg-gray-950 overflow-hidden">
      {/* Background Aura */}
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-indigo-900/20 via-pink-900/10 to-yellow-900/10 blur-3xl"></div>

      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
            Join the Movement
          </h2>
          <p className="mt-4 text-gray-300 text-lg md:text-xl font-light">
            Subscribe to our newsletter to stay updated on campaigns,
            initiatives, and opportunities to take action.
          </p>
        </motion.div>

        {/* Email Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-4 mt-8"
        >
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-6 py-4 rounded-full bg-black/60 backdrop-blur-md border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 transition"
            required
          />
          <button
            type="submit"
            className="px-8 py-4 rounded-full bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
          >
            {submitted ? "Subscribed!" : "Subscribe"}
          </button>
        </motion.form>

        {/* Small Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 text-gray-400 text-sm"
        >
          We respect your privacy. No spam, ever.
        </motion.p>
      </div>
    </section>
  );
};

export default Newsletter;
