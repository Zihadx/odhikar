"use client";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

const testimonials = [
  {
    name: "Sara Ahmed",
    role: "Education Advocate",
    quote:
      "Joining this initiative changed my perspective. Together, we empower communities and bring real change to people’s lives.",
    avatar: "https://i.ibb.co.com/N9BRJNr/pexels-keira-burton-6084078.jpg",
  },
  {
    name: "Rohit Sharma",
    role: "Volunteer",
    quote:
      "I never realized the impact small efforts can make. This team made me part of something bigger than myself.",
    avatar: "https://i.ibb.co.com/N9BRJNr/pexels-keira-burton-6084078.jpg",
  },
  {
    name: "Lina Gomez",
    role: "Legal Support Coordinator",
    quote:
      "Seeing justice being served and lives transformed is truly inspiring. Being a part of this movement is life-changing.",
    avatar: "https://i.ibb.co.com/N9BRJNr/pexels-keira-burton-6084078.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="relative py-20 bg-gray-950 overflow-hidden">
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
            What People Say
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Voices from our community. Real stories, real impact, real people.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map(({ name, role, quote, avatar }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 bg-black/60 backdrop-blur-md rounded-3xl shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <img
                src={avatar}
                alt={name}
                className="w-20 h-20 rounded-full mb-5 object-cover border-2 border-white/30"
              />
              <p className="text-gray-300 font-light mb-5">
                &quot;{quote}&quot;
              </p>
              <h3 className="text-lg font-bold text-white">{name}</h3>
              <p className="text-gray-400 text-sm">{role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
