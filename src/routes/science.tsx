import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, animate } from "framer-motion";
import { ArrowRight, Microscope, Dna, Leaf } from "lucide-react";

export const Route = createFileRoute("/science")({
  component: SciencePage,
  head: () => ({
    meta: [
      { title: "Dermatological Innovation & Clinical Science — COSDVL" },
      {
        name: "description",
        content:
          "Discover COSDVL's evidence-based dermatological science: Active clinical molecules, cellular bio-compatibility, skin barrier restoration & pharmaceutical R&D.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Science, COSDVL Innovation, Dermatological Science, Evidence-Based Dermatology, Skin Barrier Research, Active Cosmetic Ingredients, Clinical Trial Skincare",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "Dermatological Innovation & Clinical Science — COSDVL" },
      {
        property: "og:description",
        content: "Science-backed approach to dermatology: research, bio-compatible active molecules & clinical excellence.",
      },
      { property: "og:url", content: "https://cosdvl.com/science" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Science & Dermatological Innovation" },
      {
        name: "twitter:description",
        content: "Research-driven active molecules and evidence-based clinical dermatology.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/science" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "name": "COSDVL Dermatological Innovation & Clinical Science",
          "url": "https://cosdvl.com/science",
          "aspect": ["Overview", "Research", "Formulation"],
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

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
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
      {prefix}{val >= 1000 ? `${Math.floor(val / 1000)}K` : val.toLocaleString()}{suffix}
    </span>
  );
}

const MOLECULES = [
  {
    icon: Microscope,
    name: "Glutathione Complex",
    class: "Antioxidant · Brightening",
    description: "A tripeptide antioxidant that inhibits melanin synthesis at the tyrosinase enzyme level, delivering measurable brightening without disrupting the skin microbiome.",
    stat: "99.8% Purity Index",
  },
  {
    icon: Dna,
    name: "Kojic Acid Dipalmitate",
    class: "Depigmentation · Anti-Melasma",
    description: "A lipophilic ester of kojic acid with superior penetration and stability compared to standard kojic acid. Targets melanocyte activity with precision.",
    stat: "pH 5.0 Optimised",
  },
  {
    icon: Leaf,
    name: "SPF-50+ UV Complex",
    class: "Photoprotection · Broad-Spectrum",
    description: "A hybrid organic-inorganic filter system with lamellar delivery. Provides UVA + UVB protection while forming a non-occlusive, breathable film on the stratum corneum.",
    stat: "SPF 50+ PA++++",
  },
];

function SciencePage() {
  return (
    <div className="bg-[#FAFAF8] text-[#0B1629] overflow-x-hidden pt-20 md:pt-24">

      {/* ─── Hero ─── */}
      <section className="relative pt-28 sm:pt-40 md:pt-52 pb-20 md:pb-32 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-5">Our Science</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-light text-[#0B1629] leading-[1.05] text-balance max-w-5xl"
              style={{ fontSize: "clamp(2.75rem, 6.5vw, 6rem)" }}
            >
              The clinical measure
              <br />
              <em className="italic text-[#2B5BA8]" style={{ fontWeight: 300 }}>
                of trust.
              </em>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-8 text-[#445571] text-[15.5px] leading-[1.85] max-w-xl font-light">
              At COSDVL, evidence is not a differentiator — it is the standard. Every formulation
              is evaluated against rigorous molecular, biocompatibility, and clinical benchmarks
              before it enters the healthcare ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Dark Stats Band ─── */}
      <section
        className="relative overflow-hidden py-28 md:py-40 px-6 md:px-10 text-white"
        style={{
          background:
            "radial-gradient(ellipse at 15% 0%, #1A3B72 0%, #0B1629 50%, #07101F 100%)",
        }}
      >
        {/* Sparse particles */}
        <div className="pointer-events-none absolute inset-0">
          {[
            { x: 8, y: 30, size: 2.5, delay: 0 },
            { x: 22, y: 65, size: 2, delay: 1.8 },
            { x: 78, y: 18, size: 3, delay: 0.9 },
            { x: 91, y: 72, size: 2, delay: 2.5 },
            { x: 45, y: 88, size: 2.5, delay: 1.2 },
            { x: 60, y: 10, size: 2, delay: 3.0 },
          ].map((p, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.x}%`,
                top: `${p.y}%`,
                opacity: 0.25,
                animation: `float-slow ${14 + i * 2}s ease-in-out ${p.delay}s infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-[1400px] grid gap-16 md:grid-cols-12 items-center">
          {/* DNA Helix */}
          <div className="md:col-span-4 flex justify-center">
            <Reveal>
              <div className="relative h-[380px] w-[200px]">
                <svg
                  viewBox="0 0 200 380"
                  className="h-full w-full"
                  style={{ animation: "dna-spin 28s linear infinite" }}
                >
                  {Array.from({ length: 20 }).map((_, i) => {
                    const t = i / 19;
                    const yPos = t * 380;
                    const x1 = 100 + Math.sin(t * Math.PI * 4) * 52;
                    const x2 = 100 - Math.sin(t * Math.PI * 4) * 52;
                    return (
                      <g key={i}>
                        <line
                          x1={x1} y1={yPos}
                          x2={x2} y2={yPos}
                          stroke="rgba(255,255,255,0.15)"
                          strokeWidth="0.8"
                        />
                        <circle
                          cx={x1} cy={yPos} r="4.5"
                          fill="#4A7C59"
                          opacity={0.7 + t * 0.3}
                        />
                        <circle
                          cx={x2} cy={yPos} r="4.5"
                          fill="rgba(255,255,255,0.85)"
                          opacity={0.7 + t * 0.3}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </Reveal>
          </div>

          {/* Content */}
          <div className="md:col-span-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/45 mb-6">
                Research Foundation
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="font-display font-light text-white leading-[1.05] text-balance"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                Behind every formulation lies years of{" "}
                <em className="italic text-[#4A7C59]" style={{ fontWeight: 300 }}>
                  dermatological research.
                </em>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-8 max-w-lg text-white/60 leading-[1.85] text-[15px] font-light">
                We pair molecular precision with real-world clinical performance. Every active
                ingredient is selected for its proven efficacy, safety profile, and synergistic
                potential within our formulations.
              </p>
            </Reveal>

            {/* Stats grid */}
            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 border-t border-white/8 pt-12">
              {[
                { n: 5, suffix: "+", label: "Years Innovation" },
                { n: 50, suffix: "+", label: "Formulations" },
                { n: 1000, suffix: "+", label: "Doctors Trust" },
                { n: 100000, suffix: "", label: "Lives Impacted", display: "100K+" },
              ].map((s, i) => (
                <Reveal key={s.label} delay={0.2 + i * 0.06}>
                  <div>
                    <p
                      className="font-display font-light text-white leading-none"
                      style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)" }}
                    >
                      {s.display ? s.display : <Counter to={s.n} suffix={s.suffix} />}
                    </p>
                    <p className="mt-3 text-[10px] tracking-[0.2em] uppercase text-white/40 font-medium">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Molecule Spotlight ─── */}
      <section className="py-28 md:py-44 px-6 md:px-10 bg-white border-y border-[#E4E4E0]/50">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-2xl mb-16">
              <p className="eyebrow-brand mb-5">Key Actives</p>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.06]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Formulated around
                <em className="italic text-[#0B1629]" style={{ fontWeight: 300 }}>
                  {" "}proven molecules.
                </em>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {MOLECULES.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.name} delay={i * 0.09}>
                  <div className="group relative bg-[#FAFAF8] border border-[#E4E4E0] p-8 hover:border-[#2B5BA8]/40 hover:shadow-[var(--shadow-lg)] transition-all duration-400">
                    {/* Number */}
                    <span
                      className="font-display font-light text-[#2B5BA8]/15 absolute top-6 right-6 leading-none"
                      style={{ fontSize: "4rem" }}
                    >
                      0{i + 1}
                    </span>
                    {/* Icon */}
                    <div className="h-11 w-11 bg-white border border-[#E4E4E0] flex items-center justify-center mb-7 group-hover:border-[#2B5BA8]/30 transition-colors">
                      <Icon className="h-5 w-5 text-[#2B5BA8]" strokeWidth={1.5} />
                    </div>
                    {/* Label */}
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#4A7C59] mb-3">
                      {m.class}
                    </p>
                    {/* Name */}
                    <h3
                      className="font-display font-medium text-[#0B1629] mb-4 leading-snug"
                      style={{ fontSize: "1.375rem" }}
                    >
                      {m.name}
                    </h3>
                    {/* Description */}
                    <p className="text-[13.5px] text-[#445571] leading-[1.85] font-light mb-6">
                      {m.description}
                    </p>
                    {/* Stat */}
                    <div className="pt-5 border-t border-[#E4E4E0]">
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B1629]">
                        {m.stat}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Approach Section ─── */}
      <section className="py-28 md:py-44 px-6 md:px-10 bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-2xl mb-20">
              <p className="eyebrow mb-5">Clinical Methodology</p>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.06]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Rigorous evaluation at{" "}
                <em className="italic" style={{ fontWeight: 300 }}>every stage.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-0 md:grid-cols-3 border border-[#E4E4E0]/60">
            {[
              {
                n: "01",
                title: "Preclinical Research",
                items: [
                  "Literature review of peer-reviewed studies",
                  "Molecular mechanism analysis",
                  "Efficacy benchmarking against competitors",
                  "Safety profile assessment",
                ],
              },
              {
                n: "02",
                title: "Formulation Science",
                items: [
                  "Active ingredient optimization",
                  "Stability testing protocols",
                  "Skin penetration analysis",
                  "Compatibility assessments",
                ],
              },
              {
                n: "03",
                title: "Clinical Validation",
                items: [
                  "Dermatologist consultation",
                  "Patch testing for tolerance",
                  "User efficacy studies",
                  "Long-term safety monitoring",
                ],
              },
            ].map((phase, i) => (
              <Reveal key={phase.title} delay={i * 0.1}>
                <div className={`p-8 md:p-10 ${i < 2 ? "md:border-r border-[#E4E4E0]/60" : ""} hover:bg-white transition-colors duration-300 group`}>
                  <span
                    className="font-display font-light text-[#2B5BA8]/20 leading-none block mb-6"
                    style={{ fontSize: "3.5rem" }}
                  >
                    {phase.n}
                  </span>
                  <h3
                    className="font-display font-medium text-[#0B1629] mb-7 leading-snug"
                    style={{ fontSize: "1.375rem" }}
                  >
                    {phase.title}
                  </h3>
                  <ul className="space-y-3.5">
                    {phase.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[13.5px] text-[#445571] leading-relaxed font-light">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#2B5BA8] mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Commitment ─── */}
      <section className="py-28 md:py-48 px-6 md:px-10 bg-[#0B1629]">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/35 mb-10">
              Our Commitment
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              className="font-display font-light text-white leading-[1.05] text-balance"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)" }}
            >
              Science is not just what we do.
              <em className="italic text-white/55" style={{ fontWeight: 300 }}>
                {" "}It's who we are.
              </em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 text-white/50 text-[15px] leading-[1.85] max-w-xl mx-auto font-light">
              Every product represents our unwavering commitment to evidence-based formulation,
              clinical efficacy, and the trust of the dermatological community.
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-12">
              <a
                href="/research"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/6 px-8 py-4 text-[13px] font-medium tracking-[0.06em] uppercase text-white/80 transition-all hover:bg-white/14 hover:border-white/35 hover:text-white group"
              >
                Explore Research
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
