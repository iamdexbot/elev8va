"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, Play, Star, CheckCircle2, Video, Users,
  FileText, Calendar, Building2, TrendingUp, Clock,
  Shield, ChevronRight, Quote, Zap,
} from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// All 9 services from the branding PDF
const features = [
  { icon: Video,     title: "Image to Video Rendering",  description: "Turn property photos into cinematic marketing videos with smooth transitions, text overlays, and your branding.", color: "from-blue-500 to-blue-700", badge: "Most Popular" },
  { icon: Users,     title: "Virtual Assistance",         description: "Dedicated real estate VAs handling all your admin — so you can focus 100% on closing deals.", color: "from-indigo-500 to-blue-600", badge: null },
  { icon: FileText,  title: "Listing Management",         description: "Full listing lifecycle management — MLS updates, marketing copy, and accuracy guaranteed.", color: "from-sky-500 to-blue-500", badge: null },
  { icon: Calendar,  title: "Transaction Coordination",   description: "Expert coordination of all paperwork, deadlines, and communications from contract to close.", color: "from-blue-600 to-indigo-600", badge: null },
  { icon: Building2, title: "Feature Sheets",             description: "Professional, branded property feature sheets that impress buyers and help listings stand out.", color: "from-blue-500 to-cyan-500", badge: null },
  { icon: TrendingUp,"title": "Social Media Management",  description: "Grow your presence with consistent, on-brand content tailored for real estate audiences.", color: "from-indigo-500 to-violet-500", badge: null },
  { icon: Zap,       title: "Appointment Setting",        description: "Never miss a showing. Your VA handles all scheduling, confirmations, and calendar management.", color: "from-blue-600 to-blue-800", badge: null },
  { icon: Shield,    title: "Invoicing & Accounting",     description: "Accurate invoicing, bookkeeping, and financial admin — keeping your business organized.", color: "from-sky-600 to-blue-600", badge: null },
];

const steps = [
  { number: "01", title: "Schedule a 5-Minute Call", description: "Tell us about your real estate business and what you need. We listen — no pressure, no commitment.", icon: Clock },
  { number: "02", title: "We Get to Work", description: "Your dedicated VA or rendering team starts immediately — processing requests with precision.", icon: TrendingUp },
  { number: "03", title: "Get Results in 48 Hours", description: "Receive your cinematic video or completed admin tasks. Download directly from your portal.", icon: CheckCircle2 },
];

const testimonials = [
  { name: "Maria Santos",  role: "Senior Agent, RE/MAX Elite",      location: "Miami, FL",      content: "ELEV8 VA transformed how I present properties. The cinematic videos get 3x more engagement. My listings sell faster — often within days.", rating: 5, avatar: "MS" },
  { name: "James Reyes",   role: "Broker & Team Lead, Keller Williams", location: "Los Angeles, CA", content: "Having a dedicated VA freed up 15+ hours per week. I've closed 30% more deals since partnering with ELEV8 VA. Best investment I've made.", rating: 5, avatar: "JR" },
  { name: "Sarah Thompson", role: "Realtor, Coldwell Banker",        location: "Austin, TX",     content: "Transaction coordination is flawless. Zero missed deadlines, perfect documentation every time. I recommend ELEV8 VA to every agent I know.", rating: 5, avatar: "ST" },
];

// Real partners from page 5 of the PDF
const partners = [
  { name: "Keller Williams", abbr: "KW" },
  { name: "Century 21",      abbr: "C21" },
  { name: "eXp Realty",      abbr: "eXp" },
  { name: "Coldwell Banker", abbr: "CB" },
  { name: "Compass",         abbr: "CMP" },
  { name: "RE/MAX",          abbr: "RE/MAX" },
];

