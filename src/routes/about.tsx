import { createFileRoute } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import aboutImg from "@/assets/about-editorial.png";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About COSDVL Pharmaceuticals — Science, Quality & Trust in Dermatology" },
      {
        name: "description",
        content:
          "Learn about COSDVL Pharmaceuticals Pvt. Ltd., headquartered in Navi Mumbai, Thane. Formulating evidence-based dermatology & cosmetic solutions trusted by healthcare professionals.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, About COSDVL, COSDVL Pharmaceuticals Pvt Ltd, COSDVL Company Profile, COSDVL India, Dermatology Company India, Cosmetic Formulations Manufacturer, Pharmaceutical R&D Dermatology, Navi Mumbai Thane Pharma Company",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "About COSDVL Pharmaceuticals — Science, Quality & Trust" },
      {
        property: "og:description",
        content:
          "COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology solutions engineered by researchers, formulated by chemists, and trusted by clinicians.",
      },
      { property: "og:url", content: "https://cosdvl.com/about" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About COSDVL Pharmaceuticals" },
      {
        name: "twitter:description",
        content: "Developing evidence-based dermatology solutions backed by science, quality and clinical trust.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About COSDVL Pharmaceuticals",
          "url": "https://cosdvl.com/about",
          "mainEntity": {
            "@type": "Organization",
            "name": "COSDVL Pharmaceuticals Pvt. Ltd.",
            "alternateName": "COSDVL Dermatology",
            "url": "https://cosdvl.com/",
            "logo": "https://cosdvl.com/COSDVL%20LOGO.png"
          }
        })
      }
    ]
  }),
});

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

const MILESTONES = [
  { year: "Est.", event: "COSDVL Pharmaceuticals Pvt. Ltd. founded with a singular mission: to advance dermatology through rigorous science." },
  { year: "Year 1", event: "First clinical formulations launched — sunscreen gels, antifungal creams, and glutathione face washes." },
  { year: "Year 3", event: "Portfolio expanded to 50+ formulations across 8 therapeutic categories trusted by dermatologists." },
  { year: "Today", event: "Serving 1,000+ healthcare professionals with evidence-based dermatological innovations." },
];

const VALUES = [
  {
    n: "01",
    title: "Science First",
    desc: "Every formula is grounded in peer-reviewed dermatological research. We do not launch a product until its active ingredients are validated by clinical evidence.",
  },
  {
    n: "02",
    title: "Quality Obsessed",
    desc: "Pharmaceutical-grade manufacturing under continuous audit. Every batch meets WHO-GMP and ISO 22716 standards before it reaches a clinician's hands.",
  },
  {
    n: "03",
    title: "Clinical Excellence",
    desc: "Formulations are evaluated by board-certified dermatologists for measurable, reproducible outcomes — not surface-level cosmetic claims.",
  },
  {
    n: "04",
    title: "Trusted Globally",
    desc: "Our innovations are relied upon by healthcare professionals across geographies. Trust is earned through transparency, efficacy, and unwavering consistency.",
  },
];

