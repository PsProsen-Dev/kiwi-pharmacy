"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    title: "Neighbourhood Pharmacy",
    desc: "Your trusted local chemist in Saktigarh for daily prescriptions, over-the-counter medicines, and essential health supplies.",
  },
  {
    title: "Modern Skincare Studio",
    desc: "A curated selection of science-backed products and generic routines designed to build long-term skin health.",
  },
  {
    title: "AI & Digital Care",
    desc: "We use modern AI tools to generate educational videos, guides, and workflows that make skincare easier to understand.",
  }
];

export function Why() {
  return (
    <section id="why" className="py-20 lg:py-28 bg-sage-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Why Choose Us</span>
          <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-semibold text-gray-900 leading-[1.2]">
            Pharmacy standards, <em className="text-kiwi-500">elevated</em>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              className="bg-white p-8 rounded-2xl shadow-sm border border-sage-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-10 h-10 bg-kiwi-50 text-kiwi-600 rounded-full flex items-center justify-center font-bold text-lg mb-4">
                {i + 1}
              </div>
              <h3 className="text-[1.0625rem] font-bold text-gray-900 mb-2">{reason.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
