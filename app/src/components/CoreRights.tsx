"use client";
import { motion } from "framer-motion";
import { ShieldCheck, BookOpen, Users, Scale } from "lucide-react";

const CoreRights = () => {
  const rights = [
    {
      icon: ShieldCheck,
      title: "Right to Safety",
      description:
        "Everyone has the right to live free from harm, oppression, and fear.",
      color: "from-purple-500 to-pink-500",
      position: "left",
    },
    {
      icon: BookOpen,
      title: "Right to Education",
      description:
        "Knowledge is power—everyone deserves access to learning and growth.",
      color: "from-indigo-400 to-blue-500",
      position: "right",
    },
    {
      icon: Users,
      title: "Right to Equality",
      description:
        "All people are equal in dignity and rights, no matter race, gender, or background.",
      color: "from-green-400 to-teal-500",
      position: "left",
    },
    {
      icon: Scale,
      title: "Right to Justice",
      description:
        "Fair treatment, access to justice, and protection under the law for all.",
      color: "from-yellow-400 to-orange-500",
      position: "right",
    },
  ];

  return (
    <section className="relative py-32 bg-gray-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-t from-gray-900/60 via-gray-900/40 to-transparent" />
      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl font-extrabold bg-linear-to-r from-pink-400 via-indigo-400 to-yellow-300 bg-clip-text text-transparent">
            The Path of Human Rights
          </h2>
          <p className="text-gray-400 mt-4 text-lg">
            Follow the glowing path of justice, equality, and dignity — the road
            every human deserves.
          </p>
        </motion.div>

        <div className="relative">
          {/* SVG rope/line */}
          <svg
            className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="rope-linear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#a855f7" />
                <stop offset="0.5" stopColor="#ec4899" />
                <stop offset="1" stopColor="#facc15" />
              </linearGradient>
            </defs>

            <motion.line
              x1="2"
              y1="0"
              x2="2"
              y2="100%"
              stroke="url(#rope-linear)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>

          {/* Rights nodes */}
          <div className="space-y-24 relative z-10">
            {rights.map(
              ({ icon: Icon, title, description, color, position }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: position === "left" ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${
                    position === "left" ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`p-5 rounded-full bg-linear-to-tr ${color} shadow-lg shadow-${
                      color.split(" ")[1]
                    }/30`}
                  >
                    <Icon size={32} />
                  </div>
                  <div className="max-w-sm">
                    <h3 className="text-2xl font-semibold mb-2">{title}</h3>
                    <p className="text-gray-400">{description}</p>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreRights;
