"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

const testimonials = [
  {
    name: "Maria Santos",
    role: "Senior Real Estate Agent",
    company: "RE/MAX Elite",
    location: "Miami, FL",
    content:
      "ELEV8 VA transformed how I present properties. The cinematic videos they produce get 3x more engagement than standard photos. My listings sell faster now — often within days of posting.",
    rating: 5,
    avatar: "MS",
    service: "Image to Video",
  },
  {
    name: "James Reyes",
    role: "Broker & Team Lead",
    company: "Keller Williams",
    location: "Los Angeles, CA",
    content:
      "Having a dedicated VA handle my admin work freed up 15+ hours per week. I've closed 30% more deals since partnering with ELEV8 VA. Best investment I've made in my business.",
    rating: 5,
    avatar: "JR",
    service: "Virtual Assistance",
  },
  {
    name: "Sarah Thompson",
    role: "Independent Realtor",
    company: "Coldwell Banker",
    location: "Austin, TX",
    content:
      "The transaction coordination service is a game changer. Zero missed deadlines, perfect documentation every time. I recommend ELEV8 VA to every agent I know.",
    rating: 5,
    avatar: "ST",
    service: "Transaction Coordination",
  },
  {
    name: "David Chen",
    role: "Luxury Property Specialist",
    company: "Sotheby's International",
    location: "New York, NY",
    content:
      "For luxury listings, presentation is everything. ELEV8 VA's rendering quality rivals what you'd expect from a full production company, but at a fraction of the cost and time.",
    rating: 5,
    avatar: "DC",
    service: "Image to Video",
  },
  {
    name: "Lisa Park",
    role: "Real Estate Team Leader",
    company: "Century 21",
    location: "Chicago, IL",
    content:
      "I manage a team of 8 agents and we all use ELEV8 VA. The social media management alone has grown our online presence significantly. Our leads have doubled in 6 months.",
    rating: 5,
    avatar: "LP",
    service: "Virtual Assistance",
  },
  {
    name: "Marco Rivera",
    role: "Commercial Real Estate Agent",
    company: "CBRE",
    location: "Dallas, TX",
    content:
      "Commercial listings are complex, but ELEV8 VA handles everything seamlessly. The listing management service keeps all my properties perfectly organized and up to date.",
    rating: 5,
    avatar: "MR",
    service: "Listing Management",
  },
];

const stats = [
  { value: "98%", label: "Client Satisfaction Rate" },
  { value: "500+", label: "Realtors Served" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "15+", label: "Countries" },
];

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function TestimonialsPage() {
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
            Client Stories
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Real Results from{" "}
            <span className="text-gradient">Real Realtors</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-xl max-w-2xl mx-auto"
          >
            Hundreds of real estate professionals trust ELEV8 VA to help them
            work smarter and close more deals.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-4 border border-white/10">
                <div className="font-display text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/50 text-xs">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  custom={i}
                  className="break-inside-avoid p-8 rounded-2xl border border-elev8-gray-mid/40 hover:border-elev8-blue/20 bg-white hover:shadow-xl hover:shadow-elev8-blue/5 transition-all duration-300 card-lift"
                >
                  {/* Service tag */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-elev8-blue-pale text-elev8-blue text-xs font-medium mb-4">
                    {t.service}
                  </div>

                  <Quote className="w-8 h-8 text-elev8-blue/20 mb-4" />
                  <p className="text-elev8-gray text-sm leading-relaxed mb-6">
                    {t.content}
                  </p>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-elev8-blue to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-elev8-navy text-sm">{t.name}</div>
                      <div className="text-elev8-gray text-xs">{t.role} · {t.company}</div>
                      <div className="text-elev8-gray/60 text-xs">{t.location}</div>
                    </div>
                  </div>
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
            Join Our Growing Community
          </h2>
          <p className="text-elev8-gray text-lg mb-8">
            Experience the difference ELEV8 VA makes. Start with a free
            consultation today.
          </p>
          <Link
            href="https://calendar.app.google/Moq8UgtJgGroc5eq5"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-elev8-blue text-white font-semibold rounded-2xl hover:bg-elev8-blue-dark transition-colors shadow-lg"
          >
            Book Free Call <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
