"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { motion } from "framer-motion";
import { PlaySquare, FileText, BrainCircuit, Sparkles, Wand2 } from "lucide-react";
import Link from "next/link";

const guides = [
  {
    title: "Basics of a beginner-friendly skincare routine",
    category: "Routine Guide",
    readTime: "4 min read",
  },
  {
    title: "Understanding actives like Niacinamide and Vitamin C",
    category: "Ingredients",
    readTime: "6 min read",
  },
  {
    title: "How to build a routine for oily, dry, or sensitive skin",
    category: "Skin Types",
    readTime: "5 min read",
  },
  {
    title: "The correct way to double cleanse",
    category: "Routine Guide",
    readTime: "3 min read",
  },
  {
    title: "Why your skin barrier is compromised (and how to fix it)",
    category: "Skin Health",
    readTime: "7 min read",
  },
  {
    title: "Sunscreen 101: Mineral vs Chemical filters",
    category: "Protection",
    readTime: "4 min read",
  }
];

export default function SkinLabPage() {
  return (
    <main>
      <PageHeader 
        label="Skin Lab"
        title={
          <>
            Content &amp; <em className="text-kiwi-500">AI workflows.</em>
          </>
        }
        description="We experiment with modern tools to make skincare education accessible. We are building a library of knowledge to help you make informed decisions."
      />

      <Section bg="white">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
              Content we create
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 w-10 h-10 bg-kiwi-50 text-kiwi-600 rounded-xl flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Educational Posts</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">Deep-dives into ingredients, dispelling skincare myths, and explaining how products actually interact on your skin.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 w-10 h-10 bg-kiwi-50 text-kiwi-600 rounded-xl flex items-center justify-center shrink-0">
                  <PlaySquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Short-Form Video</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">Quick, digestible Reels and Shorts demonstrating proper application techniques and product textures.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-sage-50 p-8 lg:p-10 rounded-3xl border border-sage-100">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
              <BrainCircuit className="w-6 h-6 text-kiwi-600" />
              AI-assisted workflows
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-8">
              We leverage large language models and modern tech to accelerate our content pipeline. Note: AI is never used for medical diagnosis, only for workflow efficiency.
            </p>
            <ul className="space-y-4">
              {[
                "Brainstorming content ideas and trending topics",
                "Drafting structured educational scripts for video",
                "Personalizing general educational journeys for our community"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Wand2 className="w-5 h-5 text-kiwi-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Guides Grid */}
        <div className="border-t border-gray-100 pt-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="section-label">Library</span>
              <h2 className="text-3xl font-display font-bold text-gray-900">Skincare Guides</h2>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, i) => (
              <motion.div
                key={guide.title}
                className="group cursor-pointer bg-white border border-gray-100 p-6 rounded-2xl hover:border-kiwi-200 hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-kiwi-50 text-kiwi-700 text-xs font-bold px-3 py-1 rounded-full">
                    {guide.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{guide.readTime}</span>
                </div>
                <h3 className="text-[1.0625rem] font-bold text-gray-900 leading-snug group-hover:text-kiwi-600 transition-colors">
                  {guide.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
