import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, ArrowRight, Shield, Award, CheckCircle } from "lucide-react";

const QUICK_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Innovation", href: "/science" },
  { label: "Quality Assurance", href: "/quality" },
  { label: "Research", href: "/research" },
  { label: "Partner With Us", href: "/partner" },
];

const RESOURCES = [
  { label: "Careers", href: "/careers" },
  { label: "Support Center", href: "/support" },
  { label: "Contact Us", href: "/contact" },
];

const CERTIFICATIONS = [
  { label: "WHO-GMP", icon: Shield },
  { label: "ISO 22716", icon: Award },
  { label: "Derm. Tested", icon: CheckCircle },
  { label: "GMP Certified", icon: Shield },
];

export function Footer() {
  return (
    <footer>
      {/* ─── Pre-Footer CTA Band ─── */}
      <div className="relative bg-[#0B1629] overflow-hidden grain py-20 md:py-28 px-6 md:px-10">
        {/* Subtle background grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Gradient accent */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-48 bg-gradient-to-r from-transparent via-[#2B5BA8]/70 to-transparent" />

        <div className="relative mx-auto max-w-[1400px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#4A7C59] mb-4">
              Begin a Collaboration
            </p>
            <h2
              className="font-display font-light leading-[1.08] text-white"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
            >
              Ready to advance dermatology{" "}
              <span className="italic text-white/60">together?</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-white text-[#0B1629] text-[13px] font-semibold tracking-[0.06em] uppercase transition-all duration-300 hover:bg-white/90 hover:shadow-xl group"
            >
              Get In Touch
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-white/20 text-white text-[13px] font-semibold tracking-[0.06em] uppercase transition-all duration-300 hover:bg-white/8 hover:border-white/35"
            >
              View Products
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Certification Strip ─── */}
      <div className="bg-[#07101F] border-y border-white/5 py-4 px-6 md:px-10 overflow-hidden">
        <div className="mx-auto max-w-[1400px] flex flex-wrap items-center justify-center lg:justify-between gap-4 lg:gap-0">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-2.5 px-5 py-2 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-white/45"
              >
                <Icon className="h-3 w-3 text-[#4A7C59] flex-shrink-0" />
                {cert.label}
              </div>
            );
          })}
          {/* Centre divider line on large screens */}
          <div className="hidden lg:block h-6 w-px bg-white/8 mx-4" />
          <p className="hidden lg:block text-[10px] text-white/30 tracking-wide">
            Manufactured under pharmaceutical-grade standards
          </p>
        </div>
      </div>

      {/* ─── Main Footer Grid ─── */}
      <div className="bg-[#07101F] px-6 md:px-10 pt-16 pb-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-14">

            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link to="/" aria-label="COSDVL Pharmaceuticals — Home">
                <img
                  src="/COSDVL%20LOGO.png"
                  alt="COSDVL Pharmaceuticals"
                  className="h-10 w-auto object-contain mb-6"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </Link>
              <p className="text-[14px] text-white/50 leading-[1.8] max-w-xs">
                Innovation for the Skin Enlightenment. Evidence-based dermatology solutions
                engineered by researchers and trusted by clinicians worldwide.
              </p>
              {/* Contact info */}
              <div className="mt-8 space-y-3">
                <a
                  href="mailto:cosdvlpharmaceutical@gmail.com"
                  className="flex items-center gap-3 text-[13px] text-white/45 hover:text-white/80 transition-colors group"
                >
                  <Mail className="h-3.5 w-3.5 flex-shrink-0 text-[#2B5BA8]" />
                  <span className="group-hover:underline underline-offset-2">cosdvlpharmaceutical@gmail.com</span>
                </a>
                <a
                  href="tel:+919172103303"
                  className="flex items-center gap-3 text-[13px] text-white/45 hover:text-white/80 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 flex-shrink-0 text-[#2B5BA8]" />
                  +91 91721 03303
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=42H2%2B82+Navi+Mumbai%2C+Maharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[12px] text-white/35 hover:text-white/70 transition-colors leading-relaxed group"
                >
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-[#2B5BA8] mt-0.5" />
                  <span>
                    301, Trupti Enclave, Ghansoli, Rabale,<br />
                    Thane, Navi Mumbai – 400701
                  </span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3 lg:col-start-6">
              <h4 className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-white/35 mb-6">
                Company
              </h4>
              <ul className="space-y-3.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-[13.5px] text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="lg:col-span-2">
              <h4 className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-white/35 mb-6">
                Resources
              </h4>
              <ul className="space-y-3.5">
                {RESOURCES.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-[13.5px] text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats Column */}
            <div className="lg:col-span-3 lg:col-start-10">
              <h4 className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-white/35 mb-6">
                By The Numbers
              </h4>
              <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                {[
                  { n: "5+", l: "Years" },
                  { n: "50+", l: "Formulations" },
                  { n: "1K+", l: "Clinicians" },
                  { n: "100K+", l: "Patients" },
                ].map((s) => (
                  <div key={s.l}>
                    <p
                      className="font-display font-light text-white leading-none"
                      style={{ fontSize: "clamp(1.6rem, 2.5vw, 2rem)" }}
                    >
                      {s.n}
                    </p>
                    <p className="text-[10px] text-white/35 uppercase tracking-[0.14em] mt-1.5 font-medium">
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Bottom Bar ─── */}
          <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] text-white/30">
                &copy; {new Date().getFullYear()} COSDVL Pharmaceuticals Pvt. Ltd. All rights reserved.
              </p>
              <p className="text-[10.5px] text-white/20 tracking-wide">
                CIN: · Navi Mumbai, Maharashtra, India · IN-MH
              </p>
            </div>
            <div className="flex gap-5">
              <a href="#" className="text-[11px] text-white/30 hover:text-white/60 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-[11px] text-white/30 hover:text-white/60 transition-colors">
                Terms of Use
              </a>
              <a href="#" className="text-[11px] text-white/30 hover:text-white/60 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
