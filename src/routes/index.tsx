import { createFileRoute } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import catMoisturizer from "@/assets/cat-moisturizer.jpg";
import catSunscreen from "@/assets/cat-sunscreen.jpg";
import catHair from "@/assets/cat-haircare.jpg";
import catPigment from "@/assets/cat-pigmentation.jpg";
import catAcne from "@/assets/cat-acne.jpg";
import productCream from "@/assets/product-cream.jpg";
import productSerum from "@/assets/product-serum.jpg";
import aboutEditorial from "@/assets/about-editorial.png";

const HERO_VIDEO_URL = "/Cosdvl%20video.mp4";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "COSDVL Pharmaceuticals — Innovation for the Skin Enlightenment" },
      {
        name: "description",
        content:
          "Innovative dermatology solutions backed by science. COSDVL Pharmaceuticals delivers evidence-based skincare trusted by dermatologists and healthcare professionals.",
      },
      { property: "og:title", content: "COSDVL Pharmaceuticals" },
      {
        property: "og:description",
        content: "Innovation for the Skin Enlightenment — evidence-based dermatology.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

/* ---------- Small helpers ---------- */

function Reveal({
  children,
  delay = 0,
  y = 32,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative h-screen w-full overflow-hidden bg-black">
      <motion.div style={{ y }} className="absolute inset-0 bg-black">
        <motion.video
          className="h-full w-full scale-[1.02] object-cover"
          src={HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: [1.02, 1.06] }}
          transition={{
            opacity: { duration: 1.2 },
            scale: { duration: 18, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
      </motion.div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white/60"
            style={{
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              left: `${(i * 73) % 100}%`,
              top: `${(i * 47) % 100}%`,
              animation: `float-slow ${10 + (i % 6)}s ease-in-out ${i * 0.3}s infinite`,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full items-center justify-center px-6 pt-24"
      >
        <div className="max-w-4xl text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[32px] sm:text-5xl md:text-7xl lg:text-[84px] leading-[1.12] text-balance font-normal tracking-tight"
          >
            Advancing dermatology
            <br />
            <span className="italic text-white/95 font-light">for every skin story</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mx-auto mt-6 md:mt-8 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed font-light px-2"
          >
            Delivering high-quality, evidence-based dermatology solutions trusted by healthcare
            professionals worldwide.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xs sm:max-w-none mx-auto"
          >
            <a
              href="#categories"
              className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-8 py-3.5 text-[13px] font-semibold text-[#0F172A] transition hover:bg-white/90"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/contact"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-white/40 bg-white/5 px-8 py-3.5 text-[13px] font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 text-[10px] tracking-[0.3em] uppercase"
      >
        <span className="inline-block mr-3 h-[1px] w-8 bg-white/50 align-middle" />
        Scroll
      </motion.div>
    </section>
  );
}

/* ---------- Quick Links Section ---------- */

import { CATEGORIES as APP_CATEGORIES, PRODUCTS } from "@/data/productsData";

const CATEGORY_IMAGES: Record<string, string> = {
  "Sunscreen": catSunscreen,
  "Anti Acne": catAcne,
  "Moisturizers": catMoisturizer,
  "Hair Care": catHair,
  "Steroids": productCream,
  "Melasma": catPigment,
  "Anti Histamine": productSerum,
  "Antifungal": aboutEditorial,
};

/* ---------- Quick Links Section ---------- */

function QuickLinks() {
  const displayCategories = APP_CATEGORIES.filter((c) => c.id !== "all");

  return (
    <section id="categories" className="py-24 md:py-36 px-6 md:px-10 bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="eyebrow mb-3 text-brand">Portfolio Categories</p>
              <h2 className="font-display text-4xl md:text-6xl text-[#0F172A] tracking-tight">
                Targeted Dermatology Solutions
              </h2>
            </div>
            <a
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-[#0F172A] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:bg-slate-800 hover:scale-[1.02]"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayCategories.map((c, i) => {
            const count = PRODUCTS.filter(
              (p) => p.category.toLowerCase() === c.name.toLowerCase()
            ).length;
            const categoryImage = CATEGORY_IMAGES[c.name] || catMoisturizer;

            return (
              <Reveal key={c.id} delay={i * 0.04}>
                <a
                  href={`/products?category=${encodeURIComponent(c.id)}`}
                  className="group relative flex flex-col h-[400px] overflow-hidden rounded-[20px] bg-slate-900 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Background Image with Zoom */}
                  <img
                    src={categoryImage}
                    alt={c.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-70 group-hover:opacity-85"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/20" />

                  {/* Top Bar: Count & Arrow */}
                  <div className="relative z-10 p-6 flex items-center justify-between">
                    <span className="inline-block rounded-full bg-white/20 backdrop-blur-md px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white border border-white/30">
                      {count} {count === 1 ? "Formula" : "Formulas"}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 transition-all duration-300 group-hover:bg-white group-hover:text-[#0F172A] group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="relative z-10 mt-auto p-6 md:p-8">
                    <h3 className="font-display text-2xl md:text-3xl text-white tracking-wide mb-2 group-hover:text-amber-200 transition-colors">
                      {c.name}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed font-normal line-clamp-2">
                      {c.description}
                    </p>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA Section ---------- */

function CTASection() {
  return (
    <section className="py-32 md:py-48 px-6 md:px-10 bg-canvas">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow mb-10">Next Steps</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-ink text-balance mb-10">
            Ready to discover
            <span className="italic text-brand"> evidence-based solutions?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-[13px] font-medium text-white transition hover:bg-brand"
            >
              Browse Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-ink bg-transparent px-8 py-4 text-[13px] font-medium text-ink transition hover:bg-ink hover:text-white"
            >
              Partner With Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

function HomePage() {
  return (
    <div className="bg-canvas text-ink overflow-x-hidden">
      <Hero />
      <QuickLinks />
      <CTASection />
    </div>
  );
}
