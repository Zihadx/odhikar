"use client";
import { motion } from "framer-motion";
import { Lightbulb, Globe, Heart } from "lucide-react";

const AboutMission = () => {
  const missionPoints = [
    {
      icon: Lightbulb,
      title: "Educate & Inspire",
      description:
        "We empower people with knowledge about their rights, creating a world where everyone can stand up for themselves and others.",
      color: "from-indigo-500 to-pink-500",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description:
        "Our initiatives cross borders—advocating equality and dignity for all, regardless of nationality, race, or gender.",
      color: "from-green-400 to-blue-500",
    },
    {
      icon: Heart,
      title: "Compassion in Action",
      description:
        "Every action matters. From volunteering to policy advocacy, we translate empathy into tangible change.",
      color: "from-red-400 to-pink-500",
    },
  ];

  return (
    <section className="relative py-20 bg-gray-950 overflow-hidden">
      {/* Background linear Aura */}
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-indigo-900/20 via-pink-900/10 to-yellow-900/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-indigo-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
            Our Mission & Vision
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            We believe every human being deserves dignity, freedom, and
            equality. Our mission is to educate, inspire, and take
            action—together.
          </p>
        </motion.div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {missionPoints.map(({ icon: Icon, title, description, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 bg-black/60 backdrop-blur-md rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <div
                className={`p-5 rounded-full mb-5 bg-linear-to-tr ${color} text-white shadow-xl`}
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

export default AboutMission;