const stats = [
  { value: "500+",  label: "Realtors Served" },
  { value: "12K+",  label: "Videos Delivered" },
  { value: "48hrs", label: "VA Delivery Time" },
  { value: "15+",   label: "Countries Served" },
];

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ---- HERO ---- */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-elev8-navy">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 noise opacity-50" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-elev8-blue/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-elev8-blue/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              {/* Badge — tagline from PDF */}
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-elev8-blue/30 bg-elev8-blue/10 text-elev8-blue-light text-sm font-medium mb-8"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-elev8-blue-light animate-pulse" />
                Where Affordability Meets Excellence
              </motion.div>

              {/* Headline — exact copy from PDF cover */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] mb-6"
              >
                Focus On{" "}
                <span className="text-gradient-white">Closing Sales.</span>
                <br />
                <span className="text-white/80">Let Us</span>{" "}
                <span className="text-gradient">Handle the Rest.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/60 text-lg lg:text-xl leading-relaxed mb-4 max-w-lg"
              >
                Creative virtual solutions for real estate professionals globally. 
                Schedule one 5-minute call — get your Virtual Admin in{" "}
                <span className="text-elev8-blue-light font-semibold">48 hours.</span>
              </motion.p>

              {/* Power of Three tagline */}
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-8"
              >
                Elevate Your Business with the Power of Three · At the Price of One
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href="/register"
                  className="group flex items-center justify-center gap-2 px-7 py-4 bg-elev8-blue hover:bg-elev8-blue-light text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-elev8-blue/30 hover:-translate-y-0.5"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="https://calendar.app.google/Moq8UgtJgGroc5eq5"
                  target="_blank" rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Play className="w-4 h-4" />
                  Book a Call
                </Link>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-10 flex items-center gap-6"
              >
                <div className="flex -space-x-2">
                  {["MS","JR","ST","AL"].map((initials, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-elev8-blue to-indigo-500 border-2 border-elev8-navy flex items-center justify-center text-white text-xs font-bold">
                      {initials}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                  </div>
                  <span className="text-white/50 text-xs">500+ realtors trust ELEV8 VA</span>
                </div>
              </motion.div>
            </div>

            {/* Right — floating dashboard preview */}
            <div className="relative hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                <div className="glass rounded-3xl p-6 border border-white/10 blue-glow">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-white/40 text-xs font-mono uppercase tracking-widest">Active Projects</div>
                      <div className="text-white font-display text-2xl font-bold">12 Requests</div>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-elev8-blue/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-elev8-blue-light" />
                    </div>
                  </div>
                  {[
                    { name: "Lakefront Property", type: "Video Render", status: "Completed", color: "text-emerald-400" },
                    { name: "Downtown Condo", type: "VA Services", status: "In Progress", color: "text-elev8-blue-light" },
                    { name: "Beachside Villa", type: "Video Render", status: "Pending", color: "text-amber-400" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-elev8-blue/60" />
                        <div>
                          <div className="text-white text-sm font-medium">{item.name}</div>
                          <div className="text-white/40 text-xs">{item.type}</div>
                        </div>
                      </div>
                      <span className={`text-xs font-medium ${item.color}`}>{item.status}</span>
                    </div>
                  ))}
                </div>

                <motion.div
                  animate={{ y: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 glass rounded-2xl px-4 py-3 border border-white/10"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-white text-sm font-medium">Video Ready!</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [5, -5, 5] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-6 -left-8 glass rounded-2xl px-4 py-3 border border-white/10"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-elev8-blue-light" />
                    <span className="text-white text-sm font-medium">VA Ready in 48hrs</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-6 rounded-2xl glass border border-white/10">
                <div className="font-display text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---- WHAT WE DO (9 services from PDF) ---- */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-semibold uppercase tracking-wider mb-4">
                What We Do
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-4">
                Get All This by{" "}
                <span className="text-gradient">Hiring One VA</span>
              </h2>
              <p className="text-elev8-gray text-lg">
                Everything a real estate professional needs — from cinematic property videos 
                to complete operational support — at the price of one.
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  custom={i}
                  className="group relative p-6 rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/30 bg-white hover:bg-elev8-blue-pale/30 card-lift cursor-pointer transition-colors duration-300"
                >
                  {feature.badge && (
                    <div className="absolute -top-2 -right-2 px-2.5 py-0.5 bg-elev8-blue text-white text-xs font-semibold rounded-full">
                      {feature.badge}
                    </div>
                  )}
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-elev8-navy text-base mb-2">{feature.title}</h3>
                  <p className="text-elev8-gray text-sm leading-relaxed">{feature.description}</p>
                  <div className="mt-3 flex items-center gap-1 text-elev8-blue text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ---- PARTNERS (from PDF page 5) ---- */}
      <section className="py-16 bg-elev8-gray-light border-y border-elev8-gray-mid/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-10">
              <p className="text-elev8-gray text-sm font-semibold uppercase tracking-widest">
                Our Global Partners in Business
              </p>
              <p className="text-elev8-gray/60 text-xs mt-1">
                Proudly serving agents from the world's top real estate brands
              </p>
            </motion.div>
            <motion.div variants={fadeUp} custom={1} className="flex flex-wrap items-center justify-center gap-6">
              {partners.map((p, i) => (
                <div
                  key={p.name}
                  className="px-6 py-3 bg-white rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/30 hover:shadow-md transition-all duration-300"
                >
                  <span className="font-display font-bold text-elev8-navy text-sm tracking-tight">
                    {p.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ---- HOW IT WORKS ---- */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-semibold uppercase tracking-wider mb-4">
                How It Works
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-4">
                Your VA in{" "}
                <span className="text-gradient">48 Hours</span>
              </h2>
              <p className="text-elev8-gray text-lg">
                We are easy to work with. Just schedule one 5-minute call and you&rsquo;ll 
                get your Virtual Admin in 48 hours.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-14 left-1/3 right-1/3 h-px bg-gradient-to-r from-elev8-blue/30 via-elev8-blue to-elev8-blue/30" />
              {steps.map((step, i) => (
                <motion.div key={step.number} variants={fadeUp} custom={i} className="relative text-center">
                  <div className="relative inline-flex mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-lg border border-elev8-gray-mid/40 flex items-center justify-center">
                      <step.icon className="w-7 h-7 text-elev8-blue" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-elev8-blue text-white text-xs font-bold font-mono flex items-center justify-center">
                      {i + 1}
                    </div>
                  </div>
                  <div className="text-elev8-blue font-mono text-xs font-bold uppercase tracking-widest mb-2">
                    Step {step.number}
                  </div>
                  <h3 className="font-display font-bold text-xl text-elev8-navy mb-3">{step.title}</h3>
                  <p className="text-elev8-gray text-sm leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ---- TESTIMONIALS ---- */}
      <section className="py-24 lg:py-32 bg-elev8-gray-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-semibold uppercase tracking-wider mb-4">
                Client Stories
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-4">
                Realtors Love <span className="text-gradient">ELEV8 VA</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  custom={i}
                  className="group p-8 rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/20 bg-white hover:shadow-xl hover:shadow-elev8-blue/5 transition-all duration-300 card-lift"
                >
                  <Quote className="w-8 h-8 text-elev8-blue/20 mb-4" />
                  <p className="text-elev8-gray text-sm leading-relaxed mb-6">{t.content}</p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-elev8-blue to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-elev8-navy text-sm">{t.name}</div>
                      <div className="text-elev8-gray text-xs">{t.role} · {t.location}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ---- CTA — matches "Let's Connect" page from PDF ---- */}
      <section className="py-24 lg:py-32 bg-elev8-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-mesh" />
        <div className="absolute inset-0 noise opacity-50" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedSection>
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-elev8-blue/30 bg-elev8-blue/10 text-elev8-blue-light text-xs font-semibold uppercase tracking-wider mb-6"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-elev8-blue-light animate-pulse" />
              Let Us Handle the Rest
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-4xl lg:text-6xl font-bold text-white mb-4">
              Let&rsquo;s Connect
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-white/70 text-xl font-semibold mb-2">
              Your time is valuable to us.
            </motion.p>
            <motion.p variants={fadeUp} custom={3} className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
              We are easy to work with. Just schedule one{" "}
              <em className="text-white font-semibold not-italic">5-minute call</em>{" "}
              with us and you&rsquo;ll get your Virtual Admin in 48 hours.
            </motion.p>
            <motion.div variants={fadeUp} custom={4} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="https://calendar.app.google/Moq8UgtJgGroc5eq5"
                target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-2 px-8 py-4 bg-elev8-blue hover:bg-elev8-blue-light text-white font-semibold rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-elev8-blue/40 hover:-translate-y-1"
              >
                Click Here to Schedule Your Appointment!
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            {/* Contact details from PDF */}
            <motion.div variants={fadeUp} custom={5} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/50 text-sm">
              <a href="mailto:happy@elev8va.com" className="hover:text-white transition-colors">
                ✉ happy@elev8va.com
              </a>
              <a href="tel:+639623388904" className="hover:text-white transition-colors">
                📞 +63 962 338 8904
              </a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
