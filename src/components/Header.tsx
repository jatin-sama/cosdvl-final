import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Menu, X, MapPin, Search } from "lucide-react";

const LOGO_URL = "/COSDVL%20LOGO.png";

const TOP_UTILITIES_LEFT = [
  { label: "CAREERS", href: "/careers" },
  { label: "SCIENCE", href: "/science" },
  { label: "QUALITY", href: "/quality" },
];

const MAIN_NAV = [
  { label: "About us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Innovation", href: "/science" },
  { label: "Our brands", href: "/products" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isHeroHeader = isHomePage && !scrolled;
  const isHomeScrolled = isHomePage && scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
          isHeroHeader
            ? "bg-gradient-to-b from-black/65 via-black/35 to-transparent border-transparent"
            : isHomeScrolled
              ? "border-b border-white/10 bg-slate-950/90 shadow-[0_8px_30px_rgb(0,0,0,0.25)] backdrop-blur-xl"
              : "border-b border-line/80 bg-white/95 shadow-[0_4px_18px_rgb(15,23,42,0.08)] backdrop-blur-md"
        }`}
      >
        {/* Desktop Top Utility Bar */}
        <div className="hidden lg:block border-b border-white/10 py-2.5 px-8">
          <div className="mx-auto max-w-[1450px] flex items-center justify-between text-[11px] font-medium tracking-[0.18em] uppercase">
            {/* Top Left Links */}
            <div className="flex items-center gap-7">
              {TOP_UTILITIES_LEFT.map((u) => (
                <Link
                  key={u.label}
                  to={u.href}
                  className={`transition-colors duration-300 ${
                    isHeroHeader || isHomeScrolled
                      ? "text-white/80 hover:text-white"
                      : "text-slate-600 hover:text-[#0F172A]"
                  }`}
                >
                  {u.label}
                </Link>
              ))}
            </div>

            {/* Top Right Actions */}
            <div className="flex items-center gap-7">
              <Link
                to="/contact"
                className={`flex items-center gap-1.5 transition-colors duration-300 ${
                  isHeroHeader || isHomeScrolled
                    ? "text-white/80 hover:text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                <MapPin className="h-3 w-3" />
                COSDVL GLOBAL
              </Link>
              <Link
                to="/contact"
                className={`transition-colors duration-300 ${
                  isHeroHeader || isHomeScrolled
                    ? "text-white/80 hover:text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                CONTACT US
              </Link>
              <Link
                to="/products"
                className={`flex items-center gap-1.5 transition-colors duration-300 ${
                  isHeroHeader || isHomeScrolled
                    ? "text-white/80 hover:text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                <Search className="h-3 w-3" />
                SEARCH
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Main Centered Header (Logo + Sub Navigation) */}
        <div className="hidden lg:flex flex-col items-center justify-center py-5 px-6">
          {/* Centered Brand Logo */}
          <Link to="/" className="flex flex-col items-center group mb-3.5">
            <img
              src={LOGO_URL}
              alt="COSDVL Pharmaceuticals"
              className={`w-auto object-contain transition-all duration-500 ${
                isHeroHeader ? "h-20 lg:h-24" : "h-14 lg:h-16"
              }`}
              style={{
                filter: isHeroHeader || isHomeScrolled
                  ? "brightness(0) invert(1) drop-shadow(0 2px 14px rgba(0,0,0,0.45))"
                  : "none",
              }}
            />
          </Link>

          {/* Centered Main Navigation Bar */}
          <nav className="flex items-center justify-center gap-8 lg:gap-11">
            {MAIN_NAV.map((n) => (
              <Link
                key={n.label}
                to={n.href}
                className={`group relative text-[15px] lg:text-[16px] font-medium tracking-[0.04em] transition-colors duration-300 ${
                  isHeroHeader || isHomeScrolled
                    ? "text-white/90 hover:text-white"
                    : "text-[#0F172A] hover:text-slate-600"
                }`}
              >
                {n.label}
                <span
                  className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded-full transition-transform duration-300 ${
                    location.pathname === n.href
                      ? "scale-x-100 bg-current"
                      : "scale-x-0 bg-current group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Header Layout */}
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 transition-[height] duration-500 lg:hidden ${
            isHeroHeader ? "h-28" : "h-20"
          }`}
        >
          <Link to="/" className="flex items-center">
            <img
              src={LOGO_URL}
              alt="COSDVL Pharmaceuticals"
              className={`w-auto object-contain transition-[height,filter] duration-500 ${
                isHeroHeader ? "h-16" : "h-12"
              }`}
              style={{ filter: isHeroHeader || isHomeScrolled ? "brightness(0) invert(1)" : "none" }}
            />
          </Link>
          <button
            onClick={() => setOpen(true)}
            className={`min-h-[48px] min-w-[48px] flex items-center justify-center rounded-full transition-colors ${
              isHeroHeader || isHomeScrolled ? "text-white" : "text-ink"
            }`}
            aria-label="Open menu"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <motion.div
        initial={false}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[60] bg-[#F8FAFC] lg:hidden flex flex-col"
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <div className="flex items-center justify-between px-6 h-[92px] border-b border-slate-200 bg-white">
          <img src={LOGO_URL} alt="COSDVL" className="h-12 object-contain" />
          <button
            onClick={() => setOpen(false)}
            className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-full bg-slate-100 text-[#0F172A]"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="px-8 pt-12 flex flex-col gap-6 overflow-y-auto">
          {MAIN_NAV.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: open ? 1 : 0, x: open ? 0 : -20 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
            >
              <Link
                to={n.href}
                onClick={() => setOpen(false)}
                className="text-3xl font-display text-[#0F172A] hover:text-slate-600 min-h-[48px] inline-flex items-center"
              >
                {n.label}
              </Link>
            </motion.div>
          ))}
        </nav>
      </motion.div>
    </>
  );
}
