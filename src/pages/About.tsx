import { motion } from 'motion/react';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import { Compass, BookOpen, Clock, Heart, Users, Check, Flame, ArrowUpRight, Award, HelpCircle } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function About() {
  const hiringPhilosophy = [
    {
      title: "Insatiable Curiosity",
      description: "We read ingredient journals, learn AI prompts, and test new tools without waiting for instructions."
    },
    {
      title: "Radical Ownership",
      description: "We do not believe in 'that is not my job'. When something is broken in Saktigarh, we fix it."
    },
    {
      title: "Relentless Consistency",
      description: "Trust is hard-won and fragile. We show up every single day with identical standards of precision."
    },
    {
      title: "Scientific Creativity",
      description: "We combine clinical skincare truths with gorgeous, digital-first educational formats."
    },
    {
      title: "Problem Solving Mode",
      description: "We operate without instructions. We figure things out and build solutions when none exist."
    }
  ];

  return (
    <div id="about-page" className="animate-fadeIn">
      
      {/* 1. Header */}
      <PageHeader
        id="about-header"
        title="Our Story & Philosophy"
        subtitle="How a Saktigarh chemist is evolving into a modern skin-health and digital wellness brand for North Bengal."
        category="About Us"
      />

      {/* 2. Narrative Section */}
      <Section id="about-narrative" className="bg-white border-b border-slate-200/60">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Narrative Text */}
          <div className="md:col-span-7 space-y-6">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-lime-850 bg-lime-100 px-3 py-1 rounded">
              Evolving Care
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-light text-teal-950 tracking-tight leading-tight">
              From Prescription Box to Skin Ecosystems
            </h2>
            <div className="text-slate-600 space-y-4 text-sm sm:text-base leading-relaxed font-sans">
              <p>
                Kiwi Pharmacy began as a dedicated neighbourhood chemist on Saktigarh Main Road in Siliguri, West Bengal. We served local families, fulfilling essential prescriptions and offering support when neighbours were unwell.
              </p>
              <p>
                However, as modern dermatology progressed, we noticed a critical gap. Our customers were overwhelmed by marketing slogans and complex ingredient lists on skincare containers. Many struggled with acne, oiliness, and barrier damage aggravated by Siliguri's highly humid sub-tropical climate.
              </p>
              <p>
                We decided to take action. Rather than simply dispensing creams, we evolved. We launched a modern skincare focus, studying formulations, consulting clinical guidelines, and educating our neighborhood on active ingredients like **Niacinamide**, **Salicylic Acid (BHA)**, and **Ceramides**.
              </p>
              <p>
                Today, we combine this physical trust with a digital-first, content-driven approach. By using AI tools, we streamline content creation, design educational guides, and generate customized skin routines. We are building a modern skincare brand, driven by science, speed, and neighborhood roots.
              </p>
            </div>
          </div>

          {/* Core Stats Box */}
          <div className="md:col-span-5 bg-[#FAF9F6]/60 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <h3 className="text-base font-bold text-teal-950 uppercase tracking-wider">Core Brand Anchors</h3>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 mt-0.5 border border-teal-100">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Saktigarh Rooted</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Proudly serving Siliguri Ward 31 communities with high trust.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 mt-0.5 border border-teal-100">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Science-Backed Approach</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Focusing entirely on generic active chemical matches, never hype.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 mt-0.5 border border-teal-100">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">AI Workflow Integration</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Using technology to research, write, and customize digital care fast.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 font-mono flex items-center justify-between">
              <span>ESTABLISHED SAKTIGARH</span>
              <span className="text-teal-800 font-bold">100% REGIONAL OWNER</span>
            </div>
          </div>

        </div>
      </Section>

      {/* 3. Timeline / Roadmap Component */}
      <Section id="about-timeline" className="bg-[#FAF9F6]/30 border-b border-slate-200/60">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-lime-850 bg-lime-100 px-3 py-1 rounded">
            Our Journey
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light tracking-tight text-teal-950">
            Roadmap of Evolution
          </h2>
          <p className="text-sm text-slate-600 font-serif italic">
            Our progressive trajectory from physical healthcare logistics to global digital skincare wellness frameworks.
          </p>
        </div>

        {/* Roadmap Display */}
        <div className="max-w-4xl mx-auto relative pl-6 border-l-2 border-teal-200 space-y-12">
          {siteConfig.roadmap.map((step) => {
            const isCompleted = step.period === '2024' || step.period === '2025'; // simpler check
            const isCurrent = step.period === '2026';
            
            return (
              <div key={step.title} className="relative group">
                {/* Marker circle on line */}
                <span className={`absolute -left-10 top-0.5 h-7 w-7 rounded-full flex items-center justify-center transition-all ${
                  isCurrent ? 'bg-teal-100 border-2 border-teal-800 text-teal-800 scale-110 animate-pulse' :
                  isCompleted ? 'bg-teal-800 text-white shadow-xs' :
                  'bg-white border border-slate-300 text-slate-400'
                }`}>
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : <div className="h-1.5 w-1.5 rounded-full bg-current"></div>}
                </span>

                {/* Content Box */}
                <div className={`p-6 rounded-xl border transition-all ${
                  isCurrent 
                    ? 'bg-white border-teal-300 shadow-xs' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}>
                  <span className={`text-[10px] font-mono uppercase font-bold tracking-widest px-2 py-0.5 rounded ${
                    isCurrent ? 'bg-teal-50 text-teal-900' :
                    isCompleted ? 'bg-emerald-50 text-emerald-800' :
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {step.period} · {step.status}
                  </span>
                  
                  <h3 className="text-base font-bold text-teal-950 uppercase tracking-wider mt-2">
                    {step.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 font-sans">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 4. Values Section (Hiring / Work Culture Philosophy) */}
      <Section id="about-values" className="bg-white">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-lime-850 bg-lime-100 px-3 py-1 rounded">
            Our Values
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light tracking-tight text-teal-950">
            How We Build and Think
          </h2>
          <p className="text-sm text-slate-600 font-serif italic">
            These five culture anchors guide our team recruitment, decision-making speed, and commitment to skin education in North Bengal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {hiringPhilosophy.map((val) => (
            <div
              key={val.title}
              className="bg-[#FAF9F6]/40 border border-slate-200 rounded-xl p-6 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div className="space-y-3 font-sans">
                <div className="h-9 w-9 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-100">
                  <Compass className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-teal-950 uppercase tracking-wider">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

    </div>
  );
}
