import { motion } from 'motion/react';
import { useNavigation } from '../components/Navigation';
import Section from '../components/Section';
import { Pill, Shield, Sparkles, BookOpen, Clock, Users, Database, Globe, ArrowRight, Zap, Target, BookMarked, HelpCircle } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Home() {
  const { navigate } = useNavigation();

  return (
    <div id="home-page" className="animate-fadeIn">
      
      {/* 1. Hero Section */}
      <Section id="home-hero" className="bg-[#FAF9F6] pt-12 md:pt-16 pb-20 md:pb-28 border-b border-slate-200/60">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-lime-100 text-lime-800 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded"
            >
              <Sparkles className="h-3 w-3 text-lime-700" />
              <span>Saktigarh, Siliguri — India</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-teal-950 leading-[1.1]"
              >
                Building a modern, <span className="font-serif italic text-teal-900 font-semibold">skincare-first</span> pharmacy in Siliguri.
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-serif italic"
              >
                Kiwi Pharmacy is your Saktigarh neighbourhood chemist combined with an AI-assisted skin studio. We curate science-backed products and formulate tailored ingredient advice to help you care for your skin.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 sm:items-center"
            >
              <button
                id="hero-cta-visit"
                onClick={() => navigate('/contact')}
                className="bg-teal-950 hover:bg-teal-900 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-all text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                Visit Saktigarh Pharmacy
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                id="hero-cta-skincare"
                onClick={() => navigate('/skin-lab')}
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold py-3 px-6 rounded-full transition-all text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
              >
                Explore Skin Assistant
                <Sparkles className="h-3.5 w-3.5 text-teal-700" />
              </button>
            </motion.div>
          </div>

          {/* Hero Right Graphic / Abstract Visual Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full max-w-sm aspect-square relative rounded-2xl bg-white border border-slate-200 p-8 shadow-md flex flex-col justify-between overflow-hidden group"
            >
              {/* Nested abstract layout matching Editorial mockup style */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-lime-50 rounded-bl-full border-l border-b border-slate-100 flex items-center justify-center">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-lime-300 rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* Top watermark */}
              <div className="flex flex-col justify-between items-start relative z-10 max-w-[60%]">
                <div className="bg-[#FAF9F6] rounded-full px-3 py-1.5 border border-slate-200 flex items-center gap-1.5 mb-4">
                  <Pill className="h-4 w-4 text-emerald-700 shrink-0" />
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-emerald-800">Licensed</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">EST. 2024</span>
                  <span className="text-xs font-bold text-teal-950 uppercase">SAKTIGARH, WB</span>
                </div>
              </div>

              {/* Middle dynamic badge */}
              <div className="bg-[#FAF9F6] rounded-xl p-5 shadow-xs border border-slate-200 relative z-10 transform -rotate-1 hover:rotate-0 transition-all duration-300 mt-6">
                <div className="flex items-center gap-2 text-teal-900 text-xs font-bold uppercase tracking-wide mb-1.5">
                  <Shield className="h-4 w-4" />
                  <span>Licensed Chemist</span>
                </div>
                <h4 className="text-teal-950 font-serif italic text-sm leading-tight mt-1">
                  100% Genuine Prescription Fulfillment & Active Skincare Curation
                </h4>
              </div>

              {/* Bottom footer bar */}
              <div className="flex items-end justify-between relative z-10 text-slate-800">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Local Integrity</span>
                  <h5 className="text-xs font-bold text-teal-950">Siliguri, India</h5>
                </div>
                <span className="text-[10px] font-semibold font-mono bg-slate-100 px-2 py-1 rounded border border-slate-200 uppercase text-slate-600">
                  Kiwi Care
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </Section>

      {/* 2. Quick Stats Band */}
      <section id="home-stats-band" className="bg-white text-slate-800 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 text-center font-sans">
            
            {/* Stat 1 */}
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-emerald-800">
                <Users className="h-4 w-4 text-emerald-700" />
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-emerald-800">Local Community</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-light text-teal-950">12,000+ Customers</h3>
              <p className="text-xs text-slate-500">Empathetic medicine & beauty consultations in Saktigarh</p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2 border-y border-slate-100 sm:border-y-0 sm:border-x sm:border-slate-200/80 py-6 sm:py-0">
              <div className="flex items-center justify-center gap-2 text-emerald-800">
                <Database className="h-4 w-4 text-emerald-700" />
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-emerald-800">Skin Curation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-light text-teal-950">50+ Active Ingredients</h3>
              <p className="text-xs text-slate-500">Formulated from clinical research & dermatological standards</p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-emerald-800">
                <Globe className="h-4 w-4 text-emerald-700" />
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-emerald-800">Innovation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-light text-teal-950">AI-Assisted Workflows</h3>
              <p className="text-xs text-slate-500">Instant, personalized skincare ingredient consultations</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Why Kiwi Pharmacy - 3 Pillars */}
      <Section id="home-why-kiwi" className="bg-white border-b border-slate-200/60">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-lime-850 bg-lime-100 px-3 py-1 rounded">
            Our Purpose
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-teal-950">
            A New Standard for Your Skin and Health Care
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-serif italic">
            We are redefining what a neighbourhood pharmacy represents. Not just a vendor of medicine boxes, but a true center of skin science and digital care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Pillar 1 */}
          <div className="bg-[#FAF9F6]/50 border border-slate-200 rounded-2xl p-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <div className="h-10 w-10 rounded-full bg-teal-50 text-teal-800 flex items-center justify-center mb-6 border border-teal-100">
              <Pill className="h-5 w-5 text-teal-700" />
            </div>
            <h3 className="text-base font-bold text-teal-950 uppercase tracking-wider mb-3">
              Trusted Chemist
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Get direct access to genuine, reliable pharmaceutical products, prescription medicines, and wellness essentials with guidance you can trust in Saktigarh.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-[#FAF9F6]/50 border border-slate-200 rounded-2xl p-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-850 flex items-center justify-center mb-6 border border-emerald-100">
              <Shield className="h-5 w-5 text-emerald-700" />
            </div>
            <h3 className="text-base font-bold text-teal-950 uppercase tracking-wider mb-3">
              Skincare Studio
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Say goodbye to beauty counter generic claims. We offer curated dermo-skincare formulations, targeted active ingredients, and gentle skin-barrier support.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-[#FAF9F6]/50 border border-slate-200 rounded-2xl p-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <div className="h-10 w-10 rounded-full bg-lime-100 text-lime-900 flex items-center justify-center mb-6 border border-lime-200">
              <Sparkles className="h-5 w-5 text-lime-700" />
            </div>
            <h3 className="text-base font-bold text-teal-950 uppercase tracking-wider mb-3">
              AI-Powered Digital Care
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We translate skin sciences into simple guides, video lessons, and interactive ingredient tools (like our AI Skin Assistant) to simplify your skincare journey.
            </p>
          </div>

        </div>
      </Section>

      {/* 4. "What We Believe" Culture Section */}
      <Section id="home-beliefs" className="bg-[#FAF9F6]/30 border-b border-slate-200/60">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Beliefs Intro */}
          <div className="lg:col-span-4 text-left space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-teal-800 uppercase font-bold block">
              OUR INTERNAL BIAS
            </span>
            <h2 className="text-3xl font-serif font-light tracking-tight text-teal-950">
              The Kiwi Pharmacy Builder Culture
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-serif italic">
              To transform skin wellness, we hold ourselves to a standard of exceptional engineering, consistency, and local ownership. This is our operational heartbeat.
            </p>
            <div className="pt-2">
              <button
                id="beliefs-cta-careers"
                onClick={() => navigate('/careers')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-900 uppercase tracking-wider hover:text-teal-950 cursor-pointer"
              >
                Join our brand-building journey
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Beliefs 2x2 Grid */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-6">
              {siteConfig.values.map((val, idx) => (
                <div
                  key={val.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-[10px] font-bold font-mono">
                      0{idx + 1}
                    </div>
                    <h3 className="text-sm font-bold text-teal-950 uppercase tracking-wider">
                      {val.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Section>

      {/* 5. Skincare Assistant Promo Callout */}
      <Section id="home-promo" className="bg-white">
        <div className="bg-teal-950 text-white rounded-2xl p-8 md:p-12 shadow-lg relative overflow-hidden border border-teal-900">
          {/* Background circles decoration */}
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/5 blur-2xl"></div>
          
          <div className="max-w-2xl text-left space-y-6 relative z-10">
            <span className="text-[10px] font-mono tracking-widest text-lime-400 uppercase font-bold block">
              [INTERACTIVE TOOL]
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-white">
              Curious about your skin's perfect ingredient match?
            </h2>
            <p className="text-teal-100/90 text-sm sm:text-base leading-relaxed font-serif italic">
              Try our AI-Assisted Skincare Assistant. Enter your skin type and concerns, and receive an instant, science-backed educational blueprint of essential actives suited for our local humid environment.
            </p>
            <div>
              <button
                id="promo-cta-assistant"
                onClick={() => navigate('/skin-lab')}
                className="bg-lime-400 hover:bg-lime-300 text-teal-950 font-bold py-3 px-6 rounded-full transition-all text-xs uppercase tracking-wider shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                Launch Skincare Helper
                <Sparkles className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </Section>

    </div>
  );
}
