"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  Video, Users, CheckCircle2, ArrowRight, Play,
  Calendar, MessageSquare, FileText, Share2, BookOpen,
  BarChart3, Briefcase, Receipt, Star,
} from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

const renderingFeatures = [
  "Convert static property photos into cinematic videos",
  "Smooth transitions and professional visual effects",
  "Custom text overlays and brand integration",
  "Background music and audio enhancement",
  "Professional color grading and correction",
  "Multiple export formats (MP4, MOV, 4K)",
];

// All 9 VA services from the PDF — "What We Do" page
const vaServices = [
  { icon: Briefcase,      label: "Transaction Coordination",  description: "End-to-end management of all transaction paperwork and deadlines from contract to close." },
  { icon: FileText,       label: "Listing Management",        description: "Full MLS updates, listing accuracy, and marketing materials kept current always." },
  { icon: Share2,         label: "Social Media Management",   description: "Consistent, on-brand content that grows your audience and drives real estate leads." },
  { icon: Calendar,       label: "Appointment Setting",       description: "All scheduling, confirmations, and calendar management handled seamlessly." },
  { icon: BookOpen,       label: "Feature Sheets",            description: "Professional, branded property feature sheets that impress every buyer." },
  { icon: Receipt,        label: "Invoicing & Accounting",    description: "Accurate invoicing, bill payments, and financial record management." },
  { icon: MessageSquare,  label: "Client Communication",      description: "Professional follow-ups, responses, and client relationship management." },
  { icon: BarChart3,      label: "Book Keeping",              description: "Organized, accurate bookkeeping so your financials are always in order." },
  { icon: Users,          label: "Admin Tasks",               description: "Any and all administrative support your real estate business requires." },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "Perfect for individual agents getting started.",
    features: [
      "5 property videos/month",
      "Basic VA support (10 hrs/mo)",
      "Email & calendar management",
      "Client portal access",
      "48-hour turnaround",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$149",
    period: "/month",
    description: "For active agents who need consistent support.",
    features: [
      "20 property videos/month",
      "Full VA support (40 hrs/mo)",
      "Social media management",
      "Transaction coordination",
      "Feature sheets included",
      "24-hour turnaround",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For brokerages and high-volume teams.",
    features: [
      "Unlimited property videos",
      "Dedicated VA team",
      "Full admin operations",
      "Invoicing & bookkeeping",
      "Same-day turnaround",
      "Dedicated account manager",
    ],
    highlighted: false,
  },
];

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      className={className}>
      {children}
    </motion.div>
  );
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-elev8-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-elev8-blue/30 bg-elev8-blue/10 text-elev8-blue-light text-xs font-semibold uppercase tracking-wider mb-6">
            Where Affordability Meets Excellence
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-5xl lg:text-6xl font-bold text-white mb-4">
            Get All This by Hiring{" "}
            <span className="text-gradient">One VA</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-white/60 text-xl max-w-2xl mx-auto">
            Two core pillars — digital rendering and virtual assistance — delivering the 
            power of three at the price of one.
          </motion.p>
        </div>
      </section>

      {/* Image to Video Rendering */}
      <section id="rendering" className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div variants={fadeUp}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-semibold uppercase tracking-wider mb-6">
                <Video className="w-3.5 h-3.5" />
                Image to Video Rendering
              </motion.div>
              <motion.h2 variants={fadeUp} custom={1} className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-6">
                Turn Photos Into{" "}
                <span className="text-gradient">Cinematic Stories</span>
              </motion.h2>
              <motion.p variants={fadeUp} custom={2} className="text-elev8-gray text-lg leading-relaxed mb-8">
                Static property photos don&rsquo;t capture buyer attention. Our expert 
                rendering team transforms your images into professional cinematic videos 
                that engage, impress, and convert buyers.
              </motion.p>
              <motion.ul variants={fadeUp} custom={3} className="space-y-3 mb-8">
                {renderingFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-elev8-blue flex-shrink-0" />
                    <span className="text-elev8-gray">{feature}</span>
                  </li>
                ))}
              </motion.ul>
              <motion.div variants={fadeUp} custom={4} className="flex gap-4 flex-wrap">
                <Link href="/register"
                  className="flex items-center gap-2 px-6 py-3 bg-elev8-blue text-white font-semibold rounded-xl hover:bg-elev8-blue-dark transition-colors">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="https://calendar.app.google/Moq8UgtJgGroc5eq5" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 border border-elev8-gray-mid text-elev8-gray font-semibold rounded-xl hover:border-elev8-blue hover:text-elev8-blue transition-colors">
                  <Play className="w-4 h-4" />
                  Book a Demo
                </Link>
              </motion.div>
            </div>

            <motion.div variants={fadeUp} custom={2}>
              <div className="aspect-video bg-gradient-to-br from-elev8-navy to-elev8-navy-light rounded-3xl overflow-hidden relative shadow-2xl shadow-elev8-navy/20">
                <div className="absolute inset-0 bg-blue-mesh" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center mx-auto mb-4 hover:bg-white/20 cursor-pointer transition-colors">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                    <p className="text-white/60 text-sm">Property Video Preview</p>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                  <div className="glass rounded-xl px-3 py-2 border border-white/10 flex-1 text-center">
                    <div className="text-white font-bold text-lg">3x</div>
                    <div className="text-white/50 text-xs">More Engagement</div>
                  </div>
                  <div className="glass rounded-xl px-3 py-2 border border-white/10 flex-1 text-center">
                    <div className="text-white font-bold text-lg">48hrs</div>
                    <div className="text-white/50 text-xs">Turnaround</div>
                  </div>
                  <div className="glass rounded-xl px-3 py-2 border border-white/10 flex-1 text-center">
                    <div className="text-white font-bold text-lg">4K</div>
                    <div className="text-white/50 text-xs">Resolution</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Virtual Assistant Services — all 9 from PDF */}
      <section id="va" className="py-24 lg:py-32 bg-elev8-gray-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-semibold uppercase tracking-wider mb-4">
                <Users className="w-3.5 h-3.5" />
                Virtual Assistance
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-4">
                What <span className="text-gradient">We Do</span>
              </h2>
              <p className="text-elev8-gray text-lg">
                Our skilled real estate VAs are specialists who understand your industry. 
                Get all 9 services by hiring just one VA.
              </p>
            </motion.div>

            {/* 9 service cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {vaServices.map((service, i) => (
                <motion.div key={service.label} variants={fadeUp} custom={i}
                  className="p-5 bg-white rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/30 hover:shadow-md transition-all duration-300 flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-elev8-blue-pale flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-5 h-5 text-elev8-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-elev8-navy text-sm mb-1">{service.label}</h3>
                    <p className="text-elev8-gray text-xs leading-relaxed">{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA block */}
            <motion.div variants={fadeUp} custom={5}
              className="p-8 bg-elev8-navy rounded-3xl text-white text-center">
              <div className="text-elev8-blue-light font-semibold uppercase tracking-widest text-xs mb-3">
                Get All These by Hiring One VA!
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">
                One hire. Nine services. Unlimited value.
              </h3>
              <p className="text-white/60 mb-6 max-w-xl mx-auto">
                Schedule one 5-minute call and you&rsquo;ll have your dedicated real estate VA 
                up and running within 48 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="https://calendar.app.google/Moq8UgtJgGroc5eq5" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-elev8-blue text-white font-semibold rounded-xl hover:bg-elev8-blue-light transition-colors">
                  Schedule Free Call <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/register"
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
                  Create Free Account
                </Link>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-semibold uppercase tracking-wider mb-4">
                Pricing
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-4">
                Simple, Transparent <span className="text-gradient">Pricing</span>
              </h2>
              <p className="text-elev8-gray text-lg">
                No hidden fees. Cancel anytime. 
                Book a call to discuss custom enterprise pricing.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {pricingPlans.map((plan, i) => (
                <motion.div key={plan.name} variants={fadeUp} custom={i}
                  className={`relative p-8 rounded-3xl border-2 transition-all duration-300 ${
                    plan.highlighted
                      ? "border-elev8-blue bg-elev8-navy text-white shadow-2xl shadow-elev8-blue/20 scale-105"
                      : "border-elev8-gray-mid/40 bg-white hover:border-elev8-blue/30"
                  }`}>
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-elev8-blue text-white text-xs font-bold rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className={`font-display font-bold text-xl mb-1 ${plan.highlighted ? "text-white" : "text-elev8-navy"}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-sm mb-4 ${plan.highlighted ? "text-white/60" : "text-elev8-gray"}`}>
                      {plan.description}
                    </p>
                    <div className="flex items-end gap-1">
                      <span className={`font-display text-4xl font-bold ${plan.highlighted ? "text-white" : "text-elev8-navy"}`}>
                        {plan.price}
                      </span>
                      <span className={`text-sm pb-1 ${plan.highlighted ? "text-white/50" : "text-elev8-gray"}`}>
                        {plan.period}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? "text-elev8-blue-light" : "text-elev8-blue"}`} />
                        <span className={`text-sm ${plan.highlighted ? "text-white/80" : "text-elev8-gray"}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.name === "Enterprise" ? "/contact" : "/register"}
                    className={`block text-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      plan.highlighted
                        ? "bg-elev8-blue hover:bg-elev8-blue-light text-white"
                        : "border-2 border-elev8-gray-mid hover:border-elev8-blue text-elev8-navy hover:text-elev8-blue"
                    }`}>
                    {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Link>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-elev8-gray-light">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-elev8-navy mb-4">
            Not Sure Where to Start?
          </h2>
          <p className="text-elev8-gray text-lg mb-8">
            We are easy to work with. Just schedule one 5-minute call — 
            no obligation, no pressure.
          </p>
          <Link
            href="https://calendar.app.google/Moq8UgtJgGroc5eq5"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-elev8-blue text-white font-semibold rounded-2xl hover:bg-elev8-blue-dark transition-colors shadow-lg hover:shadow-xl hover:shadow-elev8-blue/20">
            Schedule Free Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
