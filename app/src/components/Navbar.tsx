"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "About", "Rights", "Projects", "Contact"];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-black/60 shadow-lg border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-2xl md:text-3xl font-extrabold tracking-tight bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent cursor-pointer"
        >
          Human<span className="text-white">Rights</span>
        </motion.h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-gray-200 text-sm font-medium">
          {links.map((link) => (
            <motion.li
              key={link}
              whileHover={{ y: -2 }}
              className="cursor-pointer hover:text-white transition"
            >
              {link}
            </motion.li>
          ))}
        </ul>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="hidden md:block px-5 py-2 rounded-full bg-linear-to-r from-indigo-500 to-pink-500 text-white font-semibold shadow-lg shadow-pink-500/30 transition"
        >
           <Link href="/login">Login</Link>
        </motion.button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-200"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/80 backdrop-blur-md border-t border-white/10"
          >
            <ul className="flex flex-col items-center py-4 space-y-4 text-gray-200">
              {links.map((link) => (
                <motion.li
                  key={link}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer text-lg"
                >
                  {link}
                </motion.li>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-5 py-2 rounded-full bg-linear-to-r from-indigo-500 to-pink-500 text-white font-semibold"
              >
                <Link href="/login">Login</Link>
              </motion.button>
            </ul>
        
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
