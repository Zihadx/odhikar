"use client";
import { motion } from "framer-motion";

const stories = [
  {
    title: "Breaking the Cycle of Inequality",
    description:
      "Meet Sara, whose life changed after accessing education and legal support—empowered to stand for her community.",
    image: "https://i.ibb.co.com/N9BRJNr/pexels-keira-burton-6084078.jpg",
  },
  {
    title: "Global Rights Advocacy",
    description:
      "A team of volunteers organized international campaigns that helped thousands understand their rights and take action.",
    image: "https://i.ibb.co.com/N9BRJNr/pexels-keira-burton-6084078.jpg",
  },
  {
    title: "Justice for All",
    description:
      "Through persistent legal aid and community support, victims of injustice were able to reclaim their dignity and hope.",
    image: "https://i.ibb.co.com/N9BRJNr/pexels-keira-burton-6084078.jpg",
  },
];

const FeaturedStories = () => {
  return (
    <section className="relative py-20 bg-gray-950 overflow-hidden">
      {/* Background Aura */}
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-indigo-900/20 via-pink-900/10 to-yellow-900/10 blur-3xl"></div>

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
            Featured Stories
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Real people, real impact. Stories that inspire action and show the
            power of human rights in motion.
          </p>
        </motion.div>

        {/* Stories Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stories.map(({ title, description, image }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-black/60 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedStories;
