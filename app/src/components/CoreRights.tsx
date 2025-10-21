"use client";
import { motion } from "framer-motion";
import { ShieldCheck, BookOpen, Users, Scale } from "lucide-react";

const CoreRights = () => {
  const rights = [
    {
      icon: ShieldCheck,
      title: "Right to Safety",
      description:
        "Every individual has the right to live free from harm, oppression, and fear.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: BookOpen,
      title: "Right to Education",
      description:
        "Knowledge is power—everyone deserves access to learning and growth.",
      color: "from-indigo-400 to-blue-500",
    },
    {
      icon: Users,
      title: "Right to Equality",
      description:
        "All people are equal in dignity and rights, no matter race, gender, or background.",
      color: "from-green-400 to-teal-500",
    },
    {
      icon: Scale,
      title: "Right to Justice",
      description:
        "Fair treatment, access to justice, and protection under the law for all.",
      color: "from-yellow-400 to-orange-500",
    },
  ];

  return (
    <section className="relative py-20 bg-gray-900 overflow-hidden">
      {/* Ambient Background linear */}
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-purple-900/20 via-pink-900/10 to-yellow-900/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
            Core Rights & Principles
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            These are the pillars of humanity—our shared values that guide
            fairness, freedom, and dignity.
          </p>
        </motion.div>

        {/* Rights Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {rights.map(({ icon: Icon, title, description, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 bg-black/60 backdrop-blur-md rounded-3xl shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <div
                className={`p-5 rounded-full mb-5 bg-linear-to-tr ${color} text-white shadow-lg`}
              >
                <Icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
              <p className="text-gray-300 font-light">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreRights;
