import { createFileRoute } from "@tanstack/react-router";
import { useRef, useEffect, useState, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { ArrowRight, ArrowUpRight, Shield, Award, Microscope, Leaf } from "lucide-react";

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
      { title: "COSDVL Pharmaceuticals — Premium Dermatology & Cosmetic Solutions India" },
      {
        name: "description",
        content:
          "COSDVL Pharmaceuticals Pvt. Ltd. — Official website for evidence-based dermatology, SPF 50+ sunscreen gels, glutathione face washes, depigmenting creams & clinical skincare trusted by dermatologists across India.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Pharmaceuticals, COSDVL India, COSDVL Skincare, COSDVL Products, COSDVL Sunscreen, COSDVL Facewash, Dermatology Pharmaceuticals, Sunscreen Gel SPF 50, Glutathione Facewash, Antifungal Cream, Kojic Acid Cream, Finasteride Tablets, Levocetirizine Tablets, Itraconazole Capsules, Evidence Based Dermatology",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "COSDVL Pharmaceuticals — Premium Dermatology & Cosmetic Solutions India" },
      {
        property: "og:description",
        content: "Official website of COSDVL Pharmaceuticals. Evidence-based dermatology, SPF 50+ sunscreen gels, glutathione face washes & clinical treatments trusted by healthcare professionals.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cosdvl.com/" },
      { property: "og:image", content: "https://cosdvl.com/og-preview.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Pharmaceuticals — Dermatology & Skincare Innovation" },
      {
        name: "twitter:description",
        content: "Evidence-based dermatology formulations and clinical skincare solutions trusted by healthcare professionals.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/og-preview.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What products does COSDVL Pharmaceuticals offer?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "COSDVL Pharmaceuticals offers evidence-based dermatology products including Uv Touch Matte Sunscreen Gel SPF 50+, Cosgluta 3G Facewash Gel, Cojicos Lite Cream, Melahyde Cream, DVKET Ketoconazole Soap, and prescription formulations trusted by clinicians across India."
              }
            },
            {
              "@type": "Question",
              "name": "Are COSDVL formulations WHO-GMP certified?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, COSDVL formulations are manufactured under strict WHO-GMP and ISO 22716 standards to ensure pharmaceutical purity, safety, and clinical efficacy."
              }
            },
            {
              "@type": "Question",
              "name": "Where is COSDVL Pharmaceuticals located?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "COSDVL Pharmaceuticals Pvt. Ltd. is headquartered in Navi Mumbai, Maharashtra, India."
              }
            }
          ]
        })
      }
    ]
  }),
});

/* ─── Shared Reveal helper ─── */
function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Counter ─── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2.0,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

