"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Consultation at Kiwi Clinic",
    desc: "See Dr Amit Kumar Agarwal or our dermatology team. Get a precise diagnosis and a treatment plan tailored for your skin.",
  },
  {
    num: "02",
    title: "Instant Prescription Transfer",
    desc: "Your digital prescription is instantly sent to the attached Kiwi Pharmacy. No deciphering handwriting, no lost papers.",
  },
  {
    num: "03",
    title: "Pharmacist Counseling",
    desc: "We don't just hand over a bag. We explain exactly how to layer your serums, when to apply actives, and what side effects to watch for.",
  },
  {
    num: "04",
    title: "Digital Follow-ups",
    desc: "Through NanoDesk AI, we check in on your progress, remind you about refills, and ensure you're sticking to the routine.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">The Kiwi Workflow</span>
            <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-semibold text-gray-900 leading-[1.2] mb-5">
              From clinic to pharmacy in <em className="text-kiwi-500">one seamless step</em>.
            </h2>
            <p className="text-[1.0625rem] text-gray-600 leading-[1.75] mb-8">
              The biggest reason skin treatments fail is the gap between the doctor&apos;s 
              clinic and the pharmacy counter. We closed it.
            </p>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[1.125rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-kiwi-100 before:to-transparent">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  {/* Marker */}
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-white border-4 border-kiwi-100 group-hover:border-kiwi-300 text-kiwi-600 font-bold text-xs shadow-sm z-10 transition-colors shrink-0">
                    {step.num}
                  </div>
                  
                  {/* Content */}
                  <div className="w-[calc(100%-3rem)] ml-4 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm group-hover:shadow-md group-hover:border-kiwi-200 transition-all">
                    <h3 className="text-[0.9375rem] font-bold text-gray-900 mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            className="relative h-full min-h-[400px] bg-kiwi-50 rounded-3xl p-8 flex flex-col justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute top-0 right-0 p-6 opacity-20">
              <span className="text-8xl">🥝</span>
            </div>
            
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-6 relative z-10">
              Find us in Siliguri
            </h3>
            
            <div className="space-y-4 relative z-10">
              {[
                { name: "Sevoke Road", desc: "Main Clinic & Pharmacy", active: true },
                { name: "Saktigarh", desc: "Neighbourhood Pharmacy", active: false },
                { name: "Janta Nagar", desc: "Neighbourhood Pharmacy", active: false }
              ].map(loc => (
                <div key={loc.name} className={`p-4 rounded-xl border ${loc.active ? 'bg-white border-kiwi-200 shadow-sm' : 'bg-white/50 border-white'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="block text-[0.9375rem] text-gray-900">{loc.name}</strong>
                      <span className="text-sm text-gray-500">{loc.desc}</span>
                    </div>
                    {loc.active && (
                      <span className="text-xs font-bold text-kiwi-600 bg-kiwi-100 px-2 py-1 rounded-md">Open Now</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
