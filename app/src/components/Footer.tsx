"use client";
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const links = ["Home", "About", "Rights", "Projects", "Contact"];
  const socials = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Instagram, href: "#" },
    { icon: Linkedin, href: "#" },
  ];

  return (
    <footer className="relative bg-linear-to-t from-black via-gray-900/80 to-transparent border-t border-white/10 backdrop-blur-md text-gray-300 py-14 px-6 overflow-hidden">
      {/* Ambient Light */}
      <div className="absolute inset-0 bg-linear-to-r from-indigo-700/10 via-pink-600/10 to-yellow-500/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Logo & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <h2 className="text-2xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
            Human Rights
          </h2>
          <p className="text-sm mt-2 text-gray-400 max-w-sm">
            Empowering every soul to stand tall — with dignity, freedom, and
            equality.
          </p>
        </motion.div>

        {/* Nav Links */}
        <motion.ul
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 text-sm"
        >
          {links.map((link) => (
            <li
              key={link}
              className="hover:text-white transition hover:underline underline-offset-4 cursor-pointer"
            >
              {link}
            </li>
          ))}
        </motion.ul>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center gap-5"
        >
          {socials.map(({ icon: Icon, href }, i) => (
            <motion.a
              key={i}
              href={href}
              whileHover={{ scale: 1.15 }}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Divider */}
      <div className="mt-12 border-t border-white/10"></div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-center mt-6 text-gray-400 text-sm"
      >
        © {new Date().getFullYear()} HumanRights — All rights reserved.
        <br />
        <span className="text-gray-500 text-xs">
          “When one person stands for justice, humanity rises with them.”
        </span>
      </motion.div>
    </footer>
  );
};

export default Footer;
