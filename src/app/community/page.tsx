"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { motion } from "framer-motion";
import { MapPin, MessagesSquare, CalendarHeart, RadioReceiver } from "lucide-react";

const engagements = [
  {
    icon: <MessagesSquare className="w-6 h-6" />,
    title: "In-store Conversations",
    desc: "Taking the time to explain your prescriptions and skincare routines when you visit us.",
  },
  {
    icon: <CalendarHeart className="w-6 h-6" />,
    title: "Local Skin Awareness",
    desc: "Hosting community days focused on sun protection and basic skin health education.",
  },
  {
    icon: <RadioReceiver className="w-6 h-6" />,
    title: "Online Q&A Sessions",
    desc: "Digital sessions where we answer your most pressing skincare and wellness questions.",
  }
];

export default function CommunityPage() {
  return (
    <main>
      <PageHeader 
        label="Our Community"
        title={
          <>
            Rooted in <em className="text-kiwi-500">Saktigarh.</em>
          </>
        }
        description="We are more than just a storefront. We are a part of the Siliguri community, dedicated to serving local families and young adults who care about their health and skin."
      />

      <Section bg="white">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="order-2 lg:order-1 relative aspect-square max-h-[500px] bg-sage-50 rounded-3xl overflow-hidden flex items-center justify-center border border-sage-100">
            {/* Conceptual Map/Illustration Area */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4bb98f 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
            <div className="relative z-10 flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-white shadow-xl rounded-full flex items-center justify-center text-kiwi-600 mb-4 animate-bounce">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display font-bold text-gray-900">Saktigarh, Siliguri</h3>
              <p className="text-sm text-gray-600 font-medium">West Bengal, India</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
              Why our neighbourhood matters
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed mb-10">
              <p>
                Saktigarh isn't just where our pharmacy is located; it's where our story began. We serve families who have trusted us for their daily healthcare needs, and young adults looking for reliable, science-backed skincare advice.
              </p>
              <p>
                By staying local, we understand the specific needs of our community—from the impact of Siliguri's climate on skin health to the accessibility of authentic dermatological products. We believe that world-class pharmacy standards and skincare education should be available right here in our neighbourhood.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-6">How we engage</h3>
            <div className="space-y-6">
              {engagements.map((item, i) => (
                <motion.div 
                  key={item.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-12 h-12 bg-kiwi-50 text-kiwi-600 rounded-full flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </Section>
    </main>
  );
}
