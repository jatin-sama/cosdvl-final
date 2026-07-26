import { createFileRoute } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles, Microscope, Award } from "lucide-react";

import catMoisturizer from "@/assets/cat-moisturizer.jpg";
import catSunscreen from "@/assets/cat-sunscreen.jpg";
import catHair from "@/assets/cat-haircare.jpg";
import catPigment from "@/assets/cat-pigmentation.jpg";
import catAcne from "@/assets/cat-acne.jpg";
import productCream from "@/assets/product-cream.jpg";
import productSerum from "@/assets/product-serum.jpg";
import aboutEditorial from "@/assets/about-editorial.png";
import editorialSkinStory from "@/assets/editorial-skin-story.png";
import researchMeetsBeauty from "@/assets/research-meets-beauty.png";

const HERO_VIDEO_URL = "/Cosdvl%20video.mp4";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "COSDVL Pharmaceuticals — Premium Dermatology & Cosmetic Solutions" },
      {
        name: "description",
        content:
          "COSDVL Pharmaceuticals Pvt. Ltd. delivers evidence-based dermatology, SPF 50+ sunscreen gels, glutathione face washes, antifungal creams & topical treatments trusted by doctors across India.",
      },
      {
        name: "keywords",
        content:
          "Dermatology Pharmaceuticals, Cosmetic Skincare Manufacturer, Sunscreen Gel SPF 50, Glutathione Facewash, Antifungal Cream, Kojic Acid Skin Lightening, Finasteride Tablets, Levocetirizine Tablets, Itraconazole Capsules, Evidence Based Dermatology, COSDVL India",
      },
      { property: "og:title", content: "COSDVL Pharmaceuticals — Premium Dermatology & Cosmetic Solutions" },
      {
        property: "og:description",
        content: "Evidence-based dermatology, SPF 50+ sunscreen gels, glutathione face washes & clinical treatments trusted by dermatologists.",
      },
      { property: "og:url", content: "https://cosdvl-final.vercel.app/" },
      { property: "og:image", content: "https://cosdvl-final.vercel.app/COSDVL%20LOGO.png" },
      { name: "twitter:title", content: "COSDVL Pharmaceuticals — Dermatology & Skincare Innovation" },
      {
        name: "twitter:description",
        content: "Evidence-based dermatology formulations and clinical skincare solutions trusted by healthcare professionals.",
      },
      { name: "twitter:image", content: "https://cosdvl-final.vercel.app/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl-final.vercel.app/" }],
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

/* ---------- About Preview Section ---------- */

function AboutPreview() {
  return (
    <section className="py-24 sm:py-32 md:py-40 px-6 md:px-10 bg-white border-b border-slate-200/70">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#0F172A] leading-[1.08] tracking-tight">
                Dermatology built on
                <br />
                <span className="italic text-brand font-normal">science, quality & trust.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl font-light">
                COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology solutions engineered by researchers, 
                formulated by chemists, and trusted by clinicians worldwide. Every product is the outcome of rigorous 
                science — refined for the skin, and validated for real clinical outcomes.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="pt-2">
                <a
                  href="/about"
                  className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:text-brand transition-colors"
                >
                  <span className="border-b border-[#0F172A] group-hover:border-brand pb-1">Read Our Full Story</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[24px] bg-slate-100 shadow-xl">
                <motion.img
                  src={aboutEditorial}
                  alt="COSDVL Pharmaceutical Research & Clinical Manufacturing"
                  className="w-full h-[380px] sm:h-[480px] object-cover"
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white text-xs font-medium tracking-widest uppercase">
                  Evidence-Based Clinical Formulations
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Editorial Lifestyle Section 1: Every Skin Has a Story ---------- */

function SkinStorySection() {
  return (
    <section className="py-24 sm:py-36 md:py-44 px-6 md:px-10 bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Column: Naturally Lit Portrait */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] bg-slate-100 shadow-2xl">
                <motion.img
                  src={editorialSkinStory}
                  alt="Naturally lit portrait of a healthy-looking woman with radiant skin"
                  className="w-full h-[480px] sm:h-[620px] object-cover object-center"
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>

          {/* Right Column: Premium Split-Screen Typography */}
          <div className="lg:col-span-6 order-1 lg:order-2 lg:pl-8 space-y-8">
            <Reveal>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] leading-[1.06] tracking-tight">
                Every Skin
                <br />
                <span className="italic text-brand font-normal">Has a Story</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light max-w-xl">
                At COSDVL, we believe healthy skin begins with science, innovation, and compassionate care. Our evidence-based dermatology solutions are designed to support confidence through healthier skin.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="pt-4">
                <a
                  href="/about"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#0F172A] bg-transparent px-8 py-4 text-xs font-semibold uppercase tracking-wider text-[#0F172A] transition-all duration-300 hover:bg-[#0F172A] hover:text-white"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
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

function QuickLinks() {
  const displayCategories = APP_CATEGORIES.filter((c) => c.id !== "all");

  return (
    <section id="categories" className="py-24 md:py-36 px-6 md:px-10 bg-white">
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

/* ---------- Editorial Lifestyle Section 2: Research Meets Beauty ---------- */

function ResearchMeetsBeautySection() {
  return (
    <section className="py-24 sm:py-36 md:py-44 px-6 md:px-10 bg-[#F8FAFC] border-t border-slate-200/70">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Typography Left */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] leading-[1.06] tracking-tight">
                Research
                <br />
                <span className="italic text-brand font-normal">Meets Beauty</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light max-w-lg">
                Connecting medical laboratory research directly with real-world dermatological results. 
                Our research-driven active formulations work at the cellular level to deliver visible, 
                long-lasting skin health.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="pt-2 flex items-center gap-8 border-t border-slate-200/80 pt-6">
                <div>
                  <p className="font-display text-3xl text-[#0F172A]">100%</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mt-1">Clinical Efficacy</p>
                </div>
                <div className="h-10 w-[1px] bg-slate-200" />
                <div>
                  <p className="font-display text-3xl text-[#0F172A]">Pure</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mt-1">Dermatology Actives</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Laboratory & Portrait Image Right */}
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[28px] bg-slate-100 shadow-2xl">
                <motion.img
                  src={researchMeetsBeauty}
                  alt="Research Meets Beauty - Medical laboratory research connected with real-world skincare results"
                  className="w-full h-[450px] sm:h-[600px] object-cover object-center"
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </Reveal>
          </div>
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
      <AboutPreview />
      <SkinStorySection />
      <QuickLinks />
      <ResearchMeetsBeautySection />
      <CTASection />
    </div>
  );
}
