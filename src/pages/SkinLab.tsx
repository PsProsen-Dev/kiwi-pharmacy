import { useState } from 'react';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import AISkincareHelper from '../components/AISkincareHelper';
import { siteConfig } from '../config/site';
import { Sparkles, Video, BookOpen, Brain, Clock, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';

export default function SkinLab() {
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(null);

  const toggleGuide = (id: string) => {
    if (expandedGuideId === id) {
      setExpandedGuideId(null);
    } else {
      setExpandedGuideId(id);
    }
  };

  const workflowItems = [
    {
      title: "Content Brainstorming",
      description: "We use generative AI to cluster common neighborhood skincare questions (e.g., 'How to treat summer sweat irritation?') into easy educational outlines."
    },
    {
      title: "Scientific Scriptwriting",
      description: "AI assists our chemists in drafting scientifically accurate, jargon-free video scripts for our Reels, explaining barrier biology clearly."
    },
    {
      title: "Educational Personalization",
      description: "Our interactive tools allow customers to match complex scientific ingredients like Ceramides or BHAs instantly to their unique skin concerns."
    }
  ];

  return (
    <div id="skin-lab-page" className="animate-fadeIn">
      
      {/* 1. Header */}
      <PageHeader
        id="skin-lab-header"
        title="The Skin Lab & AI Workflows"
        subtitle="Exploring the intersection of skin health education, generative content, and AI-assisted workflow experiments."
        category="Skin Lab"
      />

      {/* 2. Interactive AI Assistant Centerpiece */}
      <Section id="skin-lab-assistant-section" className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-medium tracking-tight text-gray-950">
            AI-Assisted Ingredient Matcher
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            Experiment with our custom chemical matrix tool. Select your skin parameters to generate a customized, climate-aware skin education outline.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <AISkincareHelper />
        </div>
      </Section>

      {/* 3. "Content we create" & "AI-assisted Workflows" Split */}
      <Section id="skin-lab-methodology" className="bg-slate-50/50 border-b border-gray-100">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Content We Create */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-teal-800 bg-teal-50 border border-teal-100 py-1 px-3 rounded-full text-xs font-semibold w-fit">
              <Video className="h-3.5 w-3.5" />
              <span>Digital Education Formats</span>
            </div>
            <h2 className="text-2xl font-sans font-semibold text-gray-900 tracking-tight">
              Educational Media We Create
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed font-sans">
              To build a modern skincare brand, we prioritize transparent science over marketing hype. We actively create:
            </p>

            <ul className="space-y-4">
              <li className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                <h4 className="text-sm font-semibold text-gray-900 font-sans">🔬 Formulation Breakdown Videos</h4>
                <p className="text-xs text-gray-500 font-sans mt-1">Short-form Reels translating scientific papers on Niacinamide or Ceramides into simple, 60-second skincare routines.</p>
              </li>
              <li className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                <h4 className="text-sm font-semibold text-gray-900 font-sans">📖 Biological Skincare Stories</h4>
                <p className="text-xs text-gray-500 font-sans mt-1">Conceptual illustrations showing how skin barrier hydration cycles work, without utilizing misleading clinical marketing before/after photography.</p>
              </li>
              <li className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                <h4 className="text-sm font-semibold text-gray-900 font-sans">🧴 Chemistry-Focused Product Audits</h4>
                <p className="text-xs text-gray-500 font-sans mt-1">Detailed text guides mapping over-the-counter formulas directly to generic scientific equivalents to protect your budget.</p>
              </li>
            </ul>
          </div>

          {/* AI-Assisted Workflows */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-teal-800 bg-teal-50 border border-teal-100 py-1 px-3 rounded-full text-xs font-semibold w-fit">
              <Brain className="h-3.5 w-3.5" />
              <span>AI Engineering Workflows</span>
            </div>
            <h2 className="text-2xl font-sans font-semibold text-gray-900 tracking-tight">
              How AI Accelerates Our Care
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed font-sans">
              We operate as a high-velocity, digital-first team. Generative AI allows us to execute skin education faster and scale our personalized guides.
            </p>

            <div className="space-y-4">
              {workflowItems.map((item) => (
                <div key={item.title} className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                  <h4 className="text-sm font-semibold text-gray-900 font-sans">🤖 {item.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans mt-1">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200/60 rounded-xl p-4 flex gap-3 text-amber-900">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Strict Clinical Guardrails</h4>
                <p className="text-[11px] leading-relaxed font-sans mt-0.5">
                  AI tools help brainstorm ideas, edit scripts, and structure ingredient databases. **We never use AI for clinical medical diagnosis or treatment prescribing.** All healthcare outputs remain subject to verified pharmacist guidelines.
                </p>
              </div>
            </div>
          </div>

        </div>
      </Section>

      {/* 4. Skincare Guides Grid (MDX Simulation) */}
      <Section id="skin-lab-guides" className="bg-white">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
            Knowledge Base
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-medium tracking-tight text-gray-900">
            Skincare Curation Library
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            Read our verified ingredient guides written by our in-house chemists. Click any guide to read the full formulation analysis.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {siteConfig.guides.map((guide) => {
            const isExpanded = expandedGuideId === guide.id;
            
            return (
              <div
                key={guide.id}
                id={`guide-card-${guide.id}`}
                className={`bg-gray-50 border rounded-2xl p-5 hover:bg-white transition-all duration-300 h-fit ${
                  isExpanded ? 'border-teal-200 ring-2 ring-teal-50 md:col-span-3' : 'border-gray-100 shadow-2xs'
                }`}
              >
                <div className="flex justify-between items-start gap-4 mb-3">
                  <span className="text-[10px] font-mono uppercase bg-teal-50 text-teal-800 px-2.5 py-0.5 rounded-md border border-teal-100 font-semibold">
                    {guide.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-mono">
                    <Clock className="h-3 w-3" />
                    <span>{guide.readTime}</span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-sans font-semibold text-gray-900 mb-2">
                  {guide.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans mb-4">
                  {guide.excerpt}
                </p>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-700 leading-relaxed font-sans whitespace-pre-wrap animate-fadeIn bg-slate-50/50 p-4 rounded-xl border border-gray-100">
                    {/* Render basic markdown bold styling in details */}
                    {guide.content.split('\n').map((para, i) => {
                      if (para.trim().startsWith('1.') || para.trim().startsWith('*')) {
                        return <p key={i} className="mb-2 font-sans text-xs sm:text-sm pl-4 list-item">{para}</p>;
                      }
                      return <p key={i} className="mb-3 font-sans text-xs sm:text-sm leading-relaxed">{para}</p>;
                    })}
                  </div>
                )}

                <button
                  onClick={() => toggleGuide(guide.id)}
                  id={`guide-toggle-${guide.id}`}
                  className="mt-2 text-xs font-semibold text-teal-800 uppercase tracking-wider flex items-center gap-1 hover:text-teal-950 focus:outline-hidden"
                >
                  {isExpanded ? (
                    <>
                      <span>Collapse analysis</span>
                      <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <span>Read formulation analysis</span>
                      <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </Section>

    </div>
  );
}
