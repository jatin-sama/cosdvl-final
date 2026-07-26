import { createFileRoute } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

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
          "COSDVL Quality Assurance, GMP Manufacturing Dermatology, ISO Certified Skincare India, Pharmaceutical Grade Quality, Dermatological Safety Compliance",
      },
      { property: "og:title", content: "Pharmaceutical Quality Assurance & Standards — COSDVL" },
      {
        property: "og:description",
        content: "Pharmaceutical-grade manufacturing standards, batch testing & clinical safety compliance.",
      },
      { property: "og:url", content: "https://cosdvl-final.vercel.app/quality" },
      { property: "og:image", content: "https://cosdvl-final.vercel.app/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Quality Assurance & Manufacturing Standards" },
      {
        name: "twitter:description",
        content: "Maintaining strict pharmaceutical-grade manufacturing and clinical safety standards.",
      },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl-final.vercel.app/quality" }],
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

const STEPS = [
  {
    title: "Research",
    copy: "Peer-reviewed dermatological studies inform every formula. We synthesize years of scientific literature to identify the most effective active ingredients.",
  },
  {
    title: "Development",
    copy: "In-house chemists engineer stable, high-efficacy actives. Formulations are optimized for skin penetration, stability, and synergistic performance.",
  },
  {
    title: "Manufacturing",
    copy: "GMP-certified facilities under continuous audit. Every batch is produced under pharmaceutical-grade standards.",
  },
  {
    title: "Quality Testing",
    copy: "Batch-level clinical safety and stability validation. Independent lab testing confirms efficacy and tolerability.",
  },
  {
    title: "Distribution",
    copy: "Temperature-controlled logistics across every market. Proper handling ensures product integrity from production to patient.",
  },
];

function QualityPage() {
  return (
    <div className="bg-canvas text-ink overflow-x-hidden pt-20 md:pt-24">
      {/* Hero Section */}
      <section className="relative pt-32 md:pt-48 pb-20 md:pb-32 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-6">Quality Assurance</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-ink leading-[1.05] text-balance">
              From molecule to
              <br />
              <span className="italic">medicine cabinet.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 md:py-48 px-6 md:px-10 bg-white">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-3xl mb-24">
              <p className="eyebrow mb-6">Our Process</p>
              <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] text-balance">
                Five steps to pharmaceutical
                <span className="italic"> excellence.</span>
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

      {/* Standards Section */}
      <section className="py-32 md:py-48 px-6 md:px-10 bg-canvas">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-3xl mb-24">
              <p className="eyebrow mb-6">Our Standards</p>
              <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] text-balance">
                Compliance and certification across
                <span className="italic"> global markets.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                cert: "GMP Certification",
                desc: "Good Manufacturing Practices compliance for all production facilities.",
              },
              {
                cert: "ISO 22716",
                desc: "International cosmetics manufacturing standards and protocols.",
              },
              {
                cert: "Dermatological Testing",
                desc: "Clinical evaluation by dermatologists and patch testing validation.",
              },
              {
                cert: "Stability Testing",
                desc: "Accelerated and real-time stability studies per ICH guidelines.",
              },
              {
                cert: "Heavy Metal Testing",
                desc: "Comprehensive analysis for safety across all products.",
              },
              {
                cert: "Microbiological Testing",
                desc: "Sterility and contamination assays for product integrity.",
              },
            ].map((c, i) => (
              <Reveal key={c.cert} delay={i * 0.05}>
                <div className="border border-line p-8 rounded-sm hover:border-brand transition-colors">
                  <h3 className="font-display text-xl text-ink mb-3">{c.cert}</h3>
                  <p className="text-ink-soft text-[14px] leading-relaxed">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-32 md:py-48 px-6 md:px-10 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-10">Our Pledge</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-ink text-balance">
              Every batch meets
              <span className="italic text-brand"> the highest standards</span> before reaching you.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 text-ink-soft text-[16px] leading-[1.8] max-w-2xl mx-auto">
              Quality is not a destination — it's an ongoing commitment. We continuously audit our
              processes, update our standards, and invest in the latest testing methodologies to
              ensure that every COSDVL product exceeds expectations.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
