"use client";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Education for All",
    description:
      "Providing access to quality education for underprivileged communities across multiple regions.",
    image: "https://i.ibb.co.com/rFsznYx/building-block-3789795.jpg",
    link: "#",
  },
  {
    title: "Legal Aid Initiative",
    description:
      "Helping victims of injustice by offering free legal support and advocacy programs.",
    image: "https://i.ibb.co.com/rFsznYx/building-block-3789795.jpg",
    link: "#",
  },
  {
    title: "Awareness Campaigns",
    description:
      "Running global campaigns to educate people about their rights and opportunities.",
    image: "https://i.ibb.co.com/rFsznYx/building-block-3789795.jpg",
    link: "#",
  },
  {
    title: "Volunteer Network",
    description:
      "Connecting volunteers to communities in need, amplifying impact through collective effort.",
    image: "https://i.ibb.co.com/rFsznYx/building-block-3789795.jpg",
    link: "#",
  },
];

const Projects = () => {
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
            Projects & Initiatives
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Discover the projects driving change, empowering communities, and
            creating real impact worldwide.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map(({ title, description, image, link }, i) => (
            <motion.a
              key={i}
              href={link}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col bg-black/60 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <div className="relative h-56 w-full">
                <img
                  src={image}
                  alt={title}
                  className="object-cover w-full h-full brightness-90 hover:brightness-110 transition duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-gray-300 font-light">{description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
