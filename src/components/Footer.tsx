import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-white py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-16 text-center sm:text-left">
          {/* Company Info */}
          <div>
            <h3 className="font-display text-2xl mb-4">COSDVL</h3>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm mx-auto sm:mx-0">
              Innovation for the Skin Enlightenment. Evidence-based dermatology solutions trusted by
              healthcare professionals worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-white/70 hover:text-white text-sm transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/70 hover:text-white text-sm transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white/70 hover:text-white text-sm transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/science" className="text-white/70 hover:text-white text-sm transition">
                  Science
                </Link>
              </li>
              <li>
                <Link to="/partner" className="text-white/70 hover:text-white text-sm transition">
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 hover:text-white text-sm transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Resources
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/research" className="text-white/70 hover:text-white text-sm transition">
                  Research
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-white/70 hover:text-white text-sm transition">
                  Support
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-white/70 hover:text-white text-sm transition">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Get in Touch
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:cosdvlpharmaceutical@gmail.com"
                className="flex items-center justify-center sm:justify-start gap-3 text-white/70 hover:text-white text-sm transition"
              >
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>cosdvlpharmaceutical@gmail.com</span>
              </a>
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-2 sm:gap-3 text-white/70 text-sm">
                <MapPin className="h-4 w-4 sm:mt-1 flex-shrink-0" />
                <div className="text-center sm:text-left text-xs leading-relaxed text-white/80">
                  <p className="font-semibold text-white">Cosdvl Pharmaceutical Pvt. Ltd.</p>
                  <p>301, Third Floor, Trupti Enclave,</p>
                  <p>H. No. 0118/50-70, Ghansoli, Rabale, Thane, (Navi Mumbai)</p>
                  <p>Mumbai – 400701</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-xs">
              &copy; {new Date().getFullYear()} COSDVL Pharmaceuticals Pvt. Ltd. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/60 hover:text-white text-xs transition">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-white text-xs transition">
                Terms of Service
              </a>
              <a href="#" className="text-white/60 hover:text-white text-xs transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
