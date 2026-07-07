import { motion } from 'motion/react';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import { Pill, Shield, Activity, HelpCircle, CheckCircle, Sparkles, BookOpen, Clock, Phone, ArrowRight, UserCheck } from 'lucide-react';
import { useNavigation } from '../components/Navigation';

export default function Services() {
  const { navigate } = useNavigation();

  const pharmacyServices = [
    {
      title: "Prescription Fulfillment",
      description: "Careful, accurate dispensing of prescription medications. We stock authentic, temperature-regulated inventory from verified distributors."
    },
    {
      title: "Over-the-Counter Essentials",
      description: "A trusted selection of standard fever reducers, cough remedies, digestive support, and everyday pain relievers."
    },
    {
      title: "Clinical Medicine Guidance",
      description: "Our in-house chemists explain your specific dosage timelines, warning flags, food pairings, and correct storage methods."
    },
    {
      title: "Local Delivery Logistics",
      description: "Rapid delivery of emergency healthcare supplies to families around the Saktigarh and surrounding Siliguri zones."
    }
  ];

  const skincareServices = [
    {
      title: "Dermo-Skincare Selection",
      description: "Curation of gentle cleansers, ceramide-rich barrier creams, and advanced sunscreens designed for high-humidity climates."
    },
    {
      title: "Ingredient-Matching Counsel",
      description: "We help you match the right generic concentrations of Niacinamide, Salicylic Acid (BHA), or Vitamin C to your specific skin concerns."
    },
    {
      title: "Anti-Congestion Routines",
      description: "Customized frameworks to tackle tropical congestion, monsoon breakouts, and excess sebum without dehydrating your skin barrier."
    },
    {
      title: "Routine Simplification Guide",
      description: "We strip away multi-step marketing routines and structure simple, cost-effective 3-step programs: Cleanse, Moisturize, Protect."
    }
  ];

  return (
    <div id="services-page" className="animate-fadeIn">
      
      {/* 1. Header */}
      <PageHeader
        id="services-header"
        title="Pharmacy & Skincare Services"
        subtitle="Bridging the gap between reliable local pharmaceutical care and science-backed, active skincare guidance."
        category="Our Services"
      />

      {/* 2. Split Services Layout */}
      <Section id="services-grid" className="bg-white border-b border-gray-100">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Column 1: Pharmacy Services */}
          <div className="space-y-8">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[10px] font-mono tracking-widest text-teal-700 uppercase font-bold block mb-1">
                TRADITIONAL HEALTH
              </span>
              <h2 className="text-2xl font-sans font-semibold text-gray-950 flex items-center gap-2">
                <Pill className="h-6 w-6 text-teal-700" />
                Pharmacy & Care Services
              </h2>
              <p className="text-sm text-gray-600 mt-2 font-sans">
                Your reliable chemist in Ward 31, Siliguri. Providing authentic prescription medicines and essential first-aid supplies.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {pharmacyServices.map((service) => (
                <div
                  key={service.title}
                  className="bg-gray-50 border border-gray-100 rounded-xl p-5 hover:border-teal-100 transition-all space-y-2"
                >
                  <h3 className="text-sm font-semibold text-gray-900 font-sans">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Skincare & Wellness */}
          <div className="space-y-8">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[10px] font-mono tracking-widest text-emerald-700 uppercase font-bold block mb-1">
                DERMATOLOGY INSPIRED
              </span>
              <h2 className="text-2xl font-sans font-semibold text-gray-950 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-emerald-700" />
                Skincare & Skin Lab
              </h2>
              <p className="text-sm text-gray-600 mt-2 font-sans">
                Science-backed skin health guidance. Cutting through the fluff to optimize your barrier against local climate stressors.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {skincareServices.map((service) => (
                <div
                  key={service.title}
                  className="bg-gray-50 border border-gray-100 rounded-xl p-5 hover:border-emerald-100 transition-all space-y-2"
                >
                  <h3 className="text-sm font-semibold text-gray-900 font-sans">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Section>

      {/* 3. "How we work with you" 3-step Flow */}
      <Section id="services-flow" className="bg-slate-50/50 border-b border-gray-100">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
            The Experience
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-medium tracking-tight text-gray-900">
            How We Work With You
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            Our three-step process designed to simplify wellness decisions, from initial consultation to continuous learning.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gray-200 z-0"></div>

          {/* Step 1 */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-2xs relative z-10 space-y-4">
            <div className="mx-auto h-12 w-12 rounded-full bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center font-bold font-mono">
              01
            </div>
            <h3 className="text-base font-sans font-semibold text-gray-950">
              Understand Your Needs
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
              Visit our pharmacy in Saktigarh or call us. We listen to your symptoms, prescription schedules, or current skin concerns carefully.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-2xs relative z-10 space-y-4">
            <div className="mx-auto h-12 w-12 rounded-full bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center font-bold font-mono">
              02
            </div>
            <h3 className="text-base font-sans font-semibold text-gray-950">
              Guide & Recommend
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
              We guide you through options. Instead of promoting expensive brands, we explain the active ingredients and safe chemical matches.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-2xs relative z-10 space-y-4">
            <div className="mx-auto h-12 w-12 rounded-full bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center font-bold font-mono">
              03
            </div>
            <h3 className="text-base font-sans font-semibold text-gray-950">
              Follow-Up & Content
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
              Stay supported through our digital content, educational video shorts, and instant routines generated by our AI Skin Assistant.
            </p>
          </div>

        </div>
      </Section>

      {/* 4. Contact / Booking CTA */}
      <Section id="services-cta" className="bg-white">
        <div className="bg-teal-950 text-white rounded-3xl p-8 md:p-12 shadow-md flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-3 text-left">
            <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 font-bold block">
              GET IN TOUCH
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-semibold tracking-tight">
              Need direct help or prescription fulfillment?
            </h3>
            <p className="text-gray-300 text-sm max-w-xl font-sans">
              Our registered pharmacists are available in-store to answer your health questions, guide your skincare product matching, or coordinate deliveries.
            </p>
          </div>
          <button
            id="services-cta-call"
            onClick={() => navigate('/contact')}
            className="shrink-0 bg-white hover:bg-gray-100 text-teal-950 font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider shadow-md flex items-center gap-2"
          >
            Visit or Call Us
            <ArrowRight className="h-4 w-4 text-teal-700" />
          </button>
        </div>
      </Section>

    </div>
  );
}
