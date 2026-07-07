"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { motion } from "framer-motion";
import { Pill, Droplets, Sparkles, Phone, Stethoscope, Search, UserCheck, BookOpen } from "lucide-react";

const pharmacyServices = [
  {
    icon: <Pill className="w-6 h-6" />,
    title: "Prescription Fulfillment",
    desc: "Accurate dispensing of daily medications and specialist prescriptions."
  },
  {
    icon: <Stethoscope className="w-6 h-6" />,
    title: "Health Essentials",
    desc: "Over-the-counter medicines, first-aid, and family wellness products."
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Medication Guidance",
    desc: "Clear instructions on dosages, timings, and potential interactions."
  }
];

const skincareServices = [
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Curated Actives",
    desc: "Authentic serums, sunscreens, and moisturizers sourced directly from brands."
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Routine Building",
    desc: "Generic, science-backed guidance to help you layer your skincare properly."
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: "Ingredient Education",
    desc: "Demystifying Niacinamide, Retinol, and Vitamin C for beginners."
  }
];

const workflowSteps = [
  {
    icon: <UserCheck className="w-8 h-8" />,
    title: "1. Understand your needs",
    desc: "Whether you visit us in Saktigarh or message on WhatsApp, we listen to your concerns first."
  },
  {
    icon: <Search className="w-8 h-8" />,
    title: "2. Guide you through options",
    desc: "We help you select authentic products and explain how to use them safely."
  },
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: "3. Continuous learning",
    desc: "Through our AI-assisted content and guides, we help you stay educated on your health journey."
  }
];

export default function ServicesPage() {
  return (
    <main>
      <PageHeader 
        label="What We Do"
        title={
          <>
            Pharmacy essentials, <em className="text-kiwi-500">skincare expertise.</em>
          </>
        }
        description="We bridge the gap between a traditional local chemist and a modern wellness studio. Everything you need, handled with care."
      />

      <Section bg="white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Pharmacy Column */}
          <div>
            <div className="mb-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-kiwi-100 text-kiwi-600 rounded-xl flex items-center justify-center">
                <Pill className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-display font-bold text-gray-900">Pharmacy Services</h2>
            </div>
            
            <div className="space-y-6">
              {pharmacyServices.map((svc, i) => (
                <motion.div 
                  key={svc.title}
                  className="bg-gray-50 border border-gray-100 p-6 rounded-2xl hover:border-kiwi-200 transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-kiwi-600 mb-3">{svc.icon}</div>
                  <h3 className="text-[1.0625rem] font-bold text-gray-900 mb-2">{svc.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{svc.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skincare Column */}
          <div>
            <div className="mb-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-display font-bold text-gray-900">Skincare & Wellness</h2>
            </div>
            
            <div className="space-y-6">
              {skincareServices.map((svc, i) => (
                <motion.div 
                  key={svc.title}
                  className="bg-gray-50 border border-gray-100 p-6 rounded-2xl hover:border-teal-200 transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-teal-600 mb-3">{svc.icon}</div>
                  <h3 className="text-[1.0625rem] font-bold text-gray-900 mb-2">{svc.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{svc.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </Section>

      <Section bg="sage">
        <div className="text-center mb-16">
          <span className="section-label mx-auto">Our Process</span>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-gray-900 leading-[1.15] mb-5">
            How we work with you
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {workflowSteps.map((step, i) => (
            <motion.div 
              key={step.title}
              className="bg-white p-8 rounded-3xl shadow-sm text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="w-16 h-16 mx-auto bg-kiwi-50 text-kiwi-600 rounded-full flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>
    </main>
  );
}
