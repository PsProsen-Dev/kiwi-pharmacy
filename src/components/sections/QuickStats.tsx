"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Local customers served", value: "Thousands" },
  { label: "Skincare categories", value: "Comprehensive" },
  { label: "AI-assisted routines", value: "Personalized" },
];

export function QuickStats() {
  return (
    <section className="bg-kiwi-900 text-white py-12 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center justify-center text-center pt-8 md:pt-0 first:pt-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="text-[1.75rem] font-display font-bold text-kiwi-300 mb-2">
                {stat.value}
              </span>
              <span className="text-sm font-medium text-white/70 uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
