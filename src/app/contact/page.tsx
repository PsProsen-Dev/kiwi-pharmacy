"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email address"),
  topic: z.string().min(1, "Please select a topic"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Contact form:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <main>
      <PageHeader 
        label="Contact Us"
        title={
          <>
            Let's <em className="text-kiwi-500">connect.</em>
          </>
        }
        description="Whether you need prescription guidance, skincare advice, or want to join our team—we are here to help."
      />

      <Section bg="white">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Visit Us Info */}
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-8">
              Visit the Pharmacy
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-kiwi-50 text-kiwi-600 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Address</h3>
                  <p className="text-gray-600 whitespace-pre-line leading-relaxed mb-2">
                    {siteConfig.address}
                  </p>
                  <p className="text-sm text-gray-500 italic">
                    (Landmark: Near the main Saktigarh market intersection)
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-kiwi-50 text-kiwi-600 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Call Us</h3>
                  <a href={`tel:${siteConfig.phone}`} className="text-kiwi-600 font-bold hover:underline">
                    {siteConfig.phone}
                  </a>
                  <p className="text-sm text-gray-500 mt-1">Available during pharmacy hours</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-kiwi-50 text-kiwi-600 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Example Timings</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li className="flex justify-between w-48"><span>Mon – Sat:</span> <span>9:00 AM – 8:00 PM</span></li>
                    <li className="flex justify-between w-48"><span>Sunday:</span> <span className="text-gray-400">Closed</span></li>
                  </ul>
                  <p className="text-xs text-gray-400 mt-2">* Timings are subject to change</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-sage-50 p-8 lg:p-10 rounded-3xl border border-sage-100">
            <div className="flex items-center gap-3 mb-8">
              <Mail className="w-6 h-6 text-kiwi-600" />
              <h2 className="text-2xl font-display font-bold text-gray-900">Send a message</h2>
            </div>

            {isSuccess ? (
              <motion.div 
                className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-2xl text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
                  ✓
                </div>
                <h3 className="font-bold mb-1">Message Sent!</h3>
                <p className="text-sm text-green-700">We'll get back to you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Name</label>
                  <input
                    {...register("name")}
                    type="text"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-kiwi-500/20 focus:border-kiwi-500 transition-all"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                  <input
                    {...register("email")}
                    type="email"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-kiwi-500/20 focus:border-kiwi-500 transition-all"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Topic</label>
                  <select
                    {...register("topic")}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-kiwi-500/20 focus:border-kiwi-500 transition-all appearance-none"
                  >
                    <option value="">Select a topic...</option>
                    <option value="skincare">Skincare Consultation</option>
                    <option value="pharmacy">Pharmacy / Prescriptions</option>
                    <option value="careers">Careers / Join the team</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.topic && <p className="text-red-500 text-xs mt-1">{errors.topic.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-kiwi-500/20 focus:border-kiwi-500 transition-all resize-none"
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-kiwi-600 hover:bg-kiwi-700 text-white font-bold rounded-xl shadow-kiwi transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
          
        </div>
      </Section>
    </main>
  );
}
