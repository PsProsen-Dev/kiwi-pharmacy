"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { Briefcase, Zap, Rocket, Video } from "lucide-react";

const roles = [
  {
    title: "Brand Builder (Founding Team)",
    icon: <Rocket className="w-5 h-5" />,
    desc: "Help shape the identity, strategy, and execution of Kiwi Pharmacy as a modern skincare brand in Siliguri."
  },
  {
    title: "Content & Video Producer",
    icon: <Video className="w-5 h-5" />,
    desc: "Shoot, edit, and publish short-form educational content and Reels that demystify skincare."
  },
  {
    title: "Community & Digital Growth",
    icon: <Zap className="w-5 h-5" />,
    desc: "Engage with our local Saktigarh community both in-store and online to drive brand awareness."
  }
];

export default function CareersPage() {
  return (
    <main>
      <PageHeader 
        label="Careers"
        title={
          <>
            Build a modern skincare brand <em className="text-kiwi-500">from Siliguri.</em>
          </>
        }
        description="We are a small, fast-moving team looking for builders. If you want to take ownership and execute consistently, join us."
      />

      <Section bg="white">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
              Who we look for
            </h2>
            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed">
                We don't care about corporate pedigrees. We care about curiosity, speed, and the ability to figure things out without a manual.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Fast learners who adapt to new tools (like AI) quickly.",
                  "Owners, not task-takers. You see a problem, you fix it.",
                  "Consistent executors. You show up and do the work daily.",
                  "Creative problem solvers who can operate without a fixed manual."
                ].map((item, i) => (
                  <motion.li 
                    key={i} 
                    className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="text-kiwi-500 font-bold mt-0.5">→</span>
                    <span className="text-sm font-medium text-gray-800 leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
              Sample Roles
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-16">
              {roles.map((role, i) => (
                <motion.div 
                  key={role.title}
                  className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:border-kiwi-300 transition-colors"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-10 h-10 bg-kiwi-50 text-kiwi-600 rounded-lg flex items-center justify-center mb-4">
                    {role.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{role.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{role.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-sage-50 border border-sage-100 p-8 lg:p-10 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-6 h-6 text-kiwi-600" />
                <h3 className="text-2xl font-display font-bold text-gray-900">How to apply</h3>
              </div>
              <p className="text-gray-600 mb-6">
                We don't do traditional cover letters. Send an email to <a href={`mailto:${siteConfig.email}`} className="font-bold text-kiwi-600 hover:underline">{siteConfig.email}</a> with a short note answering the following:
              </p>
              <div className="bg-white p-6 rounded-2xl space-y-4 text-sm text-gray-800 shadow-sm border border-gray-100">
                <p><strong>1.</strong> Why should we hire you?</p>
                <p><strong>2.</strong> Name 2-3 modern brands you admire and why.</p>
                <p><strong>3.</strong> Give us 3 quick, actionable ideas to grow a skincare brand in Siliguri.</p>
                <p><strong>4.</strong> Include links to your past work, portfolio, or socials.</p>
              </div>
            </div>
          </div>

        </div>
      </Section>
    </main>
  );
}
