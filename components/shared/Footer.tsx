import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Image to Video Rendering", href: "/services#rendering" },
    { label: "Virtual Assistance", href: "/services#va" },
    { label: "Listing Management", href: "/services#listings" },
    { label: "Transaction Coordination", href: "/services#transactions" },
  ],
  Platform: [
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/register" },
    { label: "Client Dashboard", href: "/dashboard" },
    {
      label: "Book a Call",
      href: "https://calendar.app.google/Moq8UgtJgGroc5eq5",
    },
  ],
};

export function Footer() {
  return (
    <footer className="bg-elev8-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand column with real logo */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              {/* Logo on dark background — use inverted/white version */}
              <div className="relative h-10 w-44">
                <Image
                  src="/logo.png"
                  alt="ELEV8 VA"
                  fill
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            </Link>

            {/* Official tagline from branding doc */}
            <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-2">
              Elevate Your Business with the Power of Three.
            </p>
            <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-6">
              At the Price of One.
            </p>

            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Creative virtual solutions for real estate professionals globally.
              Where Affordability Meets Excellence.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a
                href="mailto:happy@elev8va.com"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-elev8-blue/30 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                happy@elev8va.com
              </a>
              <a
                href="tel:+639623388904"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-elev8-blue/30 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                +63 962 338 8904
              </a>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                Serving clients globally
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/40 mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      {link.href.startsWith("http") && (
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* "Get your VA in 48 hours" CTA Banner — from the branding doc */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-elev8-blue/20 to-elev8-blue-dark/20 border border-elev8-blue/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-xl mb-1">
              Your time is valuable to us.
            </h3>
            <p className="text-white/60 text-sm">
              Schedule one 5-minute call — get your Virtual Admin in{" "}
              <span className="text-elev8-blue-light font-semibold">48 hours.</span>
            </p>
          </div>
          <Link
            href="https://calendar.app.google/Moq8UgtJgGroc5eq5"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 px-6 py-3 bg-elev8-blue hover:bg-elev8-blue-light text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-elev8-blue/30"
          >
            Schedule Appointment
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} ELEV8 VA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-white/40 hover:text-white/70 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white/40 hover:text-white/70 text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