function AboutPage() {
  return (
    <div className="bg-[#FAFAF8] text-[#0B1629] overflow-x-hidden pt-20 md:pt-24">

      {/* ─── Hero ─── */}
      <section className="relative pt-24 sm:pt-36 md:pt-48 pb-16 md:pb-24 px-6 md:px-10">
        {/* Subtle background grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(rgba(11,22,41,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(11,22,41,0.8) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-5">About Us</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-light text-[#0B1629] leading-[1.05] text-balance max-w-5xl"
              style={{ fontSize: "clamp(2.75rem, 6.5vw, 6rem)" }}
            >
              A dermatology company built on{" "}
              <em className="italic text-[#2B5BA8]" style={{ fontWeight: 300 }}>
                science, quality
              </em>{" "}
              and trust.
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-8 text-[#445571] text-[15.5px] leading-[1.85] max-w-xl font-light">
              COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology solutions
              engineered by researchers, formulated by chemists, and trusted by clinicians worldwide.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Main Content: Image + Text ─── */}
      <section className="py-16 sm:py-24 md:py-32 px-6 md:px-10 bg-white border-y border-[#E4E4E0]/50">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-16 lg:gap-24 items-start">
          {/* Image */}
          <div className="md:col-span-5">
            <Reveal>
              <div className="overflow-hidden rounded-[3px] shadow-[var(--shadow-xl)]">
                <motion.img
                  src={aboutImg}
                  alt="COSDVL Pharmaceuticals — Clinical Research & Manufacturing"
                  width={1600}
                  height={1800}
                  loading="lazy"
                  className="w-full h-[360px] sm:h-[480px] md:h-[680px] object-cover"
                  initial={{ scale: 1.12 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </Reveal>
          </div>

          {/* Text */}
          <div className="md:col-span-7 md:pt-12">
            <Reveal>
              <p className="eyebrow mb-6">Our Company</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.08]"
                style={{ fontSize: "clamp(1.875rem, 3.5vw, 3rem)" }}
              >
                COSDVL Pharmaceuticals Pvt. Ltd.
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-10 space-y-6 max-w-2xl">
                <p className="text-[#445571] text-[15.5px] leading-[1.9] font-light">
                  COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology solutions
                  engineered by researchers, formulated by chemists and trusted by clinicians
                  worldwide.
                </p>
                <p className="text-[#445571] text-[15.5px] leading-[1.9] font-light">
                  Every product is the outcome of rigorous science — refined for the skin, and
                  validated for real clinical outcomes. We are committed to delivering
                  evidence-based skincare that healthcare professionals can trust with their
                  patients.
                </p>
                <p className="text-[#445571] text-[15.5px] leading-[1.9] font-light">
                  Our mission is clear: to innovate dermatology solutions backed by science,
                  quality, and trust — for every skin, everywhere.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.22}>
              <a
                href="/products"
                className="link-underline text-[#0B1629] mt-12 inline-flex"
              >
                Explore Our Products
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Showcase Video Section ─── */}
      <section className="py-24 sm:py-32 md:py-40 px-6 md:px-10 bg-[#0B1629] border-t border-white/10 text-white relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] bg-[radial-gradient(circle_at_center,rgba(43,91,168,0.25)_0%,transparent_70%)] blur-3xl opacity-60" />

        <div className="relative mx-auto max-w-[1400px]">
          <div className="max-w-3xl mb-14 text-center mx-auto">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#4A7C59] mb-4">
                Corporate Showcase
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="font-display font-light text-white leading-[1.08] text-balance"
                style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
              >
                Experience COSDVL{" "}
                <span className="italic text-white/60 font-light">in motion.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-white/60 text-[15px] leading-[1.8] font-light max-w-xl mx-auto">
                Take a closer look at our commitment to clinical precision, pharmaceutical innovation, and evidence-based dermatological care.
              </p>
            </Reveal>
          </div>

          {/* Video Container */}
          <Reveal delay={0.18}>
            <div className="relative overflow-hidden rounded-[16px] border border-white/15 bg-slate-950/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] group max-w-5xl mx-auto">
              <video
                src="/cosdvl%20showcase%20video.mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-auto max-h-[650px] object-cover rounded-[14px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Mission Statement ─── */}
      <section className="py-32 md:py-52 px-6 bg-[#FAFAF8]">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="eyebrow mb-10">Our Mission</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              className="font-display font-light text-[#0B1629] leading-[1.06] text-balance"
              style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.75rem)" }}
            >
              To develop{" "}
              <em className="italic text-[#2B5BA8]" style={{ fontWeight: 300 }}>
                innovative dermatology solutions
              </em>{" "}
              backed by science, quality and trust — for every skin, everywhere.
            </h2>
          </Reveal>
        </div>
      </section>

      {/* ─── Values — Numbered Feature List ─── */}
      <section className="py-24 md:py-40 px-6 md:px-10 bg-white border-t border-[#E4E4E0]/50">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-2xl mb-20">
              <p className="eyebrow mb-5">Our Values</p>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.06]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                Principles that guide{" "}
                <em className="italic" style={{ fontWeight: 300 }}>our work.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-0 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className={`p-8 md:p-12 border-[#E4E4E0]/50 ${
                  i % 2 === 0 ? "md:border-r" : ""
                } ${i < 2 ? "border-b" : ""} group hover:bg-[#FAFAF8] transition-colors duration-300`}>
                  <span className="font-display font-light text-[#2B5BA8]/25 text-[3rem] leading-none block mb-6">
                    {v.n}
                  </span>
                  <h3
                    className="font-display font-medium text-[#0B1629] mb-4 leading-tight"
                    style={{ fontSize: "clamp(1.375rem, 2vw, 1.75rem)" }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-[#445571] text-[14.5px] leading-[1.85] font-light max-w-sm">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Milestone Timeline ─── */}
      <section className="py-24 md:py-40 px-6 md:px-10 bg-[#0B1629]">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#4A7C59] mb-5">
              Company Timeline
            </p>
            <h2
              className="font-display font-light text-white leading-[1.06] mb-16"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Our journey to clinical{" "}
              <em className="italic text-white/60" style={{ fontWeight: 300 }}>
                excellence.
              </em>
            </h2>
          </Reveal>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-[42px] top-3 bottom-3 w-px bg-gradient-to-b from-[#2B5BA8]/60 via-[#2B5BA8]/30 to-transparent hidden md:block" />

            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.08}>
                  <div className="md:flex items-start gap-12">
                    {/* Year dot */}
                    <div className="hidden md:flex flex-col items-center flex-shrink-0 w-[84px]">
                      <div
                        className="h-3 w-3 rounded-full bg-[#2B5BA8] flex-shrink-0"
                        style={{ boxShadow: "0 0 0 6px rgba(43,91,168,0.15)" }}
                      />
                    </div>
                    <div className="flex-1 pb-2">
                      <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#2B5BA8] mb-2">
                        {m.year}
                      </p>
                      <p className="text-white/70 text-[15px] leading-[1.8] font-light max-w-xl">
                        {m.event}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.3}>
            <div className="mt-16 pt-10 border-t border-white/8">
              <a
                href="/science"
                className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.06em] uppercase text-white/60 hover:text-white transition-colors group"
              >
                Explore our science
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