/* ─── Hero ─── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative h-screen w-full overflow-hidden bg-[#0B1629]">
      {/* Video layer with parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.video
          className="h-full w-full object-cover scale-[1.04]"
          src={HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8 }}
        />
        {/* Multi-layer gradient for premium depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1629]/70 via-[#0B1629]/30 to-[#0B1629]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,transparent_30%,rgba(11,22,41,0.55)_100%)]" />
      </motion.div>

      {/* Floating molecular particles — sparse, intentional */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { x: 18, y: 22, size: 2, delay: 0 },
          { x: 74, y: 15, size: 3, delay: 1.2 },
          { x: 88, y: 68, size: 2, delay: 2.4 },
          { x: 12, y: 75, size: 3, delay: 0.8 },
          { x: 55, y: 85, size: 2, delay: 3.1 },
          { x: 35, y: 10, size: 2, delay: 1.7 },
          { x: 92, y: 35, size: 3, delay: 0.4 },
        ].map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              opacity: 0.35,
              animation: `float-slow ${12 + i * 2}s ease-in-out ${p.delay}s infinite`,
              filter: "blur(0.4px)",
            }}
          />
        ))}
      </div>

      {/* Hero content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white"
      >

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-light leading-[1.06] text-balance max-w-4xl"
          style={{ fontSize: "clamp(2.75rem, 7vw, 6rem)" }}
        >
          Advancing dermatology
          <br />
          <em className="not-italic" style={{ fontStyle: "italic", fontWeight: 300, color: "rgba(255,255,255,0.75)" }}>
            for every skin story.
          </em>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mx-auto mt-6 max-w-lg text-[15px] text-white/65 leading-[1.75] font-light"
        >
          Evidence-based formulations developed by researchers, validated by clinicians,
          trusted by healthcare professionals worldwide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#categories"
            className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[13px] font-semibold tracking-[0.05em] uppercase text-[#0B1629] transition-all duration-300 hover:bg-white/90 hover:shadow-2xl group"
          >
            Explore Portfolio
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/6 px-7 py-3.5 text-[13px] font-semibold tracking-[0.05em] uppercase text-white backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:border-white/40"
          >
            Partner With Us
          </a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { icon: Shield, label: "WHO-GMP" },
            { icon: Award, label: "ISO 22716" },
            { icon: Microscope, label: "Derm. Validated" },
            { icon: Leaf, label: "5+ Years R&D" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-[10.5px] font-medium tracking-[0.14em] uppercase text-white/45">
              <Icon className="h-3 w-3 text-white/30" />
              {label}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="h-10 w-px bg-gradient-to-b from-white/0 via-white/30 to-white/0 animate-[breathe_2s_ease-in-out_infinite]" />
        <span className="text-[9px] tracking-[0.35em] uppercase text-white/35">Scroll</span>
      </motion.div>
    </section>
  );
}

/* ─── Stats Bar ─── */
function StatsBar() {
  return (
    <section className="bg-[#0B1629] border-b border-white/6 py-8 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {[
            { n: 5, suffix: "+", label: "Years of Innovation" },
            { n: 50, suffix: "+", label: "Clinical Formulations" },
            { n: 1000, suffix: "+", label: "Doctors Trust Us" },
            { n: 100, suffix: "K+", label: "Patients Impacted" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={`text-center px-6 py-2 ${i < 3 ? "md:border-r md:border-white/8" : ""}`}
            >
              <p
                className="font-display font-light text-white leading-none"
                style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)" }}
              >
                <Counter to={s.n} suffix={s.suffix} />
              </p>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.18em] font-medium mt-2">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About Preview ─── */
function AboutPreview() {
  return (
    <section className="py-24 sm:py-36 md:py-44 px-6 md:px-10 bg-[#FAFAF8] border-b border-[#E4E4E0]/60">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          {/* Text */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <p className="eyebrow-brand">About COSDVL</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
              >
                Dermatology built on
                <br />
                <span
                  className="italic"
                  style={{ fontWeight: 300, color: "#2B5BA8" }}
                >
                  science, quality & trust.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-[#445571] text-[15.5px] leading-[1.85] max-w-lg font-light">
                COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology solutions
                engineered by researchers, formulated by chemists, and trusted by clinicians
                worldwide. Every product is the outcome of rigorous science — refined for the
                skin, validated for real clinical outcomes.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <a
                href="/about"
                className="link-underline text-[#0B1629]"
              >
                Our Full Story
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>

          {/* Image with floating stat overlays */}
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="relative">
                <div className="overflow-hidden rounded-[4px] bg-slate-100 shadow-[var(--shadow-xl)]">
                  <motion.img
                    src={aboutEditorial}
                    alt="COSDVL Pharmaceutical Research & Clinical Manufacturing"
                    className="w-full h-[380px] sm:h-[500px] object-cover"
                    initial={{ scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1629]/50 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 right-5 text-white text-[10.5px] font-semibold tracking-[0.2em] uppercase">
                    Evidence-Based Clinical Formulations
                  </p>
                </div>

                {/* Floating stat card */}
                <div className="absolute -right-4 -top-4 lg:-right-8 bg-white shadow-[var(--shadow-lg)] rounded-[3px] px-5 py-4 border border-[#E4E4E0]/60 hidden sm:block">
                  <p
                    className="font-display font-light text-[#0B1629] leading-none"
                    style={{ fontSize: "1.875rem" }}
                  >
                    50+
                  </p>
                  <p className="text-[10px] text-[#445571] uppercase tracking-[0.18em] font-semibold mt-1">
                    Formulations
                  </p>
                </div>

                {/* Floating cert badge */}
                <div className="absolute -left-4 bottom-14 lg:-left-8 bg-[#0B1629] shadow-[var(--shadow-lg)] rounded-[3px] px-4 py-3 hidden sm:block">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-[#4A7C59]" />
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-white">
                        WHO-GMP
                      </p>
                      <p className="text-[9.5px] text-white/45 mt-0.5">Certified</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Skin Story ─── */
function SkinStorySection() {
  return (
    <section className="py-24 sm:py-36 md:py-44 px-6 md:px-10 bg-white">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          {/* Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Reveal>
              <div className="relative overflow-hidden rounded-[4px] bg-slate-100 shadow-[var(--shadow-2xl)]">
                <motion.img
                  src={editorialSkinStory}
                  alt="Naturally lit portrait — healthy, radiant skin through clinical care"
                  className="w-full h-[480px] sm:h-[620px] object-cover object-center"
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1629]/20 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>

          {/* Text */}
          <div className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2 space-y-8">
            <Reveal>
              <p className="eyebrow">Brand Philosophy</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.05] text-balance"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
              >
                Every skin
                <br />
                <em className="italic text-[#445571]" style={{ fontWeight: 300 }}>
                  has a story.
                </em>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-[#445571] text-[15.5px] leading-[1.85] font-light max-w-md">
                At COSDVL, we believe healthy skin begins with rigorous science and
                compassionate innovation. Our evidence-based solutions are designed to
                support confidence through clinically validated dermatological care.
              </p>
            </Reveal>
            {/* Pull quote */}
            <Reveal delay={0.18}>
              <blockquote className="border-l-2 border-[#2B5BA8]/30 pl-6 py-1">
                <p className="pull-quote text-[1.125rem] text-[#445571]">
                  "The skin is a biological canvas. We study its chemistry — we don't
                  simply cover it."
                </p>
              </blockquote>
            </Reveal>
            <Reveal delay={0.22}>
              <a href="/about" className="link-underline text-[#0B1629]">
                Learn Our Approach
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Product Categories ─── */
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

const CATEGORY_SUBTITLES: Record<string, string> = {
  "Sunscreen": "SPF 50+ UV Protection",
  "Anti Acne": "Clinically Proven Formulas",
  "Moisturizers": "Deep Hydration Complex",
  "Hair Care": "Scalp & Follicle Health",
  "Steroids": "Topical Corticosteroids",
  "Melasma": "Depigmentation Science",
  "Anti Histamine": "Allergy Management",
  "Antifungal": "Broad-Spectrum Antifungal",
};

function QuickLinks() {
  const displayCategories = APP_CATEGORIES.filter((c) => c.id !== "all");

  return (
    <section id="categories" className="py-24 md:py-36 px-6 md:px-10 bg-[#FAFAF8] border-t border-[#E4E4E0]/50">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-14 gap-6">
            <div>
              <p className="eyebrow-brand mb-3">Therapeutic Portfolio</p>
              <h2
                className="font-display font-light text-[#0B1629] tracking-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Targeted Dermatology Solutions
              </h2>
            </div>
            <a
              href="/products"
              className="inline-flex items-center gap-3 rounded-full bg-[#0B1629] px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.07em] text-white shadow-[var(--shadow-md)] transition-all hover:bg-[#2B5BA8] hover:shadow-[var(--shadow-brand)] hover:-translate-y-0.5 group"
            >
              Full Portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayCategories.map((c, i) => {
            const count = PRODUCTS.filter(
              (p) => p.category.toLowerCase() === c.name.toLowerCase()
            ).length;
            const categoryImage = CATEGORY_IMAGES[c.name] || catMoisturizer;
            const subtitle = CATEGORY_SUBTITLES[c.name] || "";

            return (
              <Reveal key={c.id} delay={i * 0.05}>
                <a
                  href={`/products?category=${encodeURIComponent(c.id)}`}
                  className="group relative flex flex-col h-[380px] overflow-hidden rounded-[4px] bg-[#0B1629] shadow-[var(--shadow-md)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-2xl)]"
                >
                  {/* Background Image */}
                  <img
                    src={categoryImage}
                    alt={c.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 opacity-65 group-hover:opacity-80"
                    style={{ transform: "scale(1)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1629] via-[#0B1629]/30 to-[#0B1629]/10" />

                  {/* Top: count badge + arrow */}
                  <div className="relative z-10 p-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-md px-3 py-1 text-[9.5px] font-bold uppercase tracking-widest text-white/80">
                      {count} {count === 1 ? "Formula" : "Formulas"}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 border border-white/15 text-white/70 backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-[#0B1629] group-hover:shadow-lg">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>

                  {/* Bottom content */}
                  <div className="relative z-10 mt-auto p-5 md:p-6">
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#4A7C59] mb-2">
                      {subtitle}
                    </p>
                    <h3
                      className="font-display font-light text-white leading-tight"
                      style={{ fontSize: "clamp(1.5rem, 2.5vw, 1.875rem)" }}
                    >
                      {c.name}
                    </h3>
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

/* ─── Research Meets Beauty ─── */
function ResearchMeetsBeautySection() {
  return (
    <section className="py-24 sm:py-36 md:py-44 px-6 md:px-10 bg-white border-t border-[#E4E4E0]/50">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          {/* Text */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <p className="eyebrow">Research Division</p>
            </Reveal>
            <Reveal delay={0.07}>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.05] text-balance"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
              >
                Research
                <br />
                <em className="italic text-[#2B5BA8]" style={{ fontWeight: 300 }}>
                  meets beauty.
                </em>
              </h2>
            </Reveal>
            <Reveal delay={0.13}>
              <p className="text-[#445571] text-[15.5px] leading-[1.85] font-light max-w-lg">
                Connecting molecular laboratory research directly with real-world
                dermatological results. Our research-driven active formulations work at
                the cellular level to deliver visible, lasting skin health.
              </p>
            </Reveal>

            {/* Stat mini-grid */}
            <Reveal delay={0.18}>
              <div className="flex items-center gap-8 pt-6 border-t border-[#E4E4E0]">
                <div>
                  <p
                    className="font-display font-light text-[#0B1629] leading-none"
                    style={{ fontSize: "2rem" }}
                  >
                    99.8%
                  </p>
                  <p className="text-[10px] text-[#445571] uppercase tracking-[0.18em] font-semibold mt-1.5">
                    Cell Viability
                  </p>
                </div>
                <div className="h-10 w-px bg-[#E4E4E0]" />
                <div>
                  <p
                    className="font-display font-light text-[#0B1629] leading-none"
                    style={{ fontSize: "2rem" }}
                  >
                    10K+
                  </p>
                  <p className="text-[10px] text-[#445571] uppercase tracking-[0.18em] font-semibold mt-1.5">
                    Compounds Screened
                  </p>
                </div>
                <div className="h-10 w-px bg-[#E4E4E0]" />
                <div>
                  <p
                    className="font-display font-light text-[#0B1629] leading-none"
                    style={{ fontSize: "2rem" }}
                  >
                    5+
                  </p>
                  <p className="text-[10px] text-[#445571] uppercase tracking-[0.18em] font-semibold mt-1.5">
                    Years R&D
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <a href="/research" className="link-underline text-[#0B1629]">
                Explore Research
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>

          {/* Image */}
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[4px] bg-slate-100 shadow-[var(--shadow-2xl)]">
                <motion.img
                  src={researchMeetsBeauty}
                  alt="Laboratory research driving real-world dermatological results"
                  className="w-full h-[460px] sm:h-[580px] object-cover object-center"
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
function CTASection() {
  return (
    <section className="py-32 md:py-48 px-6 md:px-10 bg-[#FAFAF8] border-t border-[#E4E4E0]/50">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow mb-8">Next Steps</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            className="font-display font-light text-[#0B1629] leading-[1.05] text-balance mb-10"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)" }}
          >
            Ready to discover
            <span className="italic text-[#2B5BA8]"> evidence-based solutions?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/products"
              className="inline-flex items-center gap-3 rounded-full bg-[#0B1629] px-8 py-4 text-[13px] font-medium tracking-[0.05em] uppercase text-white transition-all hover:bg-[#2B5BA8] hover:shadow-[var(--shadow-brand)] hover:-translate-y-0.5 group"
            >
              Browse Products
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-[#0B1629] bg-transparent px-8 py-4 text-[13px] font-medium tracking-[0.05em] uppercase text-[#0B1629] transition-all hover:bg-[#0B1629] hover:text-white"
            >
              Partner With Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Page ─── */
function HomePage() {
  return (
    <div className="bg-[#FAFAF8] text-[#0B1629] overflow-x-hidden">
      <Hero />
      <StatsBar />
      <AboutPreview />
      <SkinStorySection />
      <QuickLinks />
      <ResearchMeetsBeautySection />
      <CTASection />
    </div>
  );
}
