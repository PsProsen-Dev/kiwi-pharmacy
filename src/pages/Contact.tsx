import React, { useState } from 'react';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import InteractiveMap from '../components/InteractiveMap';
import { siteConfig } from '../config/site';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Skincare Guidance');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const topics = [
    'Skincare Guidance',
    'Prescription Delivery',
    'Product Curation Ideas',
    'Brand Partnerships',
    'Careers / Application',
    'General Inquiry'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });

      if (!res.ok) {
        throw new Error("Could not process form. Please check your connection.");
      }

      const data = await res.json();
      if (data.success) {
        setSuccess(data.message);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        throw new Error("Form submission failed.");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact-page" className="animate-fadeIn">
      
      {/* 1. Header */}
      <PageHeader
        id="contact-header"
        title="Visit & Contact Us"
        subtitle="Stop by our physical storefront in Saktigarh, call our team, or send us an inquiry below."
        category="Contact Us"
      />

      {/* 2. Coordinates & Contact Card Split */}
      <Section id="contact-details-split" className="bg-white border-b border-gray-100">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Coordinates Block Left */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-full block w-fit mb-4">
                Our Coordinates
              </span>
              <h2 className="text-2xl font-sans font-semibold text-gray-900 tracking-tight">
                Visit the Pharmacy Storefront
              </h2>
              <p className="text-sm text-gray-600 mt-2 font-sans leading-relaxed">
                We are a dedicated local chemist and skin wellness partner located in Saktigarh, Siliguri, India. Drop by during opening hours for prescription collections or skin ingredient audits.
              </p>
            </div>

            {/* Structured Details Cards */}
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-xl border border-gray-100 bg-slate-50/50">
                <MapPin className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400 font-mono">Pharmacy Address</h4>
                  <p className="text-sm text-gray-800 leading-relaxed font-sans">
                    <strong>Saktigarh Main Road, Ward 31</strong><br />
                    Siliguri, West Bengal, India<br />
                    Pincode: 734005<br />
                    <span className="text-xs text-teal-700 font-semibold italic">({siteConfig.address.landmark})</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl border border-gray-100 bg-slate-50/50">
                <Clock className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400 font-mono">Opening Hours</h4>
                  <p className="text-sm text-gray-800 leading-relaxed font-sans">
                    <strong>{siteConfig.hours.days}</strong><br />
                    {siteConfig.hours.timing}<br />
                    <span className="text-xs text-red-600 italic">({siteConfig.hours.notice})</span>
                  </p>
                </div>
              </div>

              {/* Prominent Call Us CTA */}
              <div className="p-5 rounded-2xl border border-teal-200/60 bg-teal-50/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-teal-700 font-bold tracking-widest">IMMEDIATE CALL</span>
                  <h4 className="text-sm font-bold text-teal-950 font-sans">Speak to Saktigarh Chemist</h4>
                  <p className="text-xs text-teal-800 font-semibold font-mono">{siteConfig.phone}</p>
                </div>
                <a
                  id="contact-call-btn"
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  className="bg-teal-700 hover:bg-teal-800 text-white font-semibold py-2 px-4 rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  Call Pharmacy
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Block Right */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-2xs text-left">
              <h3 className="text-lg font-sans font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-4">
                Send an Inquiry Message
              </h3>

              {success && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 flex gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-sans">{success}</p>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-900 flex gap-3 text-sm">
                  <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-sans">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Your Name</label>
                    <input
                      type="text"
                      id="contact-name-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g., Rajesh Sen"
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-lg p-2.5 outline-hidden focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-gray-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      id="contact-email-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="e.g., rajesh@siliguri.com"
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-lg p-2.5 outline-hidden focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-gray-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Inquiry Topic</label>
                  <select
                    id="contact-topic-select"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 text-gray-700 rounded-lg p-2.5 outline-hidden focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                  >
                    {topics.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Your Message</label>
                  <textarea
                    id="contact-message-input"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={4}
                    placeholder="Describe your inquiry details..."
                    className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-lg p-2.5 outline-hidden focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-gray-800"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit-btn"
                  disabled={loading}
                  className="w-full sm:w-auto bg-teal-800 hover:bg-teal-900 text-white font-semibold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Clock className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Form
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </Section>

      {/* 3. Re-embedded Neighborhood Map for local discovery */}
      <Section id="contact-map-section" className="bg-slate-50/50">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <h2 className="text-2xl font-sans font-semibold text-gray-950 tracking-tight">
            Find Us in Siliguri
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            Use our local interactive neighborhood matrix to map our coordinates with Saktigarh landmarks.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <InteractiveMap />
        </div>
      </Section>

    </div>
  );
}
