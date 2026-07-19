import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Beaker,
  FlaskConical,
  Leaf,
  Menu,
  Microscope,
  ShieldCheck,
  Sparkles,
  X,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import logoAsset from "@/assets/cosdvl-logo.png.asset.json";
import videoAsset from "@/assets/cosdvl-hero.mp4.asset.json";
import aboutImg from "@/assets/about-editorial.jpg";
import catMoisturizer from "@/assets/cat-moisturizer.jpg";
import catSunscreen from "@/assets/cat-sunscreen.jpg";
import catHair from "@/assets/cat-haircare.jpg";
import catPigment from "@/assets/cat-pigmentation.jpg";
import catAcne from "@/assets/cat-acne.jpg";
import productSerum from "@/assets/product-serum.jpg";
import productCream from "@/assets/product-cream.jpg";
import productSun from "@/assets/product-sunscreen.jpg";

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

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------- Nav ---------- */

const NAV = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#categories" },
  { label: "Science", href: "#science" },
  { label: "Quality", href: "#quality" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-white/70 border-b border-line/70"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10 transition-all duration-500"
          style={{ height: scrolled ? 68 : 92 }}>
          <a href="#top" className="flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt="COSDVL Pharmaceuticals"
              className={`transition-all duration-500 object-contain ${scrolled ? "h-8" : "h-11"}`}
              style={{ filter: scrolled ? "none" : "drop-shadow(0 2px 10px rgba(0,0,0,0.25))" }}
            />
          </a>
          <nav className="hidden md:flex items-center gap-9">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`text-[13px] tracking-wide font-medium transition-colors ${
                  scrolled ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"
                }`}
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`text-[13px] font-medium px-5 py-2.5 rounded-full transition ${
                scrolled
                  ? "bg-ink text-white hover:bg-brand"
                  : "bg-white/10 text-white border border-white/30 backdrop-blur-md hover:bg-white/20"
              }`}
            >
              Partner With Us
            </a>
          </nav>
          <button
            onClick={() => setOpen(true)}
            className={`md:hidden p-2 rounded-full ${scrolled ? "text-ink" : "text-white"}`}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={{ x: open ? 0 : "100%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[60] bg-canvas md:hidden"
      >
        <div className="flex items-center justify-between px-6 h-[92px] border-b border-line">
          <img src={logoAsset.url} alt="COSDVL" className="h-9 object-contain" />
          <button onClick={() => setOpen(false)} className="p-2" aria-label="Close menu">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="px-8 pt-16 flex flex-col gap-8">
          {NAV.map((n, i) => (
            <motion.a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: open ? 1 : 0, x: open ? 0 : 30 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
              className="text-4xl font-display text-ink"
            >
              {n.label}
            </motion.a>
          ))}
        </nav>
      </motion.div>
    </>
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
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          src={videoAsset.url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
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
        className="relative z-10 flex h-full items-center justify-center px-6"
      >
        <div className="max-w-5xl text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="eyebrow text-white/80 mb-8"
          >
            Innovation for the Skin Enlightenment
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[44px] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[92px] text-balance"
          >
            Innovative Dermatology
            <br />
            <span className="italic text-white/90">Backed by Science.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mx-auto mt-10 max-w-xl text-[15px] md:text-base text-white/80 leading-relaxed"
          >
            Delivering high-quality, evidence-based dermatology solutions trusted by
            healthcare professionals worldwide.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-12 flex flex-wrap justify-center gap-4"
          >
            <a
              href="#categories"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-[13px] font-medium text-ink transition hover:bg-white/90"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/5 px-8 py-4 text-[13px] font-medium text-white backdrop-blur-md transition hover:bg-white/15"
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

/* ---------- About ---------- */

function About() {
  return (
    <section id="about" className="relative py-32 md:py-48 px-6 md:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-12 md:gap-24">
        <div className="md:col-span-5">
          <Reveal>
            <div className="overflow-hidden rounded-sm">
              <motion.img
                src={aboutImg}
                alt="Editorial photograph representing the essence of skin science"
                width={1600}
                height={1800}
                loading="lazy"
                className="w-full h-[520px] md:h-[720px] object-cover"
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-7 md:pt-16">
          <Reveal>
            <p className="eyebrow mb-8">Our Company</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-ink leading-[1.05] text-balance">
              A dermatology company built on
              <span className="italic text-brand"> science, quality</span> and trust.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16 max-w-2xl">
              <p className="text-ink-soft leading-[1.75]">
                COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology
                solutions engineered by researchers, formulated by chemists and
                trusted by clinicians.
              </p>
              <p className="text-ink-soft leading-[1.75]">
                Every product is the outcome of rigorous science — refined for the
                skin, and validated for real clinical outcomes.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <a
              href="#science"
              className="group mt-14 inline-flex items-center gap-3 text-[13px] font-medium text-ink"
            >
              <span className="border-b border-ink pb-1">Discover our science</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Categories ---------- */

const CATEGORIES = [
  { name: "Moisturizers", img: catMoisturizer, count: "12 formulas" },
  { name: "Sunscreens", img: catSunscreen, count: "08 formulas" },
  { name: "Hair Care", img: catHair, count: "10 formulas" },
  { name: "Anti Pigmentation", img: catPigment, count: "09 formulas" },
  { name: "Acne Care", img: catAcne, count: "11 formulas" },
];

function Categories() {
  return (
    <section id="categories" className="relative py-32 md:py-48 bg-white">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
            <div>
              <p className="eyebrow mb-6">Product Categories</p>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-ink leading-[1.05] text-balance max-w-3xl">
                Five categories.
                <br />
                <span className="italic">One standard of excellence.</span>
              </h2>
            </div>
            <p className="text-ink-soft max-w-sm leading-relaxed">
              Purposeful dermatological ranges — each engineered for a specific skin
              concern, unified by an obsession with efficacy.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <a
                href="#featured"
                className="group relative block overflow-hidden bg-neutral-100"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.name}
                    width={1200}
                    height={1500}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="flex items-end justify-between text-white">
                    <div>
                      <p className="text-[10px] tracking-[0.25em] uppercase opacity-70">
                        {c.count}
                      </p>
                      <h3 className="mt-2 font-display text-2xl md:text-3xl">{c.name}</h3>
                    </div>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 backdrop-blur-md transition-all duration-500 group-hover:bg-white group-hover:text-ink group-hover:border-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Featured Products ---------- */

const FEATURED = [
  {
    tag: "Signature Serum",
    name: "Ceramide Restore Concentrate",
    image: productSerum,
    description:
      "A high-potency ceramide and niacinamide complex engineered to restore the skin barrier and reduce transepidermal water loss.",
    benefits: ["Barrier repair", "24-hour hydration", "Reduces sensitivity"],
    ingredients: ["Ceramide NP", "Niacinamide 5%", "Hyaluronic Acid"],
  },
  {
    tag: "Sun Protection",
    name: "Mineral Defense SPF 50+",
    image: productSun,
    description:
      "A weightless mineral sunscreen with broad-spectrum UVA/UVB protection, formulated with zinc oxide and antioxidants for daily dermatological use.",
    benefits: ["Broad spectrum", "Reef-safe minerals", "Non-comedogenic"],
    ingredients: ["Zinc Oxide", "Vitamin E", "Green Tea Extract"],
  },
  {
    tag: "Advanced Care",
    name: "Radiance Renewal Cream",
    image: productCream,
    description:
      "A luxurious multi-active moisturizer clinically shown to visibly brighten, smooth texture and improve dermal elasticity over eight weeks.",
    benefits: ["Even tone", "Firming action", "Deep nourishment"],
    ingredients: ["Alpha-Arbutin", "Peptides", "Squalane"],
  },
];

function Featured() {
  return (
    <section id="featured" className="bg-canvas">
      {FEATURED.map((p, i) => {
        const reverse = i % 2 === 1;
        return (
          <div
            key={p.name}
            className={`grid min-h-screen items-center gap-12 md:gap-0 md:grid-cols-2 ${
              reverse ? "md:[direction:rtl]" : ""
            }`}
          >
            <Reveal>
              <div className="relative h-[70vh] md:h-screen w-full overflow-hidden bg-neutral-100 [direction:ltr]">
                <motion.img
                  src={p.image}
                  alt={p.name}
                  width={1600}
                  height={1800}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  initial={{ scale: 1.12 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </Reveal>
            <div className="px-6 md:px-16 lg:px-24 py-16 [direction:ltr]">
              <Reveal>
                <p className="eyebrow mb-6">
                  0{i + 1} · {p.tag}
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h3 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.05] text-balance">
                  {p.name}
                </h3>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-ink-soft leading-[1.8] max-w-md">{p.description}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10 grid grid-cols-2 gap-8 max-w-md">
                  <div>
                    <p className="eyebrow mb-4">Benefits</p>
                    <ul className="space-y-2 text-[14px] text-ink">
                      {p.benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow mb-4">Actives</p>
                    <ul className="space-y-2 text-[14px] text-ink">
                      {p.ingredients.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <a
                  href="#contact"
                  className="mt-12 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-[13px] font-medium text-white transition hover:bg-brand"
                >
                  Request details
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* ---------- Why COSDVL ---------- */

const PILLARS = [
  { icon: ShieldCheck, title: "Quality", copy: "Pharmaceutical-grade manufacturing at every stage." },
  { icon: Sparkles, title: "Innovation", copy: "Actives selected for measurable clinical performance." },
  { icon: Microscope, title: "Research", copy: "Formulations grounded in peer-reviewed dermatology." },
  { icon: FlaskConical, title: "Expertise", copy: "Developed with practicing dermatologists." },
  { icon: ShieldCheck, title: "Safety", copy: "Independently tested for skin tolerance." },
  { icon: Beaker, title: "Scientific Excellence", copy: "A relentless standard from lab to launch." },
];

function Why() {
  return (
    <section className="py-32 md:py-48 px-6 md:px-10 bg-white">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="max-w-3xl mb-24">
            <p className="eyebrow mb-6">Why COSDVL</p>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-ink leading-[1.05] text-balance">
              Six principles that guide
              <span className="italic"> every molecule</span> we release.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-px bg-line md:grid-cols-3 border border-line">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.04}>
              <div className="group bg-white p-10 md:p-14 h-full transition-colors hover:bg-canvas">
                <p.icon
                  className="h-8 w-8 text-brand transition-transform duration-500 group-hover:-translate-y-1"
                  strokeWidth={1.2}
                />
                <h3 className="mt-8 font-display text-2xl text-ink">{p.title}</h3>
                <p className="mt-4 text-[14px] text-ink-soft leading-relaxed">{p.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Our Science ---------- */

function Science() {
  return (
    <section
      id="science"
      className="relative overflow-hidden py-32 md:py-48 px-6 md:px-10 text-white"
      style={{
        background:
          "radial-gradient(ellipse at 20% 0%, oklch(0.32 0.14 260) 0%, oklch(0.15 0.08 260) 55%, oklch(0.1 0.05 260) 100%)",
      }}
    >
      {/* Molecule particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: 3 + (i % 4),
              height: 3 + (i % 4),
              left: `${(i * 37) % 100}%`,
              top: `${(i * 91) % 100}%`,
              background: i % 3 === 0 ? "oklch(0.78 0.19 128 / 0.7)" : "rgba(255,255,255,0.6)",
              boxShadow: "0 0 20px currentColor",
              animation: `float-slow ${9 + (i % 8)}s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1400px] grid gap-16 md:grid-cols-12 items-center">
        <div className="md:col-span-5 flex justify-center">
          <Reveal>
            <div className="relative h-[420px] w-[220px]">
              <svg
                viewBox="0 0 200 400"
                className="h-full w-full"
                style={{ animation: "dna-spin 22s linear infinite" }}
              >
                {Array.from({ length: 22 }).map((_, i) => {
                  const t = i / 21;
                  const y = t * 400;
                  const x1 = 100 + Math.sin(t * Math.PI * 4) * 55;
                  const x2 = 100 - Math.sin(t * Math.PI * 4) * 55;
                  return (
                    <g key={i}>
                      <line
                        x1={x1}
                        y1={y}
                        x2={x2}
                        y2={y}
                        stroke="rgba(255,255,255,0.25)"
                        strokeWidth="1"
                      />
                      <circle cx={x1} cy={y} r="4" fill="oklch(0.78 0.19 128)" />
                      <circle cx={x2} cy={y} r="4" fill="rgba(255,255,255,0.9)" />
                    </g>
                  );
                })}
              </svg>
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <Reveal>
            <p className="eyebrow mb-6 text-white/60">Our Science</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-balance">
              The clinical measure of
              <span className="italic text-[oklch(0.85_0.19_128)]"> trust.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-white/70 leading-[1.8]">
              Behind every COSDVL formulation lies years of dermatological research —
              a discipline that pairs molecular precision with real-world clinical
              performance.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
            {[
              { n: 5, s: "+", l: "Years of Innovation" },
              { n: 50, s: "+", l: "Products Formulated" },
              { n: 1000, s: "+", l: "Doctors Trust Us" },
              { n: 100000, s: "+", l: "Lives Impacted" },
            ].map((s, i) => (
              <Reveal key={s.l} delay={0.2 + i * 0.05}>
                <div>
                  <div className="font-display text-4xl md:text-5xl">
                    <Counter to={s.n} suffix={s.s} />
                  </div>
                  <p className="mt-3 text-[11px] tracking-[0.22em] uppercase text-white/50">
                    {s.l}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Mission ---------- */

function Mission() {
  return (
    <section className="py-40 md:py-64 px-6 bg-canvas">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal>
          <p className="eyebrow mb-10">Our Mission</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-7xl lg:text-8xl leading-[1.05] text-ink text-balance">
            To develop{" "}
            <span className="italic text-brand">innovative dermatology solutions</span>{" "}
            backed by science, quality and trust — for every skin, everywhere.
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Quality timeline ---------- */

const STEPS = [
  { title: "Research", copy: "Peer-reviewed dermatological studies inform every formula." },
  { title: "Development", copy: "In-house chemists engineer stable, high-efficacy actives." },
  { title: "Manufacturing", copy: "GMP-certified facilities under continuous audit." },
  { title: "Quality Testing", copy: "Batch-level clinical safety and stability validation." },
  { title: "Distribution", copy: "Temperature-controlled logistics across every market." },
];

function Quality() {
  return (
    <section id="quality" className="py-32 md:py-48 px-6 md:px-10 bg-white">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="max-w-3xl mb-24">
            <p className="eyebrow mb-6">Quality Assurance</p>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-ink leading-[1.05] text-balance">
              From molecule to
              <span className="italic"> medicine cabinet.</span>
            </h2>
          </div>
        </Reveal>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-line md:-translate-x-1/2" />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div
                className={`relative mb-16 md:mb-24 md:grid md:grid-cols-2 md:gap-16 ${
                  i % 2 ? "md:[direction:rtl]" : ""
                }`}
              >
                <div className="pl-16 md:pl-0 md:pr-12 [direction:ltr]">
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 -translate-y-1 grid h-3 w-3 place-items-center">
                    <span className="absolute inset-0 rounded-full bg-brand" />
                    <span className="absolute -inset-3 rounded-full border border-brand/30 animate-ping" />
                  </div>
                  <p className="eyebrow mb-3 text-brand">Step 0{i + 1}</p>
                  <h3 className="font-display text-3xl md:text-4xl text-ink">{s.title}</h3>
                  <p className="mt-4 text-ink-soft leading-relaxed max-w-sm">{s.copy}</p>
                </div>
                <div className="hidden md:block [direction:ltr]" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 px-6 md:px-10 bg-canvas">
      <div className="mx-auto max-w-[1400px] grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow mb-6">Contact</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] text-balance">
              Let's build the future of dermatology, together.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-16 space-y-8 text-[15px]">
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-4 w-4 text-brand" />
                <div>
                  <p className="eyebrow mb-1">Email</p>
                  <a href="mailto:info@cosdvl.com" className="text-ink hover:text-brand">
                    info@cosdvl.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-4 w-4 text-brand" />
                <div>
                  <p className="eyebrow mb-1">Phone</p>
                  <a href="tel:+911800000000" className="text-ink hover:text-brand">
                    +91 1800 000 000
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-4 w-4 text-brand" />
                <div>
                  <p className="eyebrow mb-1">Headquarters</p>
                  <p className="text-ink">COSDVL Pharmaceuticals Pvt. Ltd.<br />India</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-14 overflow-hidden rounded-sm border border-line">
              <iframe
                title="Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.0%2C28.4%2C77.4%2C28.7&layer=mapnik"
                className="h-64 w-full grayscale"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:pl-10">
          <Reveal delay={0.1}>
            <form
              className="grid gap-8"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you — we'll be in touch shortly.");
              }}
            >
              <div className="grid gap-8 md:grid-cols-2">
                <Field label="First name" name="first" />
                <Field label="Last name" name="last" />
              </div>
              <Field label="Email" name="email" type="email" />
              <Field label="Organization" name="org" />
              <Field label="How can we help?" name="msg" textarea />
              <button
                type="submit"
                className="mt-4 inline-flex w-fit items-center gap-3 rounded-full bg-ink px-8 py-4 text-[13px] font-medium text-white transition hover:bg-brand"
              >
                Send message
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea = false,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label className="block group">
      <span className="eyebrow block mb-3">{label}</span>
      {textarea ? (
        <textarea
          name={name}
          rows={4}
          className="w-full border-b border-line bg-transparent py-3 text-ink outline-none transition focus:border-brand"
        />
      ) : (
        <input
          type={type}
          name={name}
          className="w-full border-b border-line bg-transparent py-3 text-ink outline-none transition focus:border-brand"
        />
      )}
    </label>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 md:grid-cols-12 pb-16 border-b border-line">
          <div className="md:col-span-5">
            <img src={logoAsset.url} alt="COSDVL Pharmaceuticals" className="h-16 object-contain" />
            <p className="mt-8 max-w-sm text-ink-soft text-[14px] leading-relaxed">
              Innovation for the Skin Enlightenment. Delivering evidence-based
              dermatology solutions trusted by professionals worldwide.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-6">Quick Links</p>
            <ul className="space-y-3 text-[14px] text-ink">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-brand">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow mb-6">Products</p>
            <ul className="space-y-3 text-[14px] text-ink">
              {CATEGORIES.map((c) => (
                <li key={c.name}>
                  <a href="#categories" className="hover:text-brand">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow mb-6">Social</p>
            <ul className="space-y-3 text-[14px] text-ink">
              <li><a href="#" className="hover:text-brand">LinkedIn</a></li>
              <li><a href="#" className="hover:text-brand">Instagram</a></li>
              <li><a href="#" className="hover:text-brand">X / Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-[12px] text-ink-soft">
          <p>© {new Date().getFullYear()} COSDVL Pharmaceuticals Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand">Privacy</a>
            <a href="#" className="hover:text-brand">Terms</a>
            <a href="#" className="hover:text-brand">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */

function HomePage() {
  return (
    <div className="bg-canvas text-ink overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Categories />
      <Featured />
      <Why />
      <Science />
      <Mission />
      <Quality />
      <Contact />
      <Footer />
    </div>
  );
}
