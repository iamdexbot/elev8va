"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Heart, Target, Globe, ArrowRight, Users, Zap } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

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

const values = [
  { icon: Heart,  title: "Client First",        description: "We measure ourselves by your success. Every decision starts with what's best for your real estate business." },
  { icon: Target, title: "Precision & Quality", description: "We don't cut corners. Every video, every task, every interaction meets our high standards — always." },
  { icon: Globe,  title: "Global Reach, 24/7",  description: "Our virtual assistants work around the clock to ensure realtors stay ahead of the competition worldwide." },
  { icon: Zap,    title: "48-Hour Delivery",    description: "Schedule one 5-minute call and you'll have your Virtual Admin up and running within 48 hours." },
  { icon: Users,  title: "Power of Three",      description: "Get the expertise of three professionals — VA, coordinator, and marketing specialist — at the price of one." },
];

// Real partner brands from the PDF
const globalPartners = [
  "Keller Williams", "Century 21", "eXp Realty",
  "Coldwell Banker", "Compass", "RE/MAX",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-elev8-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-elev8-blue/30 bg-elev8-blue/10 text-elev8-blue-light text-xs font-semibold uppercase tracking-wider mb-6">
            About ELEV8 VA
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl mx-auto">
            Outsource Smarter.{" "}
            <span className="text-gradient">Achieve More.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-white/60 text-xl max-w-2xl mx-auto">
            The trusted ally that realtors rely on to streamline operations, 
            increase efficiency, and elevate their success.
          </motion.p>
        </div>
      </section>

      {/* Our Story — exact content from PDF page 2 */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div variants={fadeUp}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-semibold uppercase tracking-wider mb-6">
                Our Story
              </motion.div>
              <motion.h2 variants={fadeUp} custom={1}
                className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-6">
                From Small Team to{" "}
                <span className="text-gradient">Global Partner</span>
              </motion.h2>
              <motion.div variants={fadeUp} custom={2} className="space-y-4 text-elev8-gray leading-relaxed">
                <p>
                  For years, ELEV8 VA has been helping realtors elevate their business 
                  with expert virtual assistant services. What began as a small team has 
                  grown into a global partner, offering seamless support for real estate 
                  professionals around the world.
                </p>
                <p>
                  ELEV8 VA&rsquo;s mission is simple: empower realtors by handling 
                  time-consuming tasks like scheduling, client communication, and 
                  marketing, so they can focus on closing deals and growing their 
                  business.
                </p>
                <p>
                  With a global reach, ELEV8 VA&rsquo;s virtual assistants work 24/7 to 
                  ensure realtors stay ahead of the competition and maximize productivity.
                </p>
                <p className="font-medium text-elev8-navy">
                  Today, ELEV8 VA continues to be the trusted ally that realtors rely on 
                  to streamline operations, increase efficiency, and elevate their success.
                </p>
              </motion.div>
            </div>

            {/* Stats panel */}
            <motion.div variants={fadeUp} custom={2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "500+",  label: "Realtors Served",      sub: "and growing" },
                  { value: "24/7",  label: "VA Availability",      sub: "always on" },
                  { value: "48hrs", label: "Onboarding Time",      sub: "after one call" },
                  { value: "15+",   label: "Countries Served",     sub: "globally" },
                  { value: "3-in-1","label": "Power of Three",     sub: "at the price of one" },
                  { value: "98%",   label: "Client Satisfaction",  sub: "rated 5 stars" },
                ].map((stat, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-elev8-gray-light border border-elev8-gray-mid/40 hover:border-elev8-blue/30 hover:bg-elev8-blue-pale/30 transition-all duration-300">
                    <div className="font-display text-2xl font-bold text-elev8-blue mb-1">{stat.value}</div>
                    <div className="font-semibold text-elev8-navy text-sm">{stat.label}</div>
                    <div className="text-elev8-gray/60 text-xs">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission — exact copy from PDF page 3 */}
      <section className="py-24 lg:py-32 bg-elev8-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-mesh" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-elev8-blue/30 bg-elev8-blue/10 text-elev8-blue-light text-xs font-semibold uppercase tracking-wider mb-6">
                Be Stress Free
              </div>
              <h2 className="font-display text-5xl lg:text-6xl font-bold text-white mb-8">
                Our Mission
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div variants={fadeUp} custom={1} className="p-8 rounded-3xl glass border border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-elev8-blue/20 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-elev8-blue-light" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-4">Our Mission</h3>
                {/* Exact copy from PDF */}
                <p className="text-white/70 leading-relaxed">
                  Our mission is to empower realtors by providing top-notch virtual 
                  assistant services, streamlining operations and freeing up time to 
                  focus on growing their business and closing deals.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} custom={2} className="p-8 rounded-3xl glass border border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-elev8-blue/20 flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-elev8-blue-light" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-4">Our Vision</h3>
                <p className="text-white/70 leading-relaxed">
                  To become the world&rsquo;s most trusted real estate virtual assistance 
                  platform — where every agent has access to elite support, world-class 
                  property marketing, and the power of three at the price of one.
                </p>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Global Partners — from PDF page 5 */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-4">
                Our Global Partners{" "}
                <span className="text-gradient">in Business</span>
              </h2>
              <p className="text-elev8-gray">
                ELEV8 VA proudly partners with top realtors from huge brands like Keller 
                Williams, RE/MAX, and Century 21, providing their agents with seamless 
                virtual assistant services.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} custom={1} className="flex flex-wrap items-center justify-center gap-4">
              {globalPartners.map((partner, i) => (
                <div key={i} className="px-8 py-5 bg-elev8-gray-light rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/30 hover:bg-elev8-blue-pale/30 hover:shadow-md transition-all duration-300">
                  <span className="font-display font-bold text-elev8-navy text-lg">{partner}</span>
                </div>
              ))}
            </motion.div>
            <motion.p variants={fadeUp} custom={2} className="text-center text-elev8-gray text-sm mt-8 max-w-2xl mx-auto">
              By handling administrative tasks, marketing, and scheduling, we help these 
              industry leaders streamline operations, boost productivity, and focus on 
              closing deals.
            </motion.p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-elev8-gray-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-elev8-navy mb-4">
                What Makes Us <span className="text-gradient">Different</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-5">
              {values.map((value, i) => (
                <motion.div key={value.title} variants={fadeUp} custom={i}
                  className="p-6 rounded-2xl border border-elev8-gray-mid/40 text-center hover:border-elev8-blue/30 hover:shadow-lg bg-white transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-elev8-blue-pale flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-elev8-blue" />
                  </div>
                  <h3 className="font-display font-bold text-elev8-navy mb-2 text-sm">{value.title}</h3>
                  <p className="text-elev8-gray text-xs leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-elev8-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-mesh" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Ready to Join the ELEV8 VA Family?
          </h2>
          <p className="text-white/60 text-lg mb-8">
            Hundreds of successful realtors already trust us. One 5-minute call is all it takes.
          </p>
          <Link
            href="https://calendar.app.google/Moq8UgtJgGroc5eq5"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-elev8-blue text-white font-semibold rounded-2xl hover:bg-elev8-blue-light transition-colors shadow-lg hover:-translate-y-0.5"
          >
            Schedule Your Free Appointment
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
