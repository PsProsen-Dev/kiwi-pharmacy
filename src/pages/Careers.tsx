import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import { siteConfig } from '../config/site';
import { ArrowRight, Flame, Target, Compass, Zap, HelpCircle, Mail } from 'lucide-react';

export default function Careers() {
  const applicationQuestions = [
    "Tell us in 3 simple sentences: Why do you want to build a modern skincare brand specifically from Siliguri?",
    "Which 2 Indian or global skincare brands do you admire most from an educational standpoint, and why?",
    "Share 3 creative, low-budget ideas to introduce scientific skin barrier concepts to families in Saktigarh.",
    "Show us something you built, scripted, or figured out entirely from scratch without an instruction manual."
  ];

  return (
    <div id="careers-page" className="animate-fadeIn">
      
      {/* 1. Header */}
      <PageHeader
        id="careers-header"
        title="Join the Brand-Building Journey"
        subtitle="Help us build a modern, science-backed skin wellness brand from Siliguri. No playbooks, absolute ownership, fast execution."
        category="Careers"
      />

      {/* 2. Ideal Candidate Persona Description */}
      <Section id="careers-ideal-candidate" className="bg-white border-b border-gray-100">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
            Who We Hire
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-medium tracking-tight text-gray-950">
            Who Excels at Kiwi Pharmacy
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
            We are not a traditional, slow-moving retail setup. We are a small, experimental group of builders. We look for individuals who demonstrate ownership over task lists and execute daily with relentless consistency.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Persona 1 */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 font-sans">Fast Learners</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              You absorb clinical journals, master AI prompting tools, and understand skin anatomy at rapid speed. You love expanding your baseline knowledge.
            </p>
          </div>

          {/* Persona 2 */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 font-sans">Absolute Owners</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              You do not wait to be assigned a task. You see friction in the store, a typo in a script, or a shipping delay, and you solve it immediately.
            </p>
          </div>

          {/* Persona 3 */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Flame className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 font-sans">Consistent Executors</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              You understand that building brand trust takes time. You show up with high energy every single morning, executing the daily operations without fail.
            </p>
          </div>

          {/* Persona 4 */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 font-sans">Figure-It-Out Mindset</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              There are no training binders or strict manuals. You excel when dropped in ambiguous scenarios, structuring pathways and organizing results yourself.
            </p>
          </div>

        </div>
      </Section>

      {/* 3. Open Roles Grid */}
      <Section id="careers-roles" className="bg-slate-50/50 border-b border-gray-100">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
            Active Roles
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-medium tracking-tight text-gray-900">
            Join the Founding Team
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            These are our current focus roles. We are seeking local or remote talent who care about building the future of skin wellness.
          </p>
        </div>

        {/* Roles List */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {siteConfig.careers.map((role) => (
            <div
              key={role.id}
              id={`role-card-${role.id}`}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-2xs hover:shadow-xs hover:border-teal-100 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div>
                  <span className="text-[9px] font-mono uppercase bg-teal-50 text-teal-800 border border-teal-100 px-2.5 py-0.5 rounded font-semibold">
                    {role.type}
                  </span>
                  <h3 className="text-base sm:text-lg font-sans font-semibold text-gray-950 mt-2">
                    {role.title}
                  </h3>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-sans">
                  {role.description}
                </p>

                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-mono uppercase text-gray-400 font-bold tracking-wider">Role Requirements</h4>
                  <ul className="space-y-1.5">
                    {role.requirements.map((req, i) => (
                      <li key={i} className="text-xs text-gray-700 font-sans flex items-start gap-1.5">
                        <span className="text-teal-600 shrink-0 mt-0.5">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. How To Apply & Candidate Questionnaire */}
      <Section id="careers-apply-section" className="bg-white">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* How to Apply Guidelines */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="flex items-center gap-2 text-teal-800 bg-teal-50 border border-teal-100 py-1 px-3 rounded-full text-xs font-semibold w-fit">
              <Mail className="h-3.5 w-3.5" />
              <span>Direct Inquiries</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-sans font-semibold text-gray-950 tracking-tight">
              How to Apply for Roles
            </h2>
            
            <div className="text-gray-600 text-sm leading-relaxed space-y-4 font-sans">
              <p>
                We do not request long, generic cover letters or sterile corporate CVs. Instead, we want to see how you formulate ideas, examine brands, and solve problems.
              </p>
              <p>
                Please email us at <strong className="text-teal-800 font-semibold">{siteConfig.email}</strong>. Write a short, authentic note answering the questions on the right. Include your resume, links to things you have built or written, and any relevant social handles.
              </p>
              <p className="text-xs text-gray-400 font-sans italic border-l-2 border-gray-200 pl-3">
                *Note: All team roles require direct coordination with our physical Saktigarh, Siliguri operational pharmacy setup when launching in-store activations.*
              </p>
            </div>
          </div>

          {/* Candidates Questionnaire Card */}
          <div className="lg:col-span-6 bg-slate-50 border border-gray-100 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-gray-200 pb-3 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-teal-700" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-950 font-mono">
                Candidate Questionnaire
              </h3>
            </div>

            <div className="space-y-4 text-left">
              {applicationQuestions.map((q, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                  <span className="text-[10px] font-mono text-teal-700 font-bold uppercase tracking-wider block mb-1">
                    Question 0{idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm font-sans text-gray-800 font-medium leading-relaxed">
                    {q}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 text-center">
              <p className="text-xs text-gray-500 font-sans">
                Submit replies directly to: <a href={`mailto:${siteConfig.email}`} className="text-teal-700 font-bold hover:underline">{siteConfig.email}</a>
              </p>
            </div>
          </div>

        </div>
      </Section>

    </div>
  );
}
