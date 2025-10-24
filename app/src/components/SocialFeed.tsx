"use client";
import { motion } from "framer-motion";
import { Instagram, Twitter, MessageCircle } from "lucide-react";

const feedItems = [
  {
    platform: "Instagram",
    username: "@humanrightsorg",
    content:
      "Celebrating our volunteers across the globe! 🌍 Together, we make a difference.",
    icon: Instagram,
    link: "#",
    date: "Oct 18, 2025",
    linear: "from-pink-500/40 via-purple-500/40 to-yellow-400/40",
  },
  {
    platform: "Twitter",
    username: "@HR_Updates",
    content:
      "Our latest campaign reached 50k+ people worldwide! ✊ #HumanRights #Change",
    icon: Twitter,
    link: "#",
    date: "Oct 15, 2025",
    linear: "from-sky-500/40 via-blue-500/40 to-indigo-400/40",
  },
  {
    platform: "Discord",
    username: "HR Community",
    content:
      "Join our discussion: How can we empower more communities this month? 💬",
    icon: MessageCircle,
    link: "#",
    date: "Oct 12, 2025",
    linear: "from-indigo-500/40 via-violet-500/40 to-fuchsia-400/40",
  },
];

const SocialFeed = () => {
  return (
    <section className="relative py-28 bg-black text-white overflow-hidden">
      {/* Glowing Background Auras */}
      <div className="absolute top-0 left-0 w-[420px] h-[420px] bg-pink-600/20 blur-[130px] rounded-full"></div>
      <div className="absolute right-0 bottom-0 w-[420px] h-[420px] bg-indigo-600/20 blur-[130px] rounded-full"></div>

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-20 px-6"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-pink-400 via-violet-400 to-blue-300 bg-clip-text text-transparent">
          Community Feed
        </h2>
        <p className="mt-3 text-gray-300 max-w-2xl mx-auto text-lg font-light">
          Real social voices from our global community — live and engaged.
        </p>
      </motion.div>

      {/* Floating Feed Bubbles */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
        {feedItems.map(
          (
            { platform, username, content, icon: Icon, link, date, linear },
            i
          ) => (
            <motion.a
              key={i}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.85, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              whileHover={{ scale: 1.07 }}
              className={`relative p-6 rounded-3xl backdrop-blur-xl 
              bg-linear-to-br ${linear} border border-white/10 shadow-2xl
              group cursor-pointer transition-all`}
            >
              {/* Platform Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-black/40 border border-white/20">
                  <Icon size={22} />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">{platform}</h4>
                  <p className="text-gray-300 text-xs">{username}</p>
                </div>
              </div>

              {/* Post Content */}
              <p className="text-gray-100 text-sm mb-4 leading-relaxed font-light">
                “{content}”
              </p>

              {/* Date + Glow */}
              <div className="text-xs text-gray-300">{date}</div>

              {/* Glow Orb */}
              <div className="absolute -bottom-4 -right-3 w-16 h-16 bg-white/10 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition"></div>
            </motion.a>
          )
        )}
      </div>

      {/* Floating Motion Elements */}
      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute left-[12%] top-[18%] w-3 h-3 bg-pink-400 rounded-full"
      ></motion.div>
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute right-[10%] bottom-[15%] w-4 h-4 bg-blue-400 rounded-full"
      ></motion.div>
    </section>
  );
};

export default SocialFeed;
