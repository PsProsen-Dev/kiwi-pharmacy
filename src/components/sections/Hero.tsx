"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 1, 0.5, 1] as const },
});

const floatingCards = [
  {
    id: "derm",
    icon: "👩‍⚕️",
    title: "Dr. Agarwal's Picks",
    sub: "Derm-curated products",
    className: "top-[8%] left-2",
    animation: { y: [0, -10, 0], rotate: [-1, 1, -1] },
    duration: 7,
  },
  {
    id: "local",
    icon: "📍",
    title: "Siliguri Local",
    sub: "Sevoke · Saktigarh · Janta",
    className: "bottom-[36%] left-2",
    animation: { y: [0, -8, 0], rotate: [0, 1.5, 0] },
    duration: 6.5,
  },
  {
    id: "privacy",
    icon: "🔒",
    title: "Privacy-First",
    sub: "Offline-capable tools",
    className: "bottom-[8%] right-2",
    animation: { y: [0, -12, 0], rotate: [1, -1, 1] },
    duration: 8,
  },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-svh flex items-center pt-[68px] hero-gradient overflow-x-clip"
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-kiwi-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-teal-400/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-8 items-center py-16 lg:py-24">

          {/* ── LEFT: Content ── */}
          <div className="flex flex-col">
            <motion.div {...fadeUp(0.05)} className="mb-6">
              <span className="section-label">
                🏥 Clinic-Attached Pharmacy · Siliguri
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.12)}
              className="font-display text-[clamp(2rem,5vw,3.75rem)] font-bold text-gray-900 leading-[1.15] mb-5"
            >
              The modern skincare-first pharmacy in <em className="text-kiwi-500 not-italic font-display">Siliguri.</em>
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-[1.0625rem] text-gray-600 leading-[1.75] max-w-[54ch] mb-8"
            >
              Your trusted neighbourhood chemist in Saktigarh, powered by modern, AI-assisted workflows and content-driven skincare guidance. We do more than just dispense medicines—we help you build skin health.
            </motion.p>

            <motion.div
              {...fadeUp(0.28)}
              className="flex flex-wrap gap-3 mb-8"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-[0.9375rem] font-bold text-white bg-gradient-to-br from-kiwi-500 to-kiwi-400 px-6 py-3.5 rounded-xl shadow-kiwi hover:from-kiwi-600 hover:to-kiwi-500 hover:-translate-y-0.5 hover:shadow-kiwi-lg transition-all duration-200"
              >
                <span>📍</span> Visit us in Saktigarh
              </Link>
              <Link
                href="/skin-lab"
                className="inline-flex items-center gap-2 text-[0.9375rem] font-bold text-kiwi-600 bg-white border-2 border-kiwi-200 px-6 py-3.5 rounded-xl hover:border-kiwi-400 hover:bg-kiwi-50 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              >
                <span>✨</span> Explore skincare guidance
              </Link>
            </motion.div>

            <motion.div
              {...fadeUp(0.34)}
              className="flex items-center gap-3"
            >
              <div className="flex">
                {["L","O","C","A","L"].map((letter, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-kiwi-700 border-2 border-white"
                    style={{
                      background: ["#a8eddc","#b8d8c8","#c8e8d4","#d4eee4","#a8eddc"][i],
                      marginLeft: i > 0 ? "-8px" : 0,
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Proudly serving the <strong className="text-gray-800">Siliguri community</strong>
              </p>
            </motion.div>
          </div>

          {/* ── RIGHT: Visual ── */}
          <motion.div
            className="relative h-[460px] lg:h-[520px] hidden lg:block"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 1, 0.5, 1] as const }}
          >
            {/* Main image card */}
            <motion.div
              className="absolute inset-1 rounded-2xl overflow-hidden shadow-2xl bg-kiwi-100"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/images/hero-bg.png"
                alt="Kiwi Pharmacy – dermatologist and skincare environment"
                fill
                className="object-cover object-[center_20%]"
                priority
                sizes="(max-width: 1024px) 0px, 55vw"
              />
            </motion.div>

            {/* Floating pill cards */}
            {floatingCards.map((card) => (
              <motion.div
                key={card.id}
                className={`absolute z-10 flex items-center gap-3 glass-card rounded-xl px-3.5 py-3 ${card.className}`}
                animate={card.animation}
                transition={{
                  duration: card.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="text-2xl">{card.icon}</span>
                <div>
                  <strong className="block text-[0.8125rem] font-bold text-gray-900">
                    {card.title}
                  </strong>
                  <small className="text-[0.7rem] text-gray-500">
                    {card.sub}
                  </small>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10 hidden lg:flex"
        animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[0.7rem] tracking-widest uppercase text-gray-400">
          Scroll to explore
        </span>
        <span className="text-kiwi-400 text-xl">↓</span>
      </motion.div>
    </section>
  );
}
