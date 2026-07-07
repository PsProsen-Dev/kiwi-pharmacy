import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import InteractiveMap from '../components/InteractiveMap';
import { Heart, CheckCircle2, MapPin, Smile, MessageSquareShare } from 'lucide-react';

export default function Community() {
  const engagementModes = [
    {
      title: "Approachable In-Store Consultations",
      description: "We don't believe in rushed sales. Pop in for a cup of tea on Saktigarh Main Road, bring your current skincare products, and we'll audit the formulations together for free."
    },
    {
      title: "Local Skin Education Days (Conceptual)",
      description: "We organize local skin awareness tables in cooperation with local schools, teaching teenagers skin hygiene basics, sebum regulation, and active sun defense protocols."
    },
    {
      title: "Interactive WhatsApp Q&A Channels",
      description: "Get daily over-the-counter advice. Send your skin barrier queries to our store WhatsApp line, and our chemists will reply with active matching suggestions."
    }
  ];

  return (
    <div id="community-page" className="animate-fadeIn">
      
      {/* 1. Header */}
      <PageHeader
        id="community-header"
        title="Our Neighborhood & Community"
        subtitle="Serving local families, building active skincare trust, and strengthening healthcare connection in Saktigarh, Siliguri."
        category="Local Community"
      />

      {/* 2. Map Section Centerpiece */}
      <Section id="community-map-section" className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
            Our Neighborhood
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-medium tracking-tight text-gray-950">
            Interactive Neighborhood Matrix
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            Saktigarh (Ward 31) is the commercial heartbeat of local Siliguri families. See where we operate, learn about our local landmarks, and explore our community footprint.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <InteractiveMap />
        </div>
      </Section>

      {/* 3. "Why Our Neighbourhood Matters" Narrative */}
      <Section id="community-narrative" className="bg-slate-50/50 border-b border-gray-100">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Narrative Text */}
          <div className="space-y-6 text-left">
            <div className="flex items-center gap-2 text-teal-800 bg-teal-50 border border-teal-100 py-1 px-3 rounded-full text-xs font-semibold w-fit">
              <Heart className="h-3.5 w-3.5 text-teal-600" />
              <span>Saktigarh Focus</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-sans font-semibold text-gray-950 tracking-tight leading-snug">
              Why Our Local Neighborhood Matters to Us
            </h2>
            <div className="text-gray-600 text-sm sm:text-base leading-relaxed space-y-4 font-sans">
              <p>
                Siliguri is the gateway to North Bengal and Northeast India. Saktigarh, in particular, is a warm, tightly knit neighborhood of families, students, and hard-working professionals. Our community represents a unique local ecosystem where trust is traditional, yet young adults are highly eager to learn about modern scientific trends.
              </p>
              <p>
                Many healthcare and beauty platforms ignore regional sub-tropical climates when shipping heavy oil formulas or prescribing generic routines. Saktigarh residents deal with highly humid summers, intense monsoon downpours, and brief dry winters. Skin barriers require unique, specialized active ingredient pairings.
              </p>
              <p>
                We believe health and skincare shouldn't be expensive privileges. By serving our Saktigarh neighbors first, we maintain absolute accountability. Every guide we publish, every product we select, and every AI model we experiment with is targeted directly at simplifying the daily lives of families in Siliguri.
              </p>
            </div>
          </div>

          {/* Engagement Checklist Card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 space-y-6 shadow-2xs">
            <div className="flex items-center gap-2 text-gray-900 font-semibold text-base border-b border-gray-100 pb-4">
              <Smile className="h-5 w-5 text-teal-700" />
              <h3>How We Actively Engage</h3>
            </div>

            <div className="space-y-5">
              {engagementModes.map((mode) => (
                <div key={mode.title} className="flex gap-3">
                  <div className="h-5 w-5 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 mt-0.5 border border-teal-100">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-gray-900 font-sans">
                      {mode.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans">
                      {mode.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-teal-50/50 rounded-xl p-4 text-xs font-sans text-teal-800 leading-relaxed flex items-center gap-2.5">
              <MessageSquareShare className="h-5 w-5 text-teal-700 shrink-0" />
              <span><strong>Have a local initiative idea?</strong> We'd love to collaborate on community first-aid or skin health drives in Ward 31. Drop us an email.</span>
            </div>
          </div>

        </div>
      </Section>

    </div>
  );
}
