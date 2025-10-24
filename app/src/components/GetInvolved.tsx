"use client";
import { motion } from "framer-motion";
import { Users, Heart, Gift } from "lucide-react";

const involvementOptions = [
  {
    icon: Users,
    title: "Volunteer",
    description:
      "Join our community of changemakers and make a tangible difference on the ground.",
    linear: "from-indigo-500 via-pink-500 to-rose-400",
    action: "Sign Up",
  },
  {
    icon: Heart,
    title: "Donate",
    description:
      "Support our mission financially to help more people access their rights and opportunities.",
    linear: "from-green-400 via-teal-400 to-blue-500",
    action: "Donate Now",
  },
  {
    icon: Gift,
    title: "Advocate",
    description:
      "Raise awareness, participate in campaigns, and amplify voices that need to be heard.",
    linear: "from-yellow-400 via-orange-400 to-red-400",
    action: "Get Started",
  },
];

const GetInvolved = () => {
  return (
    <section className="relative py-20 bg-gray-950 overflow-hidden">
      {/* Background Aura */}
      <div className="absolute inset-0 -z-10 bg-[radial-linear(ellipse_at_top_left,rgba(99,102,241,0.08),transparent 50%),radial-linear(ellipse_at_bottom_right,rgba(236,72,153,0.08),transparent 50%)] blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300">
            How You Can Help
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Every action counts. Choose a way to get involved and make a
            difference today.
          </p>
        </motion.div>

        {/* Involvement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {involvementOptions.map(
            ({ icon: Icon, title, description, linear, action }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center p-8 
                           bg-white/5 backdrop-blur-xl border border-white/10 
                           rounded-3xl shadow-[0_0_60px_rgba(236,72,153,0.1)]
                           hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div
                  className={`p-5 rounded-full mb-5 bg-linear-to-tr ${linear} text-white shadow-lg`}
                >
                  <Icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-gray-300 font-light mb-5">{description}</p>
                <button
                  className={`px-6 py-2 rounded-full bg-linear-to-r ${linear} text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300`}
                >
                  {action}
                </button>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
