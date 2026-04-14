"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, CalendarDays, Send, CheckCircle2, MapPin } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-elev8-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-elev8-blue/30 bg-elev8-blue/10 text-elev8-blue-light text-xs font-semibold uppercase tracking-wider mb-6"
          >
            Get in Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Let&rsquo;s <span className="text-gradient">Start a Conversation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-xl max-w-xl mx-auto"
          >
            Ready to elevate your real estate business? We&rsquo;re here to help.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl font-bold text-elev8-navy mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 mb-12">
                <a
                  href="mailto:happy@elev8va.com"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/30 hover:bg-elev8-blue-pale/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-elev8-blue-pale flex items-center justify-center group-hover:bg-elev8-blue transition-colors">
                    <Mail className="w-5 h-5 text-elev8-blue group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-elev8-gray mb-0.5">
                      Email
                    </div>
                    <div className="font-medium text-elev8-navy">
                      happy@elev8va.com
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+639623388904"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/30 hover:bg-elev8-blue-pale/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-elev8-blue-pale flex items-center justify-center group-hover:bg-elev8-blue transition-colors">
                    <Phone className="w-5 h-5 text-elev8-blue group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-elev8-gray mb-0.5">
                      Phone
                    </div>
                    <div className="font-medium text-elev8-navy">
                      +63 962 338 8904
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl border border-elev8-gray-mid/40">
                  <div className="w-12 h-12 rounded-xl bg-elev8-blue-pale flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-elev8-blue" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-elev8-gray mb-0.5">
                      Service Area
                    </div>
                    <div className="font-medium text-elev8-navy">
                      Serving clients globally
                    </div>
                  </div>
                </div>
              </div>

              {/* Schedule Call CTA */}
              <div className="p-6 rounded-2xl bg-elev8-navy text-white">
                <div className="w-12 h-12 rounded-xl bg-elev8-blue/20 flex items-center justify-center mb-4">
                  <CalendarDays className="w-6 h-6 text-elev8-blue-light" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">
                  Prefer a Quick Call?
                </h3>
                <p className="text-white/60 text-sm mb-5">
                  Schedule a free 5-minute call with our team to discuss your
                  needs.
                </p>
                <a
                  href="https://calendar.app.google/Moq8UgtJgGroc5eq5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 bg-elev8-blue hover:bg-elev8-blue-light text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <CalendarDays className="w-4 h-4" />
                  Schedule Appointment
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 rounded-3xl border-2 border-emerald-200 bg-emerald-50"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-emerald-800 mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-emerald-700 mb-6">
                    Thank you for reaching out. Our team will get back to you
                    within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="px-6 py-3 border-2 border-emerald-300 text-emerald-700 rounded-xl hover:bg-emerald-100 transition-colors font-medium"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-elev8-navy mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-elev8-navy mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-elev8-navy mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-elev8-navy mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell us about your real estate business and how we can help..."
                      className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-elev8-blue hover:bg-elev8-blue-dark disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-elev8-blue/20"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
