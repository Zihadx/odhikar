"use client";
import { motion } from "framer-motion";
import { Instagram, Twitter, MessageCircle } from "lucide-react";

const feedItems = [
  {
    platform: "Instagram",
    username: "@humanrightsorg",
    content:
      "Celebrating our volunteers across the globe! 🌎 Together, we make a difference.",
    icon: Instagram,
    link: "#",
    date: "Oct 18, 2025",
  },
  {
    platform: "Twitter",
    username: "@HR_Updates",
    content:
      "Our latest campaign reached 50k people worldwide! #HumanRights #Empowerment",
    icon: Twitter,
    link: "#",
    date: "Oct 15, 2025",
  },
  {
    platform: "Discord",
    username: "HR Community",
    content:
      "Join our discussion: How can we empower more communities this month? 💬",
    icon: MessageCircle,
    link: "#",
    date: "Oct 12, 2025",
  },
];

const SocialFeed = () => {
  return (
    <section className="relative py-24 bg-gray-950 overflow-hidden">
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
            Community Feed
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Stay connected with our community across Instagram, Twitter, and
            Discord.
          </p>
        </motion.div>

        {/* Feed Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {feedItems.map(
            ({ platform, username, content, icon: Icon, link, date }, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-start p-6 bg-black/60 backdrop-blur-md rounded-3xl shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-full bg-linear-to-tr from-indigo-400 via-pink-400 to-yellow-300 text-white shadow-lg">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{platform}</h4>
                    <p className="text-gray-400 text-sm">{username}</p>
                  </div>
                </div>
                <p className="text-gray-300 font-light mb-3">{content}</p>
                <p className="text-gray-500 text-xs">{date}</p>
              </motion.a>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;
