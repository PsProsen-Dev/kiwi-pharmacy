"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { motion } from "framer-motion";

const timeline = [
  {
    year: "Phase 1",
    title: "Neighbourhood Pharmacy",
    desc: "Starting in Saktigarh, we focused on building trust with local families by providing authentic medicines and essential healthcare supplies.",
  },
  {
    year: "Phase 2",
    title: "Skincare-First Focus",
    desc: "Noticing a gap in proper skincare guidance, we evolved to curate science-backed products and started working alongside dermatological expertise.",
  },
  {
    year: "Phase 3",
    title: "AI-Assisted Care",
    desc: "Today, we leverage AI workflows to generate educational content, simplify routines, and scale our impact across Siliguri.",
  }
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader 
        label="Our Story"
        title={
          <>
            From local chemist to a <em className="text-kiwi-500">modern skincare brand.</em>
          </>
        }
        description="Kiwi Pharmacy is deeply rooted in Saktigarh, Siliguri. We believe that modern skincare shouldn't be confusing, and local pharmacies shouldn't be stuck in the past."
      />

      <Section bg="white">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
              A new kind of pharmacy for Siliguri.
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                For years, buying skincare at a local chemist meant guessing between products with no real guidance. Kiwi Pharmacy was born in Saktigarh to change this narrative.
              </p>
              <p>
                We blend the reliability of a neighbourhood pharmacy with the aesthetics and education of a modern skincare studio. We don't just hand you a cream; we help you understand your active ingredients.
              </p>
              <p>
                By using modern digital tools and AI-assisted workflows, we create content that educates our community and helps you build routines that actually work.
              </p>
            </div>
          </div>
          
          <div className="relative">
            {/* Timeline */}
            <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-gray-100" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div 
                  key={item.title}
                  className="relative pl-16"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  <div className="absolute left-0 top-1 w-14 h-14 bg-white border-4 border-kiwi-50 rounded-full flex items-center justify-center shadow-sm">
                    <span className="w-4 h-4 rounded-full bg-kiwi-500" />
                  </div>
                  <span className="text-sm font-bold text-kiwi-600 tracking-wider uppercase mb-1 block">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <ValuesGrid />
    </main>
  );
}
