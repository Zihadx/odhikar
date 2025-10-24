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
    <footer className="relative bg-black pt-20 pb-10 px-6 overflow-hidden">
      {/* Floating Aura */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-linear-to-r from-indigo-600/15 via-pink-500/15 to-yellow-300/15 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-3 gap-14">
        {/* Logo Section */}
        <div>
          <h2 className="text-3xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
            Human Rights
          </h2>
          <p className="text-gray-400 mt-3 text-sm leading-relaxed max-w-sm">
            We work to protect dignity, freedom and equal rights for every human
            around the world.
          </p>

          {/* Newsletter CTA */}
          <div className="mt-6 flex items-center bg-white/5 border border-white/10 rounded-full overflow-hidden backdrop-blur-md shadow-inner">
            <input
              type="email"
              className="flex-1 px-4 py-2 bg-transparent text-sm focus:outline-none text-gray-200 placeholder-gray-500"
              placeholder="Subscribe for updates"
            />
            <motion.button
              whileHover={{ scale: 1.08 }}
              className="px-4 py-2 bg-linear-to-r from-indigo-500 via-pink-500 to-yellow-400 text-black font-semibold text-sm"
            >
              Join
            </motion.button>
          </div>
        </div>

        {/* Menu Links */}
        <div className="text-center md:text-left">
          <h4 className="text-white font-semibold text-lg mb-4">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm">
            {links.map((link) => (
              <motion.li
                key={link}
                whileHover={{ x: 6 }}
                className="text-gray-400 hover:text-white transition"
              >
                {link}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div className="text-center md:text-right">
          <h4 className="text-white font-semibold text-lg mb-4">Follow Us</h4>
          <div className="flex md:justify-end justify-center gap-4">
            {socials.map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                whileHover={{ scale: 1.2, rotate: 6 }}
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition backdrop-blur-sm"
              >
                <Icon size={20} className="text-gray-300" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/10 my-10"></div>

      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center text-gray-500 text-sm space-y-1"
      >
        <p>© {new Date().getFullYear()} HumanRights — All rights reserved.</p>
        <p className="text-gray-600 text-xs">
          “Justice anywhere is a threat to justice everywhere.”
        </p>
      </motion.div>

      {/* Bottom Glow Line */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-linear-to-r from-indigo-500 via-pink-500 to-yellow-400"></div>
    </footer>
  );
};

export default Footer;
