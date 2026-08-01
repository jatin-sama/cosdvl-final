import { createFileRoute } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Award, CheckCircle, Microscope, Truck, FlaskConical, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/quality")({
  component: QualityPage,
  head: () => ({
    meta: [
      { title: "Pharmaceutical Quality Assurance & GMP Standards — COSDVL" },
      {
        name: "description",
        content:
          "COSDVL pharmaceutical quality assurance: WHO-GMP standards, batch testing, ingredient purity logs, and clinical safety compliance.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Quality, COSDVL Quality Assurance, GMP Manufacturing Dermatology, ISO Certified Skincare India, Pharmaceutical Grade Quality, Dermatological Safety Compliance",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "Pharmaceutical Quality Assurance & Standards — COSDVL" },
      {
        property: "og:description",
        content: "Pharmaceutical-grade manufacturing standards, batch testing & clinical safety compliance.",
      },
      { property: "og:url", content: "https://cosdvl.com/quality" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Quality Assurance & Manufacturing Standards" },
      {
        name: "twitter:description",
        content: "Maintaining strict pharmaceutical-grade manufacturing and clinical safety standards.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/quality" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "name": "COSDVL Quality Assurance & Manufacturing Standards",
          "url": "https://cosdvl.com/quality",
          "publisher": {
            "@type": "Organization",
            "name": "COSDVL Pharmaceuticals Pvt. Ltd.",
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

const STEPS = [
  {
    icon: Microscope,
    title: "Research",
    copy: "Peer-reviewed dermatological studies inform every formula. We synthesise years of scientific literature to identify the most effective active ingredients.",
  },
  {
    icon: FlaskConical,
    title: "Development",
    copy: "In-house chemists engineer stable, high-efficacy actives. Formulations are optimised for skin penetration, stability, and synergistic performance.",
  },
  {
    icon: Shield,
    title: "Manufacturing",
    copy: "GMP-certified facilities under continuous audit. Every batch is produced under pharmaceutical-grade standards with full traceability.",
  },
  {
    icon: CheckCircle,
    title: "Quality Testing",
    copy: "Batch-level clinical safety and stability validation. Independent lab testing confirms efficacy and tolerability before release.",
  },
  {
    icon: Truck,
    title: "Distribution",
    copy: "Temperature-controlled logistics across every market. Proper handling ensures product integrity from production to patient.",
  },
];

const CERTIFICATIONS = [
  {
    icon: Shield,
    cert: "WHO-GMP Certification",
    desc: "World Health Organization Good Manufacturing Practices compliance for all production facilities and supply chain protocols.",
    badge: "WHO-GMP",
  },
  {
    icon: Award,
    cert: "ISO 22716",
    desc: "International cosmetics manufacturing standards, implementing Good Manufacturing Practices for cosmetic products.",
    badge: "ISO 22716",
  },
  {
    icon: CheckCircle,
    cert: "Dermatological Testing",
    desc: "Clinical evaluation by board-certified dermatologists and rigorous patch testing validation for all formulations.",
    badge: "Derm. Tested",
  },
  {
    icon: FlaskConical,
    cert: "Stability Testing",
    desc: "Accelerated and real-time stability studies per ICH guidelines ensuring product integrity throughout shelf life.",
    badge: "ICH Compliant",
  },
  {
    icon: Microscope,
    cert: "Heavy Metal Testing",
    desc: "Comprehensive ICP-MS analysis for all heavy metals ensuring safety standards across all product categories.",
    badge: "Safety Verified",
  },
  {
    icon: Shield,
    cert: "Microbiological Testing",
    desc: "Sterility and contamination assays including TAMC, TYMC, and pathogen screening for product integrity.",
    badge: "Sterile Assured",
  },
];

function QualityPage() {
  return (
    <div className="bg-[#FAFAF8] text-[#0B1629] overflow-x-hidden pt-20 md:pt-24">

      {/* ─── Hero ─── */}
      <section className="relative pt-28 sm:pt-40 md:pt-52 pb-20 md:pb-32 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-5">Quality Assurance</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-light text-[#0B1629] leading-[1.05] text-balance max-w-5xl"
              style={{ fontSize: "clamp(2.75rem, 6.5vw, 6rem)" }}
            >
              From molecule to
              <br />
              <em className="italic text-[#2B5BA8]" style={{ fontWeight: 300 }}>
                medicine cabinet.
              </em>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-8 text-[#445571] text-[15.5px] leading-[1.85] max-w-xl font-light">
              Quality at COSDVL is not a department or a compliance checkbox. It is the fundamental
              discipline that governs every decision, from ingredient sourcing to final packaging.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Process Timeline ─── */}
      <section className="py-24 md:py-40 px-6 md:px-10 bg-white border-y border-[#E4E4E0]/50">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-2xl mb-20">
              <p className="eyebrow mb-5">Our Process</p>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.06]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Five stages of pharmaceutical{" "}
                <em className="italic" style={{ fontWeight: 300 }}>excellence.</em>
              </h2>
            </div>
          </Reveal>

          {/* Horizontal step flow on desktop */}
          <div className="hidden lg:grid grid-cols-5 gap-0 mb-0">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.07}>
                  <div className={`relative p-8 ${i < 4 ? "border-r border-[#E4E4E0]/60" : ""} group`}>
                    {/* Step connector line */}
                    {i < 4 && (
                      <div className="absolute top-11 right-0 h-px w-8 bg-[#2B5BA8]/25 translate-x-full z-10" />
                    )}
                    {/* Number */}
                    <p className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#2B5BA8] mb-5">
                      Step 0{i + 1}
                    </p>
                    {/* Icon */}
                    <div className="h-10 w-10 border border-[#E4E4E0] bg-[#FAFAF8] flex items-center justify-center mb-6 group-hover:border-[#2B5BA8]/30 transition-colors">
                      <Icon className="h-4.5 w-4.5 text-[#2B5BA8]" strokeWidth={1.5} />
                    </div>
                    <h3
                      className="font-display font-medium text-[#0B1629] mb-4 leading-snug"
                      style={{ fontSize: "1.25rem" }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-[13px] text-[#445571] leading-[1.85] font-light">
                      {s.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Mobile vertical timeline */}
          <div className="lg:hidden relative">
            <div className="absolute left-4 top-3 bottom-3 w-px bg-gradient-to-b from-[#2B5BA8]/50 via-[#2B5BA8]/20 to-transparent" />
            <div className="space-y-10 pl-14">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Reveal key={s.title} delay={i * 0.07}>
                    <div className="relative">
                      {/* Dot */}
                      <div
                        className="absolute -left-14 top-0.5 h-3 w-3 rounded-full bg-[#2B5BA8]"
                        style={{ boxShadow: "0 0 0 5px rgba(43,91,168,0.12)" }}
                      />
                      <p className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#2B5BA8] mb-2">
                        Step 0{i + 1}
                      </p>
                      <h3
                        className="font-display font-medium text-[#0B1629] mb-2"
                        style={{ fontSize: "1.25rem" }}
                      >
                        {s.title}
                      </h3>
                      <p className="text-[13.5px] text-[#445571] leading-[1.85] font-light max-w-sm">
                        {s.copy}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Certification Showcase ─── */}
      <section className="py-28 md:py-44 px-6 md:px-10 bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-2xl mb-16">
              <p className="eyebrow mb-5">Standards & Compliance</p>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.06]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Certified across{" "}
                <em className="italic" style={{ fontWeight: 300 }}>global standards.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 md:gap-0 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.cert} delay={i * 0.07}>
                  <div className={`group relative p-8 md:p-10 bg-white border border-[#E4E4E0]/60 hover:border-[#2B5BA8]/35 hover:shadow-[var(--shadow-md)] transition-all duration-400 ${
                    // Create grid-like border layout
                    i % 3 !== 2 ? "lg:border-r-0" : ""
                  } ${i < 3 ? "md:border-b-0" : ""}`}>
                    {/* Badge */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="h-11 w-11 border border-[#E4E4E0] flex items-center justify-center group-hover:border-[#2B5BA8]/30 transition-colors">
                        <Icon className="h-5 w-5 text-[#2B5BA8]" strokeWidth={1.5} />
                      </div>
                      <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#4A7C59] border border-[#4A7C59]/25 px-2.5 py-1 rounded-full">
                        {c.badge}
                      </span>
                    </div>
                    <h3
                      className="font-display font-medium text-[#0B1629] mb-3 leading-snug"
                      style={{ fontSize: "1.25rem" }}
                    >
                      {c.cert}
                    </h3>
                    <p className="text-[13.5px] text-[#445571] leading-[1.85] font-light">
                      {c.desc}
                    </p>
                    {/* Hover accent */}
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#2B5BA8] group-hover:w-full transition-all duration-500 ease-out" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Commitment ─── */}
      <section className="py-28 md:py-48 px-6 md:px-10 bg-[#0B1629]">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/35 mb-10">
              Our Pledge
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              className="font-display font-light text-white leading-[1.05] text-balance"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)" }}
            >
              Every batch meets{" "}
              <em className="italic text-white/55" style={{ fontWeight: 300 }}>
                the highest standards
              </em>{" "}
              before reaching you.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 text-white/50 text-[15px] leading-[1.85] max-w-2xl mx-auto font-light">
              Quality is not a destination — it is an ongoing commitment. We continuously audit
              our processes, update our standards, and invest in the latest testing methodologies
              to ensure that every COSDVL product exceeds expectations.
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-12">
              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/6 px-8 py-4 text-[13px] font-medium tracking-[0.06em] uppercase text-white/80 transition-all hover:bg-white/14 hover:border-white/35 hover:text-white group"
              >
                Request Quality Documentation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
