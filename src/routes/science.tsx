import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, animate } from "framer-motion";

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
          "Dermatological Science, COSDVL Innovation, Evidence-Based Dermatology, Skin Barrier Research, Active Cosmetic Ingredients, Clinical Trial Skincare",
      },
      { property: "og:title", content: "Dermatological Innovation & Clinical Science — COSDVL" },
      {
        property: "og:description",
        content: "Science-backed approach to dermatology: research, bio-compatible active molecules & clinical excellence.",
      },
      { property: "og:url", content: "https://cosdvl-final.vercel.app/science" },
      { property: "og:image", content: "https://cosdvl-final.vercel.app/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Science & Dermatological Innovation" },
      {
        name: "twitter:description",
        content: "Research-driven active molecules and evidence-based clinical dermatology.",
      },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl-final.vercel.app/science" }],
  }),
});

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

function SciencePage() {
  return (
    <div className="bg-canvas text-ink overflow-x-hidden pt-20 md:pt-24">
      {/* Hero Section */}
      <section className="relative pt-32 md:pt-48 pb-20 md:pb-32 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-6">Our Science</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-ink leading-[1.05] text-balance">
              The clinical measure of
              <span className="italic text-brand"> trust.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section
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
              <p className="eyebrow mb-6 text-white/60">Research Foundation</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance">
                Behind every formulation lies years of
                <span className="italic text-[oklch(0.85_0.19_128)]">
                  {" "}
                  dermatological research.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-lg text-white/70 leading-[1.8]">
                We pair molecular precision with real-world clinical performance. Every active
                ingredient is selected for its proven efficacy, safety profile, and synergistic
                potential within our formulations.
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

      {/* Approach Section */}
      <section className="py-32 md:py-48 px-6 md:px-10 bg-white">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-3xl mb-24">
              <p className="eyebrow mb-6">Our Approach</p>
              <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] text-balance">
                Rigorous evaluation at
                <span className="italic"> every stage.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                title: "Preclinical Research",
                items: [
                  "Literature review of peer-reviewed studies",
                  "Molecular mechanism analysis",
                  "Efficacy benchmarking against competitors",
                  "Safety profile assessment",
                ],
              },
              {
                title: "Formulation Science",
                items: [
                  "Active ingredient optimization",
                  "Stability testing protocols",
                  "Skin penetration analysis",
                  "Compatibility assessments",
                ],
              },
              {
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
                <div className="border border-line p-8 rounded-sm hover:border-brand transition-colors">
                  <h3 className="font-display text-2xl text-ink mb-6">{phase.title}</h3>
                  <ul className="space-y-3">
                    {phase.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-ink-soft text-[14px] leading-relaxed"
                      >
                        <span className="inline-block h-2 w-2 rounded-full bg-brand mt-1.5 flex-shrink-0"></span>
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

      {/* Commitment Section */}
      <section className="py-32 md:py-48 px-6 md:px-10 bg-canvas">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-10">Our Commitment</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-ink text-balance">
              Science is not just what we do.
              <span className="italic text-brand"> It's who we are.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 text-ink-soft text-[16px] leading-[1.8] max-w-2xl mx-auto">
              Every product represents our unwavering commitment to evidence-based formulation,
              clinical efficacy, and the trust of the dermatological community.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
