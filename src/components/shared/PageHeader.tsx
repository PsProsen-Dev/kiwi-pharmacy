"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  label: string;
  title: React.ReactNode;
  description: string;
}

export function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <div className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-kiwi-50">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">{label}</span>
          <h1 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-bold text-gray-900 leading-[1.15] mb-5">
            {title}
          </h1>
          <p className="text-[1.0625rem] text-gray-600 leading-[1.75] max-w-[64ch] mx-auto">
            {description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
