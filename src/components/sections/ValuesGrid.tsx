"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "Learn fast",
    description: "The skincare world evolves rapidly. We stay curious and adapt instantly to bring the best solutions to Saktigarh.",
    icon: "🧠",
  },
  {
    title: "Take ownership",
    description: "Every interaction matters. We don't just hand over a product—we take responsibility for your skincare journey.",
    icon: "🤝",
  },
  {
    title: "Execute consistently",
    description: "Trust is built over time. We show up every day with the same standard of care and attention to detail.",
    icon: "⚡",
  },
  {
    title: "Figure things out",
    description: "No manual? No problem. We use AI, research, and resourcefulness to solve unique problems for our community.",
    icon: "💡",
  },
];

export function ValuesGrid() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label mx-auto">Our Culture</span>
            <h2 className="font-display text-[clamp(2rem,4vw,2.5rem)] font-bold text-gray-900 leading-[1.15] mb-5">
              What we <em className="text-kiwi-500">believe.</em>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are a team of builders, learners, and executors. This is the mindset that drives Kiwi Pharmacy forward.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              className="bg-gray-50 border border-gray-100 p-8 lg:p-10 rounded-[2rem] hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
